import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaLeaf, FaTree, FaRecycle, FaSeedling, FaWater, FaSun, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-5 mt-5">
      <div className="bg-eco-light py-2 mb-4">
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <h5 className="mb-0 text-eco">Join our mission for a sustainable future</h5>
            </Col>
            <Col md={4} className="text-md-end mt-3 mt-md-0">
              <Button as={Link} to="/register" variant="primary" className="eco-shadow">
                <FaLeaf className="me-2" /> Become a Member
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        <Row className="mb-4">
          <Col lg={4} className="mb-4 mb-lg-0">
            <div className="d-flex align-items-center mb-3">
              <FaLeaf className="text-eco me-2" style={{ fontSize: '1.5rem' }} />
              <h5 className="mb-0">Urban<span className="text-water">Pulse</span></h5>
            </div>
            <p className="text-muted">
              Empowering citizens to create smarter, more sustainable urban communities through collaboration and innovation.
            </p>
            <div className="d-flex mt-4 eco-shadow p-3 bg-eco-light rounded">
              <FaTree className="text-eco me-2 fs-3" />
              <div>
                <h6 className="mb-1">Our Impact</h6>
                <p className="mb-0 small">Together we've saved 1,240 tons of CO₂ emissions this year</p>
              </div>
            </div>
          </Col>

          <Col lg={2} md={4} className="mb-4 mb-md-0">
            <h6 className="mb-3 text-eco border-bottom pb-2">Features</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/issue-reporting" className="text-decoration-none text-muted d-flex align-items-center">
                <FaSeedling className="me-2 text-eco small" /> Issue Reporting
              </Link></li>
              <li className="mb-2"><Link to="/transport-feedback" className="text-decoration-none text-muted d-flex align-items-center">
                <FaSeedling className="me-2 text-eco small" /> Transport Feedback
              </Link></li>
              <li className="mb-2"><Link to="/sustainable-living" className="text-decoration-none text-muted d-flex align-items-center">
                <FaSeedling className="me-2 text-eco small" /> Sustainable Living
              </Link></li>
              <li className="mb-2"><Link to="/public-services" className="text-decoration-none text-muted d-flex align-items-center">
                <FaSeedling className="me-2 text-eco small" /> Public Services
              </Link></li>
            </ul>
          </Col>

          <Col lg={2} md={4} className="mb-4 mb-md-0">
            <h6 className="mb-3 text-water border-bottom pb-2">More</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/resource-sharing" className="text-decoration-none text-muted d-flex align-items-center">
                <FaWater className="me-2 text-water small" /> Resource Sharing
              </Link></li>
              <li className="mb-2"><Link to="/green-spaces" className="text-decoration-none text-muted d-flex align-items-center">
                <FaWater className="me-2 text-water small" /> Carbon Footprint
              </Link></li>
              <li className="mb-2"><Link to="/learning-hub" className="text-decoration-none text-muted d-flex align-items-center">
                <FaWater className="me-2 text-water small" /> Learning Hub
              </Link></li>
              <li className="mb-2"><Link to="/ai-assistant" className="text-decoration-none text-muted d-flex align-items-center">
                <FaWater className="me-2 text-water small" /> Reuse Ideas
              </Link></li>
            </ul>
          </Col>

          <Col lg={4} md={4}>
            <h6 className="mb-3 text-earth border-bottom pb-2">Connect With Us</h6>
            <p className="text-muted mb-3">
              Join our community and help make our city greener, cleaner, and more sustainable.
            </p>
            <div className="d-flex gap-3 fs-5 mb-4">
              <a href="#" className="text-eco bg-eco-light p-2 rounded-circle eco-shadow"><FaFacebook /></a>
              <a href="#" className="text-water bg-water-light p-2 rounded-circle eco-shadow"><FaTwitter /></a>
              <a href="#" className="text-eco bg-eco-light p-2 rounded-circle eco-shadow"><FaInstagram /></a>
              <a href="#" className="text-water bg-water-light p-2 rounded-circle eco-shadow"><FaLinkedin /></a>
            </div>
            <div className="bg-earth-light p-3 rounded eco-shadow">
              <h6 className="text-earth">Newsletter</h6>
              <p className="small mb-0">Subscribe for sustainability tips and updates</p>
              <div className="input-group mt-2">
                <input type="email" className="form-control" placeholder="Your email" />
                <Button variant="outline-primary">Subscribe</Button>
              </div>
            </div>
          </Col>
        </Row>

        <hr className="my-4" style={{ borderColor: 'var(--primary-light)', opacity: 0.1 }} />

        <Row>
          <Col md={6} className="text-center text-md-start text-muted">
            <small>&copy; {currentYear} UrbanPulse. All rights reserved.</small>
          </Col>
          <Col md={6} className="text-center text-md-end text-muted mt-3 mt-md-0">
            <small className="d-flex justify-content-md-end justify-content-center align-items-center">
              <FaRecycle className="me-1 text-eco" /> Made with sustainable practices
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
