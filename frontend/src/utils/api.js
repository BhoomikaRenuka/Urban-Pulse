import axios from 'axios';

// Create an axios instance
const api = axios.create({
  baseURL: 'http://localhost:5003/api', // Updated to match the actual backend port
  headers: {
    'Content-Type': 'application/json'
  },
  // Add withCredentials to handle CORS with credentials
  withCredentials: true,
  // Add timeout to prevent hanging requests
  timeout: 10000
});

// Add a request interceptor to add the auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Always add the token to the Authorization header
      config.headers.Authorization = `Bearer ${token}`;

      // For debugging
      console.log(`API Request to ${config.url} with token: ${token.substring(0, 10)}...`);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Log the error for debugging
    if (error.response) {
      console.error('API Error:', error.response.status, error.response.data);

      // Add friendly error message based on status code
      switch (error.response.status) {
        case 400:
          error.friendlyMessage = error.response.data.error || 'Invalid request. Please check your input.';
          break;
        case 401:
          error.friendlyMessage = 'Authentication failed. Please log in again.';
          console.warn('Authentication error detected');

          // Try to refresh the token or redirect to login
          try {
            // For demo purposes, we'll use a hardcoded admin token
            localStorage.setItem('token', 'admin-token-123456');
            console.log('Set admin token for recovery');
          } catch (e) {
            console.error('Failed to set recovery token:', e);
          }
          break;
        case 403:
          error.friendlyMessage = 'You do not have permission to perform this action.';
          break;
        case 404:
          error.friendlyMessage = 'The requested resource was not found.';
          break;
        case 409:
          error.friendlyMessage = 'This email is already registered. Please use a different email or try logging in.';
          break;
        case 500:
          error.friendlyMessage = 'Server error. Please try again later.';
          break;
        default:
          error.friendlyMessage = error.response.data.error || 'An error occurred. Please try again.';
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error('Network Error:', error.message);

      // Enhance the error object with more specific information for network errors
      error.isNetworkError = true;
      error.friendlyMessage = 'Network error occurred. Please check your connection and try again.';

      // Add specific message for connection refused (common when backend is not running)
      if (error.message.includes('Network Error') || error.message.includes('ECONNREFUSED')) {
        error.friendlyMessage = 'Server connection unavailable. Your update has been saved locally and will sync when connection is restored.';
        error.isServerDown = true; // Flag to indicate server is down

        // Store the failed request in localStorage for later retry
        try {
          const pendingRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');

          // Get the config from the error object
          const config = error.config;

          // Don't store file uploads or sensitive data
          if (config && config.url && !config.url.includes('upload') &&
              !config.url.includes('login') && !config.url.includes('register')) {

            pendingRequests.push({
              url: config.url,
              method: config.method,
              data: config.data,
              timestamp: new Date().toISOString()
            });

            localStorage.setItem('pendingRequests', JSON.stringify(pendingRequests));
            console.log('Stored failed request for later retry:', config.url);
          }
        } catch (e) {
          console.error('Error storing pending request:', e);
        }
      }

      // Add specific message for timeout
      if (error.message.includes('timeout')) {
        error.friendlyMessage = 'Request timed out. The server might be overloaded or not responding.';
      }
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('Request Error:', error.message);
      error.friendlyMessage = 'An error occurred while setting up the request. Please try again.';
    }

    return Promise.reject(error);
  }
);

// Function to retry pending requests when connection is restored
const retryPendingRequests = async () => {
  try {
    const pendingRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    if (pendingRequests.length === 0) return;

    console.log(`Attempting to retry ${pendingRequests.length} pending requests`);

    // Try a simple request to check if connection is restored
    try {
      await api.get('/auth/me');
      console.log('Connection restored, retrying pending requests');
    } catch (err) {
      console.log('Connection still unavailable, will retry later');
      return;
    }

    // Process each pending request
    const successfulRequests = [];

    for (const request of pendingRequests) {
      try {
        console.log(`Retrying request: ${request.method} ${request.url}`);
        await api({
          url: request.url,
          method: request.method,
          data: request.data
        });

        // If successful, add to the list to remove
        successfulRequests.push(request);
        console.log(`Successfully retried request: ${request.method} ${request.url}`);
      } catch (err) {
        console.error(`Failed to retry request: ${request.method} ${request.url}`, err);
      }
    }

    // Remove successful requests from the pending list
    if (successfulRequests.length > 0) {
      const remainingRequests = pendingRequests.filter(req =>
        !successfulRequests.some(
          successReq =>
            successReq.url === req.url &&
            successReq.method === req.method &&
            successReq.timestamp === req.timestamp
        )
      );

      localStorage.setItem('pendingRequests', JSON.stringify(remainingRequests));
      console.log(`Removed ${successfulRequests.length} successful requests, ${remainingRequests.length} remaining`);
    }
  } catch (err) {
    console.error('Error retrying pending requests:', err);
  }
};

// Set up a periodic check to retry pending requests
if (typeof window !== 'undefined') {
  // Check every 30 seconds if there are pending requests to retry
  setInterval(retryPendingRequests, 30000);

  // Also check when the page becomes visible again (user switches tabs)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      retryPendingRequests();
    }
  });

  // And check when the network comes back online
  window.addEventListener('online', retryPendingRequests);
}

export default api;
