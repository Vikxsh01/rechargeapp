const mongoose = require('mongoose');

// Suppress Mongoose deprecation warnings
mongoose.set('strictQuery', false);

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mobile_recharge';
    console.log('🔌 Attempting to connect to MongoDB...');
    console.log('📍 Database URI:', mongoURI.replace(/\/\/.*@/, '//***:***@')); // Hide credentials if any
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      connectTimeoutMS: 10000, // Give up initial connection after 10s
    });
    
    console.log(`✅ MongoDB Connected Successfully!`);
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    
    // Log connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err.message);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });
    
    return conn;
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    console.warn('⚠️  Server will continue without MongoDB. Some features may not work.');
    return null; // Don't throw, let server start
  }
};

module.exports = connectDB;