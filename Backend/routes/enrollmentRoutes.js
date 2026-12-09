
const express = require('express');
const router = express.Router();

const {
  createEnrollment,
  getEnrollments,
  getMyEnrollments,
  updateEnrollmentStatus
} = require('../controllers/enrollmentController');

const {
  protect,
  adminOnly,
  studentOnly
} = require('../middleware/authMiddleware');

// Students submit enrollment applications
router.post('/', protect, studentOnly, createEnrollment);

// Student views their own enrollments
router.get('/my', protect, studentOnly, getMyEnrollments);

// Admin views all enrollment applications
router.get('/', protect, adminOnly, getEnrollments);

// Admin approves or rejects enrollment
router.patch('/:id', protect, adminOnly, updateEnrollmentStatus);
router.patch('/:id/status', protect, adminOnly, updateEnrollmentStatus);

module.exports = router;
