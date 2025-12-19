require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
    
    const adminData = {
      name: 'Admin User',
      email: 'admin@rechargehub.com',
      password: 'admin123',
      phone: '9999999999',
      role: 'admin'
    };
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      process.exit(0);
    }
    
    const admin = new User(adminData);
    await admin.save();
    
    console.log('✅ Admin user created successfully:');
    console.log('   📧 Email:', adminData.email);
    console.log('   🔑 Password:', adminData.password);
    console.log('   👤 Role:', adminData.role);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();