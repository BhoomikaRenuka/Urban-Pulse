import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, ProgressBar, Tab, Nav, Modal, Form } from 'react-bootstrap';
import { FaLeaf, FaTrophy, FaMedal, FaCheck, FaCalendarAlt, FaUsers, FaUserPlus } from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import api from '../utils/api';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';
import { sustainableLivingContent } from '../data/contentModules/simplifiedSustainableLivingContent';

const SustainableLivingPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [taskDates, setTaskDates] = useState({});

  const { t } = useLanguage();

  // Use English content
  const content = sustainableLivingContent;

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('sustainableLivingTitle', t);
  }, [t]);

  // Mock data for active challenges
  const activeChallenges = [
    {
      id: 1,
      title: 'Zero Waste Week',
      description: 'Reduce your household waste to zero for one week by refusing, reducing, reusing, recycling, and composting.',
      category: 'Waste Reduction',
      participants: 245,
      daysLeft: 5,
      points: 100,
      tasks: [
        { id: 1, title: 'Use reusable shopping bags', completed: true },
        { id: 2, title: 'Avoid single-use plastics', completed: true },
        { id: 3, title: 'Compost food scraps', completed: false },
        { id: 4, title: 'Buy package-free products', completed: false },
        { id: 5, title: 'Track and share your waste reduction', completed: false }
      ],
      progress: 40,
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      title: 'Car-Free Commute',
      description: 'Leave your car at home and use public transport, bike, or walk to work for two weeks.',
      category: 'Transportation',
      participants: 178,
      daysLeft: 10,
      points: 150,
      tasks: [
        { id: 1, title: 'Plan your car-free routes', completed: true },
        { id: 2, title: 'Use public transport for 5 days', completed: false },
        { id: 3, title: 'Bike to work for 3 days', completed: false },
        { id: 4, title: 'Walk to a local destination', completed: false },
        { id: 5, title: 'Share your experience on social media', completed: false }
      ],
      progress: 20,
      image: 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      title: 'Local Food Month',
      description: 'Source your food from local producers within a 100-mile radius for one month.',
      category: 'Food',
      participants: 132,
      daysLeft: 20,
      points: 200,
      tasks: [
        { id: 1, title: 'Research local farmers markets', completed: true },
        { id: 2, title: 'Visit a local farm', completed: false },
        { id: 3, title: 'Cook 5 meals with only local ingredients', completed: false },
        { id: 4, title: 'Try a new local seasonal vegetable', completed: true },
        { id: 5, title: 'Share a recipe using local ingredients', completed: false }
      ],
      progress: 40,
      image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Mock data for upcoming challenges
  const upcomingChallenges = [
    {
      id: 4,
      title: 'Energy Saving Challenge',
      description: 'Reduce your household energy consumption by 20% over two weeks.',
      category: 'Energy',
      startDate: '2023-05-15',
      duration: '2 weeks',
      points: 150,
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 5,
      title: 'Water Conservation Week',
      description: 'Implement water-saving practices and reduce your water usage by 30%.',
      category: 'Water',
      startDate: '2023-05-22',
      duration: '1 week',
      points: 100,
      image: 'https://images.unsplash.com/photo-1527100673774-cce25eafaf7f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Mock data for completed challenges
  const completedChallenges = [
    {
      id: 6,
      title: 'Plastic-Free Week',
      description: 'Eliminate single-use plastics from your daily routine for one week.',
      category: 'Waste Reduction',
      completedDate: '2023-03-20',
      pointsEarned: 100,
      image: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 7,
      title: 'Meatless Month',
      description: 'Adopt a vegetarian diet for one month to reduce your carbon footprint.',
      category: 'Food',
      completedDate: '2023-02-28',
      pointsEarned: 200,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Mock data for leaderboard
  const leaderboard = [
    { id: 1, name: 'Sarah Johnson', points: 1250, badges: 8, rank: 1 },
    { id: 2, name: 'Michael Chen', points: 1120, badges: 7, rank: 2 },
    { id: 3, name: 'Emma Wilson', points: 980, badges: 6, rank: 3 },
    { id: 4, name: 'David Kim', points: 850, badges: 5, rank: 4 },
    { id: 5, name: 'Lisa Garcia', points: 720, badges: 4, rank: 5 }
  ];

  // Mock data for user's badges
  const userBadges = [
    { id: 1, name: 'Waste Warrior', description: 'Completed 3 waste reduction challenges', icon: '🗑️', date: '2023-03-20' },
    { id: 2, name: 'Green Commuter', description: 'Completed 2 transportation challenges', icon: '🚲', date: '2023-02-15' },
    { id: 3, name: 'Local Food Hero', description: 'Completed the Local Food Month challenge', icon: '🥕', date: '2023-01-30' },
    { id: 4, name: 'Energy Saver', description: 'Reduced energy consumption by 20%', icon: '💡', date: '2022-12-10' }
  ];

  const handleViewChallenge = (challenge) => {
    setSelectedChallenge(challenge);
    setShowModal(true);
  };

  const handleJoinChallenge = (challenge) => {
    // In a real app, this would make an API call to join the challenge
    console.log(`Joined challenge: ${challenge.title}`);
    setShowModal(false);
  };

  const handleCompleteTask = (challengeId, taskId) => {
    // In a real app, this would make an API call to mark the task as completed
    console.log(`Completed task ${taskId} for challenge ${challengeId}`);
    setShowCompletionModal(true);
  };

  // Function to schedule a task
  const handleScheduleTask = (challengeId, taskId, date) => {
    // In a real app, this would make an API call to schedule the task
    console.log(`Scheduled task ${taskId} for challenge ${challengeId} on ${date}`);

    // Update local state
    setTaskDates(prev => ({
      ...prev,
      [`${challengeId}-${taskId}`]: date
    }));
  };

  // Function to get scheduled date for a task
  const getTaskScheduledDate = (challengeId, taskId) => {
    return taskDates[`${challengeId}-${taskId}`] || null;
  };

  return (
    <Container>
      <Row className="align-items-center mb-4">
        <Col>
          <h1>{content.pageTitle}</h1>
          <p className="lead">
            {content.pageDescription}
          </p>
        </Col>
        <Col xs="auto">
          <div className="bg-success bg-opacity-10 p-3 rounded">
            <FaLeaf className="text-success fs-1" />
          </div>
        </Col>
      </Row>

      <Tab.Container defaultActiveKey="challenges">
        <Row>
          <Col md={3} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="challenges" className="rounded-0 px-4 py-3">
                      <FaLeaf className="me-2" />
                      {content.challengesTab}
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="leaderboard" className="rounded-0 px-4 py-3">
                      <FaTrophy className="me-2" />
                      {content.leaderboardTab}
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="badges" className="rounded-0 px-4 py-3">
                      <FaMedal className="me-2" />
                      {content.badgesTab}
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm mt-4">
              <Card.Body className="p-4">
                <h5 className="mb-3">{content.yourProgress}</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>{content.totalPoints}</span>
                  <span className="fw-bold">720</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>{content.badgesEarned}</span>
                  <span className="fw-bold">4</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>{content.challengesCompleted}</span>
                  <span className="fw-bold">7</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>{content.currentRank}</span>
                  <span className="fw-bold">5th</span>
                </div>
                <div className="text-center">
                  <Badge bg="success" className="px-3 py-2">{content.rankLevel3}</Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={9}>
            <Tab.Content>
              <Tab.Pane eventKey="challenges">
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Body className="p-4">
                    <h4 className="mb-4">{content.activeChallengesTitle}</h4>

                    <Row xs={1} md={2} lg={3} className="g-4">
                      {activeChallenges.map((challenge) => (
                        <Col key={challenge.id}>
                          <Card className="h-100 border-0 shadow-sm">
                            <div style={{ height: '140px', overflow: 'hidden' }}>
                              <Card.Img
                                variant="top"
                                src={challenge.image}
                                alt={challenge.title}
                                style={{ objectFit: 'cover', height: '100%', width: '100%' }}
                              />
                            </div>
                            <Card.Body>
                              <div className="d-flex justify-content-between align-items-start mb-2">
                                <Badge bg="success" className="mb-2">{challenge.category}</Badge>
                                <Badge bg="warning" text="dark">{challenge.daysLeft} {content.daysLeft}</Badge>
                              </div>
                              <Card.Title>{challenge.title}</Card.Title>
                              <Card.Text className="text-muted small mb-3">
                                {challenge.description.substring(0, 80)}...
                              </Card.Text>
                              <div className="mb-3">
                                <div className="d-flex justify-content-between mb-1 small">
                                  <span>{content.progress}</span>
                                  <span>{challenge.progress}%</span>
                                </div>
                                <ProgressBar now={challenge.progress} variant="success" />
                              </div>
                              <div className="d-flex justify-content-between align-items-center">
                                <small className="text-muted">
                                  <FaUsers className="me-1" />
                                  {challenge.participants} {content.participants}
                                </small>
                                <Button
                                  variant="outline-success"
                                  size="sm"
                                  onClick={() => handleViewChallenge(challenge)}
                                >
                                  {content.viewDetails}
                                </Button>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <h4 className="mt-5 mb-4">{content.upcomingChallengesTitle}</h4>

                    <Row xs={1} md={2} className="g-4">
                      {upcomingChallenges.map((challenge) => (
                        <Col key={challenge.id}>
                          <Card className="border-0 shadow-sm">
                            <Row className="g-0">
                              <Col md={4}>
                                <div style={{ height: '100%', overflow: 'hidden' }}>
                                  <Card.Img
                                    src={challenge.image}
                                    alt={challenge.title}
                                    className="h-100"
                                    style={{ objectFit: 'cover' }}
                                  />
                                </div>
                              </Col>
                              <Col md={8}>
                                <Card.Body>
                                  <Badge bg="primary" className="mb-2">{challenge.category}</Badge>
                                  <Card.Title>{challenge.title}</Card.Title>
                                  <Card.Text className="text-muted small mb-3">
                                    {challenge.description.substring(0, 60)}...
                                  </Card.Text>
                                  <div className="d-flex justify-content-between align-items-center">
                                    <small className="text-muted">
                                      <FaCalendarAlt className="me-1" />
                                      Starts {challenge.startDate}
                                    </small>
                                    <Button
                                      variant="outline-primary"
                                      size="sm"
                                      onClick={() => handleViewChallenge(challenge)}
                                    >
                                      <FaUserPlus className="me-1" />
                                      {content.startingSoon}
                                    </Button>
                                  </div>
                                </Card.Body>
                              </Col>
                            </Row>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <h4 className="mt-5 mb-4">{content.completedChallengesTitle}</h4>

                    <Row xs={1} md={2} className="g-4">
                      {completedChallenges.map((challenge) => (
                        <Col key={challenge.id}>
                          <Card className="border-0 shadow-sm">
                            <Row className="g-0">
                              <Col md={4}>
                                <div style={{ height: '100%', overflow: 'hidden' }}>
                                  <Card.Img
                                    src={challenge.image}
                                    alt={challenge.title}
                                    className="h-100"
                                    style={{ objectFit: 'cover', filter: 'grayscale(0.5)' }}
                                  />
                                </div>
                              </Col>
                              <Col md={8}>
                                <Card.Body>
                                  <Badge bg="secondary" className="mb-2">{challenge.category}</Badge>
                                  <Card.Title>{challenge.title}</Card.Title>
                                  <Card.Text className="text-muted small mb-3">
                                    {challenge.description.substring(0, 60)}...
                                  </Card.Text>
                                  <div className="d-flex justify-content-between align-items-center">
                                    <small className="text-muted">
                                      Completed on {challenge.completedDate}
                                    </small>
                                    <Badge bg="success">
                                      +{challenge.pointsEarned} points
                                    </Badge>
                                  </div>
                                </Card.Body>
                              </Col>
                            </Row>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Card.Body>
                </Card>
              </Tab.Pane>

              <Tab.Pane eventKey="leaderboard">
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4">
                    <h4 className="mb-4">{content.leaderboardTitle}</h4>

                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>{content.rank}</th>
                            <th>{content.user}</th>
                            <th>{content.points}</th>
                            <th>{content.badgesEarned}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leaderboard.map((user) => (
                            <tr key={user.id} className={user.rank <= 3 ? 'table-success' : ''}>
                              <td>
                                {user.rank === 1 && <FaTrophy className="text-warning me-1" />}
                                {user.rank === 2 && <FaTrophy className="text-secondary me-1" />}
                                {user.rank === 3 && <FaTrophy className="text-danger me-1" />}
                                {user.rank}
                              </td>
                              <td>{user.name}</td>
                              <td>{user.points}</td>
                              <td>{user.badges}</td>
                            </tr>
                          ))}
                          <tr className="table-active">
                            <td>5</td>
                            <td>You</td>
                            <td>720</td>
                            <td>4</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="text-center mt-4">
                      <p className="text-muted">
                        You need 130 more points to reach the 4th position!
                      </p>
                      <Button variant="success">
                        View Full Leaderboard
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Tab.Pane>

              <Tab.Pane eventKey="badges">
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4">
                    <h4 className="mb-4">{content.badgesTab}</h4>

                    <Row xs={1} md={2} className="g-4">
                      {userBadges.map((badge) => (
                        <Col key={badge.id}>
                          <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="d-flex">
                              <div className="me-3 fs-1">
                                {badge.icon}
                              </div>
                              <div>
                                <Card.Title>{badge.name}</Card.Title>
                                <Card.Text className="text-muted small">
                                  {badge.description}
                                </Card.Text>
                                <small className="text-muted">
                                  Earned on {badge.date}
                                </small>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <h5 className="mt-5 mb-3">Badges to Earn</h5>

                    <Row xs={1} md={2} className="g-4">
                      <Col>
                        <Card className="border-0 shadow-sm h-100 bg-light">
                          <Card.Body className="d-flex">
                            <div className="me-3 fs-1 text-muted">
                              🌱
                            </div>
                            <div>
                              <Card.Title className="text-muted">Sustainability Champion</Card.Title>
                              <Card.Text className="text-muted small">
                                Complete 10 sustainability challenges
                              </Card.Text>
                              <small className="text-muted">
                                Progress: 7/10 challenges
                              </small>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 shadow-sm h-100 bg-light">
                          <Card.Body className="d-flex">
                            <div className="me-3 fs-1 text-muted">
                              💧
                            </div>
                            <div>
                              <Card.Title className="text-muted">Water Saver</Card.Title>
                              <Card.Text className="text-muted small">
                                Complete the Water Conservation Week challenge
                              </Card.Text>
                              <small className="text-muted">
                                Available in upcoming challenges
                              </small>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>

      {/* Challenge Details Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Challenge Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedChallenge && (
            <Row>
              <Col md={5}>
                <img
                  src={selectedChallenge.image}
                  alt={selectedChallenge.title}
                  className="img-fluid rounded mb-3"
                />
                <Badge bg={selectedChallenge.category ? 'success' : 'primary'} className="mb-2">
                  {selectedChallenge.category}
                </Badge>
                <h4>{selectedChallenge.title}</h4>
                <p className="text-muted">{selectedChallenge.description}</p>

                {selectedChallenge.daysLeft && (
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span>Time Remaining</span>
                      <span>{selectedChallenge.daysLeft} days</span>
                    </div>
                    <ProgressBar
                      now={100 - (selectedChallenge.daysLeft / 30 * 100)}
                      variant="warning"
                    />
                  </div>
                )}

                {selectedChallenge.startDate && (
                  <p className="mb-2">
                    <FaCalendarAlt className="me-2" />
                    Starts on {selectedChallenge.startDate}
                  </p>
                )}

                {selectedChallenge.participants && (
                  <p className="mb-2">
                    <FaUsers className="me-2" />
                    {selectedChallenge.participants} participants
                  </p>
                )}

                {selectedChallenge.points && (
                  <p className="mb-3">
                    <FaTrophy className="me-2" />
                    {selectedChallenge.points} points upon completion
                  </p>
                )}
              </Col>
              <Col md={7}>
                {selectedChallenge.tasks ? (
                  <>
                    <h5 className="mb-3">Challenge Tasks</h5>
                    <div className="mb-4">
                      {selectedChallenge.tasks.map((task) => (
                        <div key={task.id} className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="me-3">
                              {task.completed ? (
                                <span className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '30px', height: '30px' }}>
                                  <FaCheck />
                                </span>
                              ) : (
                                <Button
                                  variant="outline-success"
                                  className="rounded-circle p-0 d-inline-flex align-items-center justify-content-center"
                                  style={{ width: '30px', height: '30px' }}
                                  onClick={() => handleCompleteTask(selectedChallenge.id, task.id)}
                                >
                                  <FaCheck />
                                </Button>
                              )}
                            </div>
                            <div>
                              <p className={`mb-0 ${task.completed ? 'text-decoration-line-through' : ''}`}>
                                {task.title}
                              </p>
                            </div>
                          </div>

                          {!task.completed && (
                            <div className="ms-5 mt-2">
                              <div className="d-flex align-items-center">
                                <FaCalendarAlt className="text-muted me-2" />
                                <small className="text-muted me-2">Schedule:</small>
                                <DatePicker
                                  selected={getTaskScheduledDate(selectedChallenge.id, task.id)}
                                  onChange={(date) => handleScheduleTask(selectedChallenge.id, task.id, date)}
                                  minDate={new Date()}
                                  placeholderText="Select a date"
                                  className="form-control form-control-sm"
                                  dateFormat="MMM d, yyyy"
                                />
                              </div>
                              {getTaskScheduledDate(selectedChallenge.id, task.id) && (
                                <div className="ms-4 mt-1">
                                  <small className="text-success">
                                    Scheduled for: {getTaskScheduledDate(selectedChallenge.id, task.id).toLocaleDateString()}
                                  </small>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <span>Overall Progress</span>
                        <span>{selectedChallenge.progress}%</span>
                      </div>
                      <ProgressBar now={selectedChallenge.progress} variant="success" />
                    </div>
                  </>
                ) : (
                  <>
                    <h5 className="mb-3">Challenge Details</h5>
                    <p>
                      Join this challenge to make a positive impact on our environment and community.
                      You'll receive detailed tasks and instructions once the challenge begins.
                    </p>

                    <h5 className="mb-3 mt-4">What You'll Need</h5>
                    <ul>
                      <li>Commitment to sustainable practices</li>
                      <li>Willingness to track and share your progress</li>
                      <li>A positive attitude and desire to make a difference</li>
                    </ul>

                    <h5 className="mb-3 mt-4">Benefits</h5>
                    <ul>
                      <li>Reduce your environmental footprint</li>
                      <li>Learn new sustainable habits</li>
                      <li>Connect with like-minded community members</li>
                      <li>Earn points and badges for your profile</li>
                    </ul>
                  </>
                )}
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          {selectedChallenge && !selectedChallenge.completedDate && (
            <Button
              variant={selectedChallenge.daysLeft ? 'success' : 'primary'}
              onClick={() => handleJoinChallenge(selectedChallenge)}
            >
              {selectedChallenge.daysLeft ? 'View My Progress' : 'Join Challenge'}
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      {/* Task Completion Modal */}
      <Modal show={showCompletionModal} onHide={() => setShowCompletionModal(false)} centered>
        <Modal.Body className="text-center p-5">
          <div className="mb-4">
            <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
              <FaCheck className="fs-1" />
            </div>
            <h4>Task Completed!</h4>
            <p className="text-muted">
              Great job! You've earned 20 points for completing this task.
            </p>
          </div>
          <div className="d-flex justify-content-center">
            <Button variant="success" onClick={() => setShowCompletionModal(false)}>
              Continue
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default SustainableLivingPage;
