import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Tab, Nav, Button, Image, Badge, Alert, Toast } from 'react-bootstrap';
import { 
  FaBell, 
  FaUser, 
  FaUpload, 
  FaHeart, 
  FaCheck, 
  FaComment, 
  FaTools, 
  FaExchangeAlt,
  FaEye,
  FaEnvelope
} from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import notificationService from '../../services/notificationService';
import './ResourceNotificationFlow.css';

/**
 * Component to demonstrate the notification flow for resource sharing
 * with user-specific notification routing
 */
const ResourceNotificationFlow = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('posting');
  const [demoStep, setDemoStep] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [toastData, setToastData] = useState(null);
  
  // Mock user data
  const users = {
    userA: { 
      id: 'user-a-id',
      name: 'User A', 
      avatar: 'https://ui-avatars.com/api/?name=User+A&background=0D8ABC&color=fff' 
    },
    userB: { 
      id: 'user-b-id',
      name: 'User B', 
      avatar: 'https://ui-avatars.com/api/?name=User+B&background=BC0D8A&color=fff' 
    },
    userC: { 
      id: 'user-c-id',
      name: 'User C', 
      avatar: 'https://ui-avatars.com/api/?name=User+C&background=8ABC0D&color=fff' 
    }
  };
  
  // Mock resource data
  const resource = {
    id: 'resource-123',
    title: 'Garden Tools Set',
    description: 'Complete set of gardening tools including shovel, rake, and pruning shears.',
    category: 'Tools',
    image: 'https://via.placeholder.com/150?text=Garden+Tools'
  };

  // Determine which user is the "current" user for the demo
  const getCurrentUser = () => {
    if (activeTab === 'posting') {
      return demoStep === 1 ? users.userA : (demoStep === 2 ? users.userB : users.userC);
    } else {
      return demoStep <= 2 ? users.userB : users.userA;
    }
  };
  
  // Handle next step in the demo
  const handleNextStep = () => {
    setDemoStep(prevStep => {
      const newStep = prevStep + 1;
      
      // Show toast notifications at appropriate steps
      if (activeTab === 'posting' && newStep === 3) {
        // User B receives notification about new resource
        if (getCurrentUser().id === users.userB.id) {
          showNotificationToast({
            title: 'New Resource Available',
            message: `${users.userA.name} has shared a new resource: ${resource.title}`,
            type: 'new-resource',
            sender: users.userA
          });
        }
      } else if (activeTab === 'interest' && newStep === 3) {
        // User A receives notification about User B's interest
        if (getCurrentUser().id === users.userA.id) {
          showNotificationToast({
            title: 'New Interest in Your Resource',
            message: `${users.userB.name} is interested in your resource: ${resource.title}`,
            type: 'interest',
            sender: users.userB
          });
        }
      }
      
      return newStep;
    });
  };
  
  // Reset demo
  const resetDemo = () => {
    setDemoStep(1);
  };
  
  // Show notification toast
  const showNotificationToast = (data) => {
    setToastData(data);
    setShowToast(true);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };
  
  // Handle tab change
  const handleTabChange = (key) => {
    setActiveTab(key);
    resetDemo();
  };

  return (
    <Container className="resource-notification-flow my-4">
      <h3 className="text-center mb-4">Resource Sharing Notification Flow</h3>
      <p className="text-center text-muted mb-4">
        This demonstration shows how notifications are delivered to specific users when resources are shared and when interest is expressed.
        <strong className="d-block mt-2">Note: Users do not receive notifications about their own actions.</strong>
      </p>
      
      <Tab.Container activeKey={activeTab} onSelect={handleTabChange}>
        <Nav variant="tabs" className="mb-4 justify-content-center">
          <Nav.Item>
            <Nav.Link eventKey="posting">Resource Posting Notification</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="interest">Interest in Resource Notification</Nav.Link>
          </Nav.Item>
        </Nav>
        
        <Tab.Content>
          {/* Resource Posting Notification Flow */}
          <Tab.Pane eventKey="posting">
            <Card className="shadow-sm mb-4">
              <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Resource Posting Notification Flow</h5>
                <div className="current-user-indicator d-flex align-items-center">
                  <small className="me-2">Current View:</small>
                  <Image 
                    src={getCurrentUser().avatar} 
                    roundedCircle 
                    width={30} 
                    height={30} 
                    className="me-1" 
                  />
                  <span>{getCurrentUser().name}</span>
                </div>
              </Card.Header>
              <Card.Body>
                <p className="text-center mb-4">
                  This demo illustrates how notifications work when a user posts a new resource.
                  <strong className="d-block mt-1">
                    {demoStep === 1 ? "User A is posting a resource" : 
                     demoStep === 2 ? "User B receives a notification about the new resource" : 
                     "User C also receives a notification about the new resource"}
                  </strong>
                </p>
                
                {/* Step controls */}
                <div className="d-flex justify-content-between mb-4">
                  <Button 
                    variant="outline-secondary" 
                    onClick={resetDemo}
                    disabled={demoStep === 1}
                  >
                    Reset Demo
                  </Button>
                  <div className="step-indicators d-flex">
                    {[1, 2, 3].map(step => (
                      <div 
                        key={step} 
                        className={`step-indicator ${demoStep >= step ? 'active' : ''} ${demoStep === step ? 'current' : ''}`}
                      />
                    ))}
                  </div>
                  <Button 
                    variant="primary" 
                    onClick={handleNextStep}
                    disabled={demoStep >= 3}
                  >
                    {demoStep === 1 ? 'Post Resource' : 'Next Step'}
                  </Button>
                </div>
                
                {/* Demo visualization */}
                <div className="demo-visualization">
                  {demoStep === 1 && (
                    <Row>
                      <Col lg={6} className="mx-auto">
                        <Card className="user-screen">
                          <Card.Header className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <Image src={users.userA.avatar} roundedCircle width={30} height={30} className="me-2" />
                              <span>{users.userA.name}</span>
                            </div>
                            <FaBell />
                          </Card.Header>
                          <Card.Body>
                            <div className="resource-form">
                              <h5 className="mb-3">Share a Resource</h5>
                              <div className="form-preview p-3 border rounded">
                                <div className="mb-3 text-center">
                                  <img src={resource.image} alt="Resource" className="img-thumbnail mb-2" style={{ maxWidth: '150px' }} />
                                  <div className="upload-overlay">
                                    <FaUpload />
                                  </div>
                                </div>
                                <div className="mb-3">
                                  <label className="form-label">Title</label>
                                  <div className="form-control">{resource.title}</div>
                                </div>
                                <div className="mb-3">
                                  <label className="form-label">Category</label>
                                  <div className="form-control">{resource.category}</div>
                                </div>
                                <div className="mb-3">
                                  <label className="form-label">Description</label>
                                  <div className="form-control description-field">{resource.description}</div>
                                </div>
                                <Button variant="success" className="w-100 mt-2">
                                  <FaUpload className="me-2" /> Share Resource
                                </Button>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  )}
                  
                  {demoStep === 2 && (
                    <Row>
                      <Col lg={6} className="mx-auto">
                        <Card className="user-screen">
                          <Card.Header className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <Image src={users.userB.avatar} roundedCircle width={30} height={30} className="me-2" />
                              <span>{users.userB.name}</span>
                            </div>
                            <div className="position-relative">
                              <FaBell className="notification-bell animated" />
                              <Badge bg="danger" pill className="notification-badge">1</Badge>
                            </div>
                          </Card.Header>
                          <Card.Body>
                            <div className="notification-popup new-resource-notification animated-popup">
                              <div className="notification-header">
                                <FaTools className="me-2 text-primary" /> New Resource Available
                              </div>
                              <div className="notification-content">
                                <div className="d-flex align-items-center mb-3">
                                  <Image src={users.userA.avatar} roundedCircle width={30} height={30} className="me-2" />
                                  <div>
                                    <strong>{users.userA.name}</strong> shared a new resource
                                  </div>
                                </div>
                                <div className="resource-preview d-flex">
                                  <img src={resource.image} alt="Resource" className="img-thumbnail me-3" style={{ width: '80px', height: '80px' }} />
                                  <div>
                                    <h6>{resource.title}</h6>
                                    <div className="small text-muted mb-2">{resource.category}</div>
                                    <p className="small">{resource.description.substring(0, 100)}...</p>
                                  </div>
                                </div>
                                <div className="mt-3 d-flex">
                                  <Button variant="outline-primary" size="sm" className="me-2">
                                    <FaEye className="me-1" /> View Details
                                  </Button>
                                  <Button variant="outline-secondary" size="sm">
                                    <FaUser className="me-1" /> View Profile
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  )}
                  
                  {demoStep === 3 && (
                    <Row>
                      <Col lg={6} className="mx-auto">
                        <Card className="user-screen">
                          <Card.Header className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <Image src={users.userC.avatar} roundedCircle width={30} height={30} className="me-2" />
                              <span>{users.userC.name}</span>
                            </div>
                            <div className="position-relative">
                              <FaBell className="notification-bell animated" />
                              <Badge bg="danger" pill className="notification-badge">1</Badge>
                            </div>
                          </Card.Header>
                          <Card.Body>
                            <div className="notification-center">
                              <div className="notification-center-header d-flex justify-content-between align-items-center p-3 border-bottom">
                                <h6 className="mb-0">Notifications</h6>
                                <Button variant="link" size="sm" className="p-0">Mark all as read</Button>
                              </div>
                              <div className="notification-list">
                                <div className="notification-item unread">
                                  <div className="d-flex">
                                    <div className="notification-icon me-3">
                                      <FaTools className="text-primary" />
                                    </div>
                                    <div className="notification-content">
                                      <div className="notification-title">New Resource Available</div>
                                      <div className="notification-message">
                                        {users.userA.name} has shared a new resource: {resource.title}
                                      </div>
                                      <div className="notification-timestamp">Just now</div>
                                      <div className="notification-actions mt-2">
                                        <Button variant="outline-primary" size="sm">View Resource</Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Tab.Pane>
          
          {/* Interest in Resource Notification Flow */}
          <Tab.Pane eventKey="interest">
            <Card className="shadow-sm mb-4">
              <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Interest in Resource Notification Flow</h5>
                <div className="current-user-indicator d-flex align-items-center">
                  <small className="me-2">Current View:</small>
                  <Image 
                    src={getCurrentUser().avatar} 
                    roundedCircle 
                    width={30} 
                    height={30} 
                    className="me-1" 
                  />
                  <span>{getCurrentUser().name}</span>
                </div>
              </Card.Header>
              <Card.Body>
                <p className="text-center mb-4">
                  This demo illustrates how notifications work when a user expresses interest in a resource.
                  <strong className="d-block mt-1">
                    {demoStep === 1 ? "User B is viewing User A's resource" : 
                     demoStep === 2 ? "User B expresses interest in the resource" : 
                     "User A receives a notification about User B's interest"}
                  </strong>
                </p>
                
                {/* Step controls */}
                <div className="d-flex justify-content-between mb-4">
                  <Button 
                    variant="outline-secondary" 
                    onClick={resetDemo}
                    disabled={demoStep === 1}
                  >
                    Reset Demo
                  </Button>
                  <div className="step-indicators d-flex">
                    {[1, 2, 3].map(step => (
                      <div 
                        key={step} 
                        className={`step-indicator ${demoStep >= step ? 'active' : ''} ${demoStep === step ? 'current' : ''}`}
                      />
                    ))}
                  </div>
                  <Button 
                    variant="primary" 
                    onClick={handleNextStep}
                    disabled={demoStep >= 3}
                  >
                    {demoStep === 1 ? 'Express Interest' : 'Next Step'}
                  </Button>
                </div>
                
                {/* Demo visualization */}
                <div className="demo-visualization">
                  {demoStep === 1 && (
                    <Row>
                      <Col lg={6} className="mx-auto">
                        <Card className="user-screen">
                          <Card.Header className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <Image src={users.userB.avatar} roundedCircle width={30} height={30} className="me-2" />
                              <span>{users.userB.name}</span>
                            </div>
                            <FaBell />
                          </Card.Header>
                          <Card.Body>
                            <div className="resource-detail">
                              <div className="d-flex align-items-center mb-3">
                                <Image src={users.userA.avatar} roundedCircle width={30} height={30} className="me-2" />
                                <span>Posted by <strong>{users.userA.name}</strong></span>
                              </div>
                              <div className="text-center mb-3">
                                <img src={resource.image} alt="Resource" className="img-thumbnail mb-2" style={{ maxWidth: '150px' }} />
                              </div>
                              <h5>{resource.title}</h5>
                              <p>{resource.description}</p>
                              <div className="d-flex justify-content-between mb-3">
                                <Badge bg="secondary">{resource.category}</Badge>
                                <span className="text-muted small">Posted today</span>
                              </div>
                              <div className="mt-3">
                                <Button variant="outline-danger" className="w-100 interest-button">
                                  <FaHeart className="me-2" /> Express Interest
                                </Button>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  )}
                  
                  {demoStep === 2 && (
                    <Row>
                      <Col lg={6} className="mx-auto">
                        <Card className="user-screen">
                          <Card.Header className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <Image src={users.userB.avatar} roundedCircle width={30} height={30} className="me-2" />
                              <span>{users.userB.name}</span>
                            </div>
                            <FaBell />
                          </Card.Header>
                          <Card.Body>
                            <div className="interest-confirmation">
                              <Alert variant="success" className="animated-alert">
                                <FaCheck className="me-2" /> Interest expressed successfully!
                              </Alert>
                              <div className="text-center mb-3">
                                <img src={resource.image} alt="Resource" className="img-thumbnail mb-2" style={{ maxWidth: '120px' }} />
                                <h6>{resource.title}</h6>
                              </div>
                              <div className="confirmation-message p-3 border rounded bg-light">
                                <p className="mb-2">Your interest has been sent to <strong>{users.userA.name}</strong>.</p>
                                <p className="mb-0 small">They will be notified and can contact you if the resource is available.</p>
                              </div>
                              <div className="mt-3 d-flex justify-content-between">
                                <Button variant="outline-primary" size="sm">
                                  <FaComment className="me-1" /> Send Message
                                </Button>
                                <Button variant="outline-secondary" size="sm">
                                  <FaEye className="me-1" /> View Other Resources
                                </Button>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  )}
                  
                  {demoStep === 3 && (
                    <Row>
                      <Col lg={6} className="mx-auto">
                        <Card className="user-screen">
                          <Card.Header className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <Image src={users.userA.avatar} roundedCircle width={30} height={30} className="me-2" />
                              <span>{users.userA.name}</span>
                            </div>
                            <div className="position-relative">
                              <FaBell className="notification-bell animated" />
                              <Badge bg="danger" pill className="notification-badge">1</Badge>
                            </div>
                          </Card.Header>
                          <Card.Body>
                            <div className="notification-popup interest-notification animated-popup">
                              <div className="notification-header">
                                <FaHeart className="me-2 text-danger" /> New Interest in Your Resource
                              </div>
                              <div className="notification-content">
                                <div className="d-flex align-items-center mb-3">
                                  <Image src={users.userB.avatar} roundedCircle width={30} height={30} className="me-2" />
                                  <div>
                                    <strong>{users.userB.name}</strong> is interested in your resource
                                  </div>
                                </div>
                                <div className="resource-preview d-flex">
                                  <img src={resource.image} alt="Resource" className="img-thumbnail me-3" style={{ width: '80px', height: '80px' }} />
                                  <div>
                                    <h6>{resource.title}</h6>
                                    <div className="small text-muted mb-2">{resource.category}</div>
                                    <p className="small message-preview">"I'm interested in your {resource.title}. Is it still available?"</p>
                                  </div>
                                </div>
                                <div className="mt-3 d-flex">
                                  <Button variant="primary" size="sm" className="me-2">
                                    <FaComment className="me-1" /> Contact User
                                  </Button>
                                  <Button variant="outline-secondary" size="sm">
                                    <FaUser className="me-1" /> View Profile
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
      
      {/* Toast notification */}
      {toastData && (
        <div className="notification-toast-container">
          <Toast 
            show={showToast} 
            onClose={() => setShowToast(false)}
            className={`notification-toast ${toastData.type === 'interest' ? 'interest-toast' : 'resource-toast'}`}
          >
            <Toast.Header closeButton>
              {toastData.type === 'interest' ? (
                <FaHeart className="me-2 text-danger" />
              ) : (
                <FaTools className="me-2 text-primary" />
              )}
              <strong className="me-auto">{toastData.title}</strong>
              <small>just now</small>
            </Toast.Header>
            <Toast.Body>
              <div className="d-flex">
                <Image 
                  src={toastData.sender.avatar} 
                  roundedCircle 
                  width={40} 
                  height={40} 
                  className="me-2" 
                />
                <div>
                  {toastData.message}
                </div>
              </div>
            </Toast.Body>
          </Toast>
        </div>
      )}
    </Container>
  );
};

export default ResourceNotificationFlow;
