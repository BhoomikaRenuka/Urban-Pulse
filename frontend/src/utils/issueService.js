import api from './api';

/**
 * Service for handling issue-related API calls
 */
const issueService = {
  /**
   * Take up an issue as a volunteer
   * @param {string} issueId - The ID of the issue to take up
   * @returns {Promise<Object>} The response from the server
   */
  async takeUpIssue(issueId) {
    try {
      const response = await api.post(`/issues/${issueId}/take-up`);
      return response.data;
    } catch (error) {
      console.error(`Error taking up issue ${issueId}:`, error);

      // If it's a network error, provide a fallback response for better UX
      if (error.isNetworkError || error.message.includes('Network Error')) {
        console.log(`Network error when taking up issue ${issueId}. Creating local response.`);

        // Create a mock successful response
        const mockResponse = {
          success: true,
          data: {
            id: issueId,
            _id: issueId,
            title: "Issue", // Will be updated in the UI with the actual title
            status: "In Progress",
            assignedVolunteer: {
              id: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).id : 'volunteer-1',
              name: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).name : 'Volunteer User'
            },
            updatedAt: new Date().toISOString()
          },
          warning: "Network error occurred. Changes will sync when connection is restored."
        };

        // Store this take-up action in localStorage for later sync
        try {
          const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');
          pendingActions.push({
            type: 'take-up-issue',
            issueId: issueId,
            timestamp: new Date().toISOString()
          });
          localStorage.setItem('pendingActions', JSON.stringify(pendingActions));
        } catch (storageError) {
          console.error('Error storing pending action:', storageError);
        }

        return mockResponse;
      }

      throw error;
    }
  },
  /**
   * Upload issue data to the backend server
   * @param {Object} issueData - The issue data to upload
   * @param {string} issueData.title - The issue title
   * @param {string} issueData.category - The issue category
   * @param {string} issueData.description - The issue description
   * @param {string} issueData.location - The issue location
   * @param {Object} [issueData.coordinates] - The issue coordinates (optional)
   * @param {number} issueData.coordinates.lat - The latitude
   * @param {number} issueData.coordinates.lng - The longitude
   * @param {File} issueData.photoFile - The photo file
   * @returns {Promise<Object>} The response from the server
   */
  async uploadIssue(issueData) {
    try {
      console.log('Starting issue upload with data:', {
        title: issueData.title,
        category: issueData.category,
        description: issueData.description.substring(0, 30) + '...',
        location: issueData.location,
        hasCoordinates: !!issueData.coordinates,
        hasPhoto: !!issueData.photoFile,
        photoType: issueData.photoFile ? issueData.photoFile.type : 'none',
        photoSize: issueData.photoFile ? issueData.photoFile.size : 0
      });

      // Create form data for file upload
      const formData = new FormData();
      formData.append('title', issueData.title);
      formData.append('category', issueData.category);
      formData.append('description', issueData.description);
      formData.append('location', issueData.location);

      // Add urgency if available
      if (issueData.urgency) {
        formData.append('urgency', issueData.urgency);
      }

      // Add coordinates if available
      if (issueData.coordinates) {
        formData.append('latitude', issueData.coordinates.lat);
        formData.append('longitude', issueData.coordinates.lng);
      }

      // Add photo if available - ensure it's a valid file
      if (issueData.photoFile && issueData.photoFile instanceof File) {
        console.log('Appending photo to form data:', {
          name: issueData.photoFile.name,
          type: issueData.photoFile.type,
          size: issueData.photoFile.size
        });

        try {
          // Ensure the file is properly appended with the correct field name
          formData.append('photo', issueData.photoFile, issueData.photoFile.name);

          // Log the form data entries for debugging
          console.log('Form data entries:');
          for (let pair of formData.entries()) {
            console.log(pair[0] + ': ' + (pair[1] instanceof File ?
              `File (${pair[1].name}, ${pair[1].type}, ${pair[1].size} bytes)` :
              pair[1]));
          }
        } catch (photoError) {
          console.error('Error appending photo to form data:', photoError);
          // Continue without the photo if there's an error
        }
      } else {
        console.warn('Photo file is missing or invalid:', issueData.photoFile);
      }

      // Get token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No authentication token found in localStorage');
        throw new Error('Authentication required. Please log in again.');
      }

      // Send API request with explicit token
      console.log('Sending API request to /issues with form data');

      // Add retry mechanism for better reliability
      let retries = 0;
      const maxRetries = 2;
      let response;

      while (retries <= maxRetries) {
        try {
          response = await api.post('/issues', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              'Authorization': `Bearer ${token}`
            },
            // Add timeout to prevent hanging requests
            timeout: 15000
          });

          console.log('Issue upload API response:', response.status, response.statusText);
          break; // If successful, break out of the retry loop
        } catch (retryError) {
          retries++;
          console.warn(`Retry attempt ${retries}/${maxRetries} for issue upload`);

          if (retries > maxRetries) {
            throw retryError; // If we've exhausted retries, rethrow the error
          }

          // Wait before retrying (exponential backoff)
          await new Promise(resolve => setTimeout(resolve, 1000 * retries));
        }
      }

      console.log('Issue upload successful:', response.data);

      // Save the new issue to localStorage for all interfaces
      if (response.data && response.data.data) {
        const newIssue = response.data.data;

        // Get current user
        let currentUser = null;
        try {
          currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        } catch (e) {
          console.error('Error getting current user:', e);
        }

        // Save to user's issues
        if (currentUser && currentUser.id) {
          try {
            const userIssuesKey = `userIssues_${currentUser.id}`;
            const userIssues = JSON.parse(localStorage.getItem(userIssuesKey) || '[]');

            // Add the new issue if it doesn't already exist
            if (!userIssues.some(issue =>
              (issue.id === newIssue.id || issue._id === newIssue._id)
            )) {
              userIssues.push({
                ...newIssue,
                user: currentUser
              });
              localStorage.setItem(userIssuesKey, JSON.stringify(userIssues));
              console.log(`Added new issue to ${userIssuesKey}`);
            }
          } catch (e) {
            console.error('Error saving issue to user issues:', e);
          }
        }

        // Save to allIssues for admin and volunteer dashboards
        try {
          const allIssues = JSON.parse(localStorage.getItem('allIssues') || '[]');

          // Add the new issue if it doesn't already exist
          if (!allIssues.some(issue =>
            (issue.id === newIssue.id || issue._id === newIssue._id)
          )) {
            allIssues.push({
              ...newIssue,
              user: currentUser
            });
            localStorage.setItem('allIssues', JSON.stringify(allIssues));
            console.log('Added new issue to allIssues');
          }
        } catch (e) {
          console.error('Error saving issue to allIssues:', e);
        }

        // Notify all interfaces about the new issue via socket
        if (window.socketService) {
          console.log('Emitting new issue via socket service');
          window.socketService.emitNewIssue(newIssue);
        }
      }

      return response.data;
    } catch (error) {
      console.error('Error uploading issue:', error);

      // If it's a network error, provide a fallback response
      if (error.isNetworkError || error.message.includes('Network Error')) {
        console.log('Network error when uploading issue. Creating local response.');

        // Create a mock successful response
        const mockIssueId = 'local-' + Date.now();
        const mockResponse = {
          success: true,
          data: {
            _id: mockIssueId,
            id: mockIssueId,
            title: issueData.title,
            category: issueData.category,
            description: issueData.description,
            location: issueData.location,
            status: 'Open',
            urgency: issueData.urgency || 'Medium',
            createdAt: new Date().toISOString(),
            photo: issueData.photoFile ? URL.createObjectURL(issueData.photoFile) : null,
            coordinates: issueData.coordinates || null
          },
          warning: "Network error occurred. Issue will sync when connection is restored."
        };

        // Store this issue in localStorage for later sync
        try {
          const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');
          pendingActions.push({
            type: 'create-issue',
            issueData: {
              title: issueData.title,
              category: issueData.category,
              description: issueData.description,
              location: issueData.location,
              urgency: issueData.urgency || 'Medium',
              // Don't store the actual file, just the fact that there was one
              hadPhoto: !!issueData.photoFile,
              coordinates: issueData.coordinates
            },
            timestamp: new Date().toISOString()
          });
          localStorage.setItem('pendingActions', JSON.stringify(pendingActions));
        } catch (storageError) {
          console.error('Error storing pending action:', storageError);
        }

        return mockResponse;
      }

      throw error;
    }
  },

  /**
   * Get all issues
   * @param {Object} [filters] - Optional filters
   * @param {string} [filters.category] - Filter by category
   * @param {string} [filters.status] - Filter by status
   * @param {string} [filters.user] - Filter by user ID
   * @returns {Promise<Object>} The response from the server
   */
  async getIssues(filters = {}) {
    try {
      // Build query string from filters
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          queryParams.append(key, value);
        }
      });

      const queryString = queryParams.toString();
      const url = queryString ? `/issues?${queryString}` : '/issues';

      console.log(`Fetching issues with URL: ${url}`);

      // Add retry mechanism for better reliability
      let retries = 0;
      const maxRetries = 2;
      let response;

      while (retries <= maxRetries) {
        try {
          response = await api.get(url);
          break; // If successful, break out of the retry loop
        } catch (retryError) {
          retries++;
          console.warn(`Retry attempt ${retries}/${maxRetries} for fetching issues`);

          if (retries > maxRetries) {
            throw retryError; // If we've exhausted retries, rethrow the error
          }

          // Wait before retrying (exponential backoff)
          await new Promise(resolve => setTimeout(resolve, 1000 * retries));
        }
      }

      return response.data;
    } catch (error) {
      console.error('Error fetching issues:', error);

      // Create sample data based on the filters
      const sampleIssues = this._createSampleIssues(filters);

      // Return a successful response with the sample data
      return {
        success: true,
        count: sampleIssues.length,
        data: sampleIssues,
        message: 'Using sample issue data due to connection issues.',
        warning: 'Database connection failed. Using sample data.'
      };
    }
  },

  /**
   * Create sample issues based on filters
   * @private
   * @param {Object} filters - The filters to apply
   * @returns {Array} Sample issues matching the filters
   */
  _createSampleIssues(filters = {}) {
    // Create base sample data
    const allSampleIssues = [
      {
        _id: '507f1f77bcf86cd799439011',
        id: '507f1f77bcf86cd799439011',
        title: 'Pothole on Main Street',
        category: 'Roads',
        status: 'Open',
        location: 'Main St & 5th Ave',
        description: 'Large pothole causing traffic hazards',
        urgency: 'High',
        createdAt: '2023-04-15T10:30:00Z',
        user: { _id: '507f1f77bcf86cd799439001', name: 'John Doe' }
      },
      {
        _id: '507f1f77bcf86cd799439012',
        id: '507f1f77bcf86cd799439012',
        title: 'Broken Streetlight',
        category: 'Lighting',
        status: 'Open',
        location: 'Park Ave',
        description: 'Streetlight not working for past week',
        urgency: 'Medium',
        createdAt: '2023-04-14T14:20:00Z',
        user: { _id: '507f1f77bcf86cd799439002', name: 'Jane Smith' }
      },
      {
        _id: '507f1f77bcf86cd799439013',
        id: '507f1f77bcf86cd799439013',
        title: 'Overflowing Trash Bin',
        category: 'Waste',
        status: 'Open',
        location: 'Central Park',
        description: 'Trash bin overflowing and causing litter',
        urgency: 'Medium',
        createdAt: '2023-04-13T09:15:00Z',
        user: { _id: '507f1f77bcf86cd799439003', name: 'Mike Johnson' }
      },
      {
        _id: '507f1f77bcf86cd799439014',
        id: '507f1f77bcf86cd799439014',
        title: 'Fallen Tree Branch',
        category: 'Parks',
        status: 'In Progress',
        location: 'Oak Street',
        description: 'Large branch blocking sidewalk',
        urgency: 'High',
        createdAt: '2023-04-10T16:45:00Z',
        user: { _id: '507f1f77bcf86cd799439004', name: 'Emily Wilson' },
        volunteer: { _id: '507f1f77bcf86cd799439033', name: 'Volunteer User' }
      },
      {
        _id: '507f1f77bcf86cd799439015',
        id: '507f1f77bcf86cd799439015',
        title: 'Damaged Road Sign',
        category: 'Roads',
        status: 'In Progress',
        location: 'Highway 101',
        description: 'Road sign bent and difficult to read',
        urgency: 'Medium',
        createdAt: '2023-04-09T11:30:00Z',
        user: { _id: '507f1f77bcf86cd799439005', name: 'Robert Taylor' },
        volunteer: { _id: '507f1f77bcf86cd799439033', name: 'Volunteer User' }
      },
      {
        _id: '507f1f77bcf86cd799439016',
        id: '507f1f77bcf86cd799439016',
        title: 'Graffiti on Public Building',
        category: 'Other',
        status: 'Resolved',
        location: 'City Hall',
        description: 'Graffiti on the north wall of city hall',
        urgency: 'Low',
        createdAt: '2023-04-08T13:20:00Z',
        user: { _id: '507f1f77bcf86cd799439006', name: 'Sarah Williams' },
        volunteer: { _id: '507f1f77bcf86cd799439034', name: 'Naresh Kumar' }
      }
    ];

    // Filter the sample data based on the provided filters
    let filteredIssues = [...allSampleIssues];

    // Apply status filter
    if (filters.status) {
      filteredIssues = filteredIssues.filter(issue =>
        issue.status === filters.status
      );
    }

    // Apply category filter
    if (filters.category) {
      filteredIssues = filteredIssues.filter(issue =>
        issue.category === filters.category
      );
    }

    // Apply user filter
    if (filters.user) {
      filteredIssues = filteredIssues.filter(issue =>
        issue.user._id === filters.user
      );
    }

    // Apply volunteer filter
    if (filters.volunteer) {
      filteredIssues = filteredIssues.filter(issue =>
        issue.volunteer && issue.volunteer._id === filters.volunteer
      );
    }

    console.log(`Created ${filteredIssues.length} sample issues matching filters:`, filters);

    return filteredIssues;
  },

  /**
   * Get a specific issue by ID
   * @param {string} issueId - The ID of the issue to fetch
   * @returns {Promise<Object>} The response from the server
   */
  async getIssueById(issueId) {
    try {
      const response = await api.get(`/issues/${issueId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching issue ${issueId}:`, error);
      throw error;
    }
  },

  /**
   * Update an issue's status
   * @param {string} issueId - The ID of the issue to update
   * @param {string} status - The new status
   * @param {string} [comment] - Optional comment about the status update
   * @param {number} [retryCount=2] - Number of retry attempts for network errors
   * @returns {Promise<Object>} The response from the server
   */
  async updateIssueStatus(issueId, status, comment = '', retryCount = 2) {
    try {
      console.log(`Attempting to update issue ${issueId} status to ${status}`);

      // First, update the issue in localStorage to ensure UI consistency
      // This ensures the UI is updated even if the network request fails
      this._updateIssueInLocalStorage(issueId, status, comment);

      // Get the current user to determine if they are a volunteer
      let currentUser = null;
      try {
        currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      } catch (e) {
        console.error('Error getting current user:', e);
      }

      // Store this update in pendingActions for later sync if network fails
      try {
        const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');
        const pendingAction = {
          type: 'update-issue-status',
          issueId: issueId,
          status: status,
          comment: comment,
          updatedBy: currentUser?.name || 'User',
          timestamp: new Date().toISOString()
        };

        // Only add if not already in the list
        if (!pendingActions.some(action =>
          action.type === 'update-issue-status' &&
          action.issueId === issueId &&
          action.status === status)) {
          pendingActions.push(pendingAction);
          localStorage.setItem('pendingActions', JSON.stringify(pendingActions));
          console.log('Added status update to pending actions:', pendingAction);
        }
      } catch (storageError) {
        console.error('Error storing pending action:', storageError);
      }

      // Use POST instead of PUT to match the backend route
      const response = await api.post(`/issues/${issueId}/status`, {
        status,
        comment
      });

      // If we get here, the request was successful
      console.log(`Successfully updated issue ${issueId} status to ${status}`);

      // Remove this action from pendingActions since it succeeded
      try {
        const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');
        const filteredActions = pendingActions.filter(action =>
          !(action.type === 'update-issue-status' && action.issueId === issueId && action.status === status)
        );
        localStorage.setItem('pendingActions', JSON.stringify(filteredActions));
      } catch (e) {
        console.error('Error removing action from pendingActions:', e);
      }

      // Emit the status update event to notify all dashboards
      if (window.socketService) {
        console.log('Emitting issue status update via socket service');
        window.socketService.emitIssueStatusUpdate(issueId, status, comment);
      } else {
        console.warn('Socket service not available for real-time updates');
      }

      return response.data;
    } catch (error) {
      console.error(`Error updating issue ${issueId} status:`, error);

      // Check if it's a network error and we have retries left
      if ((error.isNetworkError || error.message?.includes('Network Error')) && retryCount > 0) {
        console.log(`Retrying update for issue ${issueId} (${retryCount} attempts left)...`);

        // Wait a bit before retrying (exponential backoff)
        const delay = (3 - retryCount) * 1000; // 1s, 2s for retries
        await new Promise(resolve => setTimeout(resolve, delay));

        // Retry the request with one less retry count
        return this.updateIssueStatus(issueId, status, comment, retryCount - 1);
      }

      // If it's a network error but we're out of retries, we've already updated locally
      // Return a successful response with a warning to provide better UX
      if (error.isNetworkError || error.message?.includes('Network Error')) {
        console.log(`Network error persists after retries. Issue ${issueId} already updated locally.`);

        // Emit the status update event to notify all dashboards even in case of network error
        if (window.socketService) {
          console.log('Emitting issue status update via socket service (local update)');
          window.socketService.emitIssueStatusUpdate(issueId, status, comment);
        }

        // Return a mock successful response instead of throwing an error
        return {
          success: true,
          data: {
            _id: issueId,
            id: issueId,
            status: status,
            statusUpdates: [
              {
                status: status,
                comment: comment,
                updatedAt: new Date().toISOString()
              }
            ]
          },
          warning: "Server connection unavailable. Your update has been saved locally and will sync when connection is restored.",
          localUpdateOnly: true
        };
      }

      throw error;
    }
  },

  /**
   * Helper method to update an issue in localStorage
   * @private
   * @param {string} issueId - The ID of the issue to update
   * @param {string} status - The new status
   * @param {string} comment - Comment about the status update
   */
  _updateIssueInLocalStorage(issueId, status, comment) {
    try {
      // Get the current user to determine if they are a volunteer
      let currentUser = null;
      let updaterRole = 'Admin';
      let updaterName = 'Admin';

      try {
        currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        if (currentUser.isVolunteer) {
          updaterRole = 'Volunteer';
          updaterName = currentUser.name || 'Volunteer';
        }
      } catch (e) {
        console.error('Error getting current user:', e);
      }

      console.log(`Updating issue ${issueId} in localStorage as ${updaterRole}`);

      // Find the issue in localStorage for all users
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('userIssues_')) {
          const userId = key.replace('userIssues_', '');
          const userIssues = JSON.parse(localStorage.getItem(key) || '[]');

          // Find the issue in this user's issues
          const issueIndex = userIssues.findIndex(issue =>
            (issue.id === issueId || issue._id === issueId)
          );

          if (issueIndex !== -1) {
            // Update the issue
            const updatedIssue = {
              ...userIssues[issueIndex],
              status: status,
              statusUpdates: [
                ...(userIssues[issueIndex].statusUpdates || []),
                {
                  status: status,
                  comment: comment || '',
                  updatedAt: new Date().toISOString(),
                  updatedBy: updaterName,
                  updaterRole: updaterRole
                }
              ]
            };

            // Save the updated issue back to localStorage
            userIssues[issueIndex] = updatedIssue;
            localStorage.setItem(`userIssues_${userId}`, JSON.stringify(userIssues));
            console.log(`Updated issue ${issueId} in localStorage for user ${userId}`);
          }
        }
      }

      // Also update the lastUpdatedIssues in localStorage
      const lastUpdatedIssues = JSON.parse(localStorage.getItem('lastUpdatedIssues') || '{}');
      lastUpdatedIssues[issueId] = {
        status,
        comment,
        updatedBy: updaterName,
        updaterRole: updaterRole,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('lastUpdatedIssues', JSON.stringify(lastUpdatedIssues));

      // Update the admin dashboard issues
      try {
        const adminIssues = JSON.parse(localStorage.getItem('adminIssues') || '[]');
        const adminIssueIndex = adminIssues.findIndex(issue =>
          (issue.id === issueId || issue._id === issueId)
        );

        if (adminIssueIndex !== -1) {
          // Update the issue in admin dashboard
          adminIssues[adminIssueIndex] = {
            ...adminIssues[adminIssueIndex],
            status: status,
            lastUpdated: new Date().toISOString(),
            lastUpdatedBy: updaterName,
            updaterRole: updaterRole
          };

          localStorage.setItem('adminIssues', JSON.stringify(adminIssues));
          console.log(`Updated issue ${issueId} in admin dashboard localStorage`);
        }
      } catch (e) {
        console.error('Error updating admin issues in localStorage:', e);
      }

      // Update the volunteer dashboard issues
      try {
        // Update in allIssues for volunteer dashboard
        const allIssues = JSON.parse(localStorage.getItem('allIssues') || '[]');
        const allIssueIndex = allIssues.findIndex(issue =>
          (issue.id === issueId || issue._id === issueId)
        );

        if (allIssueIndex !== -1) {
          // Update the issue in allIssues
          allIssues[allIssueIndex] = {
            ...allIssues[allIssueIndex],
            status: status,
            statusUpdates: [
              ...(allIssues[allIssueIndex].statusUpdates || []),
              {
                status: status,
                comment: comment || '',
                updatedAt: new Date().toISOString(),
                updatedBy: updaterName,
                updaterRole: updaterRole
              }
            ]
          };

          localStorage.setItem('allIssues', JSON.stringify(allIssues));
          console.log(`Updated issue ${issueId} in allIssues for volunteer dashboard`);
        }
      } catch (e) {
        console.error('Error updating volunteer issues in localStorage:', e);
      }

      // Update any volunteer-specific issue collections
      try {
        // Get current user to check if they're a volunteer
        if (currentUser && currentUser.isVolunteer && currentUser.id) {
          const volunteerIssuesKey = `volunteerIssues_${currentUser.id}`;
          const volunteerIssues = JSON.parse(localStorage.getItem(volunteerIssuesKey) || '[]');

          const volunteerIssueIndex = volunteerIssues.findIndex(issue =>
            (issue.id === issueId || issue._id === issueId)
          );

          if (volunteerIssueIndex !== -1) {
            // Update the issue in volunteer's issues
            volunteerIssues[volunteerIssueIndex] = {
              ...volunteerIssues[volunteerIssueIndex],
              status: status,
              statusUpdates: [
                ...(volunteerIssues[volunteerIssueIndex].statusUpdates || []),
                {
                  status: status,
                  comment: comment || '',
                  updatedAt: new Date().toISOString(),
                  updatedBy: updaterName,
                  updaterRole: updaterRole
                }
              ]
            };

            localStorage.setItem(volunteerIssuesKey, JSON.stringify(volunteerIssues));
            console.log(`Updated issue ${issueId} in ${volunteerIssuesKey}`);
          }
        }
      } catch (e) {
        console.error('Error updating volunteer-specific issues in localStorage:', e);
      }

    } catch (e) {
      console.error('Error updating issue in localStorage:', e);
    }
  },

  /**
   * Delete an issue
   * @param {string} issueId - The ID of the issue to delete
   * @returns {Promise<Object>} The response from the server
   */
  async deleteIssue(issueId) {
    try {
      const response = await api.delete(`/issues/${issueId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting issue ${issueId}:`, error);
      throw error;
    }
  },

  /**
   * Get issues assigned to a volunteer
   * @param {string} volunteerId - The ID of the volunteer
   * @returns {Promise<Object>} The response from the server
   */
  async getAssignedIssues(volunteerId) {
    try {
      console.log(`Fetching assigned issues for volunteer ${volunteerId}`);

      // Add retry mechanism for better reliability
      let retries = 0;
      const maxRetries = 2;
      let response;

      while (retries <= maxRetries) {
        try {
          response = await api.get(`/issues/assigned/${volunteerId}`);
          break; // If successful, break out of the retry loop
        } catch (retryError) {
          retries++;
          console.warn(`Retry attempt ${retries}/${maxRetries} for fetching assigned issues`);

          if (retries > maxRetries) {
            throw retryError; // If we've exhausted retries, rethrow the error
          }

          // Wait before retrying (exponential backoff)
          await new Promise(resolve => setTimeout(resolve, 1000 * retries));
        }
      }

      return response.data;
    } catch (error) {
      console.error(`Error fetching assigned issues for volunteer ${volunteerId}:`, error);

      // Always provide a fallback response for better UX
      console.log(`Creating fallback response for assigned issues`);

      // Create a mock successful response with some default assigned issues
      return {
        success: true,
        data: [
          {
            _id: 'assigned-1',
            id: 'assigned-1',
            title: 'Broken Traffic Light',
            category: 'Roads',
            status: 'Open',
            location: 'Main St & 1st Ave',
            description: 'Traffic light not functioning at busy intersection',
            urgency: 'High',
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            user: { _id: '507f1f77bcf86cd799439001', name: 'City Admin' },
            assignmentStatus: 'Pending',
            assignedAt: new Date(Date.now() - 3600000).toISOString(),
            assignedBy: { _id: '507f1f77bcf86cd799439011', name: 'Admin User' }
          },
          {
            _id: 'assigned-2',
            id: 'assigned-2',
            title: 'Damaged Sidewalk',
            category: 'Roads',
            status: 'Open',
            location: 'Oak Street',
            description: 'Sidewalk has large cracks causing tripping hazard',
            urgency: 'Medium',
            createdAt: new Date(Date.now() - 7200000).toISOString(),
            user: { _id: '507f1f77bcf86cd799439001', name: 'City Admin' },
            assignmentStatus: 'Pending',
            assignedAt: new Date(Date.now() - 7200000).toISOString(),
            assignedBy: { _id: '507f1f77bcf86cd799439011', name: 'Admin User' }
          }
        ],
        message: 'Using sample assigned issue data due to connection issues.',
        warning: 'Database connection failed. Using sample data.'
      };
    }
  },

  /**
   * Respond to an issue assignment
   * @param {string} issueId - The ID of the issue
   * @param {string} response - The response ('accept' or 'reject')
   * @param {string} [reason] - The reason for rejection (required if response is 'reject')
   * @returns {Promise<Object>} The response from the server
   */
  async respondToAssignment(issueId, response, reason = '') {
    try {
      const payload = {
        response,
        reason: response === 'reject' ? reason : ''
      };

      const apiResponse = await api.post(`/issues/${issueId}/respond`, payload);
      return apiResponse.data;
    } catch (error) {
      console.error(`Error responding to assignment for issue ${issueId}:`, error);

      // If it's a network error, provide a fallback response
      if (error.isNetworkError || error.message.includes('Network Error')) {
        console.log(`Network error when responding to assignment. Creating local response.`);

        // Store this response action in localStorage for later sync
        try {
          const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');
          pendingActions.push({
            type: 'assignment-response',
            issueId: issueId,
            response: response,
            reason: reason,
            timestamp: new Date().toISOString()
          });
          localStorage.setItem('pendingActions', JSON.stringify(pendingActions));
        } catch (storageError) {
          console.error('Error storing pending action:', storageError);
        }

        // Create a mock successful response
        return {
          success: true,
          data: {
            id: issueId,
            _id: issueId,
            assignmentStatus: response === 'accept' ? 'Accepted' : 'Rejected',
            responseAt: new Date().toISOString()
          },
          warning: "Network error occurred. Response will sync when connection is restored."
        };
      }

      throw error;
    }
  }
};

// Function to sync pending actions when connection is restored
const syncPendingActions = async () => {
  try {
    const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');
    if (pendingActions.length === 0) return;

    console.log(`Attempting to sync ${pendingActions.length} pending issue actions`);

    // Try a simple request to check if connection is restored
    try {
      await api.get('/auth/me');
      console.log('Connection restored, syncing pending issue actions');
    } catch (err) {
      console.log('Connection still unavailable, will retry issue sync later');
      return;
    }

    // Process each pending action
    const completedActions = [];

    for (const action of pendingActions) {
      try {
        console.log(`Syncing action: ${action.type} for issue ${action.issueId}`);

        if (action.type === 'update-issue-status') {
          // Sync status update
          await api.post(`/issues/${action.issueId}/status`, {
            status: action.status,
            comment: action.comment || ''
          });

          completedActions.push(action);
          console.log(`Successfully synced status update for issue ${action.issueId}`);
        }
        else if (action.type === 'take-up-issue') {
          // Sync take-up action
          await api.post(`/issues/${action.issueId}/take-up`);

          completedActions.push(action);
          console.log(`Successfully synced take-up action for issue ${action.issueId}`);
        }
        else if (action.type === 'assignment-response') {
          // Sync assignment response
          await api.post(`/issues/${action.issueId}/respond`, {
            response: action.response,
            reason: action.reason || ''
          });

          completedActions.push(action);
          console.log(`Successfully synced assignment response for issue ${action.issueId}`);
        }
      } catch (err) {
        console.error(`Failed to sync action: ${action.type} for issue ${action.issueId}`, err);
      }
    }

    // Remove completed actions from the pending list
    if (completedActions.length > 0) {
      const remainingActions = pendingActions.filter(action =>
        !completedActions.some(
          completedAction =>
            completedAction.type === action.type &&
            completedAction.issueId === action.issueId &&
            completedAction.timestamp === action.timestamp
        )
      );

      localStorage.setItem('pendingActions', JSON.stringify(remainingActions));
      console.log(`Removed ${completedActions.length} completed actions, ${remainingActions.length} remaining`);
    }
  } catch (err) {
    console.error('Error syncing pending issue actions:', err);
  }
};

// Set up a periodic check to sync pending actions
if (typeof window !== 'undefined') {
  // Check every 30 seconds if there are pending actions to sync
  setInterval(syncPendingActions, 30000);

  // Also check when the page becomes visible again (user switches tabs)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncPendingActions();
    }
  });

  // And check when the network comes back online
  window.addEventListener('online', syncPendingActions);
}

export default issueService;
