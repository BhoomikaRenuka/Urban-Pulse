const express = require('express');
const {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  createResourceNotificationAPI,
  createResourceInterestNotificationAPI,
  createResourceMessageNotificationAPI
} = require('../controllers/notificationController');

const router = express.Router();

const { protect } = require('../middleware/auth');

// Protect all routes
router.use(protect);

// Get all notifications and unread count
router.get('/', getNotifications);
router.get('/unread-count', getUnreadCount);

// Mark notifications as read
router.put('/:id/read', markAsRead);
router.put('/read-all', markAllAsRead);

// Delete notification
router.delete('/:id', deleteNotification);

// Resource notification endpoints
router.post('/resource', createResourceNotificationAPI);
router.post('/resource-interest', createResourceInterestNotificationAPI);
router.post('/resource-message', createResourceMessageNotificationAPI);

module.exports = router;
