const express = require('express');
const { register, login, getMe, logout } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.get('/logout', logout);

// @desc    Update user to volunteer status
// @route   PUT /api/auth/volunteer-status
// @access  Private
router.put('/volunteer-status', protect, async (req, res) => {
  try {
    // Get the user from the database
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Update the user's volunteer status
    user.isVolunteer = true;

    // If location is provided, update it
    if (req.body.location) {
      user.location = {
        ...user.location,
        ...req.body.location
      };
    }

    // Save the updated user
    await user.save();

    // Log the updated user data
    console.log('User updated to volunteer status:', {
      id: user._id,
      email: user.email,
      isVolunteer: user.isVolunteer,
      location: user.location
    });

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error updating volunteer status:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Get all users
// @route   GET /api/auth/users
// @access  Private/Admin
router.get('/users', protect, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Get all volunteer users
// @route   GET /api/auth/volunteers
// @access  Private/Admin
router.get('/volunteers', protect, authorize('admin'), async (req, res) => {
  try {
    // Get the location filters from query params if provided
    const { city, district, taluk } = req.query;

    // Log the request for debugging
    console.log('Fetching volunteers with filters:', { city, district, taluk });

    // Create a filter object - ensure we get all users who are volunteers
    const filter = { isVolunteer: true };

    // Add location filters based on provided parameters
    if (district && taluk) {
      // If both district and taluk are provided, filter by both with more flexible matching
      // Use case-insensitive regex for more flexible matching
      // Escape special regex characters to prevent errors
      const escapeRegex = (string) => {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      };

      const safeDistrict = escapeRegex(district);
      const safeTaluk = escapeRegex(taluk);

      const districtRegex = new RegExp(safeDistrict, 'i');
      const talukRegex = new RegExp(safeTaluk, 'i');

      // Log the exact regex patterns we're using
      console.log('Using regex patterns:', {
        districtRegex: districtRegex.toString(),
        talukRegex: talukRegex.toString(),
        combinedRegex: new RegExp(`${safeTaluk}.*${safeDistrict}|${safeDistrict}.*${safeTaluk}`, 'i').toString()
      });

      filter['$or'] = [
        // Match district exactly and city contains taluk
        {
          'location.district': { $regex: districtRegex },
          'location.city': { $regex: talukRegex }
        },
        // Match city contains district and taluk
        {
          'location.city': { $regex: new RegExp(`${safeTaluk}.*${safeDistrict}|${safeDistrict}.*${safeTaluk}`, 'i') }
        },
        // Match district contains district and city contains taluk
        {
          'location.district': { $regex: districtRegex },
          'location.city': { $regex: talukRegex }
        },
        // Special case for Chikkamagaluru and Mudigere
        {
          'location.district': { $regex: /chikkamagaluru/i },
          'location.city': { $regex: /mudigere/i }
        },
        // Special case for exact match (case insensitive)
        {
          'location.district': new RegExp(`^${safeDistrict}$`, 'i'),
          'location.city': new RegExp(`^${safeTaluk}$`, 'i')
        }
      ];
    } else if (district) {
      // If only district is provided, filter by district with more flexible matching
      const safeDistrict = district.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const districtRegex = new RegExp(safeDistrict, 'i');
      filter['$or'] = [
        { 'location.district': { $regex: districtRegex } },
        { 'location.city': { $regex: districtRegex } }
      ];
    } else if (taluk) {
      // If only taluk is provided, filter by taluk with more flexible matching
      const safeTaluk = taluk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter['$or'] = [
        { 'location.city': { $regex: new RegExp(safeTaluk, 'i') } },
        { 'location.district': { $regex: new RegExp(safeTaluk, 'i') } }
      ];
    } else if (city) {
      // For backward compatibility, support the city parameter with more flexible matching
      const safeCity = city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter['$or'] = [
        { 'location.city': { $regex: new RegExp(safeCity, 'i') } },
        { 'location.district': { $regex: new RegExp(safeCity, 'i') } }
      ];
    }

    console.log('MongoDB filter:', JSON.stringify(filter, null, 2));

    // Find volunteers based on the filter
    const volunteers = await User.find(filter).select('-password');

    // Log the results for debugging
    console.log(`Found ${volunteers.length} volunteers matching the filter`);
    if (volunteers.length > 0) {
      console.log('Sample volunteer data:', {
        name: volunteers[0].name,
        isVolunteer: volunteers[0].isVolunteer,
        location: volunteers[0].location
      });

      // Log all volunteer locations for debugging
      console.log('All volunteer locations:');
      volunteers.forEach(volunteer => {
        console.log(`- ${volunteer.name}: ${JSON.stringify(volunteer.location || {})}`);
      });
    }

    // First, check if we have any volunteers at all in the system
    const allVolunteers = await User.find({ isVolunteer: true }).select('-password');

    console.log(`Total volunteers in the system: ${allVolunteers.length}`);
    if (allVolunteers.length > 0) {
      console.log('Sample volunteer from all volunteers:', {
        name: allVolunteers[0].name,
        isVolunteer: allVolunteers[0].isVolunteer,
        location: allVolunteers[0].location
      });
    }

    // If we have volunteers in the system but none match the filter, provide helpful info
    if (allVolunteers.length > 0 && volunteers.length === 0) {
      console.log(`No volunteers match the filter, but there are ${allVolunteers.length} volunteers in the system`);

      // Return a more helpful response
      return res.status(200).json({
        success: true,
        count: 0,
        data: [],
        message: `No volunteers found matching ${district ? 'district: ' + district : ''}${district && taluk ? ', ' : ''}${taluk ? 'taluk: ' + taluk : ''}${city ? 'city: ' + city : ''}`,
        totalVolunteers: allVolunteers.length
      });
    }

    res.status(200).json({
      success: true,
      count: volunteers.length,
      data: volunteers
    });
  } catch (error) {
    console.error('Error fetching volunteers:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to filter volunteers. Please try again.'
    });
  }
});

module.exports = router;
