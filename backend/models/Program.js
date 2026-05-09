const mongoose = require('mongoose');

const programSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  requirements: {
    type: String,
    required: [true, 'Requirements are required'],
  },
  deadline: {
    type: Date,
    required: [true, 'Deadline is required'],
  },
  category: {
    type: String,
    enum: ['ICT', 'Agriculture', 'Skills', 'Jobs'],
    required: [true, 'Category is required'],
  },
  slots: {
    type: Number,
    default: 100,
  },
  location: {
    type: String,
    default: 'Nationwide',
  },
  imageUrl: {
    type: String,
    default: '',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, { timestamps: true });

module.exports = mongoose.model('Program', programSchema);
