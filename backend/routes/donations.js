// donations.js
const express = require('express');
const router = express.Router();
const { Donation } = require('../models/index');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const { name, email, amount, message } = req.body;
    if (!name || !email || !amount) return res.status(400).json({ message: 'Name, email and amount are required' });
    const donation = await Donation.create({ name, email, amount, message });
    res.status(201).json({ message: 'Thank you for your donation!', donation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
    res.json({ donations, totalAmount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
