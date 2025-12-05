/**
 * Database Initialization Script
 * 
 * This script creates initial test data in the MongoDB database.
 * It creates users, issues, and other necessary data for testing.
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const path = require('path');

// Load environment variables
dotenv.config();

// Import models (adjust paths as needed)
const User = require('./models/User');
const Issue = require('./models/Issue');

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    console.log(`Connecting to MongoDB: ${mongoURI}`);
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`MongoDB Connected: ${mongoose.connection.host}`);
    console.log(`Database Name: ${mongoose.connection.name}`);
    
    return mongoose.connection;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

// Create test users
const createUsers = async () => {
  try {
    // Delete existing users
    await User.deleteMany({});
    console.log('Deleted existing users');
    
    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: await bcrypt.hash('password123', 10),
      isAdmin: true,
      isVolunteer: false,
      location: {
        city: 'Bangalore',
        district: 'Bangalore Urban',
        coordinates: {
          lat: 12.9716,
          lng: 77.5946
        }
      },
      createdAt: new Date()
    });
    
    await adminUser.save();
    console.log('Created admin user');
    
    // Create volunteer users
    const volunteers = [
      {
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        password: await bcrypt.hash('password123', 10),
        isAdmin: false,
        isVolunteer: true,
        location: {
          city: 'Bangalore',
          district: 'Bangalore Urban',
          coordinates: {
            lat: 12.9716,
            lng: 77.5946
          }
        },
        createdAt: new Date()
      },
      {
        name: 'Priya Patel',
        email: 'priya.patel@example.com',
        password: await bcrypt.hash('password123', 10),
        isAdmin: false,
        isVolunteer: true,
        location: {
          city: 'Mysore',
          district: 'Mysore',
          coordinates: {
            lat: 12.2958,
            lng: 76.6394
          }
        },
        createdAt: new Date()
      },
      {
        name: 'Arun Kumar',
        email: 'arun.kumar@example.com',
        password: await bcrypt.hash('password123', 10),
        isAdmin: false,
        isVolunteer: true,
        location: {
          city: 'Mangalore',
          district: 'Dakshina Kannada',
          coordinates: {
            lat: 12.9141,
            lng: 74.8560
          }
        },
        createdAt: new Date()
      }
    ];
    
    await User.insertMany(volunteers);
    console.log('Created volunteer users');
    
    // Create regular users
    const regularUsers = [
      {
        name: 'Regular User',
        email: 'user@example.com',
        password: await bcrypt.hash('password123', 10),
        isAdmin: false,
        isVolunteer: false,
        location: {
          city: 'Bangalore',
          district: 'Bangalore Urban',
          coordinates: {
            lat: 12.9716,
            lng: 77.5946
          }
        },
        createdAt: new Date()
      }
    ];
    
    await User.insertMany(regularUsers);
    console.log('Created regular users');
    
    return true;
  } catch (error) {
    console.error(`Error creating users: ${error.message}`);
    return false;
  }
};

// Create test issues
const createIssues = async () => {
  try {
    // Check if Issue model exists
    if (!Issue) {
      console.log('Issue model not found. Skipping issue creation.');
      return false;
    }
    
    // Delete existing issues
    await Issue.deleteMany({});
    console.log('Deleted existing issues');
    
    // Get user IDs
    const adminUser = await User.findOne({ email: 'admin@example.com' });
    const regularUser = await User.findOne({ email: 'user@example.com' });
    
    if (!adminUser || !regularUser) {
      console.log('Required users not found. Skipping issue creation.');
      return false;
    }
    
    // Create issues
    const issues = [
      {
        title: 'Garbage not collected',
        description: 'Garbage has not been collected for the past week in our area.',
        category: 'Waste Management',
        location: 'Bangalore, Bangalore Urban',
        status: 'Open',
        urgency: 'High',
        user: regularUser._id,
        createdAt: new Date()
      },
      {
        title: 'Street light not working',
        description: 'The street light at the corner of 5th and Main has been out for two weeks.',
        category: 'Infrastructure',
        location: 'Mysore, Mysore',
        status: 'Open',
        urgency: 'Medium',
        user: regularUser._id,
        createdAt: new Date()
      },
      {
        title: 'Water logging after rain',
        description: 'There is severe water logging in our area after every rainfall.',
        category: 'Drainage',
        location: 'Mangalore, Dakshina Kannada',
        status: 'Open',
        urgency: 'High',
        user: regularUser._id,
        createdAt: new Date()
      }
    ];
    
    await Issue.insertMany(issues);
    console.log('Created test issues');
    
    return true;
  } catch (error) {
    console.error(`Error creating issues: ${error.message}`);
    return false;
  }
};

// Main function to initialize the database
const initializeDatabase = async () => {
  try {
    // Connect to the database
    const db = await connectDB();
    
    // Create test data
    console.log('Creating test users...');
    const usersCreated = await createUsers();
    
    console.log('Creating test issues...');
    const issuesCreated = await createIssues();
    
    console.log('\nDatabase initialization completed:');
    console.log(`- Users created: ${usersCreated ? 'Yes' : 'No'}`);
    console.log(`- Issues created: ${issuesCreated ? 'Yes' : 'No'}`);
    
    // Close the database connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    
    process.exit(0);
  } catch (error) {
    console.error(`Error initializing database: ${error.message}`);
    process.exit(1);
  }
};

// Run the initialization
initializeDatabase();
