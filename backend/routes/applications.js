const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Program = require('../models/Program');
const User = require('../models/User');
const { Notification } = require('../models/index');
const { protect, adminOnly } = require('../middleware/auth');
const { sendEmail, applicationApprovedEmail, applicationRejectedEmail } = require('../utils/email');

// POST /api/applications
router.post('/', protect, async (req, res) => {
  try {
    const { programId, coverLetter, cvUrl } = req.body;
    const existing = await Application.findOne({ userId: req.user._id, programId });
    if (existing) return res.status(400).json({ message: 'You have already applied to this program' });

    const program = await Program.findById(programId);
    if (!program) return res.status(404).json({ message: 'Program not found' });
    if (new Date(program.deadline) < new Date()) {
      return res.status(400).json({ message: 'Application deadline has passed' });
    }

    const application = await Application.create({
      userId: req.user._id,
      programId,
      coverLetter,
      cvUrl,
    });

    // Create notification
    await Notification.create({
      userId: req.user._id,
      message: `Your application for "${program.title}" has been submitted and is pending review.`,
      type: 'info',
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/applications (admin gets all, user gets own)
router.get('/', protect, async (req, res) => {
  try {
    let applications;
    if (req.user.role === 'admin') {
      applications = await Application.find()
        .populate('userId', 'name email phone state')
        .populate('programId', 'title category deadline')
        .sort({ createdAt: -1 });
    } else {
      applications = await Application.find({ userId: req.user._id })
        .populate('programId', 'title category deadline description')
        .sort({ createdAt: -1 });
    }
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/applications/:id (admin only - approve/reject)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { status, reviewNote } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, reviewNote, reviewedAt: new Date() },
      { new: true }
    ).populate('userId', 'name email').populate('programId', 'title');

    if (!application) return res.status(404).json({ message: 'Application not found' });

    // Create notification for user
    const notifMessage = status === 'approved'
      ? `🎉 Your application for "${application.programId.title}" has been APPROVED!`
      : `Your application for "${application.programId.title}" was not successful.`;

    await Notification.create({
      userId: application.userId._id,
      message: notifMessage,
      type: status === 'approved' ? 'success' : 'error',
    });

    // Send email notification
    if (status === 'approved') {
      await sendEmail({
        to: application.userId.email,
        subject: `✅ Application Approved - ${application.programId.title}`,
        html: applicationApprovedEmail(application.userId.name, application.programId.title),
      });
    } else if (status === 'rejected') {
      await sendEmail({
        to: application.userId.email,
        subject: `Application Update - ${application.programId.title}`,
        html: applicationRejectedEmail(application.userId.name, application.programId.title, reviewNote),
      });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/applications/stats (admin analytics)
router.get('/stats/overview', protect, adminOnly, async (req, res) => {
  try {
    const total = await Application.countDocuments();
    const approved = await Application.countDocuments({ status: 'approved' });
    const rejected = await Application.countDocuments({ status: 'rejected' });
    const pending = await Application.countDocuments({ status: 'pending' });
    const approvalRate = total > 0 ? ((approved / total) * 100).toFixed(1) : 0;

    // Applications by category
    const byCategory = await Application.aggregate([
      {
        $lookup: {
          from: 'programs',
          localField: 'programId',
          foreignField: '_id',
          as: 'program',
        },
      },
      { $unwind: '$program' },
      { $group: { _id: '$program.category', count: { $sum: 1 } } },
    ]);

    res.json({ total, approved, rejected, pending, approvalRate, byCategory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
