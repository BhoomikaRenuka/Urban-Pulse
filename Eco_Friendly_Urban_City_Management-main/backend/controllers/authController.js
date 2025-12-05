const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    console.log('Registering new user with MongoDB...');
    console.log('Request body:', JSON.stringify(req.body, null, 2));

    const { name, email, password, isVolunteer, location } = req.body;

    // Check if user already exists in MongoDB
    console.log(`Checking if user with email ${email} already exists in MongoDB...`);
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log(`User with email ${email} already exists in MongoDB`);
      return res.status(400).json({
        success: false,
        error: 'User already exists'
      });
    }

    // Create user data for MongoDB
    const userData = {
      name,
      email,
      password
    };

    // Add volunteer status if provided
    if (isVolunteer !== undefined) {
      userData.isVolunteer = isVolunteer;
      console.log(`Setting isVolunteer to ${isVolunteer}`);
    }

    // Add location if provided
    if (location) {
      userData.location = {
        city: location.city || '',
        district: location.district || ''
      };

      // Add coordinates if provided
      if (location.coordinates) {
        userData.location.coordinates = location.coordinates;
      }

      console.log('Setting location data:', JSON.stringify(userData.location, null, 2));
    }

    console.log('Creating new user in MongoDB with data:', JSON.stringify(userData, null, 2));

    // Create user in MongoDB
    const user = await User.create(userData);

    console.log(`User successfully created in MongoDB with ID: ${user._id}`);
    console.log('User data stored in MongoDB:', {
      id: user._id,
      name: user.name,
      email: user.email,
      isVolunteer: user.isVolunteer,
      location: user.location
    });

    // Send token response
    sendTokenResponse(user, 201, res);
  } catch (err) {
    console.error('Error registering user in MongoDB:', err);
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    console.log('Attempting user login with MongoDB...');
    const { email, password } = req.body;

    // Validate email & password
    if (!email || !password) {
      console.log('Login failed: Email or password not provided');
      return res.status(400).json({
        success: false,
        error: 'Please provide an email and password'
      });
    }

    console.log(`Looking up user with email ${email} in MongoDB...`);

    // Check for user in MongoDB
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      console.log(`Login failed: No user found with email ${email} in MongoDB`);
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    console.log(`User found in MongoDB with ID: ${user._id}`);

    // Check if password matches using bcrypt comparison
    console.log('Verifying password...');
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      console.log('Login failed: Password does not match');
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    // Log the user data for debugging
    console.log('User login successful from MongoDB:', {
      id: user._id,
      name: user.name,
      email: user.email,
      isVolunteer: user.isVolunteer,
      isAdmin: user.isAdmin,
      location: user.location
    });

    // Send token response
    sendTokenResponse(user, 200, res);
  } catch (err) {
    console.error('Login error with MongoDB:', err);
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    console.log(`Fetching user profile from MongoDB with ID: ${req.user.id}`);

    // Get user from MongoDB
    const user = await User.findById(req.user.id);

    if (!user) {
      console.log(`User not found in MongoDB with ID: ${req.user.id}`);
      return res.status(404).json({
        success: false,
        error: 'User not found in database'
      });
    }

    console.log(`User profile retrieved from MongoDB:`, {
      id: user._id,
      name: user.name,
      email: user.email,
      isVolunteer: user.isVolunteer,
      isAdmin: user.isAdmin,
      location: user.location
    });

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (err) {
    console.error(`Error fetching user profile from MongoDB:`, err);
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Log user out / clear cookie
// @route   GET /api/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
  res.status(200).json({
    success: true,
    data: {}
  });
};

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = jwt.sign(
    { id: user._id, isAdmin: user.isAdmin || false },
    process.env.JWT_SECRET || 'your_secret_key_change_this_in_production',
    {
      expiresIn: process.env.JWT_EXPIRE || '30d'
    }
  );

  const options = {
    expires: new Date(
      Date.now() + (process.env.JWT_COOKIE_EXPIRE || 30) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true
  };

  if (process.env.NODE_ENV === 'production') {
    options.secure = true;
  }

  // Don't include password in response
  const userResponse = user.toObject ? user.toObject() : user;
  if (userResponse.password) {
    delete userResponse.password;
  }

  res
    .status(statusCode)
    .json({
      success: true,
      token,
      data: userResponse
    });
};
