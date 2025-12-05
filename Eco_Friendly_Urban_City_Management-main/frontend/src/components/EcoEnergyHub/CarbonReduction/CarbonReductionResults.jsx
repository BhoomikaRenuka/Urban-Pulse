import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { FaHome, FaBolt, FaCar, FaUtensils, FaShoppingBag, FaRecycle } from 'react-icons/fa';

const getRecommendations = (answers) => {
  const recommendations = {
    home: [
      "Install a programmable thermostat to reduce heating and cooling when you're away or asleep.",
      "Seal air leaks around windows and doors with weatherstripping or caulk.",
      "Add insulation to your attic, walls, and floors to improve energy efficiency.",
      "Replace incandescent light bulbs with LED bulbs, which use 75% less energy.",
      "Unplug electronics and appliances when not in use to eliminate phantom energy use."
    ],
    energy: [
      "Consider switching to a renewable energy provider or installing solar panels.",
      "Reduce hot water usage by taking shorter showers and washing clothes in cold water.",
      "Use a clothesline instead of a dryer when possible.",
      "Clean or replace HVAC filters regularly to improve efficiency.",
      "Use smart power strips to eliminate phantom energy use from electronics."
    ],
    transportation: [
      "Combine errands to reduce the number of trips you take.",
      "Consider carpooling, public transportation, biking, or walking when possible.",
      "Keep your vehicle well-maintained with regular tune-ups and proper tire inflation.",
      "Drive efficiently by avoiding rapid acceleration and excessive idling.",
      "Consider an electric or hybrid vehicle for your next car purchase."
    ],
    diet: [
      "Reduce meat consumption by participating in Meatless Monday or similar initiatives.",
      "Choose locally grown and seasonal foods to reduce transportation emissions.",
      "Plan meals to reduce food waste and compost food scraps when possible.",
      "Grow some of your own vegetables and herbs if you have the space.",
      "Choose foods with minimal packaging to reduce waste."
    ],
    shopping: [
      "Prioritize quality over quantity when purchasing items to ensure longevity.",
      "Repair items instead of replacing them when possible.",
      "Shop secondhand for clothing, furniture, and other goods.",
      "Choose products with minimal or recyclable packaging.",
      "Borrow or rent items you only need occasionally instead of purchasing them."
    ],
    recycling: [
      "Learn about your local recycling guidelines to ensure you're recycling correctly.",
      "Set up a convenient recycling system in your home.",
      "Compost food scraps and yard waste to reduce landfill methane emissions.",
      "Properly dispose of hazardous waste like batteries and electronics.",
      "Reduce waste by choosing reusable alternatives to disposable products."
    ]
  };

  // Customize recommendations based on answers
  const customized = [];
  
  if (answers.homeType && answers.homeSize) {
    if (answers.homeType === 'apartment') {
      customized.push("Consider using draft stoppers for doors to prevent heat loss in your apartment.");
    } else if (answers.homeType === 'house' && (answers.homeSize === 'large' || answers.homeSize === 'veryLarge')) {
      customized.push("Consider zoning your HVAC system to heat or cool only the areas of your home that are in use.");
    }
  }
  
  if (answers.energySource) {
    if (answers.energySource === 'electricity') {
      customized.push("Look into renewable energy options through your utility provider or consider installing solar panels.");
    } else if (answers.energySource === 'oil' || answers.energySource === 'propane') {
      customized.push("Consider upgrading to a more efficient heating system or exploring renewable alternatives.");
    }
  }
  
  if (answers.transportation) {
    if (answers.transportation === 'car') {
      customized.push("Consider carpooling, using public transportation, or switching to an electric or hybrid vehicle.");
    } else if (answers.transportation === 'publicTransport') {
      customized.push("Great job using public transportation! Consider walking or biking for shorter trips when possible.");
    }
  }
  
  if (answers.dietType) {
    if (answers.dietType === 'meatHeavy') {
      customized.push("Try incorporating more plant-based meals into your diet to reduce your carbon footprint.");
    } else if (answers.dietType === 'vegetarian' || answers.dietType === 'vegan') {
      customized.push("Great job with your plant-based diet! Consider sourcing local and seasonal produce to further reduce your footprint.");
    }
  }
  
  return { general: recommendations, customized };
};

const CarbonReductionResults = ({ answers }) => {
  const { general, customized } = getRecommendations(answers);
  
  const categories = [
    { id: 'home', title: 'Home Efficiency', icon: <FaHome className="text-primary" /> },
    { id: 'energy', title: 'Energy Usage', icon: <FaBolt className="text-warning" /> },
    { id: 'transportation', title: 'Transportation', icon: <FaCar className="text-info" /> },
    { id: 'diet', title: 'Diet & Food', icon: <FaUtensils className="text-success" /> },
    { id: 'shopping', title: 'Shopping Habits', icon: <FaShoppingBag className="text-danger" /> },
    { id: 'recycling', title: 'Waste & Recycling', icon: <FaRecycle className="text-secondary" /> }
  ];

  return (
    <>
      {customized.length > 0 && (
        <Card className="border-0 shadow-sm mb-4">
          <Card.Body className="p-4">
            <h4 className="mb-3">Personalized Recommendations</h4>
            <ul className="mb-0">
              {customized.map((recommendation, index) => (
                <li key={index} className="mb-2">{recommendation}</li>
              ))}
            </ul>
          </Card.Body>
        </Card>
      )}
      
      <h3 className="mb-4">Carbon Reduction Recommendations</h3>
      
      <Row xs={1} md={2} className="g-4">
        {categories.map((category) => (
          <Col key={category.id}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="me-3 fs-3">
                    {category.icon}
                  </div>
                  <h4 className="mb-0">{category.title}</h4>
                </div>
                <ul className="mb-0">
                  {general[category.id].map((recommendation, index) => (
                    <li key={index} className="mb-2">{recommendation}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default CarbonReductionResults;
