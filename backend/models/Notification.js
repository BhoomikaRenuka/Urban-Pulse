const mongoose = require('mongoose');

/**
 * Notification Schema
 *
 * This schema defines the structure for notifications in the system.
 * It supports various notification types including resource-related notifications.
 */
const NotificationSchema = new mongoose.Schema({
  // The user who should receive this notification
  recipient: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },

  // The user who triggered this notification (optional)
  sender: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },

  // Type of notification
  type: {
    type: String,
    enum: [
      // Resource-related notifications
      'new-resource', // When a new resource is posted
      'resource-interest', // When someone expresses interest in a resource
      'resource-request', // When someone requests to borrow a resource
      'resource-request-response', // When owner responds to a request
      'resource-message', // When a new message is added to a resource
      'resource-status-update', // When resource status changes

      // Issue-related notifications
      'new-issue', // When a new issue is reported
      'issue-assignment', // When an issue is assigned to a volunteer
      'issue-status-update', // When issue status is updated
      'volunteer-response', // When a volunteer responds to an assignment
      'issue-comment' // When someone comments on an issue
    ],
    required: true
  },

  // Title of the notification
  title: {
    type: String,
    required: true
  },

  // Body/message of the notification
  message: {
    type: String,
    required: true
  },

  // Reference to the related resource (if applicable)
  resource: {
    type: mongoose.Schema.ObjectId,
    ref: 'Resource'
  },

  // Reference to the related issue (if applicable)
  issue: {
    type: mongoose.Schema.ObjectId,
    ref: 'Issue'
  },

  // For volunteer response to assignment
  response: {
    type: String,
    enum: ['accept', 'reject'],
  },

  // Reason for rejection (if applicable)
  responseReason: {
    type: String
  },

  // Additional data related to the notification (stored as JSON)
  data: {
    type: mongoose.Schema.Types.Mixed
  },

  // URL to navigate to when notification is clicked
  url: {
    type: String
  },

  // Whether the notification has been read
  read: {
    type: Boolean,
    default: false
  },

  // When the notification was created
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient queries
NotificationSchema.index({ recipient: 1, read: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', NotificationSchema);
