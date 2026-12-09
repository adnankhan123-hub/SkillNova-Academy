
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify the user's token
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Please log in.'
    });
  }

  let decoded;

  // Step 1: Verify JWT
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    console.error('JWT Verification Error:', error.message);

    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }

  // Step 2: Find user in MongoDB
  try {
    const user = await User.findById(decoded.userId);

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'User not found or account is inactive'
      });
    }

    req.user = user;
    next();

  } catch (error) {
    console.error('User Lookup Error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Authentication check failed'
    });
  }
};

// Allow only admins
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: 'Access denied. Admin permission required.'
  });
};

// Allow only students
const studentOnly = (req, res, next) => {
  if (req.user && req.user.role === 'student') {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: 'Access denied. Student permission required.'
  });
};

module.exports = {
  protect,
  adminOnly,
  studentOnly
};
