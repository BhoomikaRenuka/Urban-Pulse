import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Nav, Tab, Alert, Spinner, Badge, Button, Toast, ToastContainer } from 'react-bootstrap';
import { FaUser, FaExclamationTriangle, FaRecycle, FaLeaf, FaCalendarAlt, FaMapMarkerAlt, FaBell, FaHandsHelping } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import issueService from '../utils/issueService';
import socketService from '../services/socketService';
import notificationService from '../services/notificationService';
import { saveIssueForCurrentUser, getCurrentUserIssues, updateIssueForCurrentUser } from '../utils/userIssueStorage';
import NotificationDropdown from '../components/notifications/NotificationDropdown';

const UserDashboardPage = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userIssues, setUserIssues] = useState([]);
  const [userResources, setUserResources] = useState([]);
  const [userChallenges, setUserChallenges] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  // State for status notifications
  const [showStatusToast, setShowStatusToast] = useState(false);
  const [statusNotification, setStatusNotification] = useState(null);

  // Handle issue status updates from socket
  const handleIssueStatusUpdate = (data) => {
    console.log('Received issue update:', data);

    // STRICT CHECK: Only process updates for issues that belong to the current user
    // Get the issue user ID from the data
    const issueUserId = data.userId ||
                        (typeof data.user === 'string' ? data.user : null) ||
                        (data.user?._id) ||
                        (data.user?.id);

    // Get the current user ID
    const currentUserId = currentUser?.id;

    console.log('Checking if issue update is for current user:', {
      issueUserId,
      currentUserId,
      issueId: data.issueId
    });

    // If we don't have user IDs, we can't determine ownership
    if (!issueUserId || !currentUserId) {
      console.warn('Missing user ID information, cannot determine issue ownership');
      return;
    }

    // If the issue doesn't belong to the current user, ignore it
    if (issueUserId !== currentUserId) {
      console.log('Issue update is for a different user:', issueUserId, 'Current user:', currentUserId);
      return;
    }

    console.log('Issue update is for current user, processing...');

    // Find the issue that was updated before changing state
    const updatedIssue = userIssues.find(issue =>
      issue.id === data.issueId || issue._id === data.issueId
    );

    if (updatedIssue) {
      // Create a new status update object
      const newStatusUpdate = {
        status: data.status,
        comment: data.comment,
        updatedAt: data.timestamp || new Date().toISOString(),
        updatedBy: data.updatedBy || 'Admin'
      };

      // Add the new status update to the issue's statusUpdates array
      const statusUpdates = updatedIssue.statusUpdates ?
        [...updatedIssue.statusUpdates, newStatusUpdate] :
        [newStatusUpdate];

      // Create the updated issue object
      const updatedIssueObject = {
        ...updatedIssue,
        status: data.status,
        statusUpdates: statusUpdates,
        userId: currentUserId, // Ensure the user ID is attached
        user: currentUserId,   // Ensure the user ID is attached
        // Update volunteer information if this is a take-up action
        volunteer: data.action === 'take-up' ? {
          _id: data.updatedBy.id,
          name: data.updatedBy.name
        } : updatedIssue.volunteer
      };

      // Update the issue in the local state
      setUserIssues(prevIssues =>
        prevIssues.map(issue =>
          (issue.id === data.issueId || issue._id === data.issueId)
            ? updatedIssueObject
            : issue
        )
      );

      // Update the issue in localStorage using our utility function
      saveIssueForCurrentUser(updatedIssueObject);
      console.log('Updated issue in localStorage:', updatedIssueObject);

      // Determine the notification message based on the action and status - exactly matching the required format
      let notificationMessage = '';

      if (data.action === 'take-up') {
        // For "Issue Taken Up" action, use the exact required format
        notificationMessage = "Volunteer has taken up the particular issue";
      } else if (data.status === 'Resolved') {
        // Check if it's from a volunteer or admin
        if (data.updatedBy && data.updatedBy.isVolunteer) {
          notificationMessage = data.commentForUser || `Volunteer has resolved the issue`;
        } else {
          notificationMessage = data.commentForUser || `Admin has resolved the issue`;
        }
      } else {
        // Check if it's from a volunteer or admin
        if (data.updatedBy && data.updatedBy.isVolunteer) {
          notificationMessage = data.commentForUser || `Volunteer has updated the issue to ${data.status}`;
        } else {
          notificationMessage = data.commentForUser || `Admin has updated the issue to ${data.status}`;
        }
      }

      // Set status notification with user-specific message
      setStatusNotification({
        title: updatedIssue.title,
        oldStatus: updatedIssue.status,
        newStatus: data.status,
        comment: notificationMessage,
        timestamp: data.timestamp || new Date().toISOString()
      });

      // Show toast notification
      setShowStatusToast(true);

      // Show browser notification with explicit user ID
      notificationService.showIssueUpdate({
        id: data.issueId,
        title: updatedIssue.title,
        status: data.status,
        userId: currentUserId // Explicitly set the user ID to the current user
      });

      console.log('Updated issue in dashboard:', updatedIssue.title, 'from', updatedIssue.status, 'to', data.status);
    } else {
      console.warn('Could not find issue with ID:', data.issueId);

      // Try to find the issue in localStorage using our utility function
      try {
        // Check if this is an issue for the current user
        if (data.userId && data.userId !== currentUser?.id) {
          console.log('Issue update is for a different user:', data.userId);
          return;
        }

        // Try to get the issue from localStorage
        const storedIssues = getCurrentUserIssues();
        const storedIssue = storedIssues.find(issue =>
          issue.id === data.issueId || issue._id === data.issueId
        );

        if (storedIssue) {
          // Create a new status update object
          const newStatusUpdate = {
            status: data.status,
            comment: data.comment,
            updatedAt: data.timestamp || new Date().toISOString(),
            updatedBy: data.updatedBy || 'Admin'
          };

          // Add the new status update to the issue's statusUpdates array
          const statusUpdates = storedIssue.statusUpdates ?
            [...storedIssue.statusUpdates, newStatusUpdate] :
            [newStatusUpdate];

          // Create the updated issue object
          const updatedIssueObject = {
            ...storedIssue,
            status: data.status,
            statusUpdates: statusUpdates,
            // Update volunteer information if this is a take-up action
            volunteer: data.action === 'take-up' ? {
              _id: data.updatedBy.id,
              name: data.updatedBy.name
            } : storedIssue.volunteer
          };

          // Update the issue in localStorage using our utility function
          saveIssueForCurrentUser(updatedIssueObject);

          // Add the issue to the local state
          setUserIssues(prevIssues => [...prevIssues, updatedIssueObject]);

          // Determine the notification message based on the action and status - exactly matching the required format
          let notificationMessage = '';

          if (data.action === 'take-up') {
            // For "Issue Taken Up" action, use the exact required format
            notificationMessage = "Volunteer has taken up the particular issue";
          } else if (data.status === 'Resolved') {
            // Check if it's from a volunteer or admin
            if (data.updatedBy && data.updatedBy.isVolunteer) {
              notificationMessage = data.commentForUser || `Volunteer has resolved the issue`;
            } else {
              notificationMessage = data.commentForUser || `Admin has resolved the issue`;
            }
          } else {
            // Check if it's from a volunteer or admin
            if (data.updatedBy && data.updatedBy.isVolunteer) {
              notificationMessage = data.commentForUser || `Volunteer has updated the issue to ${data.status}`;
            } else {
              notificationMessage = data.commentForUser || `Admin has updated the issue to ${data.status}`;
            }
          }

          // Set status notification with user-specific message
          setStatusNotification({
            title: storedIssue.title,
            oldStatus: storedIssue.status,
            newStatus: data.status,
            comment: notificationMessage,
            timestamp: data.timestamp || new Date().toISOString()
          });

          // Show toast notification
          setShowStatusToast(true);

          // Show browser notification
          notificationService.showIssueUpdate({
            id: data.issueId,
            title: storedIssue.title,
            status: data.status,
            userId: data.userId || storedIssue.user || currentUser?.id
          });

          console.log('Updated issue from localStorage:', storedIssue.title, 'from', storedIssue.status, 'to', data.status);
        }
      } catch (err) {
        console.error('Error finding issue in localStorage:', err);
      }
    }
  };

  // Set up socket connection and event listeners
  useEffect(() => {
    if (!currentUser) return;

    // Connect to socket if not already connected
    if (!socketService.isConnected) {
      socketService.connect();
    }

    // Join user's room to receive updates about their issues
    socketService.joinUserRoom(currentUser.id);

    // Listen for issue updates using our special method that filters by user
    const unsubscribe = socketService.onIssueUpdate(handleIssueStatusUpdate);

    // Clean up when component unmounts
    return () => {
      unsubscribe();
    };
  }, [currentUser, userIssues]);

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);

        // Fetch user's reported issues
        try {
          console.log('Fetching issues for user:', currentUser?.id);

          // Make sure we have a valid user ID
          if (!currentUser?.id) {
            console.warn('No current user ID found');
            setUserIssues([]);
            return;
          }

          // IMPORTANT: First try to get issues from localStorage directly with the user ID key
          const userIssuesKey = `userIssues_${currentUser.id}`;
          let storedIssues = [];

          try {
            const storedIssuesStr = localStorage.getItem(userIssuesKey);
            if (storedIssuesStr) {
              storedIssues = JSON.parse(storedIssuesStr);
              console.log(`Directly found issues in localStorage for user: ${currentUser.id}`, storedIssues);
            }
          } catch (e) {
            console.error('Error parsing issues from localStorage:', e);
          }

          // If no issues found directly, try the utility function
          if (!storedIssues || storedIssues.length === 0) {
            storedIssues = getCurrentUserIssues();
            console.log('Raw stored issues from utility function:', storedIssues);
          }

          // IMPORTANT: Also check for issues in the old format (without the userIssues_ prefix)
          if (!storedIssues || storedIssues.length === 0) {
            try {
              // Check all localStorage items for issues
              for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && !key.startsWith('userIssues_')) {
                  try {
                    const item = JSON.parse(localStorage.getItem(key) || '{}');
                    // Check if this looks like an issue
                    if (item && item.title && (item.id || item._id) &&
                        (item.user === currentUser.id || item.userId === currentUser.id)) {
                      console.log('Found issue in old format:', item);
                      storedIssues.push(item);
                    }
                  } catch (e) {
                    // Not a JSON item, skip
                  }
                }
              }
            } catch (e) {
              console.error('Error checking for issues in old format:', e);
            }
          }

          if (storedIssues && storedIssues.length > 0) {
            console.log('Found issues for user:', currentUser.id, storedIssues);

            // Make sure we have valid issues with required properties
            const validIssues = storedIssues.filter(issue =>
              issue && issue.title && (issue.id || issue._id)
            );

            console.log('Valid issues after filtering:', validIssues);

            // Make sure each issue has the user ID attached
            const issuesWithUser = validIssues.map(issue => ({
              ...issue,
              user: currentUser.id,
              userId: currentUser.id
            }));

            // Save the issues back to localStorage with the correct user ID
            localStorage.setItem(userIssuesKey, JSON.stringify(issuesWithUser));

            // IMPORTANT: Also save each issue individually using the utility function
            issuesWithUser.forEach(issue => {
              saveIssueForCurrentUser(issue);
            });

            setUserIssues(issuesWithUser);

            // Join issue rooms for each issue to receive updates
            // The joinIssueRoom method will now check if the issue belongs to the current user
            issuesWithUser.forEach(issue => {
              socketService.joinIssueRoom(issue.id || issue._id);
            });
          } else {
            // If no issues in localStorage, try to fetch from API
            try {
              const issuesResult = await issueService.getIssues({ user: currentUser.id || '' });
              console.log('Fetched issues from API:', issuesResult.data);

              if (issuesResult.data && issuesResult.data.length > 0) {
                // Add user ID to each issue
                const issuesWithUser = issuesResult.data.map(issue => ({
                  ...issue,
                  user: currentUser.id,
                  userId: currentUser.id
                }));

                // Save all issues to localStorage
                localStorage.setItem(userIssuesKey, JSON.stringify(issuesWithUser));

                // Also save each issue individually using the utility function
                issuesWithUser.forEach(issue => {
                  saveIssueForCurrentUser(issue);
                });

                setUserIssues(issuesWithUser);

                // Join issue rooms
                issuesWithUser.forEach(issue => {
                  socketService.joinIssueRoom(issue.id || issue._id);
                });
              } else {
                // IMPORTANT: Create a dummy issue for testing if no issues found
                console.log('No issues found, creating a dummy issue for testing');
                const dummyIssue = {
                  id: 'dummy-' + Date.now(),
                  title: 'Test Issue',
                  description: 'This is a test issue created automatically',
                  category: 'Other',
                  status: 'Open',
                  location: 'Test Location',
                  date: new Date().toISOString(),
                  createdAt: new Date().toISOString(),
                  user: currentUser.id,
                  userId: currentUser.id
                };

                // Save the dummy issue
                saveIssueForCurrentUser(dummyIssue);

                // Add to state
                setUserIssues([dummyIssue]);

                // Join issue room
                socketService.joinIssueRoom(dummyIssue.id);
              }
            } catch (apiErr) {
              console.error('Error fetching issues from API:', apiErr);
              setUserIssues([]);
            }
          }
        } catch (err) {
          console.error('Error in fetchUserIssues:', err);
          setUserIssues([]);
        }

        // Mock data for resources and challenges
        setUserResources([
          { id: 1, title: 'Garden Tools', category: 'Tools', status: 'Available', date: '2023-04-15' },
          { id: 2, title: 'Bicycle Pump', category: 'Sports', status: 'Borrowed', date: '2023-04-10' }
        ]);

        setUserChallenges([
          { id: 1, title: 'Reduce Plastic Use', progress: 75, endDate: '2023-05-15' },
          { id: 2, title: 'Bike to Work Week', progress: 40, endDate: '2023-04-30' },
          { id: 3, title: 'Local Food Challenge', progress: 90, endDate: '2023-05-05' }
        ]);

      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('Failed to load user data');
      } finally {
        setLoading(false);
      }
    };

    if (currentUser) {
      fetchUserData();

      // Connect to socket if not already connected
      if (!socketService.isConnected) {
        socketService.connect();
      }

      // Join user's room to receive updates
      socketService.joinUserRoom(currentUser.id);
    }
  }, [currentUser]);

  // Get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open':
        return <Badge bg="danger">Open</Badge>;
      case 'In Progress':
        return <Badge bg="warning">In Progress</Badge>;
      case 'Resolved':
        return <Badge bg="success">Resolved</Badge>;
      case 'Available':
        return <Badge bg="success">Available</Badge>;
      case 'Borrowed':
        return <Badge bg="info">Borrowed</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  // Format date
  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (error) {
      return dateString;
    }
  };

  // Get user's preferred dashboard view from preferences
  const preferredView = currentUser?.preferences?.dashboardView || 'overview';

  return (
    <Container>
      {/* Status Update Toast Notification */}
      <ToastContainer
        position="top-end"
        className="p-3"
        style={{ zIndex: 1060 }}
      >
        <Toast
          show={showStatusToast}
          onClose={() => setShowStatusToast(false)}
          delay={6000}
          autohide
          bg={statusNotification?.newStatus === 'Resolved' ? 'success' :
              statusNotification?.newStatus === 'In Progress' ? 'warning' : 'info'}
          className="text-white"
        >
          <Toast.Header closeButton>
            <FaBell className="me-2" />
            <strong className="me-auto">Issue Status Update</strong>
            <small>
              {statusNotification?.timestamp ?
                new Date(statusNotification.timestamp).toLocaleTimeString() :
                'Just now'}
            </small>
          </Toast.Header>
          <Toast.Body>
            <div>
              <strong>{statusNotification?.title}</strong> status changed from{' '}
              <Badge bg={
                statusNotification?.oldStatus === 'Resolved' ? 'success' :
                statusNotification?.oldStatus === 'In Progress' ? 'warning' : 'danger'
              }>
                {statusNotification?.oldStatus}
              </Badge>{' '}
              to{' '}
              <Badge bg={
                statusNotification?.newStatus === 'Resolved' ? 'success' :
                statusNotification?.newStatus === 'In Progress' ? 'warning' : 'danger'
              }>
                {statusNotification?.newStatus}
              </Badge>
            </div>
            {statusNotification?.comment && (
              <div className="mt-2">
                <small>Comment: {statusNotification.comment}</small>
              </div>
            )}
          </Toast.Body>
        </Toast>
      </ToastContainer>

      <h1 className="mb-4">My Dashboard</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-2">Loading your dashboard...</p>
        </div>
      ) : (
        <>
          {/* User Welcome Card */}
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <Row className="align-items-center">
                <Col md={2} className="text-center text-md-start mb-3 mb-md-0">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex">
                    <FaUser className="text-primary fs-1" />
                  </div>
                </Col>
                <Col md={6}>
                  <h2 className="mb-1">Welcome back, {currentUser?.name}!</h2>
                  <p className="text-muted mb-0">
                    Here's an overview of your activity and contributions to Urban Pulse.
                  </p>
                </Col>
                <Col md={4} className="d-flex justify-content-end align-items-center">
                  <div className="notification-wrapper me-3">
                    <NotificationDropdown />
                  </div>
                  <Button as={Link} to="/profile" variant="outline-primary">
                    View Profile
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Dashboard Tabs */}
          <Tab.Container defaultActiveKey={preferredView} onSelect={(key) => setActiveTab(key)}>
            <Row>
              <Col md={3} className="mb-4">
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-0">
                    <Nav variant="pills" className="flex-column">
                      <Nav.Item>
                        <Nav.Link eventKey="overview" className="rounded-0 px-4 py-3">
                          <FaUser className="me-2" /> Overview
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="issues" className="rounded-0 px-4 py-3">
                          <FaExclamationTriangle className="me-2" /> My Issues
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="resources" className="rounded-0 px-4 py-3">
                          <FaRecycle className="me-2" /> My Resources
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="challenges" className="rounded-0 px-4 py-3">
                          <FaLeaf className="me-2" /> My Challenges
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={9}>
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4">
                    <Tab.Content>
                      {/* Overview Tab */}
                      <Tab.Pane eventKey="overview">
                        <h4 className="mb-4">Activity Overview</h4>

                        <Row xs={1} md={3} className="g-4 mb-4">
                          <Col>
                            <Card className="border-0 bg-light h-100">
                              <Card.Body>
                                <div className="d-flex align-items-center mb-3">
                                  <div className="bg-danger bg-opacity-10 p-2 rounded me-3">
                                    <FaExclamationTriangle className="text-danger" />
                                  </div>
                                  <h6 className="mb-0">Issues Reported</h6>
                                </div>
                                <h3 className="mb-0">{userIssues.length}</h3>
                                <Link to="/issue-reporting" className="mt-3 d-block">View all issues</Link>
                              </Card.Body>
                            </Card>
                          </Col>

                          <Col>
                            <Card className="border-0 bg-light h-100">
                              <Card.Body>
                                <div className="d-flex align-items-center mb-3">
                                  <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                                    <FaRecycle className="text-success" />
                                  </div>
                                  <h6 className="mb-0">Resources Shared</h6>
                                </div>
                                <h3 className="mb-0">{userResources.length}</h3>
                                <Link to="/resource-sharing" className="mt-3 d-block">View all resources</Link>
                              </Card.Body>
                            </Card>
                          </Col>

                          <Col>
                            <Card className="border-0 bg-light h-100">
                              <Card.Body>
                                <div className="d-flex align-items-center mb-3">
                                  <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                                    <FaLeaf className="text-primary" />
                                  </div>
                                  <h6 className="mb-0">Active Challenges</h6>
                                </div>
                                <h3 className="mb-0">{userChallenges.length}</h3>
                                <Link to="/sustainable-living" className="mt-3 d-block">View all challenges</Link>
                              </Card.Body>
                            </Card>
                          </Col>
                        </Row>

                        <h5 className="mb-3">Recent Activity</h5>

                        {/* Show latest issue section if there are issues, otherwise show a placeholder */}
                        {userIssues && userIssues.length > 0 ? (
                          <div className="mb-4">
                            <h6 className="text-muted mb-3">Latest Reported Issue</h6>
                            <Card className="border-0 bg-light">
                              <Card.Body>
                                <div className="d-flex justify-content-between align-items-start">
                                  <div>
                                    <h5>{userIssues[0].title}</h5>
                                    <div className="d-flex align-items-center mb-2">
                                      <Badge bg="secondary" className="me-2">{userIssues[0].category}</Badge>
                                      {getStatusBadge(userIssues[0].status)}
                                    </div>
                                    <div className="d-flex align-items-center text-muted small mb-2">
                                      <FaMapMarkerAlt className="me-1" />
                                      <span>{userIssues[0].location}</span>
                                    </div>
                                    {userIssues[0].statusUpdates && userIssues[0].statusUpdates.length > 0 && (
                                      <div className="mt-2 p-2 bg-white rounded">
                                        <div className="d-flex align-items-center mb-1">
                                          <small className="text-muted me-2">Latest Update:</small>
                                          <small className="text-muted">
                                            {formatDate(userIssues[0].statusUpdates[userIssues[0].statusUpdates.length - 1].updatedAt)}
                                          </small>
                                        </div>
                                        {userIssues[0].statusUpdates[userIssues[0].statusUpdates.length - 1].comment && (
                                          <div className="small">
                                            "{userIssues[0].statusUpdates[userIssues[0].statusUpdates.length - 1].comment}"
                                          </div>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                  <div className="text-end">
                                    <div className="text-muted small mb-2">
                                      <FaCalendarAlt className="me-1" />
                                      {formatDate(userIssues[0].date || userIssues[0].createdAt)}
                                    </div>
                                    <Button
                                      as={Link}
                                      to={`/issue-reporting?id=${userIssues[0].id || userIssues[0]._id}`}
                                      variant="outline-primary"
                                      size="sm"
                                    >
                                      View Details
                                    </Button>
                                  </div>
                                </div>
                              </Card.Body>
                            </Card>
                          </div>
                        ) : (
                          <div className="mb-4">
                            <h6 className="text-muted mb-3">Latest Reported Issue</h6>
                            <Card className="border-0 bg-light">
                              <Card.Body className="text-center py-4">
                                <div className="text-muted">
                                  <p>Your reported issues will appear here.</p>
                                  <Button as={Link} to="/issue-reporting" variant="primary" size="sm">
                                    Report an Issue
                                  </Button>
                                </div>
                              </Card.Body>
                            </Card>
                          </div>
                        )}

                        {userChallenges.length > 0 && (
                          <div>
                            <h6 className="text-muted mb-3">Current Challenge Progress</h6>
                            <Card className="border-0 bg-light">
                              <Card.Body>
                                <div className="d-flex justify-content-between align-items-start">
                                  <div>
                                    <h5>{userChallenges[0].title}</h5>
                                    <div className="progress mt-2" style={{ height: '10px', width: '200px' }}>
                                      <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: `${userChallenges[0].progress}%` }}
                                        aria-valuenow={userChallenges[0].progress}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                      ></div>
                                    </div>
                                    <div className="mt-1 text-muted small">
                                      {userChallenges[0].progress}% complete
                                    </div>
                                  </div>
                                  <div className="text-end">
                                    <div className="text-muted small mb-2">
                                      <FaCalendarAlt className="me-1" />
                                      Ends: {formatDate(userChallenges[0].endDate)}
                                    </div>
                                    <Button
                                      as={Link}
                                      to="/sustainable-living"
                                      variant="outline-primary"
                                      size="sm"
                                    >
                                      View Challenge
                                    </Button>
                                  </div>
                                </div>
                              </Card.Body>
                            </Card>
                          </div>
                        )}
                      </Tab.Pane>

                      {/* Issues Tab */}
                      <Tab.Pane eventKey="issues">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <h4 className="mb-0">My Reported Issues</h4>
                          <Button as={Link} to="/issue-reporting" variant="primary">
                            Report New Issue
                          </Button>
                        </div>

                        {/* Always show the table, never show the "no issues" message */}
                        {(
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead>
                                <tr>
                                  <th>Title</th>
                                  <th>Category</th>
                                  <th>Status</th>
                                  <th>Date</th>
                                  <th>Location</th>
                                  <th>Volunteer</th>
                                  <th>Last Update</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {userIssues && userIssues.length > 0 ? (
                                  userIssues.map(issue => (
                                    <tr key={issue.id || issue._id}>
                                      <td>{issue.title}</td>
                                      <td>{issue.category}</td>
                                      <td>{getStatusBadge(issue.status)}</td>
                                      <td>{formatDate(issue.date || issue.createdAt)}</td>
                                      <td>{issue.location}</td>
                                      <td>
                                        {issue.volunteer ? (
                                          <Badge bg="info" className="d-flex align-items-center">
                                            <FaHandsHelping className="me-1" />
                                            {typeof issue.volunteer === 'object' ? issue.volunteer.name : 'Volunteer'}
                                          </Badge>
                                        ) : (
                                          <small className="text-muted">None assigned</small>
                                        )}
                                      </td>
                                      <td>
                                        {issue.statusUpdates && issue.statusUpdates.length > 0 ? (
                                          <small>
                                            {formatDate(issue.statusUpdates[issue.statusUpdates.length - 1].updatedAt)}
                                            {issue.statusUpdates[issue.statusUpdates.length - 1].comment && (
                                              <div className="text-muted small">
                                                "{issue.statusUpdates[issue.statusUpdates.length - 1].comment.substring(0, 30)}
                                                {issue.statusUpdates[issue.statusUpdates.length - 1].comment.length > 30 ? '...' : ''}"
                                              </div>
                                            )}
                                          </small>
                                        ) : (
                                          <small className="text-muted">No updates yet</small>
                                        )}
                                      </td>
                                      <td>
                                        <Button
                                          as={Link}
                                          to={`/issue-reporting?id=${issue.id || issue._id}`}
                                          variant="outline-primary"
                                          size="sm"
                                        >
                                          View
                                        </Button>
                                      </td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td colSpan="8" className="text-center py-4">
                                      <div className="text-muted">
                                        <p>Your reported issues will appear here.</p>
                                        <Button as={Link} to="/issue-reporting" variant="primary" size="sm">
                                          Report an Issue
                                        </Button>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </Tab.Pane>

                      {/* Resources Tab */}
                      <Tab.Pane eventKey="resources">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <h4 className="mb-0">My Shared Resources</h4>
                          <Button as={Link} to="/resource-sharing/share-item" variant="primary">
                            Share New Resource
                          </Button>
                        </div>

                        {userResources.length === 0 ? (
                          <Alert variant="info">
                            You haven't shared any resources yet. Share items you don't use frequently to help build a sustainable community.
                          </Alert>
                        ) : (
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead>
                                <tr>
                                  <th>Title</th>
                                  <th>Category</th>
                                  <th>Status</th>
                                  <th>Date Added</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {userResources.map(resource => (
                                  <tr key={resource.id}>
                                    <td>{resource.title}</td>
                                    <td>{resource.category}</td>
                                    <td>{getStatusBadge(resource.status)}</td>
                                    <td>{formatDate(resource.date)}</td>
                                    <td>
                                      <Button
                                        as={Link}
                                        to={`/resource-sharing/items/${resource.id}`}
                                        variant="outline-primary"
                                        size="sm"
                                      >
                                        Manage
                                      </Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </Tab.Pane>

                      {/* Challenges Tab */}
                      <Tab.Pane eventKey="challenges">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <h4 className="mb-0">My Challenges</h4>
                          <Button as={Link} to="/sustainable-living" variant="primary">
                            Join New Challenge
                          </Button>
                        </div>

                        {userChallenges.length === 0 ? (
                          <Alert variant="info">
                            You haven't joined any challenges yet. Challenges are a fun way to build sustainable habits.
                          </Alert>
                        ) : (
                          <Row xs={1} md={2} className="g-4">
                            {userChallenges.map(challenge => (
                              <Col key={challenge.id}>
                                <Card className="h-100 border-0 shadow-sm">
                                  <Card.Body>
                                    <h5>{challenge.title}</h5>
                                    <div className="d-flex justify-content-between align-items-center text-muted small mb-3">
                                      <span>Progress</span>
                                      <span>{challenge.progress}%</span>
                                    </div>
                                    <div className="progress mb-3" style={{ height: '10px' }}>
                                      <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: `${challenge.progress}%` }}
                                        aria-valuenow={challenge.progress}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                      ></div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                      <div className="text-muted small">
                                        <FaCalendarAlt className="me-1" />
                                        Ends: {formatDate(challenge.endDate)}
                                      </div>
                                      <Button
                                        as={Link}
                                        to="/sustainable-living"
                                        variant="outline-primary"
                                        size="sm"
                                      >
                                        View Details
                                      </Button>
                                    </div>
                                  </Card.Body>
                                </Card>
                              </Col>
                            ))}
                          </Row>
                        )}
                      </Tab.Pane>
                    </Tab.Content>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Tab.Container>
        </>
      )}
    </Container>
  );
};

export default UserDashboardPage;
