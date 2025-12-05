import React, { useState } from 'react';
import { Card, Form, Button, ProgressBar } from 'react-bootstrap';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';

const questions = [
  {
    id: 'homeType',
    question: 'What type of home do you live in?',
    options: [
      { value: 'apartment', label: 'Apartment' },
      { value: 'house', label: 'House' },
      { value: 'townhouse', label: 'Townhouse' },
      { value: 'other', label: 'Other' }
    ]
  },
  {
    id: 'homeSize',
    question: 'What is the approximate size of your home?',
    options: [
      { value: 'small', label: 'Small (less than 1,000 sq ft)' },
      { value: 'medium', label: 'Medium (1,000 - 2,000 sq ft)' },
      { value: 'large', label: 'Large (2,000 - 3,000 sq ft)' },
      { value: 'veryLarge', label: 'Very Large (more than 3,000 sq ft)' }
    ]
  },
  {
    id: 'energySource',
    question: 'What is your primary source of energy for heating?',
    options: [
      { value: 'electricity', label: 'Electricity' },
      { value: 'naturalGas', label: 'Natural Gas' },
      { value: 'oil', label: 'Oil' },
      { value: 'propane', label: 'Propane' },
      { value: 'renewable', label: 'Renewable Energy (solar, geothermal, etc.)' }
    ]
  },
  {
    id: 'transportation',
    question: 'What is your primary mode of transportation?',
    options: [
      { value: 'car', label: 'Personal Car (gasoline/diesel)' },
      { value: 'electricCar', label: 'Electric or Hybrid Car' },
      { value: 'publicTransport', label: 'Public Transportation' },
      { value: 'bicycle', label: 'Bicycle or Walking' },
      { value: 'carpool', label: 'Carpooling' }
    ]
  },
  {
    id: 'dietType',
    question: 'Which best describes your diet?',
    options: [
      { value: 'meatHeavy', label: 'Meat with most meals' },
      { value: 'meatModerate', label: 'Meat a few times a week' },
      { value: 'vegetarian', label: 'Vegetarian' },
      { value: 'vegan', label: 'Vegan' },
      { value: 'pescatarian', label: 'Pescatarian (fish but no meat)' }
    ]
  },
  {
    id: 'shopping',
    question: 'How often do you purchase new non-essential items (clothing, electronics, etc.)?',
    options: [
      { value: 'weekly', label: 'Weekly' },
      { value: 'monthly', label: 'Monthly' },
      { value: 'quarterly', label: 'Every few months' },
      { value: 'rarely', label: 'Rarely (only when needed)' }
    ]
  },
  {
    id: 'recycling',
    question: 'How consistently do you recycle?',
    options: [
      { value: 'always', label: 'Always - I recycle everything possible' },
      { value: 'mostly', label: 'Mostly - I recycle most items' },
      { value: 'sometimes', label: 'Sometimes - I recycle when convenient' },
      { value: 'rarely', label: 'Rarely or Never' }
    ]
  }
];

const CarbonReductionQuiz = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [validated, setValidated] = useState(false);

  const handleNext = () => {
    if (!answers[questions[currentQuestion].id]) {
      setValidated(true);
      return;
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setValidated(false);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setValidated(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({
      ...answers,
      [questionId]: value
    });
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body className="p-4">
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small className="text-muted">Question {currentQuestion + 1} of {questions.length}</small>
            <small className="text-muted">{Math.round(progress)}% Complete</small>
          </div>
          <ProgressBar now={progress} variant="success" className="mb-4" style={{ height: '8px' }} />
          
          <h4 className="mb-4">{questions[currentQuestion].question}</h4>
          
          <Form noValidate validated={validated}>
            {questions[currentQuestion].options.map((option) => (
              <Form.Check
                key={option.value}
                type="radio"
                id={`${questions[currentQuestion].id}-${option.value}`}
                name={questions[currentQuestion].id}
                label={option.label}
                className="mb-3"
                checked={answers[questions[currentQuestion].id] === option.value}
                onChange={() => handleAnswerChange(questions[currentQuestion].id, option.value)}
                required
                isInvalid={validated && !answers[questions[currentQuestion].id]}
              />
            ))}
            {validated && !answers[questions[currentQuestion].id] && (
              <Form.Control.Feedback type="invalid" className="d-block">
                Please select an option to continue.
              </Form.Control.Feedback>
            )}
          </Form>
        </div>
        
        <div className="d-flex justify-content-between">
          <Button
            variant="outline-secondary"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            <FaArrowLeft className="me-2" />
            Previous
          </Button>
          <Button
            variant="success"
            onClick={handleNext}
          >
            {currentQuestion < questions.length - 1 ? (
              <>
                Next
                <FaArrowRight className="ms-2" />
              </>
            ) : (
              'Get Your Plan'
            )}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CarbonReductionQuiz;
