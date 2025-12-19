const Plan = require('../models/Plan');

const getAllPlans = async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json({ plans });
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
};

const getActivePlans = async (req, res) => {
  try {
    const plans = await Plan.find({ status: 'Active' });
    res.json({ plans });
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
};

const getPlanById = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ error: { message: 'Plan not found' } });
    }
    res.json(plan);
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
};

module.exports = {
  getAllPlans,
  getActivePlans,
  getPlanById
};