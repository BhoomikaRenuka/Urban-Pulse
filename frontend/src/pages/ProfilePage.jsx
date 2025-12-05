import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Tab, Nav } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';

const ProfilePage = () => {
  const { currentUser, updateProfile } = useAuth();
  const { t, currentLanguage, changeLanguage, languages } = useLanguage();
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // User preferences
  const [theme, setTheme] = useState(currentUser?.preferences?.theme || 'light');
  const [notifications, setNotifications] = useState(currentUser?.preferences?.notifications || true);
  const [language, setLanguage] = useState(currentLanguage || currentUser?.preferences?.language || 'en');
  const [dashboardView, setDashboardView] = useState(currentUser?.preferences?.dashboardView || 'overview');

  // Update language in context when changed in profile
  useEffect(() => {
    if (language !== currentLanguage) {
      changeLanguage(language);
    }
  }, [language, currentLanguage, changeLanguage]);

  // Mock data for user activity
  const userActivity = {
    issuesReported: 5,
    transportFeedbacks: 3,
    challengesCompleted: 7,
    reviewsSubmitted: 4,
    resourcesShared: 2,
    eventsAttended: 3,
    coursesCompleted: 2
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Update user profile with new data
      await updateProfile({
        name,
        preferences: {
          theme,
          notifications,
          language,
          dashboardView
        }
      });

      setSuccess('Profile updated successfully!');
    } catch (error) {
      setError('Failed to update profile. Please try again.');
      console.error('Profile update error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    setError('');
    setSuccess('');
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setSuccess('Password changed successfully!');
      setLoading(false);
      setPassword('');
      setConfirmPassword('');
    }, 1000);
  };

  return (
    <Container>
      <h1 className="mb-4">{t('profile')}</h1>

      <Tab.Container defaultActiveKey="profile">
        <Row>
          <Col md={3} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <div className="text-center mb-4">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                    <span className="fs-1">{name.charAt(0)}</span>
                  </div>
                  <h5 className="mb-0">{name}</h5>
                  <p className="text-muted small">{email}</p>
                </div>

                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="profile">{t('profile')}</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="preferences">{t('preferences')}</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="password">{t('resetPassword')}</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="activity">My Activity</Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>
          </Col>

          <Col md={9}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4">
                <Tab.Content>
                  <Tab.Pane eventKey="profile">
                    <h4 className="mb-4">Profile Information</h4>

                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">{success}</Alert>}

                    <Form onSubmit={handleProfileUpdate}>
                      <Form.Group className="mb-3" controlId="name">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="email">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          disabled
                        />
                        <Form.Text className="text-muted">
                          Email cannot be changed.
                        </Form.Text>
                      </Form.Group>

                      <Button
                        variant="primary"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </Form>
                  </Tab.Pane>

                  <Tab.Pane eventKey="preferences">
                    <h4 className="mb-4">User Preferences</h4>

                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">{success}</Alert>}

                    <Form onSubmit={handleProfileUpdate}>
                      <Form.Group className="mb-3" controlId="theme">
                        <Form.Label>{t('theme')}</Form.Label>
                        <Form.Select
                          value={theme}
                          onChange={(e) => setTheme(e.target.value)}
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="system">System Default</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="language">
                        <Form.Label>{t('language')}</Form.Label>
                        <div className="mb-2">
                          <Form.Select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                          >
                            {languages.map(lang => (
                              <option key={lang.code} value={lang.code}>
                                {lang.name}
                              </option>
                            ))}
                          </Form.Select>
                        </div>

                      </Form.Group>

                      <Form.Group className="mb-3" controlId="dashboardView">
                        <Form.Label>Default Dashboard View</Form.Label>
                        <Form.Select
                          value={dashboardView}
                          onChange={(e) => setDashboardView(e.target.value)}
                        >
                          <option value="overview">Overview</option>
                          <option value="issues">My Issues</option>
                          <option value="resources">My Resources</option>
                          <option value="challenges">My Challenges</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="notifications">
                        <Form.Check
                          type="switch"
                          id="notifications-switch"
                          label={t('notifications')}
                          checked={notifications}
                          onChange={(e) => setNotifications(e.target.checked)}
                        />
                      </Form.Group>

                      <Button
                        variant="primary"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? t('loading') : t('save')}
                      </Button>
                    </Form>
                  </Tab.Pane>

                  <Tab.Pane eventKey="password">
                    <h4 className="mb-4">Change Password</h4>

                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">{success}</Alert>}

                    <Form onSubmit={handlePasswordChange}>
                      <Form.Group className="mb-3" controlId="password">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={6}
                        />
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="confirmPassword">
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                          minLength={6}
                        />
                      </Form.Group>

                      <Button
                        variant="primary"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? 'Changing...' : 'Change Password'}
                      </Button>
                    </Form>
                  </Tab.Pane>

                  <Tab.Pane eventKey="activity">
                    <h4 className="mb-4">My Activity</h4>

                    <Row xs={1} md={2} className="g-4">
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Issues Reported</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.issuesReported}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Transport Feedbacks</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.transportFeedbacks}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Challenges Completed</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.challengesCompleted}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Reviews Submitted</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.reviewsSubmitted}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Resources Shared</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.resourcesShared}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Events Attended</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.eventsAttended}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col>
                        <Card className="border-0 bg-light">
                          <Card.Body>
                            <h6 className="mb-2">Courses Completed</h6>
                            <p className="fs-2 fw-bold mb-0">{userActivity.coursesCompleted}</p>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  </Tab.Pane>
                </Tab.Content>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Tab.Container>
    </Container>
  );
};

export default ProfilePage;
