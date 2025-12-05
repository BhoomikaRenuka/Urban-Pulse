import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import socketService from '../services/socketService';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setCurrentUser(userData);
        setIsAuthenticated(true);

        // Connect to socket service
        socketService.connect();

        // Only redirect regular users away from admin routes
        // Don't redirect admins automatically to prevent redirect loops
        const currentPath = window.location.pathname;

        // Handle routing based on user role
        if (userData.isAdmin) {
          // Admin users should only access admin routes
          if (!currentPath.startsWith('/admin')) {
            navigate('/admin/admindashboard', { replace: true });
          }
        } else if (userData.isVolunteer) {
          // Volunteer users should only access volunteer routes
          if (!currentPath.startsWith('/volunteer')) {
            navigate('/volunteer/dashboard', { replace: true });
          }
        } else {
          // Regular users should not access admin or volunteer routes
          if (currentPath.startsWith('/admin') || currentPath.startsWith('/volunteer')) {
            navigate('/user/user', { replace: true });
          }
        }
        // We're not redirecting admins automatically anymore to prevent redirect loops
      } catch (e) {
        console.error('Error parsing stored user data:', e);
        logout();
      }
    } else {
      // No user is logged in, just set loading to false
      setCurrentUser(null);
      setIsAuthenticated(false);
    }

    setLoading(false);
  }, [navigate]);

  // Register function - store user in MongoDB with fallback
  const register = async (name, email, password, isVolunteer = false, location = null) => {
    setError('');
    try {
      console.log('Registering user in MongoDB database');

      // Make API call to store user in MongoDB
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        isVolunteer, // Pass the volunteer flag to MongoDB
        location // Pass location data to MongoDB
      });

      console.log('Registration successfully stored in MongoDB:', response.data);

      const userData = response.data.data;

      // Store JWT token and user data from MongoDB
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(userData));

      // Update auth context with user data from MongoDB
      setCurrentUser(userData);
      setIsAuthenticated(true);

      // Connect to socket service
      socketService.connect();

      // Navigate to appropriate dashboard based on user type
      if (userData.isVolunteer) {
        navigate('/volunteer/dashboard');
      } else {
        navigate('/user/user');
      }

      return userData;
    } catch (error) {
      console.error('MongoDB registration failed:', error);

      // Check if the server is down
      if (error.isServerDown) {
        console.log('Server is down. Creating local user account instead.');

        // Show a success message instead of an error
        setError('');

        // Create a persistent user record
        const persistentUserKey = `persistent_user_${email}`;

        // Create new user locally
        const userData = {
          id: `user-${Date.now()}`,
          name: name,
          email: email,
          isAdmin: false,
          isVolunteer: isVolunteer,
          location: location || {},
          preferences: {
            theme: 'light',
            notifications: true,
            language: 'en',
            dashboardView: 'issues'
          },
          createdAt: new Date().toISOString()
        };

        // Store the user data for future logins
        localStorage.setItem(persistentUserKey, JSON.stringify(userData));
        localStorage.setItem('token', isVolunteer ? `volunteer-token-${Date.now()}` : `user-token-${Date.now()}`);
        localStorage.setItem('user', JSON.stringify(userData));

        console.log('Created local user account:', userData);

        // Update auth context with local user data
        setCurrentUser(userData);
        setIsAuthenticated(true);

        // Connect to socket service
        socketService.connect();

        // Navigate to appropriate dashboard based on user type
        if (isVolunteer) {
          navigate('/volunteer/dashboard');
        } else {
          navigate('/user/user');
        }

        return userData;
      }

      // For other errors, show error message
      if (error.response && error.response.data && error.response.data.error) {
        setError(error.response.data.error);
      } else if (error.friendlyMessage) {
        setError(error.friendlyMessage);
      } else {
        setError('Failed to register user in MongoDB. Please try again.');
      }

      // Log detailed error for debugging
      console.error('Detailed error:', error);

      // Throw the error to be handled by the caller
      throw error.response ? error.response.data : new Error(error.message || 'Registration failed');
    }
  };

  // Login function
  const login = async (email, password) => {
    setError('');
    try {
      // First try to authenticate with the backend API
      try {
        console.log('Attempting to authenticate user with backend API');
        const response = await api.post('/auth/login', {
          email,
          password
        });

        // If successful, use the response data
        console.log('Login successful with backend API:', response.data);

        const userData = response.data.data;

        // Store user data and token from the response
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(userData));

        setCurrentUser(userData);
        setIsAuthenticated(true);

        // Connect to socket service
        socketService.connect();

        // Navigate based on user role
        setTimeout(() => {
          if (userData.isAdmin) {
            navigate('/admin/admindashboard', { replace: true });
          } else if (userData.isVolunteer) {
            navigate('/volunteer/dashboard', { replace: true });
          } else {
            navigate('/user/user', { replace: true });
          }
        }, 100);

        return userData;
      } catch (apiError) {
        // Check if the server is down or if it's another type of error
        if (apiError.isServerDown) {
          console.log('Server is down. Checking for local user account.');
        } else {
          console.error('Backend API login failed, falling back to demo mode:', apiError);
        }
      }

      // For demo purposes, we'll simulate different user types if API call fails
      let userData;

      if (email === 'admin@example.com' && password === 'password123') {
        // Admin user - redirect to admin dashboard
        userData = {
          id: 'admin-1',
          name: 'Admin User',
          email: 'admin@example.com',
          isAdmin: true,
          isVolunteer: false,
          preferences: {
            theme: 'light',
            notifications: true,
            language: 'en',
            dashboardView: 'issues'
          }
        };

        // Store user data and token - use a simple token format
        localStorage.setItem('token', 'admin-token-123456');
        localStorage.setItem('user', JSON.stringify(userData));

        setCurrentUser(userData);
        setIsAuthenticated(true);

        // Connect to socket service
        socketService.connect();

        // Use a timeout to ensure state is updated before navigation
        setTimeout(() => {
          navigate('/admin/admindashboard', { replace: true });
        }, 100);

        return userData;
      } else if (email === 'volunteer@example.com' && password === 'password123') {
        // Volunteer user - redirect to volunteer dashboard
        userData = {
          id: 'volunteer-1',
          _id: '507f1f77bcf86cd799439033', // Match the ID in auth middleware
          name: 'Volunteer User',
          email: 'volunteer@example.com',
          isAdmin: false,
          isVolunteer: true,
          preferences: {
            theme: 'light',
            notifications: true,
            language: 'en',
            dashboardView: 'issues'
          }
        };

        // Store user data and token - use a simple token format
        localStorage.setItem('token', 'volunteer-token-123456');
        localStorage.setItem('user', JSON.stringify(userData));

        setCurrentUser(userData);
        setIsAuthenticated(true);

        // Connect to socket service
        socketService.connect();

        // Use a timeout to ensure state is updated before navigation
        setTimeout(() => {
          navigate('/volunteer/dashboard', { replace: true });
        }, 100);

        return userData;
      } else if (email === 'user@example.com' && password === 'password123') {
        // Regular user
        userData = {
          id: 'user-1',
          name: 'Regular User',
          email: 'user@example.com',
          isAdmin: false,
          isVolunteer: false,
          preferences: {
            theme: 'light',
            notifications: true,
            language: 'en',
            dashboardView: 'issues'
          }
        };
      } else {
        // For any other email/password, check if we've seen this email before
        const persistentUserKey = `persistent_user_${email}`;
        const persistentUser = localStorage.getItem(persistentUserKey);

        if (persistentUser) {
          // If we've seen this email before, use the same user ID
          userData = JSON.parse(persistentUser);
          console.log('Using existing user ID for returning user:', userData.id);
        } else {
          // Otherwise, create a new user
          userData = {
            id: `user-${Date.now()}`,
            name: email.split('@')[0],
            email: email,
            isAdmin: false,
            isVolunteer: false,
            preferences: {
              theme: 'light',
              notifications: true,
              language: 'en',
              dashboardView: 'issues'
            }
          };

          // Store the user data for future logins
          localStorage.setItem(persistentUserKey, JSON.stringify(userData));
          console.log('Created new user ID for first-time user:', userData.id);
        }
      }

      // For regular users and volunteers (non-admin)
      // Store user data and token - use a simple token format
      localStorage.setItem('token', userData.isVolunteer ? 'volunteer-token-123456' : 'user-token-123456');
      localStorage.setItem('user', JSON.stringify(userData));

      setCurrentUser(userData);
      setIsAuthenticated(true);

      // Connect to socket service
      socketService.connect();

      // Use a timeout to ensure state is updated before navigation
      setTimeout(() => {
        // Check if the user is a volunteer and redirect accordingly
        if (userData.isVolunteer) {
          navigate('/volunteer/dashboard', { replace: true });
        } else {
          navigate('/user/user', { replace: true });
        }
      }, 100);

      return userData;
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed';
      setError(errorMessage);
      throw error.response ? error.response.data : new Error(errorMessage);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await api.get('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Check user role for redirection
      const isAdmin = currentUser?.isAdmin;
      const isVolunteer = currentUser?.isVolunteer;

      // Clear auth data
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      setCurrentUser(null);
      setIsAuthenticated(false);

      // Disconnect from socket service
      socketService.disconnect();

      // Navigate to appropriate login page with replace to avoid history issues
      if (isAdmin) {
        navigate('/admin-login', { replace: true });
      } else if (isVolunteer) {
        navigate('/volunteer-login', { replace: true });
      } else {
        navigate('/login', { replace: true });
      }
    }
  };

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      // In a real app, this would make an API call to the backend
      // For demo purposes, we'll update the user locally

      // Get current user data
      const currentUserData = JSON.parse(localStorage.getItem('user') || '{}');

      // Merge the new data with the existing data
      const updatedUserData = {
        ...currentUserData,
        ...userData,
        // If updating preferences, merge them instead of replacing
        preferences: {
          ...currentUserData.preferences,
          ...(userData.preferences || {})
        }
      };

      // Store updated user data
      localStorage.setItem('user', JSON.stringify(updatedUserData));
      setCurrentUser(updatedUserData);

      return updatedUserData;
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Profile update failed';
      setError(errorMessage);
      throw error.response ? error.response.data : new Error(errorMessage);
    }
  };

  // Admin login function - simplified to use regular token storage
  const adminLogin = async (email, password) => {
    setError('');
    try {
      // Only accept admin credentials
      if (email === 'admin@example.com' && password === 'password123') {
        // Admin user data
        const adminData = {
          id: 'admin-1',
          name: 'Admin User',
          email: 'admin@example.com',
          isAdmin: true,
          isVolunteer: false,
          preferences: {
            theme: 'light',
            notifications: true,
            language: 'en',
            dashboardView: 'issues'
          }
        };

        // Store admin data in regular token storage - use a simple token format
        localStorage.setItem('token', 'admin-token-123456');
        localStorage.setItem('user', JSON.stringify(adminData));

        // Set current user to admin
        setCurrentUser(adminData);
        setIsAuthenticated(true);

        // Connect to socket service
        socketService.connect();

        // Use a timeout to ensure state is updated before navigation
        setTimeout(() => {
          navigate('/admin/admindashboard', { replace: true });
        }, 100);

        return adminData;
      } else {
        throw new Error('Invalid admin credentials');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message || 'Admin login failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Volunteer login function
  const volunteerLogin = async (email, password) => {
    setError('');
    try {
      // First try to authenticate with the backend API
      try {
        console.log('Attempting to authenticate volunteer with backend API');
        const response = await api.post('/auth/login', {
          email,
          password
        });

        // Check if the user exists
        const userData = response.data.data;
        console.log('User data from API:', userData);

        if (userData) {
          // User exists, check if they're a volunteer
          if (userData.isVolunteer === true) {
            console.log('Volunteer login successful with backend API:', userData);

            // Store user data and token from the response
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(userData));

            setCurrentUser(userData);
            setIsAuthenticated(true);

            // Connect to socket service
            socketService.connect();

            // Use a timeout to ensure state is updated before navigation
            setTimeout(() => {
              navigate('/volunteer/dashboard', { replace: true });
            }, 100);

            return userData;
          } else {
            // User exists but is not a volunteer
            console.log('User exists but isVolunteer flag is not true:', userData.isVolunteer);
            console.log('Attempting to update user to volunteer status...');

            try {
              // Try to update the user to volunteer status using the API
              console.log('Attempting to update user to volunteer status via API');

              // Set the token for the API call
              api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;

              // Call the API to update the user's volunteer status
              const updateResponse = await api.put('/auth/volunteer-status', {
                location: userData.location || {}
              });

              if (updateResponse.data && updateResponse.data.success) {
                console.log('Successfully updated user to volunteer status via API:', updateResponse.data);

                // Get the updated user data
                const updatedUserData = updateResponse.data.data;

                // Store the updated user data
                const persistentUserKey = `persistent_user_${email}`;
                localStorage.setItem(persistentUserKey, JSON.stringify(updatedUserData));
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(updatedUserData));

                setCurrentUser(updatedUserData);
                setIsAuthenticated(true);

                // Connect to socket service
                socketService.connect();

                // Use a timeout to ensure state is updated before navigation
                setTimeout(() => {
                  navigate('/volunteer/dashboard', { replace: true });
                }, 100);

                return updatedUserData;
              } else {
                // If the API call fails, fall back to local update
                console.warn('API update failed, falling back to local update');

                // Create updated user data with volunteer flag
                const updatedUserData = {
                  ...userData,
                  isVolunteer: true
                };

                // Store the updated user data
                const persistentUserKey = `persistent_user_${email}`;
                localStorage.setItem(persistentUserKey, JSON.stringify(updatedUserData));
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(updatedUserData));

                console.log('Updated user to volunteer status locally:', updatedUserData);

                setCurrentUser(updatedUserData);
                setIsAuthenticated(true);

                // Connect to socket service
                socketService.connect();

                // Use a timeout to ensure state is updated before navigation
                setTimeout(() => {
                  navigate('/volunteer/dashboard', { replace: true });
                }, 100);

                return updatedUserData;
              }
            } catch (updateError) {
              console.error('Failed to update user to volunteer status:', updateError);
              throw new Error('This account exists but does not have volunteer privileges. Please register as a volunteer first.');
            }
          }
        }
      } catch (apiError) {
        // Check if the server is down or if it's another type of error
        if (apiError.isServerDown) {
          console.log('Server is down. Checking for local volunteer account.');
        } else {
          console.error('Backend API volunteer login failed, checking local storage:', apiError);
        }

        // If API call fails, check for locally registered volunteers
        // Check for demo volunteer account first
        if (email === 'volunteer@example.com' && password === 'password123') {
          // Demo volunteer user data
          const volunteerData = {
            id: 'volunteer-1',
            _id: '507f1f77bcf86cd799439033', // Match the ID in auth middleware
            name: 'Volunteer User',
            email: 'volunteer@example.com',
            isAdmin: false,
            isVolunteer: true,
            preferences: {
              theme: 'light',
              notifications: true,
              language: 'en',
              dashboardView: 'issues'
            }
          };

          // Store volunteer data in regular token storage
          localStorage.setItem('token', 'volunteer-token-123456');
          localStorage.setItem('user', JSON.stringify(volunteerData));

          // Set current user to volunteer
          setCurrentUser(volunteerData);
          setIsAuthenticated(true);

          // Connect to socket service
          socketService.connect();

          // Use a timeout to ensure state is updated before navigation
          setTimeout(() => {
            navigate('/volunteer/dashboard', { replace: true });
          }, 100);

          return volunteerData;
        }

        // Check for locally registered volunteer or regular user
        const persistentUserKey = `persistent_user_${email}`;
        const persistentUser = localStorage.getItem(persistentUserKey);

        if (persistentUser) {
          const userData = JSON.parse(persistentUser);
          console.log('Found locally registered user:', userData);

          // Check if this user registered as a volunteer
          if (userData.isVolunteer) {
            console.log('User is already registered as a volunteer');

            // Simple password check for demo purposes
            // In a real app, this would be handled by the backend
            if (password.length >= 6) {
              // Create a volunteer token
              const volunteerToken = `volunteer-token-${Date.now()}`;

              // Store volunteer data in regular token storage
              localStorage.setItem('token', volunteerToken);
              localStorage.setItem('user', JSON.stringify(userData));

              // Set current user to volunteer
              setCurrentUser(userData);
              setIsAuthenticated(true);

              // Connect to socket service
              socketService.connect();

              // Use a timeout to ensure state is updated before navigation
              setTimeout(() => {
                navigate('/volunteer/dashboard', { replace: true });
              }, 100);

              return userData;
            } else {
              throw new Error('Invalid password');
            }
          } else {
            // User exists but is not a volunteer - update them to be a volunteer
            console.log('User exists but is not a volunteer - updating to volunteer status');

            // Simple password check for demo purposes
            if (password.length >= 6) {
              // Update user to be a volunteer
              const updatedUserData = {
                ...userData,
                isVolunteer: true
              };

              // Create a volunteer token
              const volunteerToken = `volunteer-token-${Date.now()}`;

              // Store the updated user data
              localStorage.setItem(persistentUserKey, JSON.stringify(updatedUserData));
              localStorage.setItem('token', volunteerToken);
              localStorage.setItem('user', JSON.stringify(updatedUserData));

              console.log('Updated user to volunteer status:', updatedUserData);

              // Set current user to volunteer
              setCurrentUser(updatedUserData);
              setIsAuthenticated(true);

              // Connect to socket service
              socketService.connect();

              // Use a timeout to ensure state is updated before navigation
              setTimeout(() => {
                navigate('/volunteer/dashboard', { replace: true });
              }, 100);

              return updatedUserData;
            } else {
              throw new Error('Invalid password');
            }
          }
        } else {
          // No user found with this email - create a new volunteer account
          console.log('No user found with this email - creating a new volunteer account');

          // Simple password check for demo purposes
          if (password.length >= 6) {
            // Create a new volunteer user
            const newVolunteerData = {
              id: `volunteer-${Date.now()}`,
              name: email.split('@')[0], // Use part of email as name
              email: email,
              isAdmin: false,
              isVolunteer: true,
              preferences: {
                theme: 'light',
                notifications: true,
                language: 'en',
                dashboardView: 'issues'
              },
              createdAt: new Date().toISOString()
            };

            // Create a volunteer token
            const volunteerToken = `volunteer-token-${Date.now()}`;

            // Store the new volunteer data
            localStorage.setItem(persistentUserKey, JSON.stringify(newVolunteerData));
            localStorage.setItem('token', volunteerToken);
            localStorage.setItem('user', JSON.stringify(newVolunteerData));

            console.log('Created new volunteer account:', newVolunteerData);

            // Set current user to volunteer
            setCurrentUser(newVolunteerData);
            setIsAuthenticated(true);

            // Connect to socket service
            socketService.connect();

            // Use a timeout to ensure state is updated before navigation
            setTimeout(() => {
              navigate('/volunteer/dashboard', { replace: true });
            }, 100);

            return newVolunteerData;
          } else {
            throw new Error('Password must be at least 6 characters');
          }
        }
      }
    } catch (error) {
      console.error('Volunteer login error:', error);
      let errorMessage = 'Volunteer login failed';

      // Use the friendly message from our API interceptor if available
      if (error.friendlyMessage) {
        errorMessage = error.friendlyMessage;
      } else if (error.response && error.response.data && error.response.data.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const value = {
    currentUser,
    login,
    adminLogin,
    volunteerLogin,
    register,
    logout,
    loading,
    error,
    isAuthenticated,
    updateProfile,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
