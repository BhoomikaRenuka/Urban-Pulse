# Technical Implementation Guide

This guide outlines the technical changes needed to implement the Urban Pulse UI concept while ensuring existing functionality continues to work.

## 1. Database Schema Updates

### 1.1 User Model Updates

```javascript
// Add to User Schema
location: {
  city: {
    type: String,
    required: function() { return this.isVolunteer; }
  },
  district: {
    type: String,
    required: function() { return this.isVolunteer; }
  },
  coordinates: {
    lat: {
      type: Number
    },
    lng: {
      type: Number
    }
  }
},
skills: {
  type: String
},
availability: {
  weekdayMornings: {
    type: Boolean,
    default: false
  },
  weekdayAfternoons: {
    type: Boolean,
    default: false
  },
  weekdayEvenings: {
    type: Boolean,
    default: false
  },
  weekends: {
    type: Boolean,
    default: false
  }
}
```

### 1.2 Issue Model Updates

```javascript
// Add to Issue Schema
urgency: {
  type: String,
  enum: ['Low', 'Medium', 'High'],
  default: 'Medium'
},
// Update status enum to include "Not Resolved"
status: {
  type: String,
  enum: ['Open', 'In Progress', 'Resolved', 'Not Resolved'],
  default: 'Open'
},
// Add to statusUpdates schema
statusUpdates: [
  {
    // Existing fields...
    photo: {
      type: String
    },
    internalNotes: {
      type: String
    }
  }
],
// Add for volunteer assignment tracking
assignedVolunteers: [
  {
    volunteer: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    assignedAt: {
      type: Date,
      default: Date.now
    },
    assignedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Declined'],
      default: 'Pending'
    },
    responseAt: {
      type: Date
    },
    declineReason: {
      type: String
    }
  }
]
```

### 1.3 Notification Model Updates

```javascript
// Add to Notification Schema type enum
type: {
  type: String,
  enum: [
    // Existing types...
    'issue-assignment',
    'issue-status-update',
    'volunteer-response'
  ]
},
// Add for volunteer response tracking
response: {
  type: String,
  enum: ['accept', 'decline']
},
responseReason: {
  type: String
}
```

## 2. API Endpoint Updates

### 2.1 User/Volunteer Endpoints

```javascript
// New endpoints
router.put('/users/:id/location', protect, updateUserLocation);
router.get('/volunteers/by-location', protect, authorize('admin'), getVolunteersByLocation);
router.put('/users/:id/skills', protect, updateUserSkills);
router.put('/users/:id/availability', protect, updateUserAvailability);
```

### 2.2 Issue Assignment Endpoints

```javascript
// New endpoints
router.post('/issues/:id/assign', protect, authorize('admin'), assignIssueToVolunteers);
router.put('/issues/:id/assignment/:volunteerId/respond', protect, authorize('volunteer'), respondToAssignment);
```

### 2.3 Issue Status Endpoints

```javascript
// Update existing endpoint to support new statuses and photo uploads
router.post('/issues/:id/status', protect, upload.single('photo'), addStatusUpdate);
```

### 2.4 Reporting Endpoints

```javascript
// New endpoints
router.get('/reports/issues', protect, authorize('admin'), getIssueStatusReport);
router.get('/reports/volunteers', protect, authorize('admin'), getVolunteerPerformanceReport);
router.get('/reports/response-time', protect, authorize('admin'), getResponseTimeReport);
router.get('/reports/export/:type', protect, authorize('admin'), exportReport);
```

## 3. Frontend Component Updates

### 3.1 Volunteer Registration

```javascript
// Update VolunteerLoginPage.jsx to include location fields
// Add new component: VolunteerRegistrationForm.jsx
import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useGeolocation } from '../hooks/useGeolocation';
import api from '../utils/api';

const VolunteerRegistrationForm = () => {
  // State variables for form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [skills, setSkills] = useState('');
  const [availability, setAvailability] = useState({
    weekdayMornings: false,
    weekdayAfternoons: false,
    weekdayEvenings: false,
    weekends: false
  });
  
  // Get user's geolocation
  const { latitude, longitude } = useGeolocation();
  
  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    
    // API call to register volunteer
    try {
      const response = await api.post('/api/auth/register', {
        name,
        email,
        password,
        isVolunteer: true,
        location: {
          city,
          district,
          coordinates: {
            lat: latitude,
            lng: longitude
          }
        },
        skills,
        availability
      });
      
      // Handle successful registration
    } catch (error) {
      // Handle error
    }
  };
  
  return (
    <Form onSubmit={handleSubmit}>
      {/* Form fields for name, email, password */}
      
      {/* Location fields */}
      <Form.Group>
        <Form.Label>City*</Form.Label>
        <Form.Control
          as="select"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        >
          <option value="">Select City</option>
          <option value="Bangalore">Bangalore</option>
          {/* More cities */}
        </Form.Control>
      </Form.Group>
      
      <Form.Group>
        <Form.Label>District/Area*</Form.Label>
        <Form.Control
          type="text"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          required
        />
      </Form.Group>
      
      {/* Skills and availability fields */}
      
      <Button type="submit">Register as Volunteer</Button>
    </Form>
  );
};

export default VolunteerRegistrationForm;
```

### 3.2 Volunteer Dashboard Updates

```javascript
// Update VolunteerDashboardPage.jsx to include:
// 1. Location-based filtering
// 2. Self-assignment functionality
// 3. Status update with photo upload
// 4. Assignment response UI

// Add new components:
// - AvailableIssuesList.jsx
// - IssueAssignmentModal.jsx
// - StatusUpdateForm.jsx
```

### 3.3 Admin Dashboard Updates

```javascript
// Update AdminDashboardPage.jsx to include:
// 1. Location-based volunteer assignment
// 2. Volunteer response tracking
// 3. Enhanced reporting features

// Add new components:
// - AssignVolunteersModal.jsx
// - VolunteerResponsesView.jsx
// - ReportGenerationForm.jsx
// - ReportResultsView.jsx
```

### 3.4 Notification System Updates

```javascript
// Update notificationService.js to handle new notification types:
// 1. Issue assignment notifications
// 2. Volunteer response notifications
// 3. Status update notifications with role-specific messages

// Example addition to showNotification method:
async showAssignmentNotification(assignment) {
  const { issue, assignedBy } = assignment;
  
  return this.showNotification(
    'New Issue Assignment',
    {
      body: `You have been assigned to issue "${issue.title}" by ${assignedBy.name}`,
      url: `/volunteer/issues/${issue.id}`,
      tag: `assignment-${issue.id}`,
      requireInteraction: true,
      data: {
        issueId: issue.id,
        issueTitle: issue.title,
        assignedBy: assignedBy.name
      }
    }
  );
}
```

## 4. Socket.IO Updates

```javascript
// Update socket.js to handle new real-time events:
// 1. Issue assignment events
// 2. Volunteer response events
// 3. Enhanced status update events

// Example of new socket events:
socket.on('issue-assigned', handleIssueAssigned);
socket.on('volunteer-responded', handleVolunteerResponse);

// Example of emitting assignment event:
socket.emitIssueAssignment = (issueId, assignmentData) => {
  if (!socket.connected) return false;
  
  socket.emit('issue-assigned', {
    issueId,
    ...assignmentData
  });
  
  return true;
};
```

## 5. Reporting System Implementation

```javascript
// Create new service for report generation:
// reportService.js

import api from '../utils/api';
import { formatDate } from '../utils/dateUtils';

class ReportService {
  // Get issue status report
  async getIssueStatusReport(filters) {
    try {
      const response = await api.get('/api/reports/issues', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching issue status report:', error);
      throw error;
    }
  }
  
  // Export report as CSV or PDF
  async exportReport(type, format, filters) {
    try {
      const response = await api.get(`/api/reports/export/${type}`, {
        params: {
          ...filters,
          format
        },
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${type}_report_${formatDate(new Date())}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      return true;
    } catch (error) {
      console.error(`Error exporting ${format} report:`, error);
      throw error;
    }
  }
}

export default new ReportService();
```

## 6. Testing Strategy

1. Unit tests for new models and controllers
2. Integration tests for API endpoints
3. End-to-end tests for critical user flows:
   - Volunteer registration with location
   - Issue assignment and response
   - Status updates with notifications
   - Report generation and export

## 7. Deployment Considerations

1. Database migration for schema updates
2. Phased rollout to minimize disruption
3. Feature flags to enable/disable new functionality
4. Monitoring for performance impacts
5. User documentation and training
