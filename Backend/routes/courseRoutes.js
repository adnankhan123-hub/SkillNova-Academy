
const express = require('express');
const router = express.Router();

const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courseController');

const {
  protect,
  adminOnly
} = require('../middleware/authMiddleware');

// Public: Anyone can view courses
router.get('/', getCourses);
router.get('/:id', getCourseById);

// Admin only: Manage courses
router.post('/', protect, adminOnly, createCourse);
router.put('/:id', protect, adminOnly, updateCourse);
router.delete('/:id', protect, adminOnly, deleteCourse);

module.exports = router;
