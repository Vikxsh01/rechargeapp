const User = require('../models/User');

const adminAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: { message: 'Authentication required' } });
    }

    const rawToken = authHeader.split(' ')[1];
    if (!rawToken || !rawToken.startsWith('token_')) {
      return res.status(401).json({ error: { message: 'Invalid authentication token' } });
    }

    const userId = rawToken.replace('token_', '');
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(401).json({ error: { message: 'User not found' } });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ error: { message: 'Admin access required' } });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: { message: 'Authentication failed' } });
  }
};

module.exports = adminAuth;