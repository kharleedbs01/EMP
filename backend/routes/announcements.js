const express = require('express');
const router = express.Router();
const { Announcement } = require('../models/index');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/announcements (active only for public)
router.get('/', async (req, res) => {
  try {
    const query = { active: true };
    if (req.query.all === 'true') delete query.active;
    const announcements = await Announcement.find(query).sort({ createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/announcements (admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { text, type, expiresAt } = req.body;
    const announcement = await Announcement.create({ text, type, expiresAt, createdBy: req.user._id });
    res.status(201).json(announcement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/announcements/:id (admin only)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/announcements/:id (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
