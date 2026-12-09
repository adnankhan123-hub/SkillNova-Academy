
const express = require('express');
const router = express.Router();

const {
  registerStudent,
  loginUser
} = require('../controllers/authController');

// Student registration
router.post('/register', registerStudent);

// User login
router.post('/login', loginUser);

module.exports = router;
