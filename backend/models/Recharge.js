const mongoose = require('mongoose');

const rechargeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mobileNumber: { type: String, required: true },
  operator: { type: String, required: true },
  planId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
  amount: { type: Number, required: true },
  status: { type: String, default: 'success', enum: ['success', 'failed', 'pending'] },
  transactionId: { type: String, unique: true }
}, { timestamps: true });

module.exports = mongoose.model('Recharge', rechargeSchema);