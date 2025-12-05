import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, ProgressBar } from 'react-bootstrap';
import { FaLeaf, FaCheck } from 'react-icons/fa';
import CarbonReductionQuiz from './CarbonReductionQuiz';
import CarbonReductionResults from './CarbonReductionResults';
import './CarbonReduction.css';

const CarbonReductionPage = () => {
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});

  const handleQuizComplete = (answers) => {
    setQuizAnswers(answers);
    setQuizCompleted(true);
    window.scrollTo(0, 0);
  };

  const resetQuiz = () => {
    setQuizCompleted(false);
    setQuizAnswers({});
  };

  return (
    <Container className="py-5">
      <Row className="mb-4 align-items-center">
        <Col>
          <h1 className="mb-2">Household Carbon Reduction Plan</h1>
          <p className="lead text-muted">
            {!quizCompleted
              ? "Answer a few questions about your energy usage and habits to get a personalized plan to reduce your carbon footprint."
              : "Based on your answers, here's your personalized carbon reduction plan."}
          </p>
        </Col>
        <Col xs="auto">
          <div className="bg-success bg-opacity-10 p-3 rounded">
            <FaLeaf className="text-success fs-1" />
          </div>
        </Col>
      </Row>

      {!quizCompleted ? (
        <CarbonReductionQuiz onComplete={handleQuizComplete} />
      ) : (
        <>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                  <FaCheck />
                </div>
                <h3 className="mb-0">Your Carbon Reduction Plan is Ready!</h3>
              </div>
              <p>
                Based on your responses, we've created a personalized plan to help you reduce your carbon footprint. 
                Follow these recommendations to make a positive impact on the environment.
              </p>
              <Button variant="outline-primary" onClick={resetQuiz}>
                Retake Assessment
              </Button>
            </Card.Body>
          </Card>
          <CarbonReductionResults answers={quizAnswers} />
        </>
      )}
    </Container>
  );
};

export default CarbonReductionPage;
