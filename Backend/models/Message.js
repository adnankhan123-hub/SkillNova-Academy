
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true
    },

    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true
    },

    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true
    },

    status: {
      type: String,
      enum: ['Unread', 'Read'],
      default: 'Unread'
    }
  },
  {
    timestamps: true
  }
);

const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
