
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// POST: Logged-in student applies for a course
const createEnrollment = async (req, res) => {
  try {
    const { course, message } = req.body;

    if (!course) {
      return res.status(400).json({
        success: false,
        message: 'Please select a course'
      });
    }

    const existingCourse = await Course.findById(course);

    if (!existingCourse) {
      return res.status(404).json({
        success: false,
        message: 'Selected course does not exist'
      });
    }

    const enrollment = await Enrollment.create({
      studentName: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      course,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Enrollment submitted. Waiting for admin approval.',
      enrollment
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to submit enrollment',
      error: error.message
    });
  }
};

// GET: Admin gets all enrollments
const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('course', 'title category price instructor duration')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalEnrollments: enrollments.length,
      enrollments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch enrollments',
      error: error.message
    });
  }
};

// GET: Logged-in student gets only their own enrollments
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      email: req.user.email
    })
      .populate('course', 'title category price instructor duration')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalEnrollments: enrollments.length,
      enrollments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch your enrollments',
      error: error.message
    });
  }
};

// PATCH: Admin approves or rejects an enrollment
const updateEnrollmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be Approved or Rejected'
      });
    }

    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      {
        status,
        reviewedAt: new Date()
      },
      {
        new: true,
        runValidators: true
      }
    ).populate('course', 'title category price instructor duration');

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: `Enrollment ${status.toLowerCase()} successfully`,
      enrollment
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update enrollment',
      error: error.message
    });
  }
};

module.exports = {
  createEnrollment,
  getEnrollments,
  getMyEnrollments,
  updateEnrollmentStatus
};
