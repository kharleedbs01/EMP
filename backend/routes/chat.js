const express = require('express');
const router = express.Router();
const { ChatMessage } = require('../models/index');
const { protect } = require('../middleware/auth');

// GET /api/chat/:userId - get conversation between current user and another
router.get('/:userId', protect, async (req, res) => {
  try {
    const messages = await ChatMessage.find({
      $or: [
        { fromUserId: req.user._id, toUserId: req.params.userId },
        { fromUserId: req.params.userId, toUserId: req.user._id },
      ],
    })
      .populate('fromUserId', 'name role')
      .populate('toUserId', 'name role')
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/chat - save a message
router.post('/', protect, async (req, res) => {
  try {
    const { toUserId, message, fileUrl } = req.body;
    const chatMessage = await ChatMessage.create({
      fromUserId: req.user._id,
      toUserId,
      message,
      fileUrl,
    });
    const populated = await chatMessage.populate('fromUserId', 'name role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/chat/conversations/list - admin: get all unique conversations
router.get('/conversations/list', protect, async (req, res) => {
  try {
    const messages = await ChatMessage.find({
      $or: [{ fromUserId: req.user._id }, { toUserId: req.user._id }],
    })
      .populate('fromUserId', 'name email role')
      .populate('toUserId', 'name email role')
      .sort({ createdAt: -1 });

    // Get unique users
    const seen = new Set();
    const conversations = [];
    for (const msg of messages) {
      const other = msg.fromUserId._id.toString() === req.user._id.toString()
        ? msg.toUserId
        : msg.fromUserId;
      if (!seen.has(other._id.toString())) {
        seen.add(other._id.toString());
        conversations.push({ user: other, lastMessage: msg.message, lastTime: msg.createdAt });
      }
    }
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
