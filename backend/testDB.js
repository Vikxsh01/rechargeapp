require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Plan = require('./models/Plan');

const testDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully');
    
    // Test User Creation
    console.log('\n📝 Testing User Creation...');
    const testUser = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      phone: '9876543210'
    });
    
    await testUser.save();
    console.log('✅ Test user created:', testUser._id);
    
    // Test User Retrieval
    const foundUser = await User.findOne({ email: 'test@example.com' });
    console.log('✅ User retrieved:', foundUser.name);
    
    // Test Plan Creation
    console.log('\n📋 Testing Plan Creation...');
    const testPlan = new Plan({
      planName: 'Test Plan ₹99',
      operator: 'jio',
      price: 99,
      validity: '28 days',
      data: '2GB/day',
      description: 'Test plan for verification'
    });
    
    await testPlan.save();
    console.log('✅ Test plan created:', testPlan._id);
    
    // Show collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('\n📊 Database Collections:');
    collections.forEach(col => console.log(`  - ${col.name}`));
    
    // Show user count
    const userCount = await User.countDocuments();
    const planCount = await Plan.countDocuments();
    console.log(`\n📈 Data Summary:`);
    console.log(`  - Users: ${userCount}`);
    console.log(`  - Plans: ${planCount}`);
    
    console.log('\n✅ Database test completed successfully!');
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
};

testDatabase();