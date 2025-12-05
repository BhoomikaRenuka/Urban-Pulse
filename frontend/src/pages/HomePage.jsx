import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Carousel } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import {
  FaExclamationTriangle, FaBus, FaLeaf, FaStar, FaExchangeAlt,
  FaTree, FaGraduationCap, FaRecycle, FaChartLine, FaCalendarAlt,
  FaSeedling, FaWater, FaSun, FaHandHoldingWater, FaGlobeAmericas,
  FaWind, FaCloudSun, FaMountain
} from 'react-icons/fa';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';

const HomePage = () => {
  const { t } = useLanguage();
  const location = useLocation();

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('home', t);
  }, [t]);

  // Environment-related images for the slideshow
  const slideshowImages = [
    {
      id: 1,
      src: "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Solar panels in a green field",
      caption: "Renewable Energy"
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Lush green forest with sunlight",
      caption: "Forest Conservation"
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Urban garden with sustainable practices",
      caption: "Urban Sustainability"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Wind turbines at sunset",
      caption: "Clean Energy Solutions"
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/417344/pexels-photo-417344.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Sustainable city with green buildings",
      caption: "Green Urban Planning"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Recycling and waste management",
      caption: "Zero Waste Initiatives"
    }
  ];

  const features = [
    {
      id: 1,
      title: t('urbanIssueReporting'),
      description: t('issueReportingDescription'),
      icon: <FaExclamationTriangle className="feature-icon mb-3 text-eco" />,
      link: '/issue-reporting',
      badge: t('community'),
      color: 'var(--primary-color)'
    },
    {
      id: 2,
      title: t('publicTransportFeedback'),
      description: t('transportFeedbackDescription'),
      icon: <FaBus className="feature-icon mb-3 text-water" />,
      link: '/transport-feedback',
      badge: t('mobility'),
      color: 'var(--secondary-color)'
    },
    {
      id: 3,
      title: t('challengeCalendarsTitle'),
      description: t('challengeCalendarsDescription'),
      icon: <FaCalendarAlt className="feature-icon mb-3 text-eco" />,
      link: '/sustainable-living',
      badge: t('lifestyle'),
      color: 'var(--primary-color)'
    },
    {
      id: 4,
      title: t('publicServiceReviews'),
      description: t('publicServiceReviewsDescription'),
      icon: <FaStar className="feature-icon mb-3 text-warning" />,
      link: '/public-services',
      badge: t('services'),
      color: 'var(--highlight-amber)'
    },
    {
      id: 5,
      title: t('resourceSharingPlatformTitle'),
      description: t('resourceSharingPlatformDescription'),
      icon: <FaExchangeAlt className="feature-icon mb-3 text-earth" />,
      link: '/resource-sharing',
      badge: t('sharing'),
      color: 'var(--accent-color)'
    },
    {
      id: 6,
      title: t('carbonFootprintFeature'),
      description: t('carbonFootprintFeatureDescription'),
      icon: <FaLeaf className="feature-icon mb-3 text-eco" />,
      link: '/green-spaces',
      badge: t('climate'),
      color: 'var(--primary-color)'
    },
    {
      id: 7,
      title: t('urbanLearningHubFeature'),
      description: t('urbanLearningHubFeatureDescription'),
      icon: <FaGraduationCap className="feature-icon mb-3 text-water" />,
      link: '/learning-hub',
      badge: t('education'),
      color: 'var(--secondary-color)'
    },
    {
      id: 8,
      title: t('reuseIdeas'),
      description: t('reuseIdeasDescription'),
      icon: <FaRecycle className="feature-icon mb-3 text-earth" />,
      link: '/ai-assistant',
      badge: t('innovation'),
      color: 'var(--accent-color)'
    }
  ];

  return (
    <>
      <Container>
        {/* Hero Section */}
        <div className="hero-section my-4 p-4 p-md-5" style={{
          background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.1), rgba(2, 119, 189, 0.1))',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          overflow: 'hidden'
        }}>
          <Row className="align-items-center py-3 py-md-5">
            <Col lg={6} className="mb-4 mb-lg-0">
              <Badge
                className="mb-3 px-3 py-2"
                style={{
                  background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
                  border: 'none',
                  borderRadius: '30px'
                }}
              >
                {t('sustainableUrbanLiving')}
              </Badge>
              <h1 className="display-4 fw-bold mb-3" style={{
                background: 'linear-gradient(135deg, var(--primary-dark), var(--secondary-dark))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textFillColor: 'transparent'
              }}>
                {t('ecoFriendlySmartLiving')}
              </h1>
              <p className="lead mb-4" style={{ fontSize: '1.2rem', color: 'var(--dark-color)' }}>
                {t('homePageDescription')}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Button
                  as={Link}
                  to="/register"
                  size="lg"
                  style={{
                    background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
                    border: 'none',
                    borderRadius: '30px',
                    padding: '0.75rem 2rem',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                    transition: 'all 0.3s ease'
                  }}
                  className="eco-shadow"
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <FaLeaf className="me-2" /> {t('joinTheMovement')}
                </Button>
                <Button
                  as={Link}
                  to="/learning-hub"
                  variant="outline-primary"
                  size="lg"
                  style={{
                    borderRadius: '30px',
                    padding: '0.75rem 2rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <FaSeedling className="me-2" /> {t('exploreResources')}
                </Button>
              </div>

              <div className="mt-4 pt-3 d-flex flex-wrap gap-4">
                <div className="d-flex align-items-center">
                  <div className="p-3 rounded-circle me-3" style={{
                    background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.2), rgba(46, 125, 50, 0.1))',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)'
                  }}>
                    <FaTree className="text-eco" style={{ fontSize: '1.2rem' }} />
                  </div>
                  <span>{t('carbonNeutral')}</span>
                </div>
                <div className="d-flex align-items-center">
                  <div className="p-3 rounded-circle me-3" style={{
                    background: 'linear-gradient(135deg, rgba(2, 119, 189, 0.2), rgba(2, 119, 189, 0.1))',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)'
                  }}>
                    <FaWater className="text-water" style={{ fontSize: '1.2rem' }} />
                  </div>
                  <span>{t('waterConservation')}</span>
                </div>
                <div className="d-flex align-items-center">
                  <div className="p-3 rounded-circle me-3" style={{
                    background: 'linear-gradient(135deg, rgba(141, 110, 99, 0.2), rgba(141, 110, 99, 0.1))',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)'
                  }}>
                    <FaRecycle className="text-earth" style={{ fontSize: '1.2rem' }} />
                  </div>
                  <span>{t('zeroWaste')}</span>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="position-relative">
                <Carousel
                  fade
                  interval={4000}
                  className="eco-shadow rounded-lg overflow-hidden"
                  indicators={true}
                  controls={true}
                >
                  {slideshowImages.map((image) => (
                    <Carousel.Item key={image.id}>
                      <div className="carousel-image-container" style={{
                        height: '450px',
                        overflow: 'hidden',
                        borderRadius: '12px',
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)'
                      }}>
                        <img
                          className="d-block w-100"
                          src={image.src}
                          alt={image.alt}
                          style={{
                            height: '450px',
                            objectFit: 'cover',
                            transition: 'transform 0.8s ease',
                          }}
                          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                      </div>
                      <Carousel.Caption>
                        <div
                          className="px-4 py-2 d-inline-block"
                          style={{
                            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.85), rgba(2, 119, 189, 0.85))',
                            borderRadius: '30px',
                            backdropFilter: 'blur(5px)',
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                          }}
                        >
                          <h3 className="h5 mb-0 text-white">{image.caption}</h3>
                        </div>
                      </Carousel.Caption>
                    </Carousel.Item>
                  ))}
                </Carousel>
                <div className="position-absolute top-0 start-0 m-4" style={{ zIndex: 10 }}>
                  <Badge
                    pill
                    className="px-4 py-2"
                    style={{
                      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                      fontSize: '1rem'
                    }}
                  >
                    <FaGlobeAmericas className="me-2" /> {t('sustainabilityInAction')}
                  </Badge>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Stats Section */}
        <div className="py-4 mb-5">
          <Row className="g-4">
            <Col md={4}>
              <div className="bg-eco-light p-4 rounded-lg eco-shadow h-100 text-center">
                <FaHandHoldingWater className="text-eco fs-1 mb-3" />
                <h3 className="h5 mb-2">1,240 Tons</h3>
                <p className="mb-0 text-muted small">{t('co2EmissionsSaved')}</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="bg-water-light p-4 rounded-lg eco-shadow h-100 text-center">
                <FaWind className="text-water fs-1 mb-3" />
                <h3 className="h5 mb-2">15,000+ Users</h3>
                <p className="mb-0 text-muted small">{t('usersCount')}</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="bg-earth-light p-4 rounded-lg eco-shadow h-100 text-center">
                <FaMountain className="text-earth fs-1 mb-3" />
                <h3 className="h5 mb-2">250+ {t('projectsCount')}</h3>
                <p className="mb-0 text-muted small">Community Initiatives</p>
              </div>
            </Col>
          </Row>
        </div>

        {/* Features Section */}
        <section className="py-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h2 className="mb-0">{t('sustainableSolutions')}</h2>
            <Link to="/learning-hub" className="text-decoration-none text-eco">{t('viewAll')} <span>&rarr;</span></Link>
          </div>
          <Row xs={1} md={2} lg={4} className="g-4">
            {features.map((feature) => (
              <Col key={feature.id}>
                <Card className="h-100 feature-card border-0 eco-shadow">
                  <Card.Body className="d-flex flex-column p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="p-2 rounded-circle" style={{ backgroundColor: `${feature.color}20` }}>
                        {feature.icon}
                      </div>
                      <Badge bg="light" text="dark" className="eco-shadow">{feature.badge}</Badge>
                    </div>
                    <Card.Title className="mb-2 h5">{feature.title}</Card.Title>
                    <Card.Text className="text-muted small mb-4">{feature.description}</Card.Text>
                    <Button
                      as={Link}
                      to={feature.link}
                      variant="outline-primary"
                      className="mt-auto align-self-start"
                      size="sm"
                    >
                      {t('explore')} <span>&rarr;</span>
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* Call to Action */}
        <section className="py-5 my-4">
          <div className="p-5 bg-eco-medium rounded-lg eco-shadow">
            <Row className="align-items-center">
              <Col lg={7} className="mb-4 mb-lg-0">
                <h2 className="mb-3 text-eco">{t('joinSustainabilityMovement')}</h2>
                <p className="lead mb-0">
                  {t('sustainabilityMovementDescription')}
                </p>
              </Col>
              <Col lg={5} className="text-lg-end">
                <Button as={Link} to="/register" variant="primary" size="lg" className="eco-shadow me-2 mb-2">
                  <FaLeaf className="me-2" /> {t('signUpNow')}
                </Button>
                <Button as={Link} to="/learning-hub" variant="outline-primary" className="mb-2">
                  <FaSeedling className="me-2" /> {t('learnMore')}
                </Button>
              </Col>
            </Row>
          </div>
        </section>
      </Container>
    </>
  );
};

export default HomePage;
