require('dotenv').config();
const mongoose = require('mongoose');
const Plan = require('./models/Plan');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedPlans = async () => {
  try {
    await Plan.deleteMany({});
    
    const plans = [
      {
        planName: "Jio ₹99 Plan",
        operator: "jio",
        price: 99,
        validity: "28 days",
        data: "2GB/day",
        description: "Unlimited calls + 2GB/day data + 100 SMS/day"
      },
      {
        planName: "Airtel ₹199 Plan", 
        operator: "airtel",
        price: 199,
        validity: "28 days",
        data: "3GB/day",
        description: "Unlimited calls + 3GB/day data + 100 SMS/day"
      },
      {
        planName: "Vi ₹149 Plan",
        operator: "vi",
        price: 149,
        validity: "28 days", 
        data: "2.5GB/day",
        description: "Unlimited calls + 2.5GB/day data + 100 SMS/day"
      }
    ];

    await Plan.insertMany(plans);
    console.log('Sample plans created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => {
  seedPlans();
});