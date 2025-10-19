const express = require('express');
const {
  getComplaints,
  getComplaint,
  createComplaint,
  updateComplaint,
  deleteComplaint
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Validation middleware
const complaintValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').isIn(['maintenance', 'cleanliness', 'security', 'facilities', 'other']).withMessage('Invalid category')
];

router.route('/')
  .get(protect, getComplaints)
  .post(protect, authorize('student'), complaintValidation, createComplaint);

router.route('/:id')
  .get(protect, getComplaint)
  .put(protect, authorize('admin'), updateComplaint)
  .delete(protect, deleteComplaint);

module.exports = router;
