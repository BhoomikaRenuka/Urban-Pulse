import notificationApi from './notificationApi';

class NotificationService {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'Notification' in window;
    this.permission = this.supported ? Notification.permission : 'default';
    this.listeners = [];
    this.notifications = [];
    this.initialized = false;

    // Initialize notifications from the backend when the service is created
    this.initializeFromBackend();
  }

  // Initialize notifications from the backend
  async initializeFromBackend() {
    try {
      // Only fetch if user is logged in
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await notificationApi.getNotifications();
      if (response && response.success && response.data) {
        // Convert backend notifications to frontend format
        const backendNotifications = response.data.map(notification => ({
          id: notification._id,
          title: notification.title,
          message: notification.message,
          type: notification.type,
          url: notification.url,
          read: notification.read,
          timestamp: new Date(notification.createdAt),
          resourceId: notification.resource?._id,
          resourceTitle: notification.resource?.title,
          userId: notification.sender?._id,
          userName: notification.sender?.name,
          data: notification.data
        }));

        // Merge with existing notifications, avoiding duplicates
        this.notifications = this.mergeNotifications(backendNotifications, this.notifications);
        this.initialized = true;

        // Notify listeners
        this.notifyListeners();
      }
    } catch (error) {
      console.error('Error initializing notifications from backend:', error);
    }
  }

  // Merge notifications from backend and frontend, avoiding duplicates
  mergeNotifications(backendNotifications, frontendNotifications) {
    // Create a map of existing frontend notifications by ID
    const frontendMap = new Map(frontendNotifications.map(n => [n.id, n]));

    // Add backend notifications that don't exist in frontend
    backendNotifications.forEach(notification => {
      if (!frontendMap.has(notification.id)) {
        frontendMap.set(notification.id, notification);
      }
    });

    // Convert map back to array and sort by timestamp (newest first)
    return Array.from(frontendMap.values())
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  // Check if notifications are supported and permission is granted
  async isEnabled() {
    if (!this.supported) return false;
    return this.permission === 'granted';
  }

  // Get all notifications for the current user
  getNotifications() {
    try {
      // Get current user
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      const currentUserId = currentUser?.id;

      if (!currentUserId) {
        return [];
      }

      // Filter notifications to only show those relevant to the current user
      return this.notifications.filter(notification => {
        // If the notification has a specific recipient, check if it's for this user
        if (notification.recipientId && notification.recipientId !== currentUserId) {
          return false;
        }

        // For resource interest notifications, only show to the owner
        if (notification.type === 'resource-interest') {
          // Only show to the resource owner
          return notification.ownerId === currentUserId;
        }

        // For notifications with forUserId, check if it matches the current user
        if (notification.forUserId && notification.forUserId !== currentUserId) {
          return false;
        }

        return true;
      });
    } catch (error) {
      console.error('Error filtering notifications:', error);
      return [];
    }
  }

  // Add a notification to the list
  async addNotification(notification) {
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const currentUserId = currentUser?.id;

    // Special case: Block "Issue Taken Up" notifications for volunteers
    if (notification.title === 'Issue Taken Up') {
      try {
        const isVolunteer = currentUser?.isVolunteer || false;

        if (isVolunteer) {
          console.log('BLOCKING "Issue Taken Up" notification for volunteer as per requirements');
          return false;
        }
      } catch (e) {
        console.error('Error checking if user is volunteer:', e);
      }
    }

    // Check if this notification is for the current user
    // If the notification has a recipientId, make sure it matches the current user
    if (notification.recipientId && notification.recipientId !== currentUserId) {
      console.log('Not adding notification: Recipient ID does not match current user', {
        notificationRecipientId: notification.recipientId,
        currentUserId
      });
      return false;
    }

    // For resource notifications, check if the user should receive it
    if (notification.type === 'resource-interest') {
      // Only the resource owner should receive interest notifications
      const isOwner = notification.ownerId === currentUserId;
      const isInterestedUser = notification.userId === currentUserId;

      console.log('Checking resource interest notification permissions:', {
        isOwner,
        isInterestedUser,
        notificationOwnerId: notification.ownerId,
        notificationUserId: notification.userId,
        currentUserId
      });

      // If the current user is not the owner, don't show the notification
      if (!isOwner) {
        console.log('Not adding resource interest notification: User is not the owner', {
          notificationOwnerId: notification.ownerId,
          currentUserId
        });
        return false;
      }

      // If the current user is both the owner and the one expressing interest (edge case),
      // don't show the notification to avoid confusion
      if (isInterestedUser) {
        console.log('Not adding resource interest notification: User is expressing interest in their own resource', {
          userId: notification.userId,
          currentUserId
        });
        return false;
      }

      console.log('Adding resource interest notification: User is the owner', {
        notificationOwnerId: notification.ownerId,
        currentUserId
      });
    } else if (notification.type === 'resource-message') {
      // Check if the user is either the sender or recipient of the message
      const isSender = notification.senderId === currentUserId;
      const isRecipient = notification.recipientId === currentUserId;
      if (!isSender && !isRecipient) {
        console.log('Not adding resource message notification: User is neither sender nor recipient', {
          notificationSenderId: notification.senderId,
          notificationRecipientId: notification.recipientId,
          currentUserId
        });
        return false;
      }
    } else if (notification.type === 'new-resource') {
      // Don't show to the resource owner
      const isOwner = notification.ownerId === currentUserId;
      if (isOwner) {
        console.log('Not adding new resource notification: User is the owner', {
          notificationOwnerId: notification.ownerId,
          currentUserId
        });
        return false;
      }
    }

    // Create a new notification object
    const newNotification = {
      id: notification._id || Date.now().toString(), // Use backend ID if available
      timestamp: notification.createdAt ? new Date(notification.createdAt) : new Date(),
      read: notification.read || false,
      ...notification
    };

    // Add to the beginning of the list
    this.notifications.unshift(newNotification);

    // Keep only the last 50 notifications
    if (this.notifications.length > 50) {
      this.notifications = this.notifications.slice(0, 50);
    }

    // Notify listeners
    this.notifyListeners(newNotification);

    // Determine if this is a notification that should be synced with the backend
    const shouldSyncWithBackend = () => {
      // Only sync if user is logged in
      const token = localStorage.getItem('token');
      if (!token) return false;

      // Check if this is a resource-related notification
      const isResourceNotification =
        notification.type === 'new-resource' ||
        notification.type === 'resource-interest' ||
        notification.type === 'resource-message';

      return isResourceNotification;
    };

    // Sync with backend if needed
    if (shouldSyncWithBackend()) {
      try {
        // Determine which API endpoint to use based on notification type
        if (notification.type === 'new-resource' && notification.resourceId) {
          await notificationApi.createResourceNotification({
            resourceId: notification.resourceId,
            title: notification.resourceTitle,
            category: notification.category,
            ownerName: notification.ownerName
          });
        } else if (notification.type === 'resource-interest' && notification.resourceId) {
          await notificationApi.createResourceInterestNotification({
            resourceId: notification.resourceId,
            userId: notification.userId,
            userName: notification.userName,
            resourceTitle: notification.resourceTitle,
            message: notification.message
          });
        } else if (notification.type === 'resource-message' && notification.resourceId) {
          await notificationApi.createResourceMessageNotification({
            resourceId: notification.resourceId,
            senderId: notification.senderId,
            senderName: notification.senderName,
            content: notification.content
          });
        }
      } catch (error) {
        console.error('Error syncing notification with backend:', error);
        // Continue with frontend notification even if backend sync fails
      }
    }

    return newNotification;
  }

  // Mark a notification as read
  async markAsRead(id) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
      this.notifyListeners(notification);

      // Sync with backend if it's a backend notification (has MongoDB ObjectId format)
      if (typeof id === 'string' && id.match(/^[0-9a-fA-F]{24}$/)) {
        try {
          await notificationApi.markAsRead(id);
        } catch (error) {
          console.error(`Error marking notification ${id} as read in backend:`, error);
          // Continue with frontend update even if backend fails
        }
      }
    }
  }

  // Mark all notifications as read
  async markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.notifyListeners();

    // Sync with backend
    try {
      await notificationApi.markAllAsRead();
    } catch (error) {
      console.error('Error marking all notifications as read in backend:', error);
      // Continue with frontend update even if backend fails
    }
  }

  // Add a listener for notifications
  addListener(callback) {
    this.listeners.push(callback);
    return () => this.removeListener(callback);
  }

  // Remove a listener
  removeListener(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  // Notify all listeners
  notifyListeners(notification) {
    this.listeners.forEach(listener => {
      try {
        listener(notification);
      } catch (error) {
        console.error('Error in notification listener:', error);
      }
    });
  }

  // Request permission to show notifications
  async requestPermission() {
    if (!this.supported) {
      console.warn('Notifications are not supported in this browser');
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }

  // Show a notification
  async showNotification(title, options = {}) {
    // Special case: Block "Issue Taken Up" notifications for volunteers
    if (title === 'Issue Taken Up') {
      // Check if the current user is a volunteer
      try {
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const isVolunteer = currentUser?.isVolunteer || false;

        if (isVolunteer) {
          console.log('BLOCKING "Issue Taken Up" notification for volunteer as per requirements');
          return false;
        }
      } catch (e) {
        console.error('Error checking if user is volunteer:', e);
      }
    }

    // First, try to request permission if not already granted
    if (this.permission !== 'granted') {
      await this.requestPermission();
    }

    if (!await this.isEnabled()) {
      console.warn('Notifications are not enabled');

      // Still add to in-app notifications even if web notifications are disabled
      return this.addNotification({
        title,
        message: options.body || '',
        type: options.type || 'info',
        url: options.url || null
      });
    }

    try {
      const notification = new Notification(title, {
        icon: '/favicon.svg',
        badge: '/favicon.svg',
        silent: options.silent || false,
        requireInteraction: options.requireInteraction || false,
        ...options
      });

      // Handle notification click
      notification.onclick = (event) => {
        event.preventDefault();
        window.focus();

        if (options.url) {
          window.location.href = options.url;
        }

        notification.close();
      };

      // Also add to in-app notifications
      // For resource interest notifications, we've already added the notification in showResourceInterest
      // so we don't need to add it again here to avoid duplicates
      if (options.type === 'interest' && options.data) {
        // Skip adding notification as it's already been added in showResourceInterest
        console.log('Skipping duplicate notification for resource interest');
      } else if (title.includes('Interest in Your Resource')) {
        // Skip adding notification as it's a resource interest notification
        console.log('Skipping resource interest notification from showNotification');
      } else {
        // For all other notifications, add them normally
        this.addNotification({
          title,
          message: options.body || '',
          type: options.type || 'info',
          url: options.url || null
        });
      }

      return true;
    } catch (error) {
      console.error('Error showing notification:', error);
      return false;
    }
  }

  // Show an issue update notification
  async showIssueUpdate(issue) {
    // Check the current user
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

    // Get the current user ID
    const currentUserId = currentUser?.id;

    // Check if the user is an admin
    const isAdmin = currentUser?.isAdmin || false;

    // Check if the user is a volunteer
    const isVolunteer = currentUser?.isVolunteer || false;

    // Get the issue user ID
    const issueUserId = issue?.userId ||
                        (typeof issue?.user === 'string' ? issue.user : null) ||
                        (issue?.user?._id) ||
                        (issue?.user?.id);

    console.log('Checking if user should receive notification:', {
      currentUserId,
      issueUserId,
      isAdmin,
      isVolunteer,
      issue
    });

    // If we don't have a current user ID, we can't show a notification
    if (!currentUserId) {
      console.log('Not showing notification: No current user ID');
      return false;
    }

    // Determine the notification message based on user role
    let notificationTitle = `Issue Update: ${issue.title || 'Unknown Issue'}`;
    let notificationBody = `Status changed to: ${issue.status}`;

    // Check if the current user is the volunteer assigned to this issue
    const isAssignedVolunteer = isVolunteer &&
      issue.updatedBy &&
      issue.updatedBy.id === currentUserId;

    console.log('Checking volunteer assignment:', {
      isVolunteer,
      isAssignedVolunteer,
      currentUserId,
      updatedById: issue.updatedBy?.id
    });

    // If the current user is the one who reported the issue
    if (currentUserId === issueUserId) {
      console.log('User is the issue reporter');
      // Use the user-specific message if available - exactly matching the required format
      if (issue.commentForUser) {
        notificationBody = issue.commentForUser;
      } else if (issue.action === 'take-up') {
        // Special case for "Issue Taken Up" action - exactly matching the required format
        notificationBody = "Volunteer has taken up the particular issue";
      }
    }
    // If the current user is an admin
    else if (isAdmin) {
      console.log('User is an admin');
      // Use the admin-specific message if available - exactly matching the required format
      if (issue.commentForAdmin) {
        notificationBody = issue.commentForAdmin;
      } else if (issue.action === 'take-up') {
        // Special case for "Issue Taken Up" action - exactly matching the required format
        notificationBody = "Volunteer has taken up the particular issue";
      }
    }
    // If the current user is the volunteer assigned to this issue
    else if (isAssignedVolunteer) {
      console.log('User is the assigned volunteer');
      // Special case: For "Issue Taken Up" action, volunteers should NOT receive notifications
      if (issue.action === 'take-up') {
        console.log('Not showing "Issue Taken Up" notification to volunteer as per requirements');
        return false;
      }
      // Use the volunteer-specific message if available - exactly matching the required format
      if (issue.commentForVolunteer) {
        notificationBody = issue.commentForVolunteer;
      }
    }
    // If the current user is a volunteer (but not assigned to this issue)
    else if (isVolunteer) {
      console.log('User is a volunteer (not assigned to this issue)');
      // Special case: For "Issue Taken Up" action, volunteers should NOT receive notifications
      if (issue.action === 'take-up') {
        console.log('Not showing "Issue Taken Up" notification to volunteer as per requirements');
        return false;
      }
      // For volunteers, we'll show a general notification about the issue
      notificationBody = `Issue "${issue.title}" status changed to ${issue.status}`;
    }
    // If none of the above, don't show a notification
    else {
      console.log('Not showing notification: User is not related to the issue');
      return false;
    }

    console.log('Showing notification with message:', notificationBody);

    return this.showNotification(
      notificationTitle,
      {
        body: notificationBody,
        url: `/issue-reporting?id=${issue.id || issue._id}`,
        tag: `issue-${issue.id || issue._id}`
      }
    );
  }

  // Show an event reminder notification
  async showEventReminder(event) {
    return this.showNotification(
      `Event Reminder: ${event.title}`,
      {
        body: `${event.date} at ${event.time} - ${event.spaceName}`,
        url: `/green-spaces?event=${event.id}`,
        tag: `event-${event.id}`
      }
    );
  }

  // Show a community announcement notification
  async showCommunityAnnouncement(announcement) {
    return this.showNotification(
      `Community Announcement`,
      {
        body: announcement.title,
        url: announcement.url || '/',
        tag: `announcement-${announcement.id}`
      }
    );
  }

  // Show a new message notification
  async showNewMessage(message) {
    return this.showNotification(
      `New Message from ${message.user.name}`,
      {
        body: message.message.substring(0, 100),
        url: message.url,
        tag: `message-${message.room}`
      }
    );
  }

  // Show a resource interest notification (only to owner)
  async showResourceInterest(interest) {
    try {
      if (!interest || !interest.resourceId || !interest.userId || !interest.ownerId) {
        console.error('Invalid interest data:', interest);
        return false;
      }

      // Create notification data
      const notificationData = {
        title: `New Interest in Your Resource`,
        message: `${interest.userName || 'Someone'} is interested in your ${interest.resourceTitle || 'resource'}`,
        type: 'resource-interest',
        url: `/resource-sharing/items/${interest.resourceId}?tab=chat`,
        resourceId: interest.resourceId,
        resourceTitle: interest.resourceTitle || 'Resource',
        userId: interest.userId,
        userName: interest.userName || 'User',
        ownerId: interest.ownerId, // Important: This is used to filter notifications
        ownerName: interest.ownerName || 'Owner',
        userEmail: interest.userEmail || interest.email || '',
        userMessage: interest.message || `I'm interested in your ${interest.resourceTitle || 'resource'}. Is it still available?`,
        timestamp: interest.timestamp || new Date()
      };

      // Get the current user
      let currentUser = {};
      let currentUserId = null;

      try {
        currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        currentUserId = currentUser?.id;
      } catch (error) {
        console.error('Error parsing user from localStorage:', error);
      }

      console.log('Resource interest notification data:', {
        resourceId: interest.resourceId,
        resourceTitle: interest.resourceTitle,
        ownerId: interest.ownerId,
        ownerName: interest.ownerName,
        userId: interest.userId,
        userName: interest.userName,
        currentUserId: currentUserId
      });

      // Check if the current user is the one expressing interest
      if (currentUserId === interest.userId) {
        console.log('Current user is the one expressing interest - not showing notification to them');

        // Store the notification in localStorage for the owner to see when they log in
        try {
          // Get existing notifications for the owner
          const ownerNotifications = JSON.parse(localStorage.getItem(`notifications_${interest.ownerId}`) || '[]');

          // Add this notification
          ownerNotifications.unshift({
            ...notificationData,
            id: Date.now().toString(),
            read: false
          });

          // Save back to localStorage
          localStorage.setItem(`notifications_${interest.ownerId}`, JSON.stringify(ownerNotifications));

          console.log(`Stored notification for owner ${interest.ownerId} in localStorage`);
        } catch (error) {
          console.error('Error storing notification in localStorage:', error);
        }

        // Add the notification directly to the notifications array
        this.notifications.unshift({
          ...notificationData,
          id: Date.now().toString(),
          read: false,
          forUserId: interest.ownerId // Mark this notification as intended for the owner
        });

        return true; // Return true to indicate success
      }

      // Check if the current user is the owner
      if (currentUserId === interest.ownerId) {
        console.log('Current user is the owner - showing notification to them');

        // Add directly to the notifications array
        this.notifications.unshift({
          ...notificationData,
          id: Date.now().toString(),
          read: false
        });

        // Notify listeners
        this.notifyListeners(notificationData);

        // Show browser notification
        try {
          await this.showNotification(
            `New Interest in Your Resource`,
            {
              body: `${interest.userName || 'Someone'} is interested in your ${interest.resourceTitle || 'resource'}. Click to view their message and contact details.`,
              url: `/resource-sharing/items/${interest.resourceId}?tab=chat`,
              type: 'interest',
              tag: `interest-${interest.resourceId}-${interest.userId}`,
              requireInteraction: true,
              icon: '/assets/interest-icon.svg',
              data: {
                resourceId: interest.resourceId,
                resourceTitle: interest.resourceTitle,
                userId: interest.userId,
                userName: interest.userName,
                userEmail: interest.userEmail || interest.email,
                userMessage: interest.message,
                ownerId: interest.ownerId
              }
            }
          );
        } catch (error) {
          console.error('Error showing browser notification:', error);
        }

        return true;
      } else {
        console.log('Current user is neither the owner nor the interested user - not showing notification');
      }

      return true; // Return true to indicate the notification was processed
    } catch (error) {
      console.error('Error in showResourceInterest:', error);
      return false;
    }
  }

  // Show a resource status update notification
  async showResourceStatusUpdate(data) {
    return this.showNotification(
      `Resource Status Updated`,
      {
        body: `${data.title} is now ${data.status}`,
        url: `/resource-sharing/items/${data.resourceId}`,
        tag: `resource-status-${data.resourceId}`,
        type: data.status === 'Sold' ? 'warning' : 'info'
      }
    );
  }

  // Show a resource message notification
  async showResourceMessage(data) {
    // Check if the current user should receive this message notification
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

    // Determine if the current user is the intended recipient
    const isRecipient = (
      // If current user is the owner and the message is from an interested user
      (data.isOwner && currentUser.id === data.ownerId) ||
      // If current user is the interested user and the message is from the owner
      (!data.isOwner && currentUser.id === data.senderId)
    );

    console.log('Checking if user should receive resource message notification:', {
      currentUserId: currentUser.id,
      ownerId: data.ownerId,
      senderId: data.senderId,
      isOwner: data.isOwner,
      isRecipient
    });

    // Only show notification if the current user is the intended recipient
    if (!isRecipient) {
      console.log('Not showing resource message notification: User is not the recipient');
      return false;
    }

    // Create notification data
    const notificationData = {
      title: 'New Message About Resource',
      message: `${data.senderName}: ${data.content.substring(0, 50)}${data.content.length > 50 ? '...' : ''}`,
      type: 'resource-message',
      url: `/resource-sharing/items/${data.resourceId}?tab=chat`,
      resourceId: data.resourceId,
      senderId: data.senderId,
      senderName: data.senderName,
      content: data.content,
      timestamp: data.timestamp || new Date()
    };

    // Add to in-app notifications
    await this.addNotification(notificationData);

    return this.showNotification(
      `New Message About Resource`,
      {
        body: `${data.senderName}: ${data.content.substring(0, 50)}${data.content.length > 50 ? '...' : ''}`,
        url: `/resource-sharing/items/${data.resourceId}?tab=chat`,
        tag: `resource-message-${data.resourceId}`,
        type: 'info'
      }
    );
  }

  // Show a new resource notification
  async showNewResource(data) {
    // Check user preferences to see if they want to receive new resource notifications
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const preferences = currentUser?.preferences || {};

    // If the user has explicitly disabled notifications, don't show
    if (preferences.notifications === false) {
      console.log('Not showing new resource notification: User has disabled notifications');
      return false;
    }

    // Don't show notification to the resource owner
    if (currentUser && currentUser.id === data.ownerId) {
      console.log('Not showing new resource notification to owner');
      return false;
    }

    // Create notification data
    const notificationData = {
      title: 'New Resource Available',
      message: `${data.ownerName} has shared a new resource: ${data.title}`,
      type: 'new-resource',
      url: `/resource-sharing/items/${data.resourceId}`,
      resourceId: data.resourceId,
      resourceTitle: data.title,
      category: data.category,
      ownerName: data.ownerName,
      timestamp: data.timestamp || new Date()
    };

    // Add to in-app notifications with enhanced details
    await this.addNotification(notificationData);

    // Show browser notification with enhanced details
    return this.showNotification(
      'New Resource Available',
      {
        body: `${data.ownerName} has shared a new resource: ${data.title}. Category: ${data.category}`,
        url: `/resource-sharing/items/${data.resourceId}`,
        tag: `new-resource-${data.resourceId}`,
        type: 'info',
        requireInteraction: false, // Don't require interaction
        data: {
          resourceId: data.resourceId,
          resourceTitle: data.title,
          category: data.category,
          ownerName: data.ownerName
        }
      }
    );
  }
}

// Create a singleton instance
const notificationService = new NotificationService();

export default notificationService;
