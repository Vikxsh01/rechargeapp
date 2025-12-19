const Plan = require('../models/Plan');

const getAllPlans = async (req, res) => {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 });
    res.json({ plans });
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
};

const createPlan = async (req, res) => {
  try {
    const { planName, operator, price, validity, data, description, category } = req.body;
    
    if (!planName || !operator || !price || !validity || !data || !description) {
      return res.status(400).json({ 
        error: { message: 'All fields required: planName, operator, price, validity, data, description' } 
      });
    }

    const plan = new Plan({
      planName,
      operator,
      price: Number(price),
      validity,
      data,
      description,
      category: category || 'mobile',
      status: 'Active'
    });

    const savedPlan = await plan.save();
    console.log('✅ Plan created:', savedPlan.planName);
    
    res.status(201).json({ 
      message: 'Plan created successfully',
      plan: savedPlan 
    });
  } catch (error) {
    console.error('❌ Plan creation error:', error);
    res.status(400).json({ error: { message: error.message } });
  }
};

const deletePlan = async (req, res) => {
  try {
    const { id } = req.params;
    const plan = await Plan.findByIdAndDelete(id);
    
    if (!plan) {
      return res.status(404).json({ error: { message: 'Plan not found' } });
    }

    console.log('✅ Plan deleted:', plan.planName);
    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    console.error('❌ Plan deletion error:', error);
    res.status(400).json({ error: { message: error.message } });
  }
};

module.exports = {
  getAllPlans,
  createPlan,
  deletePlan
};