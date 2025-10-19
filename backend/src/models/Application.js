const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  roomPreference: {
    type: String,
    enum: ['single', 'double', 'triple', 'quad'],
    required: [true, 'Please specify room preference']
  },
  duration: {
    type: String,
    enum: ['1-semester', '2-semester', '1-year'],
    required: [true, 'Please specify duration']
  },
  reason: {
    type: String,
    required: [true, 'Please provide a reason for application']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  allocatedRoom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room'
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: {
    type: Date
  },
  rejectionReason: {
    type: String
  },
  applicationDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);
