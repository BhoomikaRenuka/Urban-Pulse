const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
const Resource = require('../models/Resource');

/**
 * @desc    Get all notifications for the current user
 * @route   GET /api/notifications
 * @access  Private
 */
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user.id })
      .sort({ createdAt: -1 })
      .populate('sender', 'name')
      .populate('resource', 'title');

    res.status(200).json({
      success: true,
      count: notifications.length,
      data: notifications
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Get unread notification count
 * @route   GET /api/notifications/unread-count
 * @access  Private
 */
exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      recipient: req.user.id,
      read: false
    });

    res.status(200).json({
      success: true,
      data: { count }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Mark a notification as read
 * @route   PUT /api/notifications/:id/read
 * @access  Private
 */
exports.markAsRead = async (req, res) => {
  try {
    let notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found'
      });
    }

    // Make sure notification belongs to user
    if (notification.recipient.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this notification'
      });
    }

    notification.read = true;
    await notification.save();

    res.status(200).json({
      success: true,
      data: notification
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Mark all notifications as read
 * @route   PUT /api/notifications/read-all
 * @access  Private
 */
exports.markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.user.id, read: false },
      { read: true }
    );

    res.status(200).json({
      success: true,
      message: 'All notifications marked as read'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Delete a notification
 * @route   DELETE /api/notifications/:id
 * @access  Private
 */
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found'
      });
    }

    // Make sure notification belongs to user
    if (notification.recipient.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this notification'
      });
    }

    await notification.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Create a new resource notification
 * @access  Internal function
 */
exports.createNewResourceNotification = async (resource, excludeUserId = null) => {
  try {
    // Create an array of user IDs to exclude
    const excludeUserIds = [resource.owner];
    if (excludeUserId) {
      excludeUserIds.push(excludeUserId);
    }

    // Get all users except the resource owner and any excluded users
    // Using $nin operator to properly exclude multiple user IDs
    const users = await User.find({
      _id: { $nin: excludeUserIds }
    });

    // Create a notification for each user
    const notifications = users.map(user => ({
      recipient: user._id,
      sender: resource.owner,
      type: 'new-resource',
      title: 'New Resource Available',
      message: `${resource.owner.name || 'A user'} has shared a new resource: ${resource.title}`,
      resource: resource._id,
      url: `/resource-sharing/items/${resource._id}`
    }));

    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }

    return true;
  } catch (error) {
    console.error('Error creating new resource notifications:', error);
    return false;
  }
};

/**
 * @desc    Create a resource interest notification
 * @access  Internal function
 */
exports.createResourceInterestNotification = async (resourceId, interestedUser) => {
  try {
    const resource = await Resource.findById(resourceId).populate('owner', 'name');

    if (!resource) {
      return false;
    }

    // Create notification for the resource owner
    const notification = new Notification({
      recipient: resource.owner._id,
      sender: interestedUser._id,
      type: 'resource-interest',
      title: 'New Interest in Your Resource',
      message: `${interestedUser.name || 'A user'} is interested in your resource: ${resource.title}`,
      resource: resource._id,
      url: `/resource-sharing/items/${resource._id}?tab=chat`
    });

    await notification.save();

    return notification;
  } catch (error) {
    console.error('Error creating resource interest notification:', error);
    return false;
  }
};

/**
 * @desc    Create a new resource notification via API
 * @route   POST /api/notifications/resource
 * @access  Private
 */
exports.createResourceNotificationAPI = async (req, res) => {
  try {
    const { resourceId, title, category, ownerName } = req.body;

    // Validate required fields
    if (!resourceId || !title) {
      return res.status(400).json({
        success: false,
        error: 'Please provide resourceId and title'
      });
    }

    // Validate resourceId format
    const isValidObjectId = mongoose.Types.ObjectId.isValid(resourceId);
    if (!isValidObjectId) {
      // If resourceId is not a valid ObjectId, we'll use the current user as the owner
      // This allows the frontend to still create notifications with temporary IDs

      // Create notification for all users except the current user
      const users = await User.find({ _id: { $ne: req.user.id } });

      // Create a notification for each user
      const notifications = users.map(user => ({
        recipient: user._id,
        sender: req.user.id,
        type: 'new-resource',
        title: 'New Resource Available',
        message: `${ownerName || req.user.name || 'A user'} has shared a new resource: ${title}`,
        url: `/resource-sharing/items/${resourceId}`,
        data: {
          category,
          ownerName: ownerName || req.user.name
        }
      }));

      // Save all notifications
      if (notifications.length > 0) {
        await Notification.insertMany(notifications);
      }

      return res.status(201).json({
        success: true,
        count: notifications.length,
        message: 'Resource notifications created successfully'
      });
    }

    // Find the resource if resourceId is valid
    const resource = await Resource.findById(resourceId);
    if (!resource) {
      return res.status(404).json({
        success: false,
        error: 'Resource not found'
      });
    }

    // Create notification for all users except the resource owner
    // Using $nin operator to properly exclude the resource owner
    const users = await User.find({ _id: { $nin: [resource.owner] } });

    // Create a notification for each user
    const notifications = users.map(user => ({
      recipient: user._id,
      sender: resource.owner,
      type: 'new-resource',
      title: 'New Resource Available',
      message: `${ownerName || 'A user'} has shared a new resource: ${title}`,
      resource: resourceId,
      url: `/resource-sharing/items/${resourceId}`,
      data: {
        category,
        ownerName
      }
    }));

    // Save all notifications
    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }

    res.status(201).json({
      success: true,
      count: notifications.length,
      message: 'Resource notifications created successfully'
    });
  } catch (err) {
    console.error('Error creating resource notifications via API:', err);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Create a resource interest notification via API
 * @route   POST /api/notifications/resource-interest
 * @access  Private
 */
exports.createResourceInterestNotificationAPI = async (req, res) => {
  try {
    const { resourceId, userId, userName, resourceTitle, message, ownerId } = req.body;

    // Validate required fields
    if (!resourceId || !resourceTitle) {
      return res.status(400).json({
        success: false,
        error: 'Please provide resourceId and resourceTitle'
      });
    }

    // Determine the recipient
    let recipientId;

    // Validate resourceId format
    const isValidResourceId = mongoose.Types.ObjectId.isValid(resourceId);

    if (isValidResourceId) {
      // Find the resource if resourceId is valid
      const resource = await Resource.findById(resourceId);
      if (!resource) {
        return res.status(404).json({
          success: false,
          error: 'Resource not found'
        });
      }
      recipientId = resource.owner;
    } else {
      // If resourceId is not valid, use the ownerId from the request body
      // This allows the frontend to still create notifications with temporary IDs
      if (!ownerId) {
        return res.status(400).json({
          success: false,
          error: 'Please provide ownerId when using a non-ObjectId resourceId'
        });
      }
      recipientId = ownerId;
    }

    // Create notification for the resource owner
    const notification = new Notification({
      recipient: recipientId,
      sender: req.user.id,
      type: 'resource-interest',
      title: 'New Interest in Your Resource',
      message: `${userName || req.user.name || 'A user'} is interested in your resource: ${resourceTitle}`,
      resource: isValidResourceId ? resourceId : null,
      url: `/resource-sharing/items/${resourceId}?tab=chat`,
      data: {
        userId,
        userName,
        resourceTitle,
        message
      }
    });

    await notification.save();

    res.status(201).json({
      success: true,
      data: notification,
      message: 'Resource interest notification created successfully'
    });
  } catch (err) {
    console.error('Error creating resource interest notification via API:', err);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * @desc    Create a resource message notification via API
 * @route   POST /api/notifications/resource-message
 * @access  Private
 */
exports.createResourceMessageNotificationAPI = async (req, res) => {
  try {
    const { resourceId, senderId, senderName, content, ownerId } = req.body;

    // Validate required fields
    if (!resourceId || !content) {
      return res.status(400).json({
        success: false,
        error: 'Please provide resourceId and content'
      });
    }

    // Determine the recipient
    let recipientId;
    let isOwner = false;

    // Validate resourceId format
    const isValidResourceId = mongoose.Types.ObjectId.isValid(resourceId);

    if (isValidResourceId) {
      // Find the resource if resourceId is valid
      const resource = await Resource.findById(resourceId);
      if (!resource) {
        return res.status(404).json({
          success: false,
          error: 'Resource not found'
        });
      }

      // Determine if current user is the owner
      isOwner = resource.owner.toString() === req.user.id;
      recipientId = isOwner ? senderId : resource.owner;
    } else {
      // If resourceId is not valid, use the information from the request body
      // This allows the frontend to still create notifications with temporary IDs

      // If ownerId matches current user, then current user is the owner
      isOwner = ownerId && ownerId === req.user.id;

      // If current user is owner, send to the interested user, otherwise send to the owner
      if (isOwner) {
        if (!senderId) {
          return res.status(400).json({
            success: false,
            error: 'Please provide senderId when current user is the owner'
          });
        }
        recipientId = senderId;
      } else {
        if (!ownerId) {
          return res.status(400).json({
            success: false,
            error: 'Please provide ownerId when current user is not the owner'
          });
        }
        recipientId = ownerId;
      }
    }

    // Create notification
    const notification = new Notification({
      recipient: recipientId,
      sender: req.user.id,
      type: 'resource-message',
      title: 'New Message About Resource',
      message: `${senderName || req.user.name || 'A user'}: ${content.substring(0, 50)}${content.length > 50 ? '...' : ''}`,
      resource: isValidResourceId ? resourceId : null,
      url: `/resource-sharing/items/${resourceId}?tab=chat`,
      data: {
        senderId,
        senderName,
        content,
        isOwner
      }
    });

    await notification.save();

    res.status(201).json({
      success: true,
      data: notification,
      message: 'Resource message notification created successfully'
    });
  } catch (err) {
    console.error('Error creating resource message notification via API:', err);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};
