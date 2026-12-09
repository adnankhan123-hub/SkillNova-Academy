
const express = require('express');
const router = express.Router();

const {
  getStudents,
  updateStudentStatus
} = require('../controllers/adminController');

const {
  protect,
  adminOnly
} = require('../middleware/authMiddleware');

// All routes below require admin authentication
router.get('/students', protect, adminOnly, getStudents);

router.patch(
  '/students/:id/status',
  protect,
  adminOnly,
  updateStudentStatus
);

module.exports = router;
