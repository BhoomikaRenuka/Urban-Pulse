import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Modal, Tab, Nav, ProgressBar } from 'react-bootstrap';
import { FaGraduationCap, FaSearch, FaFilter, FaBook, FaUser, FaPlay, FaCheck, FaDownload, FaLock, FaLeaf, FaLightbulb, FaQuestion } from 'react-icons/fa';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';
import { learningHubContent } from '../data/contentModules/simplifiedLearningHubContent';

const LearningHubPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);

  const { t } = useLanguage();

  // Use English content
  const content = learningHubContent;

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('learningHubTitle', t);
  }, [t]);

  // Feature categories
  const categories = [
    { id: 'sustainability', name: 'Carbon Reduction' },
    { id: 'energy', name: 'Energy Efficiency' },
    { id: 'education', name: 'Energy Education' }
  ];

  // EcoEnergy Hub features
  const courses = [
    {
      id: 1,
      title: 'Carbon Reduction Plan',
      category: 'sustainability',
      description: 'Get a personalized plan to reduce your carbon footprint based on your lifestyle and habits.',
      instructor: 'Dr. Emily Green',
      duration: '15 min',
      lessons: 1,
      enrolled: 245,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
      path: '/carbon-reduction',
      icon: <FaLeaf className="text-success fs-2 mb-3" />
    },
    {
      id: 2,
      title: 'Eco-Friendly Tips',
      category: 'energy',
      description: 'Discover practical tips for heating and cooling your home in an energy-efficient way.',
      instructor: 'Mark Johnson',
      duration: '10 min',
      lessons: 1,
      enrolled: 189,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1516211697506-8360dbcfe9a4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
      path: '/eco-tips',
      icon: <FaLightbulb className="text-warning fs-2 mb-3" />
    },
    {
      id: 3,
      title: 'Energy Quiz',
      category: 'education',
      description: 'Test your knowledge about clean energy and learn interesting facts along the way.',
      instructor: 'Sarah Chen',
      duration: '20 min',
      lessons: 1,
      enrolled: 312,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
      path: '/energy-quiz',
      icon: <FaQuestion className="text-info fs-2 mb-3" />
    }
  ];

  // Mock data for user's completed features
  const enrolledCourses = [
    {
      id: 1,
      title: 'Carbon Reduction Plan',
      progress: 100,
      lastAccessed: '2023-04-15',
      completedLessons: 1,
      totalLessons: 1
    },
    {
      id: 3,
      title: 'Energy Quiz',
      progress: 80,
      lastAccessed: '2023-04-10',
      completedLessons: 16,
      totalLessons: 20
    }
  ];

  // Mock data for feature content
  const courseLessons = {
    1: [
      { id: 1, title: 'Carbon Reduction Assessment', duration: '15 min', completed: true }
    ],
    2: [
      { id: 1, title: 'Heating & Cooling Tips', duration: '10 min', completed: false }
    ],
    3: [
      { id: 1, title: 'Clean Energy Quiz', duration: '20 min', completed: true }
    ]
  };

  const handleViewCourse = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const handleEnrollCourse = (course) => {
    // Navigate to the feature page
    console.log(`Navigating to ${course.path}`);
    window.location.href = course.path;
    setShowModal(false);
  };

  const handleViewLesson = (lesson) => {
    setSelectedLesson(lesson);
    setShowLessonModal(true);
  };

  const handleCompleteLesson = (lessonId) => {
    // In a real app, this would make an API call to mark the lesson as completed
    console.log(`Completed lesson ${lessonId}`);
    setShowLessonModal(false);
  };

  const filteredCourses = courses.filter(course =>
    (searchTerm === '' || course.title.toLowerCase().includes(searchTerm.toLowerCase()) || course.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (category === '' || course.category === category)
  );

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
          <div className="bg-primary bg-opacity-10 p-3 rounded">
            <FaGraduationCap className="text-primary fs-1" />
          </div>
        </Col>
      </Row>

      <Tab.Container defaultActiveKey="courses">
        <Row>
          <Col lg={3} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="courses" className="rounded-0 px-4 py-3">
                      <FaBook className="me-2" />
                      {content.browseCourses}
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="my-courses" className="rounded-0 px-4 py-3">
                      <FaUser className="me-2" />
                      {content.myLearning}
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm mt-4">
              <Card.Body className="p-4">
                <h5 className="mb-3">{content.filters.title}</h5>

                <Form.Group className="mb-3" controlId="searchTerm">
                  <Form.Label>{t('search')}</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder={content.search.placeholder}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="categoryFilter">
                  <Form.Label>{content.filters.category}</Form.Label>
                  <Form.Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">{content.categories.all}</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button
                    variant="outline-primary"
                    onClick={() => {
                      setSearchTerm('');
                      setCategory('');
                    }}
                  >
                    {content.filters.reset}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={9}>
            <Tab.Content>
              <Tab.Pane eventKey="courses">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">EcoEnergy Hub Features</h4>
                  <div className="d-flex">
                    <div className="input-group me-2">
                      <span className="input-group-text">
                        <FaSearch />
                      </span>
                      <Form.Control
                        type="text"
                        placeholder="Search features..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {filteredCourses.length > 0 ? (
                  <Row xs={1} md={3} className="g-4">
                    {filteredCourses.map((course) => (
                      <Col key={course.id}>
                        <Card className="h-100 border-0 shadow-sm feature-card text-center">
                          <Card.Body className="d-flex flex-column align-items-center">
                            {course.icon}
                            <Badge bg="primary" className="mb-3">
                              {categories.find(c => c.id === course.category)?.name}
                            </Badge>
                            <Card.Title className="mb-3">{course.title}</Card.Title>
                            <Card.Text className="text-muted mb-4">
                              {course.description}
                            </Card.Text>
                            <div className="mt-auto w-100">
                              <Button
                                variant="primary"
                                className="w-100"
                                onClick={() => handleEnrollCourse(course)}
                              >
                                Explore
                              </Button>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <Card className="border-0 shadow-sm">
                    <Card.Body className="p-5 text-center">
                      <p className="mb-3 text-muted">No features found matching your search.</p>
                      <Button
                        variant="outline-primary"
                        onClick={() => {
                          setSearchTerm('');
                          setCategory('');
                        }}
                      >
                        Clear Search
                      </Button>
                    </Card.Body>
                  </Card>
                )}
              </Tab.Pane>

              <Tab.Pane eventKey="my-courses">
                <h4 className="mb-4">My Progress</h4>

                {enrolledCourses.length > 0 ? (
                  <Row xs={1} className="g-4">
                    {enrolledCourses.map((course) => (
                      <Col key={course.id}>
                        <Card className="border-0 shadow-sm">
                          <Card.Body>
                            <Row>
                              <Col md={8}>
                                <h5>{course.title}</h5>
                                <p className="text-muted small mb-3">
                                  Last accessed: {course.lastAccessed}
                                </p>
                                <div className="mb-3">
                                  <div className="d-flex justify-content-between mb-1 small">
                                    <span>Progress</span>
                                    <span>{course.progress}%</span>
                                  </div>
                                  <ProgressBar now={course.progress} variant="primary" />
                                </div>
                                <p className="small text-muted mb-0">
                                  {course.completedLessons} of {course.totalLessons} {course.totalLessons === 1 ? 'feature' : 'questions'} completed
                                </p>
                              </Col>
                              <Col md={4} className="d-flex align-items-center justify-content-end">
                                <Button
                                  variant="primary"
                                  onClick={() => {
                                    const fullCourse = courses.find(c => c.id === course.id);
                                    if (fullCourse) {
                                      handleEnrollCourse(fullCourse);
                                    }
                                  }}
                                >
                                  Continue
                                </Button>
                              </Col>
                            </Row>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <Card className="border-0 shadow-sm">
                    <Card.Body className="p-5 text-center">
                      <p className="mb-3 text-muted">You haven't used any features yet.</p>
                      <Button
                        variant="primary"
                        onClick={() => document.querySelector('a[href="#courses"]').click()}
                      >
                        Explore Features
                      </Button>
                    </Card.Body>
                  </Card>
                )}

                <h4 className="mt-5 mb-4">Try These Features</h4>

                <Row xs={1} md={1} className="g-4">
                  {courses
                    .filter(course => !enrolledCourses.some(ec => ec.id === course.id))
                    .map((course) => (
                      <Col key={course.id}>
                        <Card className="border-0 shadow-sm">
                          <Row className="g-0">
                            <Col md={3}>
                              <div className="h-100 d-flex align-items-center justify-content-center p-3">
                                {course.icon}
                              </div>
                            </Col>
                            <Col md={9}>
                              <Card.Body>
                                <Badge bg="primary" className="mb-2">
                                  {categories.find(c => c.id === course.category)?.name}
                                </Badge>
                                <Card.Title>{course.title}</Card.Title>
                                <Card.Text className="text-muted mb-3">
                                  {course.description}
                                </Card.Text>
                                <Button
                                  variant="primary"
                                  onClick={() => handleEnrollCourse(course)}
                                >
                                  Explore
                                </Button>
                              </Card.Body>
                            </Col>
                          </Row>
                        </Card>
                      </Col>
                    ))
                  }
                </Row>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>

      {/* Feature Details Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Feature Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedCourse && (
            <Row>
              <Col md={5} className="text-center">
                <div className="mb-4 d-flex justify-content-center">
                  {selectedCourse.icon}
                </div>
                <Badge bg="primary" className="mb-3">
                  {categories.find(c => c.id === selectedCourse.category)?.name}
                </Badge>
                <h4>{selectedCourse.title}</h4>
                <p>{selectedCourse.description}</p>

                <div className="mb-3">
                  <strong>Duration:</strong> {selectedCourse.duration}
                </div>

                <div className="mb-3">
                  <strong>Users:</strong> {selectedCourse.enrolled}+
                </div>

                <div className="mb-3">
                  <strong>Rating:</strong> {selectedCourse.rating} / 5
                </div>
              </Col>
              <Col md={7}>
                <h5 className="mb-3">What to Expect</h5>

                {courseLessons[selectedCourse.id] ? (
                  <div className="feature-content mb-4">
                    {courseLessons[selectedCourse.id].map((lesson, index) => (
                      <div
                        key={lesson.id}
                        className="d-flex justify-content-between align-items-center p-3 border-bottom"
                      >
                        <div className="d-flex align-items-center">
                          <div className="me-3">
                            {lesson.completed ? (
                              <span className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                                <FaCheck size={14} />
                              </span>
                            ) : (
                              <span className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                                {selectedCourse.id === 1 ? <FaLeaf size={14} /> :
                                 selectedCourse.id === 2 ? <FaLightbulb size={14} /> :
                                 <FaQuestion size={14} />}
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="mb-0 fw-bold">{lesson.title}</p>
                            <small className="text-muted">{lesson.duration}</small>
                          </div>
                        </div>
                        <Button
                          variant={lesson.completed ? "outline-success" : "primary"}
                          size="sm"
                          onClick={() => handleViewLesson(lesson)}
                        >
                          {lesson.completed ? <FaCheck className="me-1" /> : <FaPlay className="me-1" />}
                          {lesson.completed ? 'Completed' : 'Start'}
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted">Content will be available when you explore this feature.</p>
                )}

                <h5 className="mb-3">Benefits</h5>
                <ul>
                  {selectedCourse.id === 1 && (
                    <>
                      <li>Get a personalized carbon reduction plan</li>
                      <li>Learn practical ways to reduce your carbon footprint</li>
                      <li>Track your progress over time</li>
                      <li>Make a positive impact on the environment</li>
                    </>
                  )}
                  {selectedCourse.id === 2 && (
                    <>
                      <li>Discover energy-saving tips for your home</li>
                      <li>Learn how to reduce heating and cooling costs</li>
                      <li>Find eco-friendly alternatives for everyday activities</li>
                      <li>Save money while helping the environment</li>
                    </>
                  )}
                  {selectedCourse.id === 3 && (
                    <>
                      <li>Test your knowledge about clean energy</li>
                      <li>Learn interesting facts about renewable energy</li>
                      <li>Challenge yourself with energy-related questions</li>
                      <li>Share your results with friends and family</li>
                    </>
                  )}
                </ul>
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => selectedCourse && handleEnrollCourse(selectedCourse)}
          >
            Explore Now
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Feature Preview Modal */}
      <Modal show={showLessonModal} onHide={() => setShowLessonModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Preview: {selectedLesson?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedLesson && (
            <>
              <div className="text-center mb-4">
                <div className="display-1 mb-3">
                  {selectedCourse?.id === 1 ? <FaLeaf className="text-success" /> :
                   selectedCourse?.id === 2 ? <FaLightbulb className="text-warning" /> :
                   <FaQuestion className="text-info" />}
                </div>
                <h3 className="mb-3">{selectedLesson.title}</h3>
                <p className="lead">
                  This is a preview of the {selectedLesson.title} feature. To access the full functionality, click "Explore Now" below.
                </p>
              </div>

              <div className="card mb-4 bg-light">
                <div className="card-body">
                  <h5 className="card-title">What You'll Get</h5>
                  <ul className="mb-0">
                    {selectedCourse?.id === 1 && (
                      <>
                        <li>A personalized assessment of your carbon footprint</li>
                        <li>Customized recommendations based on your lifestyle</li>
                        <li>Actionable steps to reduce your environmental impact</li>
                        <li>Progress tracking to see your improvements over time</li>
                      </>
                    )}
                    {selectedCourse?.id === 2 && (
                      <>
                        <li>Practical tips for reducing energy consumption</li>
                        <li>Seasonal advice for optimal heating and cooling</li>
                        <li>Cost-saving strategies for your home</li>
                        <li>Eco-friendly alternatives for everyday activities</li>
                      </>
                    )}
                    {selectedCourse?.id === 3 && (
                      <>
                        <li>Interactive quiz with 20 questions about clean energy</li>
                        <li>Detailed explanations for each answer</li>
                        <li>Score tracking and performance analysis</li>
                        <li>Shareable results to challenge friends and family</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="alert alert-primary">
                <strong>Note:</strong> This feature is part of the EcoEnergy Hub, designed to help you make more sustainable energy choices.
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLessonModal(false)}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setShowLessonModal(false);
              if (selectedCourse) {
                handleEnrollCourse(selectedCourse);
              }
            }}
          >
            Explore Now
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default LearningHubPage;
