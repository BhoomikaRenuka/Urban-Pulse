import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, ProgressBar } from 'react-bootstrap';
import { FaQuestion, FaCheck, FaTimes, FaRedo } from 'react-icons/fa';
import { quizQuestions } from './quizData';
import './EnergyQuiz.css';

const EnergyQuizPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (optionId) => {
    setSelectedAnswer(optionId);
  };

  const handleNextQuestion = () => {
    // Check if answer is correct and update score
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    // Reset states for next question
    setSelectedAnswer(null);
    setShowExplanation(false);

    // Move to next question or end quiz
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleCheckAnswer = () => {
    setShowExplanation(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;

    if (percentage >= 90) {
      return "Excellent! You're a clean energy expert!";
    } else if (percentage >= 70) {
      return "Great job! You know your clean energy facts!";
    } else if (percentage >= 50) {
      return "Good effort! You're on your way to becoming a clean energy expert.";
    } else {
      return "Keep learning! There's more to discover about clean energy.";
    }
  };

  // Current question data
  const currentQuestionData = quizQuestions[currentQuestion];

  return (
    <Container className="py-5">
      <Row className="mb-4 align-items-center">
        <Col>
          <h1 className="mb-2">Clean Energy Quiz</h1>
          <p className="lead text-muted">
            Test your knowledge about clean energy and learn interesting facts along the way!
          </p>
        </Col>
        <Col xs="auto">
          <div className="bg-info bg-opacity-10 p-3 rounded">
            <FaQuestion className="text-info fs-1" />
          </div>
        </Col>
      </Row>

      {!quizCompleted ? (
        <Card className="border-0 shadow-sm">
          <Card.Body className="p-4">
            <div className="quiz-progress mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <small className="text-muted">Question {currentQuestion + 1} of {quizQuestions.length}</small>
                <small className="text-muted">{Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}% Complete</small>
              </div>
              <ProgressBar 
                now={((currentQuestion + 1) / quizQuestions.length) * 100} 
                variant="info" 
                className="mb-4" 
                style={{ height: '8px' }} 
              />
            </div>

            <h4 className="quiz-question mb-4">{currentQuestionData.question}</h4>

            <div className="quiz-options mb-4">
              {currentQuestionData.options.map((option) => (
                <Button
                  key={option.id}
                  className={`quiz-option mb-3 w-100 text-start p-3 ${
                    selectedAnswer === option.id ? 'selected' : ''
                  } ${
                    showExplanation && option.id === currentQuestionData.correctAnswer ? 'correct' : ''
                  } ${
                    showExplanation && selectedAnswer === option.id &&
                    option.id !== currentQuestionData.correctAnswer ? 'incorrect' : ''
                  }`}
                  variant={
                    showExplanation && option.id === currentQuestionData.correctAnswer ? 'success' :
                    showExplanation && selectedAnswer === option.id && option.id !== currentQuestionData.correctAnswer ? 'danger' :
                    selectedAnswer === option.id ? 'primary' : 'outline-secondary'
                  }
                  onClick={() => handleAnswerSelect(option.id)}
                  disabled={showExplanation}
                >
                  {showExplanation && option.id === currentQuestionData.correctAnswer && (
                    <FaCheck className="me-2" />
                  )}
                  {showExplanation && selectedAnswer === option.id && option.id !== currentQuestionData.correctAnswer && (
                    <FaTimes className="me-2" />
                  )}
                  {option.text}
                </Button>
              ))}
            </div>

            {showExplanation && (
              <div className="quiz-explanation p-3 bg-light rounded mb-4">
                <h5>Explanation:</h5>
                <p className="mb-0">{currentQuestionData.explanation}</p>
              </div>
            )}

            <div className="quiz-actions d-flex justify-content-end">
              {!showExplanation ? (
                <Button
                  variant="primary"
                  onClick={handleCheckAnswer}
                  disabled={!selectedAnswer}
                >
                  Check Answer
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleNextQuestion}
                >
                  {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                </Button>
              )}
            </div>
          </Card.Body>
        </Card>
      ) : (
        <Card className="border-0 shadow-sm quiz-results">
          <Card.Body className="p-4 text-center">
            <div className="mb-4">
              <div className="display-1 text-info mb-3">
                <FaQuestion />
              </div>
              <h2 className="mb-3">Quiz Completed!</h2>
              <p className="lead">
                You scored <span className="fw-bold text-info">{score}</span> out of <span className="fw-bold">{quizQuestions.length}</span>
              </p>
            </div>

            <div className="quiz-score-bar mb-4">
              <ProgressBar 
                now={(score / quizQuestions.length) * 100} 
                variant="info" 
                style={{ height: '12px' }} 
              />
            </div>

            <p className="quiz-message mb-4 fs-5">{getScoreMessage()}</p>

            <Button
              variant="primary"
              size="lg"
              onClick={resetQuiz}
              className="px-4"
            >
              <FaRedo className="me-2" />
              Take Quiz Again
            </Button>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default EnergyQuizPage;
