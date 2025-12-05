import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaSignInAlt, FaUserShield, FaHandsHelping } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const { login, isAuthenticated, error: authError } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('login', t);
  }, [t]);

  // Redirect to user dashboard by default, or to the page the user was trying to access
  // Note: The actual redirection is now handled in the AuthContext after login
  const from = location.state?.from?.pathname || '/user/user';

  // Check if user is already logged in - redirection is handled by AuthContext
  useEffect(() => {
    if (isAuthenticated) {
      // Navigation is now handled by AuthContext based on user role
      // This is just a fallback
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Set error from auth context
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate inputs
    if (!email.trim()) {
      setError(t('emailRequired'));
      return;
    }

    if (!password) {
      setError(t('passwordRequired'));
      return;
    }

    try {
      setError('');
      setSuccess('');
      setLoading(true);
      await login(email, password);
      setSuccess(t('loginSuccessful'));
      // Navigation is handled by the useEffect that watches isAuthenticated
    } catch (err) {
      setError(err.error || t('loginFailed'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle demo login
  const handleDemoLogin = async (type) => {
    try {
      setError('');
      setSuccess('');
      setLoading(true);

      if (type === 'user') {
        await login('user@example.com', 'password123');
      } else if (type === 'admin') {
        await login('admin@example.com', 'password123');
      } else if (type === 'volunteer') {
        await login('volunteer@example.com', 'password123');
      }

      setSuccess(t('loginSuccessful'));
      // Navigation is handled by the useEffect that watches isAuthenticated
    } catch (err) {
      setError(t('loginFailed'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4 p-md-5">
              <h2 className="text-center mb-4">
                <FaSignInAlt className="me-2" />
                {t('loginToUrbanPulse')}
              </h2>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>{t('email')}</Form.Label>
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('email')}
                    disabled={loading}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="password">
                  <Form.Label>{t('password')}</Form.Label>
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('password')}
                    disabled={loading}
                    required
                  />
                </Form.Group>

                <div className="d-grid mb-3">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={loading}
                    className="py-2"
                  >
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        {t('loading')}
                      </>
                    ) : (
                      <>
                        <FaSignInAlt className="me-2" />
                        {t('signIn')}
                      </>
                    )}
                  </Button>
                </div>

                <div className="text-center mb-3">
                  <p className="text-muted">- or -</p>
                </div>

                <Row className="mb-3">
                  <Col md={4}>
                    <div className="d-grid">
                      <Button
                        variant="outline-primary"
                        onClick={() => handleDemoLogin('user')}
                        disabled={loading}
                      >
                        {t('demoLogin')} - {t('userLogin')}
                      </Button>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="d-grid">
                      <Button
                        variant="outline-success"
                        onClick={() => handleDemoLogin('volunteer')}
                        disabled={loading}
                      >
                        <FaHandsHelping className="me-1" />
                        {t('demoLogin')} - {t('volunteerLogin')}
                      </Button>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="d-grid">
                      <Button
                        variant="outline-danger"
                        onClick={() => handleDemoLogin('admin')}
                        disabled={loading}
                      >
                        <FaUserShield className="me-1" />
                        {t('demoLogin')} - {t('adminLogin')}
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Form>

              <div className="text-center mt-4">
                <p className="mb-0">
                  {t('alreadyHaveAccount')} <Link to="/register" className="text-decoration-none">{t('register')}</Link>
                </p>
                <p className="mt-2">
                  <Link to="/volunteer-login" className="text-decoration-none">{t('volunteerLogin')}</Link> | <Link to="/admin-login" className="text-decoration-none">{t('adminLogin')}</Link>
                </p>
              </div>
            </Card.Body>
          </Card>

          <div className="text-center mt-3">
            <p className="text-muted small">
              {t('demoLogin')}: {t('userLogin')} / {t('volunteerLogin')} / {t('adminLogin')}
              <br />
              {t('alreadyHaveAccount')} {t('register')}
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;
