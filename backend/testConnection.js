require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const testConnection = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully');

    // Test user creation
    const testUser = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      phone: '9876543210'
    });

    // Check if test user already exists
    const existingUser = await User.findOne({ email: 'test@example.com' });
    if (existingUser) {
      console.log('✅ Test user already exists in database');
      console.log('User ID:', existingUser._id);
    } else {
      const savedUser = await testUser.save();
      console.log('✅ Test user created successfully');
      console.log('User ID:', savedUser._id);
    }

    // Count total users
    const userCount = await User.countDocuments();
    console.log(`✅ Total users in database: ${userCount}`);

    // Close connection
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

testConnection();