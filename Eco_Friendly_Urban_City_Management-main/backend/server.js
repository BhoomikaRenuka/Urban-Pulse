const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Use MongoDB database
process.env.USE_IN_MEMORY_DB = 'false';
console.log('Using MongoDB database with URI:', process.env.MONGO_URI ? 'URI is set' : 'URI is not set');

// Connect to database
connectDB();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the UrbanPulse API' });
});

// Mount routers
app.use('/api/auth', require('./routes/auth'));
app.use('/api/issues', require('./routes/issues'));
app.use('/api/events', require('./routes/events'));
app.use('/api/resources', require('./routes/resources'));
app.use('/api/spaces', require('./routes/spaces'));
app.use('/api/transport', require('./routes/transport'));
app.use('/api/challenges', require('./routes/challenges'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/services', require('./routes/services'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/notifications', require('./routes/notifications'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});

// Create HTTP server
const http = require('http');
const server = http.createServer(app);

// Initialize Socket.io
const socketConfig = require('./config/socket');
const io = socketConfig.init(server);

// Start server
const PORT = process.env.PORT || 5020; // Using port 5020
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Socket.io initialized`);
});

module.exports = app;
