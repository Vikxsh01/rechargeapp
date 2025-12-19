const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'], 
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email']
  },
  password: { 
    type: String, 
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  phone: { 
    type: String, 
    required: [true, 'Phone number is required'],
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
  },
  status: { 
    type: String, 
    default: 'Active', 
    enum: ['Active', 'Blocked'] 
  },
  role: {
    type: String,
    default: 'user',
    enum: ['user', 'admin']
  }
}, { timestamps: true });

// Index for faster queries
userSchema.index({ email: 1 });

// Pre-save middleware to log user creation
userSchema.pre('save', function(next) {
  if (this.isNew) {
    console.log('Creating new user:', this.email);
  }
  next();
});

module.exports = mongoose.model('User', userSchema);