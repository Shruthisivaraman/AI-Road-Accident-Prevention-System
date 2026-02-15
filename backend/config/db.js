// Database Configuration
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB Connection String
    // For local development: mongodb://localhost:27017/road-accident-db
    // For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/road-accident-db
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/road-accident-db';

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
