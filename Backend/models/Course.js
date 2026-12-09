
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true
    },

    category: {
      type: String,
      required: [true, 'Course category is required'],
      trim: true
    },

    instructor: {
      type: String,
      required: [true, 'Instructor name is required'],
      trim: true
    },

    duration: {
      type: String,
      required: [true, 'Course duration is required']
    },

    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },

    price: {
      type: Number,
      required: [true, 'Course price is required'],
      min: 0
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    students: {
      type: Number,
      default: 0,
      min: 0
    },

    image: {
      type: String,
      default: ''
    },

    description: {
      type: String,
      required: [true, 'Course description is required'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
