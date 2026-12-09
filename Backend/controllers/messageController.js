
const Message = require('../models/Message');

// POST: Submit a contact message
const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    const newMessage = await Message.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully',
      contactMessage: newMessage
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to submit message',
      error: error.message
    });
  }
};

// GET: Admin gets all contact messages
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      totalMessages: messages.length,
      messages
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages',
      error: error.message
    });
  }
};

// PATCH: Mark a message as read or unread
const updateMessageStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Read', 'Unread'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be Read or Unread'
      });
    }

    const updatedMessage = await Message.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedMessage) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Message status updated successfully',
      contactMessage: updatedMessage
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update message status',
      error: error.message
    });
  }
};

// DELETE: Delete a contact message
const deleteMessage = async (req, res) => {
  try {
    const deletedMessage = await Message.findByIdAndDelete(
      req.params.id
    );

    if (!deletedMessage) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Message deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete message',
      error: error.message
    });
  }
};

module.exports = {
  createMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage
};
