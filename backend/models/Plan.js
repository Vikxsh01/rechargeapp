const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  planName: { type: String, required: true },
  operator: { type: String, required: true },
  price: { type: Number, required: true },
  validity: { type: String, required: true },
  data: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, default: 'Active', enum: ['Active', 'Inactive'] },
  category: { type: String, default: 'mobile' }
}, { timestamps: true });

module.exports = mongoose.model('Plan', planSchema);