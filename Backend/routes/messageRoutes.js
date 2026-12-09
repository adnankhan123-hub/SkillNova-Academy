
const express = require('express');
const router = express.Router();

const {
  createMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage
} = require('../controllers/messageController');

const {
  protect,
  adminOnly
} = require('../middleware/authMiddleware');

// Public: Visitors can submit messages
router.post('/', createMessage);

// Admin only: Manage messages
router.get('/', protect, adminOnly, getMessages);
router.patch('/:id/status', protect, adminOnly, updateMessageStatus);
router.delete('/:id', protect, adminOnly, deleteMessage);

module.exports = router;
