const express = require('express');
const Recharge = require('../models/Recharge');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const recharges = await Recharge.find().populate('userId planId');
    res.json({ recharges });
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const recharge = await Recharge.findById(req.params.id).populate('userId planId');
    if (!recharge) {
      return res.status(404).json({ error: { message: 'Recharge not found' } });
    }
    res.json(recharge);
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});

module.exports = router;