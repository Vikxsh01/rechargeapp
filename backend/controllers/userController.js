const User = require('../models/User');
const Plan = require('../models/Plan');
const Recharge = require('../models/Recharge');
const mongoose = require('mongoose');

// In-memory storage for when MongoDB is unavailable
let inMemoryUsers = [];
let inMemoryRecharges = [];
let userIdCounter = 1;

const userRegister = async (req, res) => {
  try {
    console.log('Registration request received:', req.body);
    const { name, email, password, phone } = req.body;
    
    // Validate required fields
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ 
        error: { message: 'All fields are required: name, email, password, phone' } 
      });
    }
    
    // Check if MongoDB is connected
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      // Use MongoDB
      console.log('💾 Using MongoDB for user registration...');
      
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        console.log('User already exists:', email);
        return res.status(400).json({ 
          error: { message: 'User already exists with this email' } 
        });
      }
      
      // Create new user
      const user = new User({ name, email, password, phone });
      const savedUser = await user.save();
      
      console.log('✅ User registered successfully in MongoDB:');
      console.log('   📝 User ID:', savedUser._id);
      console.log('   📧 Email:', savedUser.email);
      
      res.status(201).json({ 
        message: 'User registered successfully', 
        user: { 
          id: savedUser._id, 
          name: savedUser.name, 
          email: savedUser.email, 
          phone: savedUser.phone,
          role: savedUser.role || 'user'
        },
        token: 'token_' + savedUser._id
      });
    } else {
      // Use in-memory storage
      console.log('⚠️  MongoDB not connected, using in-memory storage...');
      
      // Check if user already exists in memory
      const existingUser = inMemoryUsers.find(u => u.email === email);
      if (existingUser) {
        console.log('User already exists in memory:', email);
        return res.status(400).json({ 
          error: { message: 'User already exists with this email' } 
        });
      }
      
      // Create new user in memory
      const newUser = {
        id: userIdCounter++,
        name,
        email,
        password,
        phone,
        role: 'user',
        createdAt: new Date()
      };
      
      inMemoryUsers.push(newUser);
      
      console.log('✅ User registered successfully in memory:');
      console.log('   📝 User ID:', newUser.id);
      console.log('   📧 Email:', newUser.email);
      console.log('   👤 Name:', newUser.name);
      console.log('   📊 Total users in memory:', inMemoryUsers.length);
      
      res.status(201).json({ 
        message: 'User registered successfully (in-memory mode)', 
        user: { 
          id: newUser.id, 
          name: newUser.name, 
          email: newUser.email, 
          phone: newUser.phone,
          role: newUser.role
        },
        token: 'token_' + newUser.id
      });
    }
  } catch (error) {
    console.error('❌ Registration error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        error: { message: messages.join(', ') } 
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        error: { message: 'Email already exists' } 
      });
    }
    
    res.status(500).json({ 
      error: { message: 'Server error during registration' } 
    });
  }
};

const userLogin = async (req, res) => {
  try {
    console.log('Login request received:', { email: req.body.email });
    const { email, password } = req.body;
    
    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ 
        error: { message: 'Email and password are required' } 
      });
    }
    
    // Check if MongoDB is connected
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      // Use MongoDB
      console.log('🔍 Searching for user in MongoDB...');
      const user = await User.findOne({ email });
      if (!user) {
        console.log('❌ User not found in MongoDB:', email);
        return res.status(401).json({ 
          error: { message: 'Invalid email or password' } 
        });
      }
      
      // Check password
      if (user.password !== password) {
        console.log('❌ Invalid password for user:', email);
        return res.status(401).json({ 
          error: { message: 'Invalid email or password' } 
        });
      }
      
      console.log('✅ User logged in successfully from MongoDB');
      
      res.json({ 
        message: 'Login successful',
        user: { 
          id: user._id, 
          name: user.name, 
          email: user.email, 
          phone: user.phone,
          role: user.role || 'user'
        },
        token: 'token_' + user._id
      });
    } else {
      // Use in-memory storage
      console.log('⚠️  MongoDB not connected, using in-memory storage...');
      console.log('🔍 Searching for user in memory...');
      
      const user = inMemoryUsers.find(u => u.email === email);
      if (!user) {
        console.log('❌ User not found in memory:', email);
        return res.status(401).json({ 
          error: { message: 'Invalid email or password' } 
        });
      }
      
      // Check password
      if (user.password !== password) {
        console.log('❌ Invalid password for user:', email);
        return res.status(401).json({ 
          error: { message: 'Invalid email or password' } 
        });
      }
      
      console.log('✅ User logged in successfully from memory:');
      console.log('   📝 User ID:', user.id);
      console.log('   📧 Email:', user.email);
      
      res.json({ 
        message: 'Login successful (in-memory mode)',
        user: { 
          id: user.id, 
          name: user.name, 
          email: user.email, 
          phone: user.phone,
          role: user.role
        },
        token: 'token_' + user.id
      });
    }
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ 
      error: { message: 'Server error during login' } 
    });
  }
};

const getAvailablePlans = async (req, res) => {
  try {
    const plans = await Plan.find({ status: 'Active' });
    res.json({ plans });
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
};

const performRecharge = async (req, res) => {
  try {
    console.log('🔄 Recharge request received:', req.body);
    console.log('🔑 Authorization header:', req.headers.authorization);

    // Basic auth check using the simple token scheme (token_<userId>)
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      console.log('❌ Missing Bearer token');
      return res.status(401).json({ error: { message: 'Authentication required' } });
    }

    const rawToken = authHeader.split(' ')[1];
    if (!rawToken || !rawToken.startsWith('token_')) {
      console.log('❌ Invalid token format:', rawToken);
      return res.status(401).json({ error: { message: 'Invalid authentication token' } });
    }

    const tokenUserId = rawToken.replace('token_', '');
    console.log('✅ Token user ID:', tokenUserId);

    const { userId: bodyUserId, mobileNumber, operator, planId } = req.body;
    console.log('📋 Request fields:', { bodyUserId, mobileNumber, operator, planId });

    // Ensure the userId in body (if provided) matches the token user
    if (bodyUserId && String(bodyUserId) !== String(tokenUserId)) {
      console.log('❌ User ID mismatch:', { bodyUserId, tokenUserId });
      return res.status(403).json({ error: { message: 'User mismatch for recharge request' } });
    }

    const userId = tokenUserId;

    // Validate required fields with detailed error messages
    const missingFields = [];
    if (!mobileNumber) missingFields.push('mobileNumber');
    if (!operator) missingFields.push('operator');
    if (!planId) missingFields.push('planId');
    
    if (missingFields.length > 0) {
      console.log('❌ Missing required fields:', missingFields);
      return res.status(400).json({
        error: { message: `Missing required fields: ${missingFields.join(', ')}` },
      });
    }

    // Validate mobile number format
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
      return res.status(400).json({
        error: { message: 'Invalid mobile number. It must be a 10-digit number.' },
      });
    }

    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: { message: 'User not found' } });
    }

    // Verify plan exists
    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({ error: { message: 'Plan not found' } });
    }

    const recharge = new Recharge({
      userId,
      mobileNumber,
      operator,
      planId,
      amount: plan.price,
      status: 'success',
      transactionId: 'TXN' + Date.now(),
    });

    console.log('💾 Attempting to save recharge to MongoDB...');
    const savedRecharge = await recharge.save();

    // Verify the recharge was actually saved
    const verifyRecharge = await Recharge.findById(savedRecharge._id);
    if (!verifyRecharge) {
      throw new Error('Recharge was not saved to database');
    }

    console.log('✅ Recharge saved successfully to MongoDB:');
    console.log('   📝 Recharge ID:', savedRecharge._id);
    console.log('   💰 Amount:', savedRecharge.amount);
    console.log('   📱 Number:', savedRecharge.mobileNumber);
    console.log('   🏢 Operator:', savedRecharge.operator);
    console.log('   🎫 Transaction ID:', savedRecharge.transactionId);
    console.log('   🕐 Created At:', savedRecharge.createdAt);

    res.status(201).json({
      message: 'Recharge successful',
      transactionId: savedRecharge.transactionId,
      status: savedRecharge.status,
      amount: savedRecharge.amount,
      mobileNumber: savedRecharge.mobileNumber,
      createdAt: savedRecharge.createdAt,
    });
  } catch (error) {
    console.error('Recharge error:', error);
    res.status(400).json({ error: { message: error.message || 'Recharge failed' } });
  }
};

const getRechargeHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const recharges = await Recharge.find({ userId })
      .populate('planId')
      .sort({ createdAt: -1 });
    res.json({ transactions: recharges });
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
};

module.exports = {
  userRegister,
  userLogin,
  getAvailablePlans,
  performRecharge,
  getRechargeHistory
};