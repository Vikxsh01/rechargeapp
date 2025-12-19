const express = require('express');
const adminAuth = require('../middleware/adminAuth');
const {
  getAllPlans,
  createPlan,
  deletePlan
} = require('../controllers/adminController');

const router = express.Router();

// All admin routes require admin authentication
router.use(adminAuth);

router.get('/plans', getAllPlans);
router.post('/plans', createPlan);
router.delete('/plans/:id', deletePlan);

module.exports = router;