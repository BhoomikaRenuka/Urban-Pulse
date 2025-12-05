// Socket service implementation
// This service handles real-time communication using socket.io

import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.listeners = {};
    console.log('Socket service initialized');
  }

  connect() {
    if (this.socket) {
      return;
    }

    console.log('Connecting to socket server...');

    // In a real implementation, this would connect to the actual server
    // For now, we'll use a simulated connection
    try {
      // Simulate socket connection
      setTimeout(() => {
        this.isConnected = true;
        console.log('Socket connected (simulated)');

        // Trigger a connection event
        if (this.listeners['connect']) {
          this.listeners['connect'].forEach(callback => callback());
        }

        // Don't set up demo notifications automatically
        // This was causing issues with admin login redirection
      }, 500);

      // Set up reconnection logic
      window.addEventListener('online', () => {
        console.log('Network connection restored, reconnecting socket...');
        this.reconnect();
      });

      // Also check when the page becomes visible again (user switches tabs)
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && navigator.onLine) {
          console.log('Page visible again, checking socket connection...');
          this.reconnect();
        }
      });
    } catch (error) {
      console.error('Socket connection error:', error);
      this.isConnected = false;
    }
  }

  // Reconnect to the socket server
  reconnect() {
    if (this.isConnected) {
      console.log('Socket already connected, no need to reconnect');
      return;
    }

    console.log('Reconnecting to socket server...');

    // Simulate reconnection
    setTimeout(() => {
      this.isConnected = true;
      console.log('Socket reconnected (simulated)');

      // Trigger a reconnect event
      if (this.listeners['reconnect']) {
        this.listeners['reconnect'].forEach(callback => callback());
      }

      // Rejoin all previously joined rooms
      this.rejoinRooms();
    }, 500);
  }

  // Rejoin all previously joined rooms
  rejoinRooms() {
    try {
      // Rejoin issue rooms
      if (this._joinedIssueRooms && this._joinedIssueRooms.size > 0) {
        console.log(`Rejoining ${this._joinedIssueRooms.size} issue rooms`);
        this._joinedIssueRooms.forEach(issueId => {
          console.log(`Rejoining issue room: ${issueId}`);
          // In a real implementation, this would emit a 'join-issue' event to the server
          // this.socket.emit('join-issue', issueId);
        });
      }

      // Get current user ID
      let currentUserId = null;
      try {
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        currentUserId = userData.id;

        if (currentUserId) {
          console.log(`Rejoining user room: ${currentUserId}`);
          // In a real implementation, this would emit a 'join-user' event to the server
          // this.socket.emit('join-user', currentUserId);
        }
      } catch (e) {
        console.error('Error getting current user ID:', e);
      }
    } catch (e) {
      console.error('Error rejoining rooms:', e);
    }
  }

  // Set up demo interest notifications for testing
  setupDemoInterestNotifications() {
    // This method is now disabled to prevent issues with admin login
    console.log('Demo interest notifications are disabled');
    return;

    /* Original implementation commented out
    // Only in development mode and if we have a current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser || !currentUser.id) return;

    // Check if the user has any resources
    const mockItems = JSON.parse(localStorage.getItem('mockItems') || '[]');
    const userItems = mockItems.filter(item => item.ownerId === currentUser.id);

    if (userItems.length > 0) {
      console.log('Setting up demo interest notifications for user resources');

      // Clear any existing interval
      if (this.demoInterestInterval) {
        clearInterval(this.demoInterestInterval);
      }

      // Set up a timer to occasionally send interest notifications
      this.demoInterestInterval = setInterval(() => {
        // 10% chance of triggering a notification
        if (Math.random() < 0.1) {
          const randomItem = userItems[Math.floor(Math.random() * userItems.length)];
          const demoUsers = [
            { id: 'demo1', name: 'Alex Johnson' },
            { id: 'demo2', name: 'Sam Taylor' },
            { id: 'demo3', name: 'Jordan Smith' }
          ];
          const randomUser = demoUsers[Math.floor(Math.random() * demoUsers.length)];

          console.log(`Generating demo interest notification for ${randomItem.title}`);

          // Emit interest notification
          this.emitResourceInterest(
            randomItem.id,
            randomUser.name,
            {
              userId: randomUser.id,
              userName: randomUser.name,
              resourceId: randomItem.id,
              resourceTitle: randomItem.title,
              ownerId: currentUser.id,
              timestamp: new Date(),
              message: `I'm interested in your ${randomItem.title}. Is it still available?`
            }
          );
        }
      }, 60000); // Check every minute
    }
    */
  }

  // Join a neighborhood room
  joinNeighborhood(neighborhood) {
    console.log(`Join neighborhood: ${neighborhood} (placeholder)`);
  }

  // Join a green space room
  joinGreenSpace(spaceId) {
    console.log(`Join green space: ${spaceId} (placeholder)`);
  }

  // Join an issue room to receive updates about a specific issue
  joinIssueRoom(issueId) {
    console.log(`Join issue room: ${issueId} (placeholder)`);

    // In a real implementation, this would emit a 'join-issue' event to the server
    // this.socket.emit('join-issue', issueId);

    // Store the issue ID in a Set to track which issues have been joined
    if (!this._joinedIssueRooms) {
      this._joinedIssueRooms = new Set();
    }

    // Check if this issue belongs to the current user
    let issueUserId = null;
    let currentUserId = null;
    let issueDetails = null;

    try {
      // Get the current user ID
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      currentUserId = userData.id;

      // Find which user this issue belongs to
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('userIssues_')) {
          const userId = key.replace('userIssues_', '');
          const userIssues = JSON.parse(localStorage.getItem(key) || '[]');

          // Find the issue in this user's issues
          const issue = userIssues.find(issue =>
            (issue.id === issueId || issue._id === issueId)
          );

          if (issue) {
            issueDetails = issue;
            issueUserId = userId;
            break;
          }
        }
      }
    } catch (e) {
      console.error('Error checking issue ownership:', e);
    }

    // IMPORTANT: Only join the issue room if:
    // 1. We're in the admin dashboard, OR
    // 2. The current user is the one who reported the issue
    const isAdminDashboard = window.location.pathname.includes('/admin');

    // Check if the current user should join this issue room
    const shouldJoinRoom = isAdminDashboard || (issueUserId && currentUserId && issueUserId === currentUserId);

    if (!shouldJoinRoom) {
      console.log(`Not joining issue room for issue: ${issueId} because current user (${currentUserId}) is not the owner (${issueUserId})`);
      return; // Exit early if the user shouldn't join this room
    }

    // Only proceed if this is the first time joining this issue room
    if (!this._joinedIssueRooms.has(issueId)) {
      this._joinedIssueRooms.add(issueId);
      console.log(`Joined issue room for issue: ${issueId}, user: ${issueUserId}`);

      // We've disabled the automatic status update simulation to prevent
      // issues from automatically changing status without admin action
      console.log(`Issue room joined for issue: ${issueId}. Waiting for admin updates.`);
    }
  }

  // Helper method to get the last updated issues from localStorage
  _getLastUpdatedIssues() {
    try {
      return JSON.parse(localStorage.getItem('lastUpdatedIssues') || '{}');
    } catch (e) {
      console.error('Error parsing lastUpdatedIssues from localStorage:', e);
      return {};
    }
  }

  // Join the user's personal room to receive updates about their issues
  joinUserRoom(userId) {
    console.log(`Join user room: ${userId} (placeholder)`);

    // In a real implementation, this would emit a 'join-user' event to the server
    // this.socket.emit('join-user', userId);
  }

  // Join a resource room to receive updates about a specific resource
  joinResourceRoom(resourceId) {
    console.log(`Join resource room: ${resourceId} (placeholder)`);

    // In a real implementation, this would emit a 'join-resource' event to the server
    // this.socket.emit('join-resource', resourceId);
  }

  // Send a chat message
  sendMessage(room, message, user) {
    console.log(`Send message to ${room}: ${message} (placeholder)`);

    // Simulate receiving the message back
    setTimeout(() => {
      if (this.listeners['new-message']) {
        this.listeners['new-message'].forEach(callback => callback({
          message,
          user,
          timestamp: new Date()
        }));
      }

      // Simulate a response from another user after a delay
      if (room.includes('green-space')) {
        const spaceId = room.split('-')[2];

        // Only respond to certain messages
        if (message.toLowerCase().includes('hello') ||
            message.toLowerCase().includes('hi') ||
            message.toLowerCase().includes('hey')) {
          setTimeout(() => {
            if (this.listeners['new-message']) {
              this.listeners['new-message'].forEach(callback => callback({
                message: `Hi there! Welcome to our green space community chat. How can I help you today?`,
                user: {
                  id: 'park-ranger',
                  name: 'Park Ranger',
                  isAdmin: true
                },
                timestamp: new Date()
              }));
            }
          }, 1500);
        } else if (message.toLowerCase().includes('event') ||
                  message.toLowerCase().includes('activity') ||
                  message.toLowerCase().includes('happening')) {
          setTimeout(() => {
            if (this.listeners['new-message']) {
              this.listeners['new-message'].forEach(callback => callback({
                message: `We have several events planned this month! Check the events tab for more details.`,
                user: {
                  id: 'community-manager',
                  name: 'Community Manager',
                  isAdmin: false
                },
                timestamp: new Date()
              }));
            }
          }, 2000);
        } else if (message.toLowerCase().includes('volunteer') ||
                  message.toLowerCase().includes('help') ||
                  message.toLowerCase().includes('join')) {
          setTimeout(() => {
            if (this.listeners['new-message']) {
              this.listeners['new-message'].forEach(callback => callback({
                message: `We're always looking for volunteers! Please sign up for our next community event.`,
                user: {
                  id: 'volunteer-coordinator',
                  name: 'Volunteer Coordinator',
                  isAdmin: false
                },
                timestamp: new Date()
              }));
            }
          }, 1800);
        }
      }
    }, 300);
  }

  // Emit an issue status update
  emitIssueStatusUpdate(issueId, status, comment) {
    console.log(`Emit issue status update for ${issueId}: ${status} (placeholder)`);

    // Check if we're online
    const isOnline = navigator.onLine;
    if (!isOnline) {
      console.warn('Network is offline, storing update for later sync');

      // Store the update in pendingActions for later sync
      try {
        const pendingActions = JSON.parse(localStorage.getItem('pendingActions') || '[]');

        // Get current user info
        let currentUser = null;
        try {
          currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        } catch (e) {
          console.error('Error getting current user:', e);
        }

        // Add to pending actions if not already there
        const pendingAction = {
          type: 'update-issue-status',
          issueId: issueId,
          status: status,
          comment: comment || '',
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
    }

    // In a real implementation, this would emit an 'issue-status-update' event to the server
    // this.socket.emit('issue-status-update', { issueId, status, comment });

    // Store the updated status in localStorage to prevent automatic updates from overriding it
    try {
      const lastUpdatedIssues = JSON.parse(localStorage.getItem('lastUpdatedIssues') || '{}');
      lastUpdatedIssues[issueId] = {
        status,
        comment,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('lastUpdatedIssues', JSON.stringify(lastUpdatedIssues));
    } catch (e) {
      console.error('Error storing lastUpdatedIssues in localStorage:', e);
    }

    // Update the issue in all localStorage collections to ensure consistency
    this._updateIssueInAllLocalStorage(issueId, status, comment);
  }

  // Helper method to update an issue in all localStorage collections
  _updateIssueInAllLocalStorage(issueId, status, comment) {
    try {
      // Get current user info
      let currentUser = null;
      try {
        currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      } catch (e) {
        console.error('Error getting current user:', e);
      }

      // Update in all userIssues collections
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('userIssues_')) {
          try {
            const userIssues = JSON.parse(localStorage.getItem(key) || '[]');
            let updated = false;

            // Find and update the issue
            const updatedIssues = userIssues.map(issue => {
              if ((issue.id === issueId || issue._id === issueId)) {
                updated = true;
                return {
                  ...issue,
                  status: status,
                  statusUpdates: [
                    ...(issue.statusUpdates || []),
                    {
                      status: status,
                      comment: comment || '',
                      updatedAt: new Date().toISOString(),
                      updatedBy: currentUser?._id || 'unknown'
                    }
                  ]
                };
              }
              return issue;
            });

            if (updated) {
              localStorage.setItem(key, JSON.stringify(updatedIssues));
              console.log(`Updated issue ${issueId} in ${key}`);
            }
          } catch (e) {
            console.error(`Error updating issue in ${key}:`, e);
          }
        }
      }

      // Also update in allIssues if it exists
      try {
        const allIssues = JSON.parse(localStorage.getItem('allIssues') || '[]');
        let updated = false;

        const updatedAllIssues = allIssues.map(issue => {
          if ((issue.id === issueId || issue._id === issueId)) {
            updated = true;
            return {
              ...issue,
              status: status,
              statusUpdates: [
                ...(issue.statusUpdates || []),
                {
                  status: status,
                  comment: comment || '',
                  updatedAt: new Date().toISOString(),
                  updatedBy: currentUser?._id || 'unknown'
                }
              ]
            };
          }
          return issue;
        });

        if (updated) {
          localStorage.setItem('allIssues', JSON.stringify(updatedAllIssues));
          console.log(`Updated issue ${issueId} in allIssues`);
        }
      } catch (e) {
        console.error('Error updating issue in allIssues:', e);
      }
    } catch (e) {
      console.error('Error updating issue in localStorage:', e);
    }
  }

  // Simulate receiving an issue update from the server
  simulateIssueUpdate(issueId, status, comment) {
    // Check if this issue has been manually updated
    const lastUpdatedIssues = this._getLastUpdatedIssues();
    if (lastUpdatedIssues[issueId]) {
      // If it has been manually updated, use the stored status instead
      status = lastUpdatedIssues[issueId].status;
      comment = lastUpdatedIssues[issueId].comment || comment;
    }

    // Get the issue details to include the user ID
    let issueDetails = null;
    let issueUserId = null;
    try {
      // Try to get the issue from localStorage
      const allUserIssues = {};

      // Get all keys from localStorage that start with 'userIssues_'
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('userIssues_')) {
          const userId = key.replace('userIssues_', '');
          const userIssues = JSON.parse(localStorage.getItem(key) || '[]');

          // Find the issue in this user's issues
          const issue = userIssues.find(issue =>
            (issue.id === issueId || issue._id === issueId)
          );

          if (issue) {
            issueDetails = {
              ...issue,
              userId: userId // Add the user ID to the issue details
            };
            issueUserId = userId;

            // Update the issue in localStorage with the new status
            const updatedIssue = {
              ...issue,
              status: status,
              statusUpdates: [
                ...(issue.statusUpdates || []),
                {
                  status: status,
                  comment: comment || '',
                  updatedAt: new Date().toISOString(),
                  updatedBy: 'Admin'
                }
              ]
            };

            // Save the updated issue back to localStorage
            const updatedUserIssues = userIssues.map(i =>
              (i.id === issueId || i._id === issueId) ? updatedIssue : i
            );
            localStorage.setItem(`userIssues_${userId}`, JSON.stringify(updatedUserIssues));
            console.log(`Updated issue ${issueId} in localStorage for user ${userId} during simulation`);

            break;
          }
        }
      }
    } catch (e) {
      console.error('Error getting issue details from localStorage:', e);
    }

    // Get the current user ID
    let currentUserId = null;
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      currentUserId = userData.id;
    } catch (e) {
      console.error('Error getting current user ID:', e);
    }

    console.log('Simulated issue update details:', {
      issueId,
      issueUserId,
      currentUserId,
      issueDetails
    });

    // The filtering will now happen in the 'on' method, so we just emit the event
    // with the correct user ID attached
    if (this.listeners['issue-update']) {
      console.log('Simulating issue update for issue:', issueId, 'owned by user:', issueUserId);

      // Create the update data with explicit user ID and role-specific messages
      const updateData = {
        issueId,
        status,
        comment,
        // Add role-specific messages based on status - exactly matching the required format
        commentForUser: status === 'Resolved'
          ? `Admin has resolved the issue`
          : `Admin has updated the issue to ${status}`,
        commentForAdmin: `You have updated the issue to ${status}`,
        commentForVolunteer: status === 'Resolved'
          ? `Admin has resolved the issue`
          : `Admin has updated the issue to ${status}`,
        title: issueDetails?.title || 'Unknown Issue',
        userId: issueUserId, // Use the specific user ID we found
        user: issueUserId,   // Also set the user field to the user ID
        // Include volunteer ID if available
        volunteerId: issueDetails?.volunteer?._id || issueDetails?.volunteer?.id || null,
        updatedBy: {
          id: 'admin-1',
          name: 'Admin User',
          isAdmin: true
        },
        timestamp: new Date()
      };

      // Log the update data for debugging
      console.log('Simulated issue update data:', updateData);

      // Emit the event to all listeners
      // The filtering will happen in the 'on' method
      this.listeners['issue-update'].forEach(callback => callback(updateData));
    }
    return true;
  }

  // Emit a resource status update
  emitResourceStatusUpdate(resourceId, status) {
    console.log(`Emit resource status update for ${resourceId}: ${status} (placeholder)`);

    // In a real implementation, this would emit a 'resource-status-update' event to the server
    // this.socket.emit('resource-status-update', { resourceId, status });

    // For demo purposes, simulate receiving the update back
    setTimeout(() => {
      if (this.listeners['resource-status-update']) {
        this.listeners['resource-status-update'].forEach(callback => callback({
          resourceId,
          status,
          updatedBy: {
            id: 'user-1',
            name: 'Current User'
          },
          timestamp: new Date()
        }));
      }
    }, 300);

    return true;
  }

  // Emit a resource message
  emitResourceMessage(resourceId, content, isOwner) {
    console.log(`Emit resource message for ${resourceId}: ${content} (placeholder)`);

    // In a real implementation, this would emit a 'resource-message' event to the server
    // this.socket.emit('resource-message', { resourceId, content });

    // For demo purposes, simulate receiving the message back
    setTimeout(() => {
      if (this.listeners['resource-message']) {
        this.listeners['resource-message'].forEach(callback => callback({
          resourceId,
          message: {
            id: Date.now().toString(),
            content,
            userName: 'Current User',
            createdAt: new Date(),
            isOwner: isOwner || false
          }
        }));
      }
    }, 300);

    return true;
  }

  // Emit a resource interest notification
  emitResourceInterest(resourceId, userName, interestData = null) {
    console.log(`Emit resource interest for ${resourceId} from ${userName} (placeholder)`);

    // In a real implementation, this would emit a 'resource-interest' event to the server
    // this.socket.emit('resource-interest', { resourceId, userName, ...interestData });

    // For demo purposes, simulate receiving the interest notification
    setTimeout(() => {
      if (this.listeners['resource-interest']) {
        this.listeners['resource-interest'].forEach(callback => callback({
          resourceId,
          userName,
          timestamp: new Date(),
          ...(interestData || {})
        }));
      }
    }, 300);

    return true;
  }

  // Emit a new resource notification
  emitNewResource(resourceId, title, category, ownerName) {
    console.log(`Emit new resource notification for ${resourceId}: ${title} (placeholder)`);

    // In a real implementation, this would emit a 'new-resource' event to the server
    // this.socket.emit('new-resource', { resourceId, title, category, ownerName });

    // For demo purposes, simulate receiving the notification
    setTimeout(() => {
      if (this.listeners['new-resource']) {
        this.listeners['new-resource'].forEach(callback => callback({
          resourceId,
          title,
          category,
          ownerName,
          timestamp: new Date()
        }));
      }
    }, 300);

    return true;
  }

  // Emit a new issue notification
  emitNewIssue(issue) {
    console.log(`Emit new issue notification for ${issue._id || issue.id}: ${issue.title} (placeholder)`);

    // In a real implementation, this would emit a 'new-issue' event to the server
    // this.socket.emit('new-issue', issue);

    // Get the current user
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    } catch (e) {
      console.error('Error getting current user:', e);
    }

    // Store the issue in localStorage for all interfaces
    this._storeNewIssueInLocalStorage(issue, currentUser);

    // For demo purposes, simulate receiving the notification
    setTimeout(() => {
      // Notify admin dashboard
      if (this.listeners['new-issue']) {
        console.log('Emitting new issue to all listeners');
        this.listeners['new-issue'].forEach(callback => callback({
          ...issue,
          timestamp: new Date(),
          // Add the user who reported the issue
          user: issue.user || currentUser || { id: 'unknown', name: 'Unknown User' }
        }));
      }

      // Also emit as an issue update for dashboards that listen for updates
      if (this.listeners['issue-update']) {
        console.log('Emitting new issue as an update');
        this.listeners['issue-update'].forEach(callback => callback({
          issueId: issue._id || issue.id,
          status: issue.status || 'Open',
          title: issue.title,
          description: issue.description,
          category: issue.category,
          location: issue.location,
          // Add role-specific messages
          commentForUser: 'Your issue has been successfully reported',
          commentForAdmin: `New issue reported: ${issue.title}`,
          commentForVolunteer: `New issue available: ${issue.title}`,
          // Add user information
          userId: currentUser?.id || 'unknown',
          user: currentUser?.id || 'unknown',
          // Add metadata
          action: 'new-issue',
          timestamp: new Date(),
          updatedBy: {
            id: currentUser?.id || 'unknown',
            name: currentUser?.name || 'Unknown User',
            isAdmin: false
          }
        }));
      }
    }, 300);

    return true;
  }

  // Helper method to store a new issue in localStorage for all interfaces
  _storeNewIssueInLocalStorage(issue, currentUser) {
    try {
      // Ensure we have a valid issue object
      if (!issue || (!issue._id && !issue.id)) {
        console.error('Invalid issue object:', issue);
        return;
      }

      const issueId = issue._id || issue.id;
      console.log(`Storing issue ${issueId} in localStorage for all interfaces`);

      // 1. Store in allIssues for admin dashboard
      try {
        const allIssues = JSON.parse(localStorage.getItem('allIssues') || '[]');

        // Add the issue if it doesn't already exist
        if (!allIssues.some(i => (i._id === issueId || i.id === issueId))) {
          allIssues.push({
            ...issue,
            user: issue.user || currentUser || { id: 'unknown', name: 'Unknown User' }
          });
          localStorage.setItem('allIssues', JSON.stringify(allIssues));
          console.log(`Added issue ${issueId} to allIssues for admin dashboard`);
        }
      } catch (e) {
        console.error('Error storing issue in allIssues:', e);
      }

      // 2. Store in adminIssues for admin dashboard
      try {
        const adminIssues = JSON.parse(localStorage.getItem('adminIssues') || '[]');

        // Add the issue if it doesn't already exist
        if (!adminIssues.some(i => (i._id === issueId || i.id === issueId))) {
          adminIssues.push({
            ...issue,
            user: issue.user || currentUser || { id: 'unknown', name: 'Unknown User' }
          });
          localStorage.setItem('adminIssues', JSON.stringify(adminIssues));
          console.log(`Added issue ${issueId} to adminIssues for admin dashboard`);
        }
      } catch (e) {
        console.error('Error storing issue in adminIssues:', e);
      }

      // 3. Store open issues for volunteer dashboard
      if (issue.status === 'Open' || !issue.status) {
        try {
          const openIssues = JSON.parse(localStorage.getItem('openIssues') || '[]');

          // Add the issue if it doesn't already exist
          if (!openIssues.some(i => (i._id === issueId || i.id === issueId))) {
            openIssues.push({
              ...issue,
              status: 'Open', // Ensure status is set to Open
              user: issue.user || currentUser || { id: 'unknown', name: 'Unknown User' }
            });
            localStorage.setItem('openIssues', JSON.stringify(openIssues));
            console.log(`Added issue ${issueId} to openIssues for volunteer dashboard`);
          }
        } catch (e) {
          console.error('Error storing issue in openIssues:', e);
        }
      }

      // 4. Store in user's issues if the current user is the one who reported it
      if (currentUser && currentUser.id && issue.user &&
          (issue.user.id === currentUser.id || issue.user._id === currentUser.id)) {
        try {
          const userIssuesKey = `userIssues_${currentUser.id}`;
          const userIssues = JSON.parse(localStorage.getItem(userIssuesKey) || '[]');

          // Add the issue if it doesn't already exist
          if (!userIssues.some(i => (i._id === issueId || i.id === issueId))) {
            userIssues.push({
              ...issue,
              user: currentUser
            });
            localStorage.setItem(userIssuesKey, JSON.stringify(userIssues));
            console.log(`Added issue ${issueId} to ${userIssuesKey} for user dashboard`);
          }
        } catch (e) {
          console.error(`Error storing issue in user issues:`, e);
        }
      }
    } catch (e) {
      console.error('Error in _storeNewIssueInLocalStorage:', e);
    }
  }

  // Simulate receiving an issue update from the server
  simulateIssueUpdate(issueId, status, comment) {
    // Check if this issue has been manually updated
    const lastUpdatedIssues = this._getLastUpdatedIssues();
    if (lastUpdatedIssues[issueId]) {
      // If it has been manually updated, use the stored status instead
      status = lastUpdatedIssues[issueId].status;
      comment = lastUpdatedIssues[issueId].comment || comment;
    }

    // Get the issue details to include the user ID
    let issueDetails = null;
    let issueUserId = null;
    try {
      // Try to get the issue from localStorage
      const allUserIssues = {};

      // Get all keys from localStorage that start with 'userIssues_'
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('userIssues_')) {
          const userId = key.replace('userIssues_', '');
          const userIssues = JSON.parse(localStorage.getItem(key) || '[]');

          // Find the issue in this user's issues
          const issue = userIssues.find(issue =>
            (issue.id === issueId || issue._id === issueId)
          );

          if (issue) {
            issueDetails = {
              ...issue,
              userId: userId // Add the user ID to the issue details
            };
            issueUserId = userId;

            // Update the issue in localStorage with the new status
            const updatedIssue = {
              ...issue,
              status: status,
              statusUpdates: [
                ...(issue.statusUpdates || []),
                {
                  status: status,
                  comment: comment || '',
                  updatedAt: new Date().toISOString(),
                  updatedBy: 'Admin'
                }
              ]
            };

            // Save the updated issue back to localStorage
            const updatedUserIssues = userIssues.map(i =>
              (i.id === issueId || i._id === issueId) ? updatedIssue : i
            );
            localStorage.setItem(`userIssues_${userId}`, JSON.stringify(updatedUserIssues));
            console.log(`Updated issue ${issueId} in localStorage for user ${userId} during simulation`);

            break;
          }
        }
      }
    } catch (e) {
      console.error('Error getting issue details from localStorage:', e);
    }

    // Get the current user ID
    let currentUserId = null;
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      currentUserId = userData.id;
    } catch (e) {
      console.error('Error getting current user ID:', e);
    }

    console.log('Simulated issue update details:', {
      issueId,
      issueUserId,
      currentUserId,
      issueDetails
    });

    // The filtering will now happen in the 'on' method, so we just emit the event
    // with the correct user ID attached
    if (this.listeners['issue-update']) {
      console.log('Simulating issue update for issue:', issueId, 'owned by user:', issueUserId);

      // Create the update data with explicit user ID and role-specific messages
      const updateData = {
        issueId,
        status,
        comment,
        // Add role-specific messages based on status - exactly matching the required format
        commentForUser: status === 'Resolved'
          ? `Admin has resolved the issue`
          : `Admin has updated the issue to ${status}`,
        commentForAdmin: `You have updated the issue to ${status}`,
        commentForVolunteer: status === 'Resolved'
          ? `Admin has resolved the issue`
          : `Admin has updated the issue to ${status}`,
        title: issueDetails?.title || 'Unknown Issue',
        userId: issueUserId, // Use the specific user ID we found
        user: issueUserId,   // Also set the user field to the user ID
        // Include volunteer ID if available
        volunteerId: issueDetails?.volunteer?._id || issueDetails?.volunteer?.id || null,
        updatedBy: {
          id: 'admin-1',
          name: 'Admin User',
          isAdmin: true
        },
        timestamp: new Date()
      };

      // Log the update data for debugging
      console.log('Simulated issue update data:', updateData);

      // Emit the event to all listeners
      // The filtering will happen in the 'on' method
      this.listeners['issue-update'].forEach(callback => callback(updateData));
    }
  }

  // Add event listener
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }

    // For all events, use the normal behavior
    this.listeners[event].push(callback);
    return () => this.off(event, callback);
  }

  // Special method for issue updates that ensures the correct users receive updates
  onIssueUpdate(callback) {
    if (!this.listeners['issue-update']) {
      this.listeners['issue-update'] = [];
    }

    // Create a wrapper function that filters updates
    const wrappedCallback = (data) => {
      // Get the current user ID
      let currentUserId = null;
      let isCurrentUserVolunteer = false;
      let isCurrentUserAdmin = false;
      try {
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        currentUserId = userData.id || userData._id;
        isCurrentUserVolunteer = userData.isVolunteer || false;
        isCurrentUserAdmin = userData.isAdmin || false;
      } catch (e) {
        console.error('Error getting current user ID:', e);
      }

      // Get the issue user ID (the user who reported the issue)
      const issueUserId = data.userId ||
                        (typeof data.user === 'string' ? data.user : null) ||
                        (data.user?._id) ||
                        (data.user?.id);

      // Get the volunteer ID (the volunteer assigned to the issue)
      const volunteerId = data.volunteerId ||
                        (data.volunteer?._id) ||
                        (data.volunteer?.id);

      // Check if we're in the admin dashboard
      const isAdminDashboard = window.location.pathname.includes('/admin');

      // Check if we're in the user dashboard
      const isUserDashboard = window.location.pathname.includes('/dashboard') &&
                             !window.location.pathname.includes('/admin') &&
                             !window.location.pathname.includes('/volunteer');

      // Check if we're in the volunteer dashboard
      const isVolunteerDashboard = window.location.pathname.includes('/volunteer');

      console.log('Issue update received:', {
        issueId: data.issueId,
        status: data.status,
        issueUserId: issueUserId,
        volunteerId: volunteerId,
        currentUserId: currentUserId,
        isAdminDashboard: isAdminDashboard,
        isUserDashboard: isUserDashboard,
        isVolunteerDashboard: isVolunteerDashboard,
        updatedByVolunteer: data.updatedByVolunteer
      });

      // Check if the current user is the issue owner
      const isIssueOwner = issueUserId && currentUserId && issueUserId === currentUserId;

      // Check if the volunteer is assigned to this issue
      const isAssignedVolunteer = isCurrentUserVolunteer && volunteerId && volunteerId === currentUserId;

      // Check if the current user is the one who made the update
      const isUpdater = data.updatedBy && data.updatedBy.id === currentUserId;

      console.log('Additional checks:', {
        isCurrentUserVolunteer,
        isCurrentUserAdmin,
        isIssueOwner,
        isAssignedVolunteer,
        isUpdater
      });

      // Special case: For "Issue Taken Up" action, only notify admin and issue owner
      if (data.action === 'take-up') {
        if (isAdminDashboard || isIssueOwner) {
          console.log('Processing "Issue Taken Up" notification for admin or issue owner');
          callback(data);
        } else {
          console.log('BLOCKING "Issue Taken Up" notification for other users');
        }
        return;
      }

      // ALWAYS process updates in the admin dashboard
      if (isAdminDashboard || isCurrentUserAdmin) {
        console.log('Processing issue update in admin dashboard');
        callback(data);
        return;
      }

      // ALWAYS process updates in the user dashboard if the user is the issue owner
      if (isUserDashboard && isIssueOwner) {
        console.log('Processing issue update for user who reported the issue');
        callback(data);
        return;
      }

      // Process updates in the volunteer dashboard
      if (isVolunteerDashboard) {
        // If the current user is the volunteer who made the update
        if (isUpdater) {
          console.log('Processing issue update made by the current volunteer');
          callback(data);
          return;
        }

        // If the current user is assigned to this issue
        if (isAssignedVolunteer) {
          console.log('Processing issue update for volunteer assigned to this issue');
          callback(data);
          return;
        }

        // For all volunteers in the volunteer dashboard, show updates for issues they can take up
        // This includes both Open issues and new issues (action='new-issue')
        if (isCurrentUserVolunteer && (data.status === 'Open' || data.action === 'new-issue')) {
          console.log('Processing open/new issue update for volunteer in volunteer dashboard');
          callback(data);
          return;
        }
      }

      // Special case for new issues - always show to all interfaces
      if (data.action === 'new-issue') {
        console.log('Processing new issue notification for all interfaces');
        callback(data);
        return;
      }

      // If none of the above conditions are met, block the notification
      console.log('BLOCKING issue update for user because they are not related to this issue');
      return;
    };

    // Store the wrapped callback
    this._wrappedIssueUpdateCallback = wrappedCallback;

    // Add the wrapped callback to the listeners
    this.listeners['issue-update'].push(wrappedCallback);

    // Return a function to remove the listener
    return () => {
      if (this.listeners['issue-update']) {
        this.listeners['issue-update'] = this.listeners['issue-update'].filter(cb => cb !== wrappedCallback);
      }
    };
  }

  // Remove event listener
  off(event, callback) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
  }

  // Disconnect from the Socket.io server
  disconnect() {
    this.isConnected = false;
    console.log('Socket disconnected (placeholder)');

    // Clear any demo intervals
    if (this.demoInterestInterval) {
      clearInterval(this.demoInterestInterval);
      this.demoInterestInterval = null;
    }

    // In a real implementation, this would disconnect the socket
    // if (this.socket) {
    //   this.socket.disconnect();
    //   this.socket = null;
    // }
  }
}

// Create a singleton instance
const socketService = new SocketService();

export default socketService;
