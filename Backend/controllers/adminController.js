
const mongoose = require('mongoose');
const User = require('../models/User');

// GET: Fetch all registered students
const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalStudents: students.length,
      students
    });
  } catch (error) {
    console.error('Get Students Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch students'
    });
  }
};

// PATCH: Activate or deactivate a student
const updateStudentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID'
      });
    }

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isActive must be true or false'
      });
    }

    const student = await User.findOneAndUpdate(
      { _id: id, role: 'student' },
      { isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.status(200).json({
      success: true,
      message: `Student account ${isActive ? 'activated' : 'deactivated'} successfully`,
      student
    });
  } catch (error) {
    console.error('Update Student Status Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to update student status'
    });
  }
};

module.exports = {
  getStudents,
  updateStudentStatus
};
