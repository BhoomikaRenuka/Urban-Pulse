import React, { useEffect } from 'react';
import { Navbar, Container, Nav, NavDropdown, Button } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaRecycle, FaLeaf, FaSeedling, FaTree, FaWater, FaSun } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../../utils/simplifiedLanguageUtils';

const Header = () => {
  const { currentUser, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Update document title when language or location changes
  useEffect(() => {
    // Map routes to title keys
    const routeTitleMap = {
      '/': 'home',
      '/login': 'login',
      '/register': 'register',
      '/profile': 'profile',
      '/issue-reporting': 'issueReporting',
      '/issues-map': 'issuesMap',
      '/transport-feedback': 'transportFeedback',
      '/sustainable-living': 'challengeCalendars',
      '/public-services': 'publicServices',
      '/resource-sharing': 'resourceSharing',
      '/green-spaces': 'carbonFootprint',
      '/learning-hub': 'learningHub',
    };

    const titleKey = routeTitleMap[location.pathname] || '';
    updateDocumentTitle(titleKey, t);
  }, [location, t]);

  // Simplified header without notification functionality
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <Navbar expand="lg" className="navbar eco-shadow py-2 sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaLeaf className="me-2 text-eco" style={{ fontSize: '1.5rem' }} />
          <span className="fw-bold">{t('appName')}</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="mx-1">
              <FaSun className="me-1 text-warning" /> {t('home')}
            </Nav.Link>
            <NavDropdown title={<span><FaSeedling className="me-1 text-eco" /> {t('services')}</span>} id="services-dropdown" className="mx-1">
              <NavDropdown.Item as={Link} to="/issue-reporting" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('issueReporting')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/issues-map" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('issuesMap')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/transport-feedback" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('transportFeedback')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/sustainable-living" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('challengeCalendars')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/public-services" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('publicServices')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/resource-sharing" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('resourceSharing')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/green-spaces" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('carbonFootprint')}
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/learning-hub" className="py-2">
                <FaTree className="me-2 text-eco" /> {t('learningHub')}
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/ai-assistant" className="d-flex align-items-center mx-1">
              <FaRecycle className="me-1 text-earth" /> Reuse
            </Nav.Link>
          </Nav>
          <Nav>

            {currentUser ? (
              <>
                {currentUser.isAdmin && (
                  <Nav.Link as={Link} to="/admin/admindashboard">{t('adminDashboard')}</Nav.Link>
                )}
                {currentUser.isVolunteer && (
                  <Nav.Link as={Link} to="/volunteer/dashboard">{t('volunteerDashboard')}</Nav.Link>
                )}
                <NavDropdown title={currentUser.name || t('profile')} id="profile-dropdown">
                  {!currentUser.isAdmin && !currentUser.isVolunteer && (
                    <NavDropdown.Item as={Link} to="/user/user">{t('dashboard')}</NavDropdown.Item>
                  )}
                  {currentUser.isVolunteer && (
                    <NavDropdown.Item as={Link} to="/volunteer/dashboard">{t('dashboard')}</NavDropdown.Item>
                  )}
                  <NavDropdown.Item as={Link} to="/profile">{t('profile')}</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>{t('logout')}</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">{t('login')}</Nav.Link>
                <Nav.Link as={Link} to="/volunteer-login">{t('volunteerDashboard')}</Nav.Link>
                <Nav.Link as={Link} to="/admin-login">{t('adminDashboard')}</Nav.Link>
                <Button
                  as={Link}
                  to="/register"
                  variant="primary"
                  className="ms-2 eco-shadow"
                >
                  <FaLeaf className="me-1" /> {t('joinUs')}
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
