const mongoose = require('mongoose');

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/urban-pulse';
    console.log(`Attempting to connect to MongoDB with URI: ${mongoURI.includes('mongodb+srv') ? 'MongoDB Atlas URI' : mongoURI}`);

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database Name: ${conn.connection.name}`);

    // List all collections in the database
    const collections = await conn.connection.db.listCollections().toArray();
    console.log(`Available collections: ${collections.map(c => c.name).join(', ')}`);

    return conn;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.error('Could not connect to MongoDB. Please make sure MongoDB is running.');
    console.error('Full error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
