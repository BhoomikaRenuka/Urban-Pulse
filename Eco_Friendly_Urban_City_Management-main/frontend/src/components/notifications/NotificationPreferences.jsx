import React, { useState, useEffect } from 'react';
import { Form, Card, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Component for managing notification preferences
 */
const NotificationPreferences = () => {
  const { currentUser, updateProfile } = useAuth();
  const [preferences, setPreferences] = useState({
    notifications: true,
    newResources: true,
    resourceInterest: true,
    resourceMessages: true,
    resourceStatusUpdates: true
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Load user preferences on component mount
  useEffect(() => {
    if (currentUser && currentUser.preferences) {
      setPreferences({
        notifications: currentUser.preferences.notifications !== false,
        newResources: currentUser.preferences.newResources !== false,
        resourceInterest: currentUser.preferences.resourceInterest !== false,
        resourceMessages: currentUser.preferences.resourceMessages !== false,
        resourceStatusUpdates: currentUser.preferences.resourceStatusUpdates !== false
      });
    }
  }, [currentUser]);

  // Handle preference changes
  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target;
    
    // If turning off all notifications, update all preferences to false
    if (name === 'notifications' && !checked) {
      setPreferences({
        notifications: false,
        newResources: false,
        resourceInterest: false,
        resourceMessages: false,
        resourceStatusUpdates: false
      });
    } 
    // If turning on all notifications, update only the main toggle
    else if (name === 'notifications' && checked) {
      setPreferences(prev => ({
        ...prev,
        notifications: true
      }));
    } 
    // Otherwise, update the specific preference
    else {
      setPreferences(prev => ({
        ...prev,
        [name]: checked
      }));
    }
  };

  // Save preferences
  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Update user profile with new preferences
      await updateProfile({
        preferences: {
          ...currentUser.preferences,
          ...preferences
        }
      });

      setSuccess('Notification preferences updated successfully!');
    } catch (error) {
      setError('Failed to update notification preferences. Please try again.');
      console.error('Notification preferences update error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mb-4">
      <Card.Header as="h5">Notification Preferences</Card.Header>
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}
        
        <Form onSubmit={handleSave}>
          <Form.Group className="mb-3">
            <Form.Check
              type="switch"
              id="notifications"
              name="notifications"
              label="Enable all notifications"
              checked={preferences.notifications}
              onChange={handlePreferenceChange}
              className="fw-bold"
            />
          </Form.Group>
          
          <div className="ms-4">
            <Form.Group className="mb-2">
              <Form.Check
                type="checkbox"
                id="newResources"
                name="newResources"
                label="New resources posted by other users"
                checked={preferences.newResources}
                onChange={handlePreferenceChange}
                disabled={!preferences.notifications}
              />
            </Form.Group>
            
            <Form.Group className="mb-2">
              <Form.Check
                type="checkbox"
                id="resourceInterest"
                name="resourceInterest"
                label="Interest in your shared resources"
                checked={preferences.resourceInterest}
                onChange={handlePreferenceChange}
                disabled={!preferences.notifications}
              />
            </Form.Group>
            
            <Form.Group className="mb-2">
              <Form.Check
                type="checkbox"
                id="resourceMessages"
                name="resourceMessages"
                label="Messages about resources"
                checked={preferences.resourceMessages}
                onChange={handlePreferenceChange}
                disabled={!preferences.notifications}
              />
            </Form.Group>
            
            <Form.Group className="mb-2">
              <Form.Check
                type="checkbox"
                id="resourceStatusUpdates"
                name="resourceStatusUpdates"
                label="Resource status updates"
                checked={preferences.resourceStatusUpdates}
                onChange={handlePreferenceChange}
                disabled={!preferences.notifications}
              />
            </Form.Group>
          </div>
          
          <Button 
            type="submit" 
            variant="primary" 
            className="mt-3"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Preferences'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default NotificationPreferences;
