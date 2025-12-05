import React, { useState } from 'react';
import { Container, Row, Col, Card, Tab, Nav, Badge, Button, Image, Alert } from 'react-bootstrap';
import { 
  FaBell, 
  FaUser, 
  FaUpload, 
  FaHeart, 
  FaCheck, 
  FaComment, 
  FaEnvelope, 
  FaTools, 
  FaBook, 
  FaExchangeAlt 
} from 'react-icons/fa';
import './NotificationFlowDemo.css';

/**
 * Component to demonstrate the notification flow for resource sharing
 */
const NotificationFlowDemo = () => {
  // State for the active tab
  const [activeTab, setActiveTab] = useState('posting');
  
  // State to track the demo steps
  const [postingStep, setPostingStep] = useState(1);
  const [interestStep, setInterestStep] = useState(1);
  
  // Mock user data
  const users = {
    userA: { 
      name: 'User A', 
      avatar: 'https://ui-avatars.com/api/?name=User+A&background=0D8ABC&color=fff' 
    },
    userB: { 
      name: 'User B', 
      avatar: 'https://ui-avatars.com/api/?name=User+B&background=BC0D8A&color=fff' 
    },
    userC: { 
      name: 'User C', 
      avatar: 'https://ui-avatars.com/api/?name=User+C&background=8ABC0D&color=fff' 
    }
  };
  
  // Mock resource data
  const resource = {
    title: 'Garden Tools Set',
    description: 'Complete set of gardening tools including shovel, rake, and pruning shears.',
    category: 'Tools',
    image: 'https://via.placeholder.com/150?text=Garden+Tools'
  };
  
  // Handle posting a resource
  const handlePostResource = () => {
    setPostingStep(prevStep => prevStep + 1);
  };
  
  // Handle expressing interest
  const handleExpressInterest = () => {
    setInterestStep(prevStep => prevStep + 1);
  };
  
  // Handle responding to interest
  const handleRespondToInterest = () => {
    setInterestStep(prevStep => prevStep + 1);
  };
  
  // Reset demos
  const resetPostingDemo = () => {
    setPostingStep(1);
  };
  
  const resetInterestDemo = () => {
    setInterestStep(1);
  };

  return (
    <Container className="notification-flow-demo my-4">
      <h3 className="text-center mb-4">Resource Sharing Notification Flow</h3>
      
      <Tab.Container activeKey={activeTab} onSelect={key => {
        setActiveTab(key);
        if (key === 'posting') resetPostingDemo();
        if (key === 'interest') resetInterestDemo();
      }}>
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
            <Row className="mb-4">
              <Col md={12}>
                <Card className="shadow-sm">
                  <Card.Header className="bg-primary text-white">
                    <h5 className="mb-0">Resource Posting Notification Flow</h5>
                  </Card.Header>
                  <Card.Body>
                    <p className="text-center mb-4">
                      This demo illustrates how notifications work when a user posts a new resource.
                    </p>
                    
                    {/* Step controls */}
                    <div className="d-flex justify-content-between mb-4">
                      <Button 
                        variant="outline-secondary" 
                        onClick={resetPostingDemo}
                        disabled={postingStep === 1}
                      >
                        Reset Demo
                      </Button>
                      <Button 
                        variant="primary" 
                        onClick={handlePostResource}
                        disabled={postingStep >= 3}
                      >
                        {postingStep === 1 ? 'Start Demo' : 'Next Step'}
                      </Button>
                    </div>
                    
                    {/* Demo visualization */}
                    <div className="demo-visualization">
                      {/* User A's screen */}
                      <Row className="mb-4">
                        <Col md={4}>
                          <div className="user-label">
                            <Image src={users.userA.avatar} roundedCircle width={40} height={40} className="me-2" />
                            <span>{users.userA.name}</span>
                          </div>
                        </Col>
                        <Col md={8}>
                          <Card className="user-screen">
                            <Card.Header className="d-flex justify-content-between align-items-center">
                              <span>Urban Pulse</span>
                              <FaBell />
                            </Card.Header>
                            <Card.Body>
                              {postingStep === 1 && (
                                <div className="resource-form">
                                  <h6>Share a Resource</h6>
                                  <div className="form-preview">
                                    <div className="mb-2"><strong>Title:</strong> {resource.title}</div>
                                    <div className="mb-2"><strong>Description:</strong> {resource.description}</div>
                                    <div className="mb-2"><strong>Category:</strong> {resource.category}</div>
                                    <div className="text-center">
                                      <img src={resource.image} alt="Resource" className="img-thumbnail mb-2" style={{ maxWidth: '100px' }} />
                                    </div>
                                    <Button variant="success" className="w-100">
                                      <FaUpload className="me-2" /> Share Resource
                                    </Button>
                                  </div>
                                </div>
                              )}
                              
                              {postingStep >= 2 && (
                                <div className="resource-confirmation">
                                  <Alert variant="success">
                                    <FaCheck className="me-2" /> Resource shared successfully!
                                  </Alert>
                                  <div className="text-center">
                                    <img src={resource.image} alt="Resource" className="img-thumbnail mb-2" style={{ maxWidth: '100px' }} />
                                    <h6>{resource.title}</h6>
                                    <p className="small">{resource.description}</p>
                                  </div>
                                </div>
                              )}
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                      
                      {/* Users B and C's screens */}
                      {postingStep >= 3 && (
                        <>
                          <Row className="mb-4">
                            <Col md={4}>
                              <div className="user-label">
                                <Image src={users.userB.avatar} roundedCircle width={40} height={40} className="me-2" />
                                <span>{users.userB.name}</span>
                              </div>
                            </Col>
                            <Col md={8}>
                              <Card className="user-screen">
                                <Card.Header className="d-flex justify-content-between align-items-center">
                                  <span>Urban Pulse</span>
                                  <div className="position-relative">
                                    <FaBell />
                                    <Badge bg="danger" pill className="notification-badge">1</Badge>
                                  </div>
                                </Card.Header>
                                <Card.Body>
                                  <div className="notification-popup">
                                    <div className="notification-header">
                                      <FaBell className="me-2" /> New Notification
                                    </div>
                                    <div className="notification-content">
                                      <div className="d-flex align-items-center mb-2">
                                        <Image src={users.userA.avatar} roundedCircle width={30} height={30} className="me-2" />
                                        <strong>{users.userA.name}</strong> shared a new resource
                                      </div>
                                      <div className="resource-preview d-flex align-items-center">
                                        <img src={resource.image} alt="Resource" className="img-thumbnail me-2" style={{ width: '50px', height: '50px' }} />
                                        <div>
                                          <div><strong>{resource.title}</strong></div>
                                          <div className="small text-muted">{resource.category}</div>
                                        </div>
                                      </div>
                                      <div className="mt-2">
                                        <Button variant="outline-primary" size="sm">View Resource</Button>
                                      </div>
                                    </div>
                                  </div>
                                </Card.Body>
                              </Card>
                            </Col>
                          </Row>
                          
                          <Row>
                            <Col md={4}>
                              <div className="user-label">
                                <Image src={users.userC.avatar} roundedCircle width={40} height={40} className="me-2" />
                                <span>{users.userC.name}</span>
                              </div>
                            </Col>
                            <Col md={8}>
                              <Card className="user-screen">
                                <Card.Header className="d-flex justify-content-between align-items-center">
                                  <span>Urban Pulse</span>
                                  <div className="position-relative">
                                    <FaBell />
                                    <Badge bg="danger" pill className="notification-badge">1</Badge>
                                  </div>
                                </Card.Header>
                                <Card.Body>
                                  <div className="notification-center">
                                    <h6>Notifications</h6>
                                    <div className="notification-item unread">
                                      <div className="d-flex">
                                        <div className="me-2">
                                          <FaTools className="text-primary" />
                                        </div>
                                        <div>
                                          <div className="notification-title">New Resource Available</div>
                                          <div className="notification-message">
                                            {users.userA.name} has shared a new resource: {resource.title}
                                          </div>
                                          <div className="notification-timestamp">Just now</div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </Card.Body>
                              </Card>
                            </Col>
                          </Row>
                        </>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Tab.Pane>
          
          {/* Interest in Resource Notification Flow */}
          <Tab.Pane eventKey="interest">
            <Row className="mb-4">
              <Col md={12}>
                <Card className="shadow-sm">
                  <Card.Header className="bg-primary text-white">
                    <h5 className="mb-0">Interest in Resource Notification Flow</h5>
                  </Card.Header>
                  <Card.Body>
                    <p className="text-center mb-4">
                      This demo illustrates how notifications work when a user expresses interest in a resource.
                    </p>
                    
                    {/* Step controls */}
                    <div className="d-flex justify-content-between mb-4">
                      <Button 
                        variant="outline-secondary" 
                        onClick={resetInterestDemo}
                        disabled={interestStep === 1}
                      >
                        Reset Demo
                      </Button>
                      <Button 
                        variant="primary" 
                        onClick={interestStep === 1 ? handleExpressInterest : handleRespondToInterest}
                        disabled={interestStep >= 3}
                      >
                        {interestStep === 1 ? 'Start Demo' : 'Next Step'}
                      </Button>
                    </div>
                    
                    {/* Demo visualization */}
                    <div className="demo-visualization">
                      {/* User B's screen */}
                      <Row className="mb-4">
                        <Col md={4}>
                          <div className="user-label">
                            <Image src={users.userB.avatar} roundedCircle width={40} height={40} className="me-2" />
                            <span>{users.userB.name}</span>
                          </div>
                        </Col>
                        <Col md={8}>
                          <Card className="user-screen">
                            <Card.Header className="d-flex justify-content-between align-items-center">
                              <span>Urban Pulse</span>
                              <FaBell />
                            </Card.Header>
                            <Card.Body>
                              {interestStep === 1 && (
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
                                  <div className="d-flex justify-content-between">
                                    <Badge bg="secondary">{resource.category}</Badge>
                                    <span className="text-muted small">Posted today</span>
                                  </div>
                                  <div className="mt-3">
                                    <Button variant="outline-danger" className="w-100">
                                      <FaHeart className="me-2" /> Express Interest
                                    </Button>
                                  </div>
                                </div>
                              )}
                              
                              {interestStep >= 2 && (
                                <div className="interest-confirmation">
                                  <Alert variant="success">
                                    <FaCheck className="me-2" /> Interest expressed successfully!
                                  </Alert>
                                  <div className="text-center">
                                    <img src={resource.image} alt="Resource" className="img-thumbnail mb-2" style={{ maxWidth: '100px' }} />
                                    <h6>{resource.title}</h6>
                                    <p className="small">{resource.description}</p>
                                  </div>
                                  <div className="mt-3">
                                    <p className="text-center">
                                      <strong>{users.userA.name}</strong> will be notified of your interest.
                                    </p>
                                  </div>
                                </div>
                              )}
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                      
                      {/* User A's screen */}
                      {interestStep >= 2 && (
                        <Row>
                          <Col md={4}>
                            <div className="user-label">
                              <Image src={users.userA.avatar} roundedCircle width={40} height={40} className="me-2" />
                              <span>{users.userA.name}</span>
                            </div>
                          </Col>
                          <Col md={8}>
                            <Card className="user-screen">
                              <Card.Header className="d-flex justify-content-between align-items-center">
                                <span>Urban Pulse</span>
                                <div className="position-relative">
                                  <FaBell />
                                  <Badge bg="danger" pill className="notification-badge">1</Badge>
                                </div>
                              </Card.Header>
                              <Card.Body>
                                {interestStep === 2 && (
                                  <div className="notification-popup interest-notification">
                                    <div className="notification-header">
                                      <FaHeart className="me-2 text-danger" /> New Interest
                                    </div>
                                    <div className="notification-content">
                                      <div className="d-flex align-items-center mb-2">
                                        <Image src={users.userB.avatar} roundedCircle width={30} height={30} className="me-2" />
                                        <strong>{users.userB.name}</strong> is interested in your resource
                                      </div>
                                      <div className="resource-preview d-flex align-items-center">
                                        <img src={resource.image} alt="Resource" className="img-thumbnail me-2" style={{ width: '50px', height: '50px' }} />
                                        <div>
                                          <div><strong>{resource.title}</strong></div>
                                          <div className="small text-muted">{resource.category}</div>
                                        </div>
                                      </div>
                                      <div className="mt-3 d-flex justify-content-between">
                                        <Button variant="outline-primary" size="sm">
                                          <FaComment className="me-1" /> Message
                                        </Button>
                                        <Button variant="outline-secondary" size="sm">
                                          <FaUser className="me-1" /> View Profile
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                                
                                {interestStep >= 3 && (
                                  <div className="chat-interface">
                                    <div className="chat-header d-flex align-items-center">
                                      <Image src={users.userB.avatar} roundedCircle width={30} height={30} className="me-2" />
                                      <div>
                                        <div><strong>{users.userB.name}</strong></div>
                                        <div className="small text-muted">Interested in: {resource.title}</div>
                                      </div>
                                    </div>
                                    <div className="chat-messages">
                                      <div className="message-bubble received">
                                        <div className="message-content">
                                          Hi! I'm interested in borrowing your garden tools set. Is it still available?
                                        </div>
                                        <div className="message-time">Just now</div>
                                      </div>
                                    </div>
                                    <div className="chat-input">
                                      <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Type a message..." />
                                        <Button variant="primary">
                                          <FaEnvelope />
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </Card.Body>
                            </Card>
                          </Col>
                        </Row>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </Container>
  );
};

export default NotificationFlowDemo;
