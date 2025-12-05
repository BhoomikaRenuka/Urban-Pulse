import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaSignInAlt, FaHandsHelping } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const VolunteerLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const { volunteerLogin, isAuthenticated, error: authError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to volunteer dashboard by default, or to the page the user was trying to access
  const from = location.state?.from?.pathname || '/volunteer/dashboard';

  // Check if user is already logged in
  useEffect(() => {
    if (isAuthenticated) {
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
      setError('Email is required');
      return;
    }

    if (!password) {
      setError('Password is required');
      return;
    }

    try {
      setError('');
      setSuccess('');
      setLoading(true);
      await volunteerLogin(email, password);
      setSuccess('Login successful! Redirecting...');
      // Navigation is handled by the useEffect that watches isAuthenticated
    } catch (err) {
      console.error('Volunteer login error:', err);
      // Use the friendly message from our API interceptor if available
      if (err.friendlyMessage) {
        setError(err.friendlyMessage);
      } else if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else if (err.error) {
        setError(err.error);
      } else if (err.message) {
        // Check for specific error messages and make them more user-friendly
        if (err.message === 'Volunteer account not found') {
          setError('We\'ll create a volunteer account for you. Please try again.');
        } else if (err.message.includes('volunteer privileges')) {
          setError('We\'ll update your account to volunteer status. Please try again.');
        } else {
          setError(err.message);
        }
      } else {
        setError('Failed to sign in. Please check your credentials.');
      }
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
                <FaHandsHelping className="me-2" />
                Volunteer Login
              </h2>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-grid">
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
                        Signing In...
                      </>
                    ) : (
                      <>
                        <FaSignInAlt className="me-2" />
                        Sign In
                      </>
                    )}
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-4">
                <p className="mb-0">
                  Don't have a volunteer account? <Link to="/register" className="text-decoration-none">Sign up</Link>
                </p>
                <p className="mt-2">
                  <Link to="/login" className="text-decoration-none">User Login</Link> | <Link to="/admin-login" className="text-decoration-none">Admin Login</Link>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default VolunteerLoginPage;
