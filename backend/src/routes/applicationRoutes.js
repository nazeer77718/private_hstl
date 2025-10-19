const express = require('express');
const {
  getApplications,
  getApplication,
  createApplication,
  approveApplication,
  rejectApplication,
  deleteApplication
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Validation middleware
const applicationValidation = [
  body('roomPreference').isIn(['single', 'double', 'triple', 'quad']).withMessage('Invalid room preference'),
  body('duration').isIn(['1-semester', '2-semester', '1-year']).withMessage('Invalid duration'),
  body('reason').notEmpty().withMessage('Reason is required')
];

router.route('/')
  .get(protect, getApplications)
  .post(protect, authorize('student'), applicationValidation, createApplication);

router.route('/:id')
  .get(protect, getApplication)
  .delete(protect, deleteApplication);

router.put('/:id/approve', protect, authorize('admin'), approveApplication);
router.put('/:id/reject', protect, authorize('admin'), rejectApplication);

module.exports = router;
