const express = require('express');
const {
  getAllPlans,
  getActivePlans,
  getPlanById
} = require('../controllers/planController');

const router = express.Router();

router.get('/', getAllPlans);
router.get('/active', getActivePlans);
router.get('/:id', getPlanById);

module.exports = router;