import React, { useState } from 'react';
import { Modal, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { FaHeart, FaEnvelope, FaComment } from 'react-icons/fa';

/**
 * Modal component for expressing interest in a resource
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.show - Whether the modal is visible
 * @param {Function} props.onHide - Function to call when the modal is closed
 * @param {Object} props.resource - The resource object
 * @param {Function} props.onSubmit - Function to call when the form is submitted
 * @param {Object} props.currentUser - The current user object
 */
const InterestModal = ({ show, onHide, resource, onSubmit, currentUser }) => {
  // State for form fields
  const [email, setEmail] = useState(currentUser?.email || '');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }
    
    if (!message.trim()) {
      setError('Please enter a message for the resource owner');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      // Call the onSubmit function with the form data
      await onSubmit({
        email,
        message,
        resourceId: resource.id,
        resourceTitle: resource.title
      });
      
      // Show success message
      setSuccess(true);
      
      // Reset form after 2 seconds and close modal
      setTimeout(() => {
        setSuccess(false);
        setMessage('');
        onHide();
      }, 2000);
    } catch (err) {
      console.error('Error expressing interest:', err);
      setError(err.message || 'Failed to express interest. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center">
          <FaHeart className="me-2 text-danger" />
          Express Interest in {resource?.title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {success ? (
          <Alert variant="success">
            <div className="d-flex align-items-center">
              <div>
                <p className="mb-1">Your interest has been sent to the resource owner!</p>
                <p className="mb-0 small">They will be notified and can contact you using your email and message.</p>
              </div>
            </div>
          </Alert>
        ) : (
          <Form onSubmit={handleSubmit}>
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Form.Group className="mb-3">
              <Form.Label>
                <FaEnvelope className="me-2" />
                Your Email Address
              </Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                disabled={loading}
              />
              <Form.Text className="text-muted">
                This will be shared with the resource owner so they can contact you.
              </Form.Text>
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>
                <FaComment className="me-2" />
                Message to Resource Owner
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain why you're interested in this resource and how you plan to use it..."
                required
                disabled={loading}
              />
              <Form.Text className="text-muted">
                Be specific about your interest to increase your chances of a response.
              </Form.Text>
            </Form.Group>
          </Form>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide} disabled={loading}>
          Cancel
        </Button>
        {!success && (
          <Button
            variant="danger"
            onClick={handleSubmit}
            disabled={loading}
            className="d-flex align-items-center"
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
                Sending...
              </>
            ) : (
              <>
                <FaHeart className="me-2" />
                Express Interest
              </>
            )}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default InterestModal;
