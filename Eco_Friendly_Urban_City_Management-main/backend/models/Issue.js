const mongoose = require('mongoose');

const IssueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Roads', 'Lighting', 'Waste', 'Parks', 'Graffiti', 'Public Transport', 'Other']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  coordinates: {
    lat: {
      type: Number
    },
    lng: {
      type: Number
    }
  },
  photo: {
    type: String
  },
  urgency: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved', 'Not Resolved'],
    default: 'Open'
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  volunteer: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    default: null
  },
  takenAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  statusUpdates: [
    {
      status: {
        type: String,
        enum: ['Open', 'In Progress', 'Resolved', 'Not Resolved']
      },
      comment: {
        type: String
      },
      photo: {
        type: String
      },
      updatedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      updatedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  assignedVolunteers: [
    {
      volunteer: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      assignedAt: {
        type: Date,
        default: Date.now
      },
      assignedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      status: {
        type: String,
        enum: ['Pending', 'Accepted', 'Rejected'],
        default: 'Pending'
      },
      responseAt: {
        type: Date
      },
      rejectReason: {
        type: String
      }
    }
  ]
});

module.exports = mongoose.model('Issue', IssueSchema);
