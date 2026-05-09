const express = require('express');
const router = express.Router();
const { Response, Notification } = require('../models/index');
const { protect, adminOnly } = require('../middleware/auth');

// POST /api/responses
router.post('/', protect, async (req, res) => {
  try {
    const { subject, message } = req.body;
    const response = await Response.create({ userId: req.user._id, subject, message });
    res.status(201).json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/responses
router.get('/', protect, async (req, res) => {
  try {
    let responses;
    if (req.user.role === 'admin') {
      responses = await Response.find().populate('userId', 'name email').sort({ createdAt: -1 });
    } else {
      responses = await Response.find({ userId: req.user._id }).sort({ createdAt: -1 });
    }
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/responses/:id (admin reply)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { reply, status } = req.body;
    const response = await Response.findByIdAndUpdate(
      req.params.id,
      { reply, status: status || 'replied', repliedAt: new Date(), repliedBy: req.user._id },
      { new: true }
    ).populate('userId', 'name email');

    if (!response) return res.status(404).json({ message: 'Feedback not found' });

    // Notify user
    await Notification.create({
      userId: response.userId._id,
      message: `Admin replied to your feedback: "${response.subject}"`,
      type: 'info',
    });

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
