const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose = require('mongoose');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this route'
    });
  }

  try {
    // For demo purposes, handle our simple token format
    if (token === 'admin-token-123456') {
      // Mock admin user with valid MongoDB ObjectId
      req.user = {
        _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'), // Valid MongoDB ObjectId
        id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'), // Valid MongoDB ObjectId
        name: 'Admin User',
        email: 'admin@example.com',
        isAdmin: true, // This is critical for admin authorization
        isVolunteer: false,
        role: 'admin' // Add role for extra clarity
      };
      console.log('Admin user authenticated:', req.user);
      return next();
    } else if (token === 'volunteer-token-123456') {
      // Mock volunteer user with valid MongoDB ObjectId
      req.user = {
        _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439033'), // Valid MongoDB ObjectId
        id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439033'), // Valid MongoDB ObjectId
        name: 'Volunteer User',
        email: 'volunteer@example.com',
        isAdmin: false,
        isVolunteer: true,
        role: 'volunteer'
      };
      console.log('Volunteer user authenticated:', req.user);
      return next();
    } else if (token === 'user-token-123456') {
      // Mock regular user with valid MongoDB ObjectId
      req.user = {
        _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439022'), // Valid MongoDB ObjectId
        id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439022'), // Valid MongoDB ObjectId
        name: 'Regular User',
        email: 'user@example.com',
        isAdmin: false,
        isVolunteer: false,
        role: 'user'
      };
      console.log('Regular user authenticated:', req.user);
      return next();
    }

    // If not using our simple tokens, try to verify JWT
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key_change_this_in_production');

      // Get user from MongoDB
      req.user = await User.findById(decoded.id);

      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Not authorized to access this route'
        });
      }

      next();
    } catch (jwtError) {
      console.error('JWT verification error:', jwtError);
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this route'
    });
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    console.log('Authorize middleware:', {
      roles,
      userIsAdmin: req.user.isAdmin,
      user: req.user
    });

    // If roles includes 'admin', check if the user is an admin
    if (roles.includes('admin') && !req.user.isAdmin) {
      console.log('Access denied: Admin role required');
      return res.status(403).json({
        success: false,
        error: `Admin role required to access this route`
      });
    }

    // If roles includes 'volunteer', check if the user is a volunteer
    if (roles.includes('volunteer') && !req.user.isVolunteer && !req.user.isAdmin) {
      console.log('Access denied: Volunteer role required');
      return res.status(403).json({
        success: false,
        error: `Volunteer role required to access this route`
      });
    }

    // For other roles (if implemented in the future)
    if (!req.user.isAdmin && !req.user.isVolunteer && roles.length > 0 && !roles.includes(req.user.role)) {
      console.log('Access denied: User role not authorized');
      return res.status(403).json({
        success: false,
        error: `User role not authorized to access this route`
      });
    }

    console.log('Access granted');
    next();
  };
};
