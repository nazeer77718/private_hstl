const express = require('express');
const {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom
} = require('../controllers/roomController');
const { protect, authorize } = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Validation middleware
const roomValidation = [
  body('roomNumber').notEmpty().withMessage('Room number is required'),
  body('floor').isNumeric().withMessage('Floor must be a number'),
  body('type').isIn(['single', 'double', 'triple', 'quad']).withMessage('Invalid room type'),
  body('capacity').isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
  body('rent').isNumeric().withMessage('Rent must be a number')
];

router.route('/')
  .get(protect, getRooms)
  .post(protect, authorize('admin'), roomValidation, createRoom);

router.route('/:id')
  .get(protect, getRoom)
  .put(protect, authorize('admin'), updateRoom)
  .delete(protect, authorize('admin'), deleteRoom);

module.exports = router;
