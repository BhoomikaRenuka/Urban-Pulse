const Issue = require('../models/Issue');

// @desc    Get all issues
// @route   GET /api/issues
// @access  Public
exports.getIssues = async (req, res, next) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Parse the query string
    const parsedQuery = JSON.parse(queryStr);

    // If user is authenticated but not an admin or volunteer, only show their issues
    // unless a specific user filter is already applied
    if (req.user && !req.user.isAdmin && !req.user.isVolunteer && !parsedQuery.user) {
      parsedQuery.user = req.user._id;
    }

    // If user is a volunteer and status filter is not applied, default to showing open issues
    if (req.user && req.user.isVolunteer && !parsedQuery.status && !parsedQuery.volunteer) {
      parsedQuery.status = 'Open';
    }

    // Finding resource
    query = Issue.find(parsedQuery).populate('user', 'name');

    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Issue.countDocuments();

    query = query.skip(startIndex).limit(limit);

    // Executing query
    const issues = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: issues.length,
      pagination,
      data: issues
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Private
exports.getIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('user', 'name')
      .populate('volunteer', 'name');

    if (!issue) {
      return res.status(404).json({
        success: false,
        error: 'Issue not found'
      });
    }

    // Make sure user is issue owner, volunteer, or admin
    if (issue.user._id.toString() !== req.user._id.toString() &&
        !req.user.isAdmin &&
        !(req.user.isVolunteer) &&
        !(issue.volunteer && issue.volunteer._id.toString() === req.user._id.toString())) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to view this issue'
      });
    }

    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private
exports.createIssue = async (req, res, next) => {
  try {
    // Add user to req.body - use _id which is a valid MongoDB ObjectId
    req.body.user = req.user._id;

    // Add photo if uploaded
    if (req.file) {
      // Create URL for the uploaded file
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      req.body.photo = `${baseUrl}/uploads/issues/${req.file.filename}`;
    }

    // Add coordinates if provided
    if (req.body.latitude && req.body.longitude) {
      req.body.coordinates = {
        lat: parseFloat(req.body.latitude),
        lng: parseFloat(req.body.longitude)
      };
    }

    const issue = await Issue.create(req.body);

    res.status(201).json({
      success: true,
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Update issue
// @route   PUT /api/issues/:id
// @access  Private
exports.updateIssue = async (req, res, next) => {
  try {
    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        error: 'Issue not found'
      });
    }

    // Make sure user is issue owner or admin
    if (issue.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update this issue'
      });
    }

    issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Delete issue
// @route   DELETE /api/issues/:id
// @access  Private
exports.deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        error: 'Issue not found'
      });
    }

    // Make sure user is issue owner or admin
    if (issue.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this issue'
      });
    }

    await issue.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Add status update to issue
// @route   POST /api/issues/:id/status
// @access  Private (Admin or Volunteer)
// @desc    Take up issue by volunteer
// @route   POST /api/issues/:id/take-up
// @access  Private (Volunteer only)
exports.takeUpIssue = async (req, res, next) => {
  try {
    console.log('Received take-up issue request:', {
      issueId: req.params.id,
      user: req.user
    });

    // Find the issue by ID
    let issue;
    try {
      issue = await Issue.findById(req.params.id);
    } catch (err) {
      console.error('Error finding issue:', err);
      return res.status(400).json({
        success: false,
        error: `Invalid issue ID: ${req.params.id}`
      });
    }

    if (!issue) {
      return res.status(404).json({
        success: false,
        error: 'Issue not found'
      });
    }

    // Check if user is a volunteer
    if (!req.user.isVolunteer && !req.user.isAdmin) {
      return res.status(401).json({
        success: false,
        error: 'Only volunteers can take up issues'
      });
    }

    // Check if issue is already taken by another volunteer
    if (issue.volunteer && issue.volunteer.toString() !== req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        error: 'Issue already taken by another volunteer'
      });
    }

    // Assign volunteer to issue
    issue.volunteer = req.user._id;
    issue.takenAt = new Date();

    // If issue is in 'Open' status, change it to 'In Progress'
    if (issue.status === 'Open') {
      issue.status = 'In Progress';

      // Add status update
      const statusUpdate = {
        status: 'In Progress',
        comment: 'Issue taken up by volunteer',
        updatedBy: req.user._id,
        updatedAt: new Date()
      };

      // Add to status updates array
      issue.statusUpdates.push(statusUpdate);
    }

    // Save the updated issue
    await issue.save();
    console.log('Issue taken up successfully:', issue);

    // Get the socket.io instance
    const socket = require('../config/socket');

    // Emit the issue update event with role-specific messages
    socket.emitIssueUpdate(issue._id, {
      issueId: issue._id,
      status: issue.status,
      // Different messages for different roles - exactly matching the required format
      // For "Issue Taken Up" action, volunteers should NOT receive any notification
      comment: 'Issue taken up by volunteer',
      commentForUser: `Volunteer has taken up the particular issue`,
      commentForAdmin: `Volunteer has taken up the particular issue`,
      // No commentForVolunteer for "Issue Taken Up" action as volunteers should not receive notifications
      updatedBy: {
        id: req.user._id.toString(),
        name: req.user.name,
        isVolunteer: true
      },
      userId: issue.user._id, // The user who reported the issue
      volunteerId: req.user._id.toString(), // The volunteer who took up the issue
      title: issue.title, // Include the issue title
      timestamp: new Date(),
      action: 'take-up'
    });

    // Return success response
    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

exports.addStatusUpdate = async (req, res, next) => {
  try {
    console.log('Received status update request:', {
      issueId: req.params.id,
      body: req.body,
      user: req.user
    });

    const { status, comment } = req.body;

    // Validate status
    if (!status || !['Open', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status value'
      });
    }

    // Find the issue by ID
    let issue;
    try {
      issue = await Issue.findById(req.params.id);
    } catch (err) {
      console.error('Error finding issue:', err);
      return res.status(400).json({
        success: false,
        error: `Invalid issue ID: ${req.params.id}`
      });
    }

    if (!issue) {
      return res.status(404).json({
        success: false,
        error: 'Issue not found'
      });
    }

    // Check if user is authorized to update status (admin or assigned volunteer)
    const isAssignedVolunteer = req.user.isVolunteer &&
      issue.volunteer &&
      issue.volunteer.toString() === req.user._id.toString();

    if (!req.user.isAdmin && !isAssignedVolunteer) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update issue status'
      });
    }

    // Add status update
    const statusUpdate = {
      status,
      comment: comment || '',
      updatedBy: req.user._id, // Use _id which is a valid MongoDB ObjectId
      updatedAt: new Date()
    };

    // Add to status updates array
    issue.statusUpdates.push(statusUpdate);

    // Update main status
    issue.status = status;

    // Save the updated issue
    await issue.save();
    console.log('Issue updated successfully:', issue);

    // Get the socket.io instance
    const socket = require('../config/socket');

    // Emit the issue update event with role-specific messages
    socket.emitIssueUpdate(issue._id, {
      issueId: issue._id,
      status,
      comment: comment || '',
      // Different messages for different roles based on status and who updated it - exactly matching the required format
      commentForUser: req.user.isVolunteer
        ? status === 'Resolved'
          ? `Volunteer has resolved the issue`
          : `Volunteer has updated the issue to ${status}`
        : status === 'Resolved'
          ? `Admin has resolved the issue`
          : `Admin has updated the issue to ${status}`,

      commentForAdmin: req.user.isVolunteer
        ? status === 'Resolved'
          ? `Volunteer has resolved the issue`
          : `Volunteer has updated the issue to ${status}`
        : status === 'Resolved'
          ? `You have updated the issue to ${status}`
          : `You have updated the issue to ${status}`,

      commentForVolunteer: req.user.isVolunteer
        ? status === 'Resolved'
          ? `You have resolved the issue`
          : `You have updated the issue to ${status}`
        : status === 'Resolved'
          ? `Admin has resolved the issue`
          : `Admin has updated the issue to ${status}`,

      updatedBy: {
        id: req.user._id.toString(), // Convert ObjectId to string for the socket
        name: req.user.name,
        isVolunteer: req.user.isVolunteer || false
      },
      userId: issue.user._id, // The user who reported the issue
      volunteerId: issue.volunteer ? issue.volunteer.toString() : null, // The volunteer assigned to the issue
      title: issue.title, // Include the issue title
      timestamp: statusUpdate.updatedAt
    });

    // Return success response
    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};
