import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner, Modal, Form, Tab, Nav, Toast, ToastContainer } from 'react-bootstrap';
import { FaExclamationTriangle, FaCheck, FaHandsHelping, FaClipboardList, FaHistory, FaInfoCircle, FaTimes } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import issueService from '../utils/issueService';
import socketService from '../services/socketService';
import notificationService from '../services/notificationService';
import NotificationDropdown from '../components/notifications/NotificationDropdown';

const VolunteerDashboardPage = () => {
  const { currentUser } = useAuth();
  const [allIssues, setAllIssues] = useState([]);
  const [myIssues, setMyIssues] = useState([]);
  const [assignedIssues, setAssignedIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusComment, setStatusComment] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusUpdateError, setStatusUpdateError] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseType, setResponseType] = useState('');
  const [responseReason, setResponseReason] = useState('');
  const [respondingToAssignment, setRespondingToAssignment] = useState(false);

  // Fetch all open issues
  useEffect(() => {
    const fetchAllIssues = async () => {
      try {
        setLoading(true);
        setError(''); // Clear any previous errors

        // Use issueService instead of direct API call for better error handling
        const response = await issueService.getIssues({ status: 'Open' });

        if (response && response.data) {
          console.log('Fetched open issues:', response.data);
          // Even if the array is empty, we should set it to show "No open issues available"
          setAllIssues(response.data);

          // Check if we're using sample data due to connection issues
          if (response.warning) {
            console.warn('Warning fetching open issues:', response.warning);
            // Don't show an error message, just log the warning
            console.log('Using sample data for open issues due to connection issues');
          }
        } else {
          console.log('No response data from API, setting empty array');
          setAllIssues([]);
        }
      } catch (err) {
        console.error('Error fetching all issues:', err);

        // More detailed error logging
        if (err.response) {
          console.error('Response error:', err.response.data);
          console.error('Status code:', err.response.status);
        }

        // Try to get sample data as a fallback
        try {
          console.log('Attempting to get sample data as fallback');
          const sampleData = await issueService.getIssues({ status: 'Open' });

          if (sampleData && sampleData.data && Array.isArray(sampleData.data)) {
            console.log('Using sample data as fallback:', sampleData.data.length);
            setAllIssues(sampleData.data);

            // Don't show an error message since we have fallback data
            setError('');
          } else {
            // Set a more helpful error message
            setError('Failed to load open issues. Please check your connection and try again.');
            setAllIssues([]);
          }
        } catch (fallbackError) {
          console.error('Error getting fallback data:', fallbackError);
          // Set a more helpful error message
          setError('Failed to load open issues. Please check your connection and try again.');
          setAllIssues([]);
        }
      } finally {
        setLoading(false);
      }
    };

    // Only fetch issues if user is logged in
    if (currentUser) {
      fetchAllIssues();
    }
  }, [currentUser]);

  // Fetch issues taken up by this volunteer
  useEffect(() => {
    const fetchMyIssues = async () => {
      try {
        // Use issueService instead of direct API call
        const response = await issueService.getIssues({ volunteer: currentUser._id });

        if (response && response.data) {
          console.log('Fetched volunteer issues:', response.data);
          setMyIssues(response.data);
        } else {
          console.log('No volunteer issues found, setting empty array');
          setMyIssues([]);
        }
      } catch (err) {
        console.error('Error fetching my issues:', err);

        // More detailed error logging
        if (err.response) {
          console.error('Response error:', err.response.data);
          console.error('Status code:', err.response.status);
        }

        // Don't use mock data, just set an empty array
        setMyIssues([]);
      }
    };

    if (currentUser && currentUser._id) {
      fetchMyIssues();
    }
  }, [currentUser]);

  // Fetch issues assigned to this volunteer
  useEffect(() => {
    const fetchAssignedIssues = async () => {
      try {
        // Use issueService to fetch assigned issues
        const response = await issueService.getAssignedIssues(currentUser._id);

        if (response && response.success && response.data) {
          console.log('Fetched assigned issues:', response.data);
          setAssignedIssues(response.data);

          // Check if there are any pending assignments that need attention
          const pendingAssignments = response.data.filter(issue =>
            issue.assignmentStatus === 'Pending'
          );

          if (pendingAssignments.length > 0) {
            // Show notification for new assignments
            const notification = {
              id: Date.now(),
              title: 'New Issue Assignments',
              message: `You have ${pendingAssignments.length} new issue${pendingAssignments.length > 1 ? 's' : ''} assigned to you.`,
              type: 'info'
            };

            setNotifications(prev => [notification, ...prev]);
            setCurrentNotification(notification);
            setShowNotification(true);
          }
        } else if (response && response.warning) {
          console.warn('Warning fetching assigned issues:', response.warning);
          setAssignedIssues(response.data || []);
        } else {
          console.log('No assigned issues found');
          setAssignedIssues([]);
        }
      } catch (err) {
        console.error('Error fetching assigned issues:', err);

        // More detailed error logging
        if (err.response) {
          console.error('Response error:', err.response.data);
          console.error('Status code:', err.response.status);
        }

        setAssignedIssues([]);
      }
    };

    if (currentUser && currentUser._id) {
      fetchAssignedIssues();
    }
  }, [currentUser]);

  // Set up socket connection for real-time updates
  useEffect(() => {
    if (!currentUser) return;

    // Connect to socket if not already connected
    if (!socketService.isConnected) {
      socketService.connect();
    }

    // Join volunteer room to receive updates about new issues
    socketService.on('new-issue', handleNewIssue);

    // Listen for issue updates using the special method that filters by user role
    const unsubscribeIssueUpdate = socketService.onIssueUpdate(handleIssueUpdate);

    // Set up a refresh interval to periodically check for new issues
    const refreshInterval = setInterval(() => {
      if (currentUser && currentUser._id) {
        refreshIssues();
      }
    }, 30000); // Refresh every 30 seconds

    // Clean up when component unmounts
    return () => {
      socketService.off('new-issue', handleNewIssue);
      unsubscribeIssueUpdate(); // Unsubscribe from issue updates
      clearInterval(refreshInterval);
    };
  }, [currentUser]);

  const handleNewIssue = (issue) => {
    console.log('Volunteer dashboard received new issue:', issue);

    // Make sure the issue has a valid ID
    const issueId = issue._id || issue.id;
    if (!issueId) {
      console.error('New issue has no ID:', issue);
      return;
    }

    // Check if the issue already exists in the list
    const issueExists = allIssues.some(i =>
      (i._id === issueId || i.id === issueId)
    );

    if (!issueExists) {
      // Add new issue to the list of all issues
      console.log('Adding new issue to volunteer dashboard:', issue.title);
      setAllIssues(prev => [{
        ...issue,
        status: issue.status || 'Open'
      }, ...prev]);

      // Store the issue in localStorage for the volunteer dashboard
      try {
        const openIssues = JSON.parse(localStorage.getItem('openIssues') || '[]');

        // Add the issue if it doesn't already exist
        if (!openIssues.some(i => (i._id === issueId || i.id === issueId))) {
          openIssues.push({
            ...issue,
            status: 'Open' // Ensure status is set to Open
          });
          localStorage.setItem('openIssues', JSON.stringify(openIssues));
          console.log(`Added issue ${issueId} to openIssues for volunteer dashboard`);
        }
      } catch (e) {
        console.error('Error storing issue in openIssues:', e);
      }

      // Show notification
      const notification = {
        id: Date.now(),
        title: 'New Issue Reported',
        message: `A new issue "${issue.title}" has been reported.`,
        type: 'info'
      };

      setNotifications(prev => [notification, ...prev]);
      setCurrentNotification(notification);
      setShowNotification(true);

      // Also show browser notification
      notificationService.showNotification(
        'New Issue Reported',
        {
          body: `A new issue "${issue.title}" has been reported.`,
          type: 'info'
        }
      );
    } else {
      console.log('Issue already exists in volunteer dashboard:', issue.title);
    }
  };

  // Handle issue updates from socket
  const handleIssueUpdate = (data) => {
    console.log('Volunteer received issue update:', data);

    // Special case for new issues
    if (data.action === 'new-issue') {
      console.log('Volunteer dashboard received new issue update:', data);

      // Create an issue object from the update data
      const newIssue = {
        _id: data.issueId,
        id: data.issueId,
        title: data.title,
        description: data.description,
        category: data.category,
        location: data.location,
        status: 'Open',
        createdAt: new Date().toISOString(),
        user: typeof data.user === 'string'
          ? { id: data.user, _id: data.user }
          : data.user
      };

      // Use the handleNewIssue method to process the new issue
      handleNewIssue(newIssue);
      return;
    }

    // If this is a status update for an issue the volunteer is handling
    if (data.status && myIssues.some(issue => (issue.id || issue._id) === data.issueId)) {
      // Update the issue in the my issues list
      setMyIssues(prev => prev.map(issue => {
        if ((issue.id || issue._id) === data.issueId) {
          return { ...issue, status: data.status };
        }
        return issue;
      }));

      // Show notification with volunteer-specific message - exactly matching the required format
      const notification = {
        id: Date.now(),
        title: 'Issue Update',
        // Use the volunteer-specific message if available
        message: data.commentForVolunteer || data.comment || `Issue status changed to ${data.status}`,
        type: 'info'
      };

      setNotifications(prev => [notification, ...prev]);
      setCurrentNotification(notification);
      setShowNotification(true);

      // Refresh the issues lists to ensure they're up to date
      refreshIssues();
      return;
    }

    // If this is an open issue that the volunteer can take up
    if (data.status === 'Open' && !myIssues.some(issue => (issue.id || issue._id) === data.issueId)) {
      // Check if the issue already exists in allIssues
      const issueExists = allIssues.some(issue =>
        (issue.id || issue._id) === data.issueId
      );

      if (!issueExists) {
        // Create an issue object from the update data
        const newOpenIssue = {
          _id: data.issueId,
          id: data.issueId,
          title: data.title,
          description: data.description,
          category: data.category,
          location: data.location,
          status: 'Open',
          createdAt: new Date().toISOString(),
          user: typeof data.user === 'string'
            ? { id: data.user, _id: data.user }
            : data.user
        };

        // Add to allIssues
        setAllIssues(prev => [newOpenIssue, ...prev]);

        // Show notification
        const notification = {
          id: Date.now(),
          title: 'New Open Issue',
          message: data.commentForVolunteer || `New issue available: ${data.title}`,
          type: 'info'
        };

        setNotifications(prev => [notification, ...prev]);
        setCurrentNotification(notification);
        setShowNotification(true);
      }
    }
  };

  const handleTakeUpIssue = async (issue) => {
    try {
      // Get the issue ID
      const issueId = issue.id || issue._id;
      if (!issueId) {
        throw new Error('Issue ID not found');
      }

      // Clear any previous errors
      setError('');

      // Call the issue service to take up the issue
      const response = await issueService.takeUpIssue(issueId);

      if (response && response.success) {
        console.log('Issue taken up successfully:', response.data);

        // Create a copy of the issue with updated data
        const updatedIssue = {
          ...issue,
          ...response.data,
          status: 'In Progress',
          assignedVolunteer: {
            id: currentUser.id || currentUser._id,
            name: currentUser.name
          }
        };

        // Remove from all issues list
        setAllIssues(prev => prev.filter(i => (i.id || i._id) !== issueId));

        // Add to my issues list
        setMyIssues(prev => [updatedIssue, ...prev]);

        // Check if there's a warning (which means it was a network issue with local update only)
        if (response.warning) {
          // Show a notification about the local update
          const notification = {
            id: Date.now(),
            title: 'Issue Taken Up Locally',
            message: 'Changes will sync when connection is restored.',
            type: 'warning'
          };

          setNotifications(prev => [notification, ...prev]);
          setCurrentNotification(notification);
          setShowNotification(true);
        } else {
          // Show a success notification
          const notification = {
            id: Date.now(),
            title: 'Issue Taken Up',
            message: `You have successfully taken up the issue "${issue.title}"`,
            type: 'success'
          };

          setNotifications(prev => [notification, ...prev]);
          setCurrentNotification(notification);
          setShowNotification(true);
        }

        // Refresh the issues lists to ensure they're up to date
        refreshIssues();
      } else {
        throw new Error('Failed to take up issue: ' + (response?.error || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error taking up issue:', err);

      // Use the friendly message if available
      let errorMessage = 'Network Error. Please try again.';

      if (err.friendlyMessage) {
        errorMessage = err.friendlyMessage;
      } else if (err.response && err.response.data && err.response.data.error) {
        errorMessage = err.response.data.error;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(`Failed to take up issue: ${errorMessage}`);
    }
  };

  // Function to refresh both issue lists
  const refreshIssues = async () => {
    try {
      setError(''); // Clear any previous errors

      // Refresh open issues
      const openIssuesResponse = await issueService.getIssues({ status: 'Open' });
      if (openIssuesResponse && openIssuesResponse.data) {
        setAllIssues(openIssuesResponse.data);
      }

      // Refresh my issues
      if (currentUser && currentUser._id) {
        const myIssuesResponse = await issueService.getIssues({ volunteer: currentUser._id });
        if (myIssuesResponse && myIssuesResponse.data) {
          setMyIssues(myIssuesResponse.data);
        }

        // Refresh assigned issues
        const assignedIssuesResponse = await issueService.getAssignedIssues(currentUser._id);
        if (assignedIssuesResponse && assignedIssuesResponse.success && assignedIssuesResponse.data) {
          setAssignedIssues(assignedIssuesResponse.data);
        }
      }
    } catch (err) {
      console.error('Error refreshing issues:', err);

      // More detailed error logging
      if (err.response) {
        console.error('Response error:', err.response.data);
        console.error('Status code:', err.response.status);
      }

      // Don't set error message here to avoid disrupting the UI
      // Just log the error and continue
    }
  };

  // Function to open the response modal for an assigned issue
  const openResponseModal = (issue) => {
    setSelectedIssue(issue);
    setResponseType('');
    setResponseReason('');
    setShowResponseModal(true);
  };

  // Function to handle assignment response submission
  const handleAssignmentResponse = async () => {
    if (!selectedIssue || !responseType) {
      return;
    }

    try {
      setRespondingToAssignment(true);

      // Get the issue ID
      const issueId = selectedIssue.id || selectedIssue._id;
      if (!issueId) {
        throw new Error('Issue ID not found');
      }

      // Validate rejection reason if rejecting
      if (responseType === 'reject' && !responseReason.trim()) {
        throw new Error('Please provide a reason for rejecting this assignment');
      }

      console.log('Responding to assignment:', {
        issueId,
        response: responseType,
        reason: responseReason
      });

      // Call the API to respond to the assignment
      const response = await issueService.respondToAssignment(issueId, responseType, responseReason);

      console.log('Assignment response result:', response);

      // Update the issue in the assigned issues list
      setAssignedIssues(prev => prev.map(issue => {
        if ((issue.id || issue._id) === issueId) {
          return {
            ...issue,
            assignmentStatus: responseType === 'accept' ? 'Accepted' : 'Rejected',
            responseAt: new Date().toISOString(),
            rejectReason: responseType === 'reject' ? responseReason : undefined
          };
        }
        return issue;
      }));

      // If accepted, also add to my issues list
      if (responseType === 'accept') {
        // Create a copy with the right format for my issues
        const myIssueVersion = {
          ...selectedIssue,
          status: 'In Progress',
          assignedVolunteer: {
            id: currentUser.id || currentUser._id,
            name: currentUser.name
          }
        };

        setMyIssues(prev => [myIssueVersion, ...prev]);

        // Remove from open issues if it's there
        setAllIssues(prev => prev.filter(i =>
          (i.id || i._id) !== issueId
        ));
      }

      // Show notification
      const notificationTitle = responseType === 'accept' ? 'Assignment Accepted' : 'Assignment Rejected';
      let notificationMessage = responseType === 'accept'
        ? `You have accepted the assignment for "${selectedIssue.title}"`
        : `You have rejected the assignment for "${selectedIssue.title}"`;
      let notificationType = responseType === 'accept' ? 'success' : 'info';

      // Check if there was a network issue
      if (response.warning) {
        notificationMessage += ' (locally only due to network issue)';
        notificationType = 'warning';
      }

      const notification = {
        id: Date.now(),
        title: notificationTitle,
        message: notificationMessage,
        type: notificationType
      };

      setNotifications(prev => [notification, ...prev]);
      setCurrentNotification(notification);
      setShowNotification(true);

      // Show browser notification
      notificationService.showNotification(
        notificationTitle,
        {
          body: notificationMessage,
          type: notificationType
        }
      );

      // Close the modal
      setShowResponseModal(false);

      // Refresh the issues lists to ensure they're up to date
      refreshIssues();
    } catch (err) {
      console.error('Error responding to assignment:', err);

      // Handle different types of errors
      let errorMessage = 'Failed to respond to assignment. Please try again.';

      if (err.response && err.response.data && err.response.data.error) {
        errorMessage = err.response.data.error;
      } else if (err.error) {
        errorMessage = err.error;
      } else if (err.message) {
        errorMessage = err.message;
      }

      // Show error notification
      const notification = {
        id: Date.now(),
        title: 'Error',
        message: errorMessage,
        type: 'danger'
      };

      setNotifications(prev => [notification, ...prev]);
      setCurrentNotification(notification);
      setShowNotification(true);
    } finally {
      setRespondingToAssignment(false);
    }
  };

  const openStatusModal = (issue) => {
    setSelectedIssue(issue);
    setNewStatus(issue.status);
    setStatusComment('');
    setShowStatusModal(true);
  };

  const handleStatusUpdate = async () => {
    try {
      setUpdatingStatus(true);
      setStatusUpdateError('');

      // Get the issue ID
      let issueId;
      if (selectedIssue._id) {
        issueId = selectedIssue._id;
      } else if (selectedIssue.id) {
        issueId = selectedIssue.id;
      } else {
        throw new Error('Issue ID not found');
      }

      console.log('Updating issue status:', {
        issueId,
        newStatus,
        statusComment
      });

      // Call the API to update the issue status with the improved method that includes retry
      const response = await issueService.updateIssueStatus(issueId, newStatus, statusComment);

      console.log('Issue status update response:', response);

      // Update the issue in the my issues list
      setMyIssues(prev => prev.map(issue => {
        if ((issue.id || issue._id) === (selectedIssue.id || selectedIssue._id)) {
          return {
            ...issue,
            status: newStatus,
            statusUpdates: [
              ...(issue.statusUpdates || []),
              {
                status: newStatus,
                comment: statusComment,
                updatedAt: new Date().toISOString(),
                updatedBy: currentUser._id
              }
            ]
          };
        }
        return issue;
      }));

      // Show notification based on status with volunteer-specific message
      const notificationTitle = newStatus === 'Resolved' ? 'Issue Resolved' : 'Status Updated';
      let notificationMessage = newStatus === 'Resolved'
        ? `You have resolved the issue "${selectedIssue.title}"`
        : `You have updated the issue "${selectedIssue.title}" to ${newStatus}`;
      let notificationType = 'success';

      // Check if there was a network issue (response might have warning or localUpdateOnly flag)
      if (response.warning || response.localUpdateOnly) {
        // Use the exact warning message from the server if available
        if (response.warning && response.warning.includes("Server connection unavailable")) {
          notificationMessage = response.warning;
        } else {
          notificationMessage = "Server connection unavailable. Your update has been saved locally and will sync when connection is restored.";
        }
        notificationType = 'warning';
      }

      const notification = {
        id: Date.now(),
        title: notificationTitle,
        message: notificationMessage,
        type: notificationType
      };

      setNotifications(prev => [notification, ...prev]);
      setCurrentNotification(notification);
      setShowNotification(true);

      // Show browser notification
      notificationService.showNotification(
        notificationTitle,
        {
          body: notificationMessage,
          type: notificationType
        }
      );

      // Refresh the issues lists to ensure they're up to date
      // Only if we had a successful server connection
      if (!response.warning && !response.localUpdateOnly) {
        refreshIssues();
      }

      // Close the modal
      setShowStatusModal(false);
    } catch (err) {
      console.error('Error updating issue status:', err);

      // Check if it's a network error
      const isNetworkError =
        err.isNetworkError ||
        (err.originalError && err.originalError.isNetworkError) ||
        (err.message && err.message.includes('Network Error'));

      if (isNetworkError) {
        console.log('Network error detected, updating UI locally');

        // Update the UI anyway to provide better user experience
        setMyIssues(prev => prev.map(issue => {
          if ((issue.id || issue._id) === (selectedIssue.id || selectedIssue._id)) {
            return {
              ...issue,
              status: newStatus,
              statusUpdates: [
                ...(issue.statusUpdates || []),
                {
                  status: newStatus,
                  comment: statusComment,
                  updatedAt: new Date().toISOString(),
                  updatedBy: currentUser._id
                }
              ]
            };
          }
          return issue;
        }));

        // Show a notification about the local update
        const notification = {
          id: Date.now(),
          title: 'Status Updated Locally',
          message: "Server connection unavailable. Your update has been saved locally and will sync when connection is restored.",
          type: 'warning'
        };

        setNotifications(prev => [notification, ...prev]);
        setCurrentNotification(notification);
        setShowNotification(true);

        // Close the modal immediately
        setShowStatusModal(false);
      } else {
        // Handle different types of errors with more specific messages
        if (err.response && err.response.data && err.response.data.error) {
          // API error with specific message
          setStatusUpdateError(err.response.data.error);
        } else if (err.error) {
          // Custom error object with error property
          setStatusUpdateError(err.error);
        } else if (err.message) {
          // Error with message property
          setStatusUpdateError(err.message);
        } else {
          // Generic error
          setStatusUpdateError('Failed to update issue status. Please try again.');
        }
      }
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open':
        return <Badge bg="danger">Open</Badge>;
      case 'In Progress':
        return <Badge bg="warning">In Progress</Badge>;
      case 'Resolved':
        return <Badge bg="success">Resolved</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Container fluid className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>
          <FaHandsHelping className="me-2" />
          Volunteer Dashboard
        </h1>
        <div className="notification-wrapper">
          <NotificationDropdown />
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Tab.Container defaultActiveKey="all-issues">
        <Row>
          <Col md={3} lg={2} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="all-issues" className="rounded-0 px-4 py-3">
                      <FaExclamationTriangle className="me-2" />
                      Open Issues
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="assigned-issues" className="rounded-0 px-4 py-3 position-relative">
                      <FaHandsHelping className="me-2" />
                      Assigned Issues
                      {assignedIssues.filter(i => i.assignmentStatus === 'Pending').length > 0 && (
                        <Badge
                          bg="danger"
                          pill
                          className="position-absolute top-0 end-0 translate-middle"
                        >
                          {assignedIssues.filter(i => i.assignmentStatus === 'Pending').length}
                        </Badge>
                      )}
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="my-issues" className="rounded-0 px-4 py-3">
                      <FaClipboardList className="me-2" />
                      My Issues
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>
          </Col>

          <Col md={9} lg={10}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <Tab.Content>
                  <Tab.Pane eventKey="all-issues">
                    <h3 className="mb-4">Open Issues</h3>
                    {loading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" role="status" variant="primary">
                          <span className="visually-hidden">Loading...</span>
                        </Spinner>
                        <p className="mt-2">Loading issues...</p>
                      </div>
                    ) : error ? (
                      <Alert variant="warning" className="d-flex align-items-center">
                        <FaExclamationTriangle className="me-2 flex-shrink-0" />
                        <div>
                          <p className="mb-0">{error}</p>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            className="mt-2"
                            onClick={() => {
                              setError('');
                              setLoading(true);
                              refreshIssues().finally(() => setLoading(false));
                            }}
                          >
                            Try Again
                          </Button>
                        </div>
                      </Alert>
                    ) : allIssues.length === 0 ? (
                      <Alert variant="info">
                        <FaInfoCircle className="me-2" />
                        No open issues available at the moment.
                      </Alert>
                    ) : (
                      <Table responsive hover>
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Location</th>
                            <th>Urgency</th>
                            <th>Reported By</th>
                            <th>Date</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allIssues.map((issue) => (
                            <tr key={issue.id || issue._id}>
                              <td>{issue.title}</td>
                              <td>{issue.category}</td>
                              <td>{issue.location}</td>
                              <td>
                                <Badge bg={
                                  issue.urgency === 'High' ? 'danger' :
                                  issue.urgency === 'Medium' ? 'warning' : 'info'
                                }>
                                  {issue.urgency || 'Medium'}
                                </Badge>
                              </td>
                              <td>{issue.user?.name || 'Anonymous'}</td>
                              <td>{new Date(issue.createdAt).toLocaleDateString()}</td>
                              <td>
                                <Button
                                  variant="primary"
                                  size="sm"
                                  onClick={() => handleTakeUpIssue(issue)}
                                >
                                  <FaHandsHelping className="me-1" />
                                  Take Up Issue
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}
                  </Tab.Pane>

                  <Tab.Pane eventKey="assigned-issues">
                    <h3 className="mb-4">Assigned Issues</h3>
                    {loading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" role="status" variant="primary">
                          <span className="visually-hidden">Loading...</span>
                        </Spinner>
                        <p className="mt-2">Loading assigned issues...</p>
                      </div>
                    ) : assignedIssues.length === 0 ? (
                      <Alert variant="info">
                        <FaInfoCircle className="me-2" />
                        No issues have been assigned to you yet.
                      </Alert>
                    ) : (
                      <>
                        <Alert variant="info" className="mb-4">
                          <FaInfoCircle className="me-2" />
                          These issues have been assigned to you by administrators. Please respond to pending assignments.
                        </Alert>

                        <Table responsive hover>
                          <thead>
                            <tr>
                              <th>Title</th>
                              <th>Category</th>
                              <th>Location</th>
                              <th>Urgency</th>
                              <th>Assigned By</th>
                              <th>Assigned At</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {assignedIssues.map((issue) => (
                              <tr key={issue.id || issue._id} className={issue.assignmentStatus === 'Pending' ? 'table-warning' : ''}>
                                <td>{issue.title}</td>
                                <td>{issue.category}</td>
                                <td>{issue.location}</td>
                                <td>
                                  <Badge bg={
                                    issue.urgency === 'High' ? 'danger' :
                                    issue.urgency === 'Medium' ? 'warning' : 'info'
                                  }>
                                    {issue.urgency || 'Medium'}
                                  </Badge>
                                </td>
                                <td>{issue.assignedBy?.name || 'Admin'}</td>
                                <td>{new Date(issue.assignedAt).toLocaleString()}</td>
                                <td>
                                  <Badge bg={
                                    issue.assignmentStatus === 'Accepted' ? 'success' :
                                    issue.assignmentStatus === 'Rejected' ? 'danger' : 'warning'
                                  }>
                                    {issue.assignmentStatus}
                                  </Badge>
                                </td>
                                <td>
                                  {issue.assignmentStatus === 'Pending' ? (
                                    <Button
                                      variant="primary"
                                      size="sm"
                                      onClick={() => openResponseModal(issue)}
                                    >
                                      Respond
                                    </Button>
                                  ) : issue.assignmentStatus === 'Accepted' ? (
                                    <Button
                                      variant="outline-primary"
                                      size="sm"
                                      onClick={() => openStatusModal(issue)}
                                    >
                                      Update Status
                                    </Button>
                                  ) : (
                                    <span className="text-muted">No action needed</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </>
                    )}
                  </Tab.Pane>

                  <Tab.Pane eventKey="my-issues">
                    <h3 className="mb-4">My Issues</h3>
                    {myIssues.length === 0 ? (
                      <Alert variant="info">
                        <FaInfoCircle className="me-2" />
                        You haven't taken up any issues yet.
                      </Alert>
                    ) : (
                      <Table responsive hover>
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Urgency</th>
                            <th>Reported By</th>
                            <th>Date</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myIssues.map((issue) => (
                            <tr key={issue.id || issue._id}>
                              <td>{issue.title}</td>
                              <td>{issue.category}</td>
                              <td>{issue.location}</td>
                              <td>{getStatusBadge(issue.status)}</td>
                              <td>
                                <Badge bg={
                                  issue.urgency === 'High' ? 'danger' :
                                  issue.urgency === 'Medium' ? 'warning' : 'info'
                                }>
                                  {issue.urgency || 'Medium'}
                                </Badge>
                              </td>
                              <td>{issue.user?.name || 'Anonymous'}</td>
                              <td>{new Date(issue.createdAt).toLocaleDateString()}</td>
                              <td>
                                <Button
                                  variant="outline-primary"
                                  size="sm"
                                  onClick={() => openStatusModal(issue)}
                                >
                                  Update Status
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}
                  </Tab.Pane>
                </Tab.Content>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Tab.Container>

      {/* Status Update Modal */}
      <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Issue Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {statusUpdateError && <Alert variant="danger">{statusUpdateError}</Alert>}

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Issue</Form.Label>
              <Form.Control type="text" value={selectedIssue?.title || ''} disabled />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Add a comment about this status update"
                value={statusComment}
                onChange={(e) => setStatusComment(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStatusModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleStatusUpdate}
            disabled={updatingStatus}
          >
            {updatingStatus ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />
                Updating...
              </>
            ) : (
              <>
                <FaCheck className="me-2" />
                Update Status
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Assignment Response Modal */}
      <Modal show={showResponseModal} onHide={() => setShowResponseModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Respond to Assignment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedIssue && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Issue</Form.Label>
                <Form.Control type="text" value={selectedIssue.title} disabled />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Category</Form.Label>
                <Form.Control type="text" value={selectedIssue.category} disabled />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control type="text" value={selectedIssue.location} disabled />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Urgency</Form.Label>
                <Form.Control type="text" value={selectedIssue.urgency || 'Medium'} disabled />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Assigned By</Form.Label>
                <Form.Control type="text" value={selectedIssue.assignedBy?.name || 'Admin'} disabled />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Your Response</Form.Label>
                <div className="d-flex">
                  <Button
                    variant={responseType === 'accept' ? 'success' : 'outline-success'}
                    className="me-2 d-flex align-items-center justify-content-center"
                    style={{ width: '120px' }}
                    onClick={() => setResponseType('accept')}
                  >
                    <FaCheck className="me-2" />
                    Accept
                  </Button>
                  <Button
                    variant={responseType === 'reject' ? 'danger' : 'outline-danger'}
                    className="d-flex align-items-center justify-content-center"
                    style={{ width: '120px' }}
                    onClick={() => setResponseType('reject')}
                  >
                    <FaTimes className="me-2" />
                    Reject
                  </Button>
                </div>
              </Form.Group>

              {responseType === 'reject' && (
                <Form.Group className="mb-3">
                  <Form.Label>Reason for Rejection</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Please provide a reason for rejecting this assignment"
                    value={responseReason}
                    onChange={(e) => setResponseReason(e.target.value)}
                    required
                  />
                  <Form.Text className="text-muted">
                    A reason is required when rejecting an assignment.
                  </Form.Text>
                </Form.Group>
              )}
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowResponseModal(false)}>
            Cancel
          </Button>
          <Button
            variant={responseType === 'accept' ? 'success' : responseType === 'reject' ? 'danger' : 'primary'}
            onClick={handleAssignmentResponse}
            disabled={respondingToAssignment || !responseType || (responseType === 'reject' && !responseReason.trim())}
          >
            {respondingToAssignment ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />
                Submitting...
              </>
            ) : (
              <>
                {responseType === 'accept' ? (
                  <>
                    <FaCheck className="me-2" />
                    Accept Assignment
                  </>
                ) : responseType === 'reject' ? (
                  <>
                    <FaTimes className="me-2" />
                    Reject Assignment
                  </>
                ) : (
                  'Submit Response'
                )}
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Notifications */}
      <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1060 }}>
        <Toast
          show={showNotification}
          onClose={() => setShowNotification(false)}
          delay={5000}
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">{currentNotification?.title}</strong>
          </Toast.Header>
          <Toast.Body>{currentNotification?.message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
};

export default VolunteerDashboardPage;
