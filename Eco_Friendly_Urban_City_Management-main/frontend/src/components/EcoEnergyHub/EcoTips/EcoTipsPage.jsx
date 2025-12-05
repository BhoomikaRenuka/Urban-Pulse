import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { FaLightbulb, FaSnowflake, FaSun, FaHome } from 'react-icons/fa';
import { ecoTips, climateZones, categories } from './EcoTipsData';
import EcoTipCard from './EcoTipCard';
import './EcoTips.css';

const EcoTipsPage = () => {
  const [selectedClimateZone, setSelectedClimateZone] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredTips, setFilteredTips] = useState(ecoTips);

  useEffect(() => {
    let filtered = ecoTips;

    if (selectedClimateZone !== 'all') {
      filtered = filtered.filter(tip =>
        tip.climateZones.includes(selectedClimateZone)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(tip =>
        tip.category === selectedCategory
      );
    }

    setFilteredTips(filtered);
  }, [selectedClimateZone, selectedCategory]);

  return (
    <Container className="py-5">
      <Row className="mb-4 align-items-center">
        <Col>
          <h1 className="mb-2">Eco-Friendly Heating & Cooling Tips</h1>
          <p className="lead text-muted">
            Discover practical ways to make your home more energy-efficient and reduce your carbon footprint.
          </p>
        </Col>
        <Col xs="auto">
          <div className="bg-warning bg-opacity-10 p-3 rounded">
            <FaLightbulb className="text-warning fs-1" />
          </div>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Body className="p-4">
          <h5 className="mb-3">Filter Tips</h5>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="climate-zone">
                <Form.Label>Climate Zone</Form.Label>
                <Form.Select
                  value={selectedClimateZone}
                  onChange={(e) => setSelectedClimateZone(e.target.value)}
                  className="form-select-lg"
                >
                  {climateZones.map(zone => (
                    <option key={zone.id} value={zone.id}>
                      {zone.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="category">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="form-select-lg"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex justify-content-end">
            <Button
              variant="outline-secondary"
              onClick={() => {
                setSelectedClimateZone('all');
                setSelectedCategory('all');
              }}
            >
              Reset Filters
            </Button>
          </div>
        </Card.Body>
      </Card>

      {filteredTips.length > 0 ? (
        <Row xs={1} md={2} lg={3} className="g-4">
          {filteredTips.map(tip => (
            <Col key={tip.id}>
              <EcoTipCard tip={tip} />
            </Col>
          ))}
        </Row>
      ) : (
        <Card className="border-0 shadow-sm text-center p-5">
          <Card.Body>
            <h3 className="mb-3">No tips found</h3>
            <p className="text-muted mb-4">
              No tips match your current filter selections. Try changing your filters or view all tips.
            </p>
            <Button
              variant="primary"
              onClick={() => {
                setSelectedClimateZone('all');
                setSelectedCategory('all');
              }}
            >
              View All Tips
            </Button>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default EcoTipsPage;
