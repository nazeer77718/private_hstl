const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, 'Please add a room number'],
    unique: true
  },
  floor: {
    type: Number,
    required: [true, 'Please add a floor number']
  },
  type: {
    type: String,
    enum: ['single', 'double', 'triple', 'quad'],
    required: [true, 'Please specify room type']
  },
  capacity: {
    type: Number,
    required: [true, 'Please add room capacity']
  },
  occupied: {
    type: Number,
    default: 0
  },
  available: {
    type: Boolean,
    default: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'any'],
    default: 'any'
  },
  amenities: [{
    type: String
  }],
  rent: {
    type: Number,
    required: [true, 'Please add rent amount']
  },
  status: {
    type: String,
    enum: ['available', 'occupied', 'maintenance'],
    default: 'available'
  },
  occupants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

// Update available status based on occupancy
roomSchema.pre('save', function(next) {
  this.available = this.occupied < this.capacity;
  if (this.occupied >= this.capacity) {
    this.status = 'occupied';
  } else if (this.status !== 'maintenance') {
    this.status = 'available';
  }
  next();
});

module.exports = mongoose.model('Room', roomSchema);
