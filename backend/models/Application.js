const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  programId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program',
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  coverLetter: {
    type: String,
    default: '',
  },
  cvUrl: {
    type: String,
    default: '',
  },
  dateApplied: {
    type: Date,
    default: Date.now,
  },
  reviewedAt: {
    type: Date,
  },
  reviewNote: {
    type: String,
    default: '',
  },
}, { timestamps: true });

// Prevent duplicate applications
applicationSchema.index({ userId: 1, programId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
