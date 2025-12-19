const express = require('express');
const {
  userRegister,
  userLogin,
  getAvailablePlans,
  performRecharge,
  getRechargeHistory
} = require('../controllers/userController');

const router = express.Router();

router.post('/register', userRegister);
router.post('/login', userLogin);
router.get('/plans', getAvailablePlans);
router.post('/recharge', performRecharge);
router.get('/:userId/recharge-history', getRechargeHistory);

module.exports = router;