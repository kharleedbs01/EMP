const mongoose = require('mongoose');

// Donation Model
const donationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  amount: { type: Number, required: true },
  message: { type: String, default: '' },
  reference: { type: String, default: '' },
}, { timestamps: true });

// Notification Model
const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['info', 'success', 'warning', 'error'], default: 'info' },
  read: { type: Boolean, default: false },
  link: { type: String, default: '' },
}, { timestamps: true });

// Response (Feedback) Model
const responseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  reply: { type: String, default: '' },
  repliedAt: { type: Date },
  repliedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['open', 'replied', 'closed'], default: 'open' },
}, { timestamps: true });

// Announcement Model
const announcementSchema = new mongoose.Schema({
  text: { type: String, required: true },
  active: { type: Boolean, default: true },
  type: { type: String, enum: ['info', 'success', 'warning', 'urgent'], default: 'info' },
  expiresAt: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Chat Message Model
const chatMessageSchema = new mongoose.Schema({
  fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  fileUrl: { type: String, default: '' },
}, { timestamps: true });

module.exports = {
  Donation: mongoose.model('Donation', donationSchema),
  Notification: mongoose.model('Notification', notificationSchema),
  Response: mongoose.model('Response', responseSchema),
  Announcement: mongoose.model('Announcement', announcementSchema),
  ChatMessage: mongoose.model('ChatMessage', chatMessageSchema),
};
