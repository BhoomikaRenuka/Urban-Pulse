import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, ProgressBar } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserPlus, FaCheck, FaTimes, FaHandsHelping } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';
import api from '../utils/api';
import { karnatakaDistricts, districtTaluks } from '../data/karnatakaLocations';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isVolunteer, setIsVolunteer] = useState(false);

  // Regular user location fields
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedTaluk, setSelectedTaluk] = useState('');
  const [availableTaluks, setAvailableTaluks] = useState([]);

  // Volunteer location fields
  const [volunteerCity, setVolunteerCity] = useState('');
  const [volunteerDistrict, setVolunteerDistrict] = useState('');
  const [volunteerSelectedDistrict, setVolunteerSelectedDistrict] = useState('');
  const [volunteerSelectedTaluk, setVolunteerSelectedTaluk] = useState('');
  const [volunteerAvailableTaluks, setVolunteerAvailableTaluks] = useState([]);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordFeedback, setPasswordFeedback] = useState('');

  const { register, isAuthenticated, error: authError } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('register', t);
  }, [t]);

  // Handle district selection for regular users
  const handleDistrictChange = (district) => {
    setSelectedDistrict(district);
    setSelectedTaluk('');
    setCity(''); // Clear city when district changes

    if (district) {
      // Update available taluks based on selected district
      setAvailableTaluks(districtTaluks[district] || []);
      setDistrict(district); // Set district for form submission
    } else {
      setAvailableTaluks([]);
      setDistrict('');
    }
  };

  // Handle taluk selection for regular users
  const handleTalukChange = (taluk) => {
    setSelectedTaluk(taluk);
    setCity(taluk); // Set city to taluk for form submission
  };

  // Handle district selection for volunteers
  const handleVolunteerDistrictChange = (district) => {
    setVolunteerSelectedDistrict(district);
    setVolunteerSelectedTaluk('');
    setVolunteerCity(''); // Clear volunteer city when district changes

    if (district) {
      // Update available taluks based on selected district
      setVolunteerAvailableTaluks(districtTaluks[district] || []);
      setVolunteerDistrict(district); // Set volunteer district for form submission
    } else {
      setVolunteerAvailableTaluks([]);
      setVolunteerDistrict('');
    }
  };

  // Handle taluk selection for volunteers
  const handleVolunteerTalukChange = (taluk) => {
    setVolunteerSelectedTaluk(taluk);
    setVolunteerCity(taluk); // Set volunteer city to taluk for form submission
  };

  // Check if user is already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Set error from auth context
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  // Check password strength
  useEffect(() => {
    if (!password) {
      setPasswordStrength(0);
      setPasswordFeedback('');
      return;
    }

    let strength = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) {
      strength += 25;
    } else {
      feedback.push(t('passwordLengthFeedback'));
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
      strength += 25;
    } else {
      feedback.push(t('passwordUppercaseFeedback'));
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
      strength += 25;
    } else {
      feedback.push(t('passwordLowercaseFeedback'));
    }

    // Number/special char check
    if (/[0-9!@#$%^&*(),.?":{}|<>]/.test(password)) {
      strength += 25;
    } else {
      feedback.push(t('passwordSpecialCharFeedback'));
    }

    setPasswordStrength(strength);
    setPasswordFeedback(feedback.join(', '));
  }, [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate inputs
    if (!name.trim()) {
      return setError(t('nameRequired'));
    }

    if (!email.trim()) {
      return setError(t('emailRequired'));
    }

    if (!password) {
      return setError(t('passwordRequired'));
    }

    if (password.length < 6) {
      return setError(t('passwordMinLength'));
    }

    if (password !== confirmPassword) {
      return setError(t('passwordsDoNotMatch'));
    }

    // Validate location fields for volunteers
    if (isVolunteer) {
      if (volunteerSelectedDistrict && volunteerSelectedTaluk) {
        // Using Karnataka district and taluk
        // These are already set in the state variables
      } else if (!volunteerCity.trim()) {
        // Using manual entry but city is empty
        return setError('City/Location is required for volunteers');
      }
    }

    // Validate location fields for regular users
    if (!isVolunteer) {
      if (selectedDistrict && selectedTaluk) {
        // Using Karnataka district and taluk
        // These are already set in the state variables
      } else if (!city.trim()) {
        // Using manual entry but city is empty
        return setError('City/Location is required');
      }
    }

    try {
      setError('');
      setSuccess('');
      setLoading(true);

      // Handle volunteer registration - store in MongoDB
      if (isVolunteer) {
        try {
          console.log('Registering volunteer in MongoDB database');

          // Determine the location data to send to MongoDB
          let locationData = {};

          if (volunteerSelectedDistrict && volunteerSelectedTaluk) {
            // Using Karnataka district and taluk
            locationData = {
              city: volunteerSelectedTaluk,
              district: volunteerSelectedDistrict
            };
          } else {
            // Using manual entry
            locationData = {
              city: volunteerCity,
              district: volunteerDistrict
            };
          }

          console.log('Sending volunteer registration to MongoDB with location:', locationData);

          // Send registration data to backend to store in MongoDB
          const response = await api.post('/auth/register', {
            name,
            email,
            password,
            isVolunteer: true,
            location: locationData
          });

          console.log('Volunteer registration successfully stored in MongoDB:', response.data);
          setSuccess(t('loginSuccessful'));
          setTimeout(() => {
            navigate('/volunteer-login');
          }, 1500);
        } catch (apiError) {
          console.error('MongoDB volunteer registration failed:', apiError);

          // Check if the server is down
          if (apiError.isServerDown) {
            console.log('Server is down. Creating local volunteer account instead.');

            // Create a persistent user record with volunteer flag
            const persistentUserKey = `persistent_user_${email}`;

            // Create new volunteer user locally
            const userData = {
              id: `volunteer-${Date.now()}`,
              name: name,
              email: email,
              isAdmin: false,
              isVolunteer: true,
              location: {
                city: volunteerSelectedDistrict && volunteerSelectedTaluk ? volunteerSelectedTaluk : volunteerCity,
                district: volunteerSelectedDistrict || volunteerDistrict
              },
              preferences: {
                theme: 'light',
                notifications: true,
                language: 'en',
                dashboardView: 'issues'
              },
              createdAt: new Date().toISOString()
            };

            // Store the volunteer data for future logins
            localStorage.setItem(persistentUserKey, JSON.stringify(userData));
            localStorage.setItem('token', `volunteer-token-${Date.now()}`);
            localStorage.setItem('user', JSON.stringify(userData));

            console.log('Created local volunteer account:', userData);

            // Show success message
            setSuccess('Account created successfully. You can now log in as a volunteer.');
            setTimeout(() => {
              navigate('/volunteer-login');
            }, 1500);
            return;
          }

          // For other errors, show error message
          if (apiError.response && apiError.response.data && apiError.response.data.error) {
            setError(apiError.response.data.error);
          } else if (apiError.friendlyMessage) {
            setError(apiError.friendlyMessage);
          } else {
            setError('Failed to register volunteer. Please try again.');
          }

          // Log detailed error for debugging
          console.error('Detailed error:', apiError);
        }
      } else {
        // Regular user registration - store in MongoDB
        try {
          console.log('Registering regular user in MongoDB database');

          // Determine the location data to send to MongoDB
          let locationData = {};

          if (selectedDistrict && selectedTaluk) {
            // Using Karnataka district and taluk
            locationData = {
              city: selectedTaluk,
              district: selectedDistrict
            };
          } else {
            // Using manual entry
            locationData = {
              city: city,
              district: district
            };
          }

          console.log('Sending user registration to MongoDB with location:', locationData);

          // Send registration data to backend to store in MongoDB
          const response = await api.post('/auth/register', {
            name,
            email,
            password,
            isVolunteer: false,
            location: locationData
          });

          console.log('User registration successfully stored in MongoDB:', response.data);
          setSuccess(t('loginSuccessful'));

          // Navigate to login page after successful registration
          setTimeout(() => {
            navigate('/login');
          }, 1500);
        } catch (apiError) {
          console.error('MongoDB user registration failed:', apiError);

          // Check if the server is down
          if (apiError.isServerDown) {
            console.log('Server is down. Creating local user account instead.');

            // Create a persistent user record
            const persistentUserKey = `persistent_user_${email}`;

            // Create new user locally
            const userData = {
              id: `user-${Date.now()}`,
              name: name,
              email: email,
              isAdmin: false,
              isVolunteer: false,
              location: {
                city: selectedDistrict && selectedTaluk ? selectedTaluk : city,
                district: selectedDistrict || district
              },
              preferences: {
                theme: 'light',
                notifications: true,
                language: 'en',
                dashboardView: 'issues'
              },
              createdAt: new Date().toISOString()
            };

            // Store the user data for future logins
            localStorage.setItem(persistentUserKey, JSON.stringify(userData));
            localStorage.setItem('token', `user-token-${Date.now()}`);
            localStorage.setItem('user', JSON.stringify(userData));

            console.log('Created local user account:', userData);

            // Show success message
            setSuccess('Account created successfully. You can now log in.');
            setTimeout(() => {
              navigate('/login');
            }, 1500);
            return;
          }

          // For other errors, show error message
          if (apiError.response && apiError.response.data && apiError.response.data.error) {
            setError(apiError.response.data.error);
          } else if (apiError.friendlyMessage) {
            setError(apiError.friendlyMessage);
          } else {
            setError('Failed to register user. Please try again.');
          }

          // Log detailed error for debugging
          console.error('Detailed error:', apiError);
        }
      }
    } catch (err) {
      console.error('Registration error:', err);
      // Use the friendly message from our API interceptor if available
      if (err.friendlyMessage) {
        setError(err.friendlyMessage);
      } else if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else if (err.error) {
        setError(err.error);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Failed to create an account. Please try again.');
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
                <FaUserPlus className="me-2" />
                {t('createAccount')}
              </h2>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                  <Form.Label>{t('fullName')}</Form.Label>
                  <Form.Control
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('fullName')}
                    disabled={loading}
                    required
                  />
                </Form.Group>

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

                <Form.Group className="mb-3" controlId="password">
                  <Form.Label>{t('password')}</Form.Label>
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('password')}
                    disabled={loading}
                    required
                    minLength={6}
                  />
                  {password && (
                    <>
                      <ProgressBar
                        className="mt-2"
                        now={passwordStrength}
                        variant={
                          passwordStrength < 50 ? 'danger' :
                          passwordStrength < 75 ? 'warning' :
                          'success'
                        }
                      />
                      <small className={`d-block mt-1 ${
                        passwordStrength < 50 ? 'text-danger' :
                        passwordStrength < 75 ? 'text-warning' :
                        'text-success'
                      }`}>
                        {passwordStrength === 100 ? (
                          <><FaCheck className="me-1" /> {t('strongPassword')}</>
                        ) : (
                          passwordFeedback
                        )}
                      </small>
                    </>
                  )}
                </Form.Group>

                <Form.Group className="mb-4" controlId="confirmPassword">
                  <Form.Label>{t('confirmPassword')}</Form.Label>
                  <Form.Control
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t('confirmPassword')}
                    disabled={loading}
                    required
                    minLength={6}
                  />
                  {confirmPassword && (
                    <small className={`d-block mt-1 ${password === confirmPassword ? 'text-success' : 'text-danger'}`}>
                      {password === confirmPassword ? (
                        <><FaCheck className="me-1" /> {t('passwordsMatch')}</>
                      ) : (
                        <><FaTimes className="me-1" /> {t('passwordsDoNotMatch')}</>
                      )}
                    </small>
                  )}
                </Form.Group>

                {/* Location Information for all users */}
                <Form.Group className="mb-4">
                  <h6 className="mb-3">Your Location</h6>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="district">
                        <Form.Label>District <span className="text-danger">*</span></Form.Label>
                        <Form.Select
                          value={selectedDistrict}
                          onChange={(e) => handleDistrictChange(e.target.value)}
                          disabled={loading}
                          required
                        >
                          <option value="">Select District</option>
                          {karnatakaDistricts.map((district, index) => (
                            <option key={index} value={district}>{district}</option>
                          ))}
                        </Form.Select>
                        <Form.Text className="text-muted">
                          Select your district in Karnataka.
                        </Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="city">
                        <Form.Label>Taluk <span className="text-danger">*</span></Form.Label>
                        <Form.Select
                          value={selectedTaluk}
                          onChange={(e) => handleTalukChange(e.target.value)}
                          disabled={loading || !selectedDistrict}
                          required
                        >
                          <option value="">Select Taluk</option>
                          {availableTaluks.map((taluk, index) => (
                            <option key={index} value={taluk}>{taluk}</option>
                          ))}
                        </Form.Select>
                        <Form.Text className="text-muted">
                          {selectedDistrict ? 'Select your taluk.' : 'Please select a district first.'}
                        </Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>

                  {/* Keep the original fields for non-Karnataka locations */}
                  <Row className="mt-2">
                    <Col md={12}>
                      <p className="text-muted small">Not from Karnataka? Enter your location manually:</p>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="manualCity">
                        <Form.Label>City/Location</Form.Label>
                        <Form.Control
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Enter your city"
                          disabled={loading || (selectedDistrict && selectedTaluk)}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="manualDistrict">
                        <Form.Label>District/Area</Form.Label>
                        <Form.Control
                          type="text"
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          placeholder="Enter your district or neighborhood"
                          disabled={loading || (selectedDistrict && selectedTaluk)}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Check
                    type="checkbox"
                    id="volunteerCheck"
                    label={<><FaHandsHelping className="me-2" /> {t('registerAsVolunteer')}</>}
                    checked={isVolunteer}
                    onChange={(e) => setIsVolunteer(e.target.checked)}
                    disabled={loading}
                  />
                  {isVolunteer && (
                    <>
                      <small className="text-muted d-block mt-1 mb-3">
                        {t('volunteerDescription')}
                      </small>

                      <div className="border rounded p-3 bg-light mt-2">
                        <h6 className="mb-3">Volunteer Location Information</h6>

                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3" controlId="volunteerDistrict">
                              <Form.Label>District <span className="text-danger">*</span></Form.Label>
                              <Form.Select
                                value={volunteerSelectedDistrict}
                                onChange={(e) => handleVolunteerDistrictChange(e.target.value)}
                                disabled={loading}
                                required={isVolunteer}
                              >
                                <option value="">Select District</option>
                                {karnatakaDistricts.map((district, index) => (
                                  <option key={index} value={district}>{district}</option>
                                ))}
                              </Form.Select>
                              <Form.Text className="text-muted">
                                Select your district in Karnataka.
                              </Form.Text>
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3" controlId="volunteerCity">
                              <Form.Label>Taluk <span className="text-danger">*</span></Form.Label>
                              <Form.Select
                                value={volunteerSelectedTaluk}
                                onChange={(e) => handleVolunteerTalukChange(e.target.value)}
                                disabled={loading || !volunteerSelectedDistrict}
                                required={isVolunteer}
                              >
                                <option value="">Select Taluk</option>
                                {volunteerAvailableTaluks.map((taluk, index) => (
                                  <option key={index} value={taluk}>{taluk}</option>
                                ))}
                              </Form.Select>
                              <Form.Text className="text-muted">
                                {volunteerSelectedDistrict ? 'Select your taluk.' : 'Please select a district first.'}
                              </Form.Text>
                            </Form.Group>
                          </Col>
                        </Row>

                        {/* Keep the original fields for non-Karnataka locations */}
                        <Row className="mt-2">
                          <Col md={12}>
                            <p className="text-muted small">Not from Karnataka? Enter your location manually:</p>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3" controlId="manualVolunteerCity">
                              <Form.Label>City/Location</Form.Label>
                              <Form.Control
                                type="text"
                                value={volunteerCity}
                                onChange={(e) => setVolunteerCity(e.target.value)}
                                placeholder="Enter your city"
                                disabled={loading || (volunteerSelectedDistrict && volunteerSelectedTaluk)}
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3" controlId="manualVolunteerDistrict">
                              <Form.Label>District/Area</Form.Label>
                              <Form.Control
                                type="text"
                                value={volunteerDistrict}
                                onChange={(e) => setVolunteerDistrict(e.target.value)}
                                placeholder="Enter your district or neighborhood"
                                disabled={loading || (volunteerSelectedDistrict && volunteerSelectedTaluk)}
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                    </>
                  )}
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
                        {t('creatingAccount')}
                      </>
                    ) : (
                      <>
                        <FaUserPlus className="me-2" />
                        {t('createAccountButton')}
                      </>
                    )}
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-4">
                <p className="mb-0">
                  {t('alreadyHaveAccount')} {isVolunteer ? (
                    <Link to="/volunteer-login" className="text-decoration-none">{t('volunteerLogin')}</Link>
                  ) : (
                    <Link to="/login" className="text-decoration-none">{t('signIn')}</Link>
                  )}
                </p>
                <p className="mt-2">
                  <Link to="/login" className="text-decoration-none">{t('userLogin')}</Link> | <Link to="/volunteer-login" className="text-decoration-none">{t('volunteerLogin')}</Link> | <Link to="/admin-login" className="text-decoration-none">{t('adminLogin')}</Link>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RegisterPage;
