import React, { useState } from 'react';
import { Card, Badge, Button, Modal } from 'react-bootstrap';
import { FaLightbulb, FaSnowflake, FaSun, FaHome, FaMoneyBillWave, FaLeaf } from 'react-icons/fa';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'heating':
      return <FaSun className="text-danger" />;
    case 'cooling':
      return <FaSnowflake className="text-info" />;
    case 'insulation':
      return <FaHome className="text-primary" />;
    case 'general':
      return <FaLightbulb className="text-warning" />;
    default:
      return <FaLightbulb className="text-warning" />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'heating':
      return 'danger';
    case 'cooling':
      return 'info';
    case 'insulation':
      return 'primary';
    case 'general':
      return 'warning';
    default:
      return 'warning';
  }
};

const EcoTipCard = ({ tip }) => {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  return (
    <>
      <Card className="h-100 border-0 shadow-sm eco-tip-card">
        <Card.Body className="p-4">
          <div className="d-flex align-items-center mb-3">
            <div className={`bg-${getCategoryColor(tip.category)} bg-opacity-10 p-2 rounded me-3`}>
              {getCategoryIcon(tip.category)}
            </div>
            <Badge bg={getCategoryColor(tip.category)} className="text-white">
              {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
            </Badge>
          </div>
          <Card.Title>{tip.title}</Card.Title>
          <Card.Text className="text-muted">
            {tip.shortDescription}
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="d-flex align-items-center">
              <FaMoneyBillWave className="text-success me-2" />
              <span className="small text-muted">Savings: {tip.savingsPotential}</span>
            </div>
            <Button variant="outline-primary" size="sm" onClick={handleShow}>
              Read More
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{tip.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex align-items-center mb-3">
            <div className={`bg-${getCategoryColor(tip.category)} bg-opacity-10 p-3 rounded me-3`}>
              {getCategoryIcon(tip.category)}
            </div>
            <div>
              <Badge bg={getCategoryColor(tip.category)} className="text-white mb-2">
                {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
              </Badge>
              <p className="mb-0 text-muted">
                Suitable for: {tip.climateZones.map(zone => 
                  zone === 'all' ? 'All Climate Zones' : 
                  zone === 'cold' ? 'Cold Climates' : 
                  zone === 'moderate' ? 'Moderate Climates' : 
                  'Hot Climates'
                ).join(', ')}
              </p>
            </div>
          </div>

          <p className="lead">{tip.shortDescription}</p>
          
          <h5>Why It Matters</h5>
          <p>{tip.whyItMatters}</p>
          
          <h5>How To Implement</h5>
          <ul className="mb-4">
            {tip.howToImplement.map((step, index) => (
              <li key={index} className="mb-2">{step}</li>
            ))}
          </ul>
          
          <div className="d-flex align-items-center mb-3 p-3 bg-light rounded">
            <FaMoneyBillWave className="text-success fs-4 me-3" />
            <div>
              <h5 className="mb-1">Potential Savings</h5>
              <p className="mb-0">{tip.savingsPotential}</p>
            </div>
          </div>
          
          <div className="d-flex align-items-center p-3 bg-light rounded">
            <FaLeaf className="text-success fs-4 me-3" />
            <div>
              <h5 className="mb-1">Environmental Impact</h5>
              <p className="mb-0">{tip.environmentalImpact}</p>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EcoTipCard;
