import api from '../utils/api';

/**
 * Service for handling notification-related API calls
 * This service provides methods to interact with the notification endpoints
 */
const notificationApi = {
  /**
   * Get all notifications for the current user
   * @returns {Promise<Object>} The response from the server
   */
  async getNotifications() {
    try {
      const response = await api.get('/notifications');
      return response.data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw error;
    }
  },

  /**
   * Get unread notification count for the current user
   * @returns {Promise<Object>} The response from the server
   */
  async getUnreadCount() {
    try {
      const response = await api.get('/notifications/unread-count');
      return response.data;
    } catch (error) {
      console.error('Error fetching unread notification count:', error);
      throw error;
    }
  },

  /**
   * Mark a notification as read
   * @param {string} notificationId - The ID of the notification to mark as read
   * @returns {Promise<Object>} The response from the server
   */
  async markAsRead(notificationId) {
    try {
      const response = await api.put(`/notifications/${notificationId}/read`);
      return response.data;
    } catch (error) {
      console.error(`Error marking notification ${notificationId} as read:`, error);
      throw error;
    }
  },

  /**
   * Mark all notifications as read for the current user
   * @returns {Promise<Object>} The response from the server
   */
  async markAllAsRead() {
    try {
      const response = await api.put('/notifications/read-all');
      return response.data;
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  },

  /**
   * Delete a notification
   * @param {string} notificationId - The ID of the notification to delete
   * @returns {Promise<Object>} The response from the server
   */
  async deleteNotification(notificationId) {
    try {
      const response = await api.delete(`/notifications/${notificationId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting notification ${notificationId}:`, error);
      throw error;
    }
  },

  /**
   * Create a new resource notification
   * @param {Object} data - The notification data
   * @param {string} data.resourceId - The ID of the resource
   * @param {string} data.title - The title of the resource
   * @param {string} data.category - The category of the resource
   * @param {string} data.ownerName - The name of the resource owner
   * @returns {Promise<Object>} The response from the server
   */
  async createResourceNotification(data) {
    try {
      const response = await api.post('/notifications/resource', data);
      return response.data;
    } catch (error) {
      console.error('Error creating resource notification:', error);
      throw error;
    }
  },

  /**
   * Create a resource interest notification
   * @param {Object} data - The notification data
   * @param {string} data.resourceId - The ID of the resource
   * @param {string} data.userId - The ID of the interested user
   * @param {string} data.userName - The name of the interested user
   * @param {string} data.resourceTitle - The title of the resource
   * @param {string} data.message - The message from the interested user
   * @returns {Promise<Object>} The response from the server
   */
  async createResourceInterestNotification(data) {
    try {
      const response = await api.post('/notifications/resource-interest', data);
      return response.data;
    } catch (error) {
      console.error('Error creating resource interest notification:', error);
      throw error;
    }
  },

  /**
   * Create a resource message notification
   * @param {Object} data - The notification data
   * @param {string} data.resourceId - The ID of the resource
   * @param {string} data.senderId - The ID of the message sender
   * @param {string} data.senderName - The name of the message sender
   * @param {string} data.content - The message content
   * @returns {Promise<Object>} The response from the server
   */
  async createResourceMessageNotification(data) {
    try {
      const response = await api.post('/notifications/resource-message', data);
      return response.data;
    } catch (error) {
      console.error('Error creating resource message notification:', error);
      throw error;
    }
  }
};

export default notificationApi;
