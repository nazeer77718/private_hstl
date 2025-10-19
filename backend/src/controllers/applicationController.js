const Application = require('../models/Application');
const Room = require('../models/Room');
const User = require('../models/User');
const { sendRoomAllocationEmail } = require('../utils/emailService');

// @desc    Get all applications
// @route   GET /api/applications
// @access  Private
exports.getApplications = async (req, res) => {
  try {
    let query = {};

    // If student, only show their applications
    if (req.user.role === 'student') {
      query.student = req.user.id;
    }

    // Filter by status if provided
    if (req.query.status) {
      query.status = req.query.status;
    }

    const applications = await Application.find(query)
      .populate('student', 'name email studentId phone')
      .populate('allocatedRoom', 'roomNumber type floor')
      .populate('reviewedBy', 'name')
      .sort('-createdAt');

    res.json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('student', 'name email studentId phone department year')
      .populate('allocatedRoom', 'roomNumber type floor rent')
      .populate('reviewedBy', 'name');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Make sure user is authorized to view this application
    if (req.user.role === 'student' && application.student._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this application'
      });
    }

    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create application
// @route   POST /api/applications
// @access  Private/Student
exports.createApplication = async (req, res) => {
  try {
    // Check if student already has a pending or approved application
    const existingApplication = await Application.findOne({
      student: req.user.id,
      status: { $in: ['pending', 'approved'] }
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You already have an active application'
      });
    }

    const application = await Application.create({
      student: req.user.id,
      ...req.body
    });

    res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Approve application
// @route   PUT /api/applications/:id/approve
// @access  Private/Admin
exports.approveApplication = async (req, res) => {
  try {
    const { roomId } = req.body;

    const application = await Application.findById(req.params.id).populate('student');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    if (application.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Application has already been reviewed'
      });
    }

    // Find available room
    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    if (!room.available || room.occupied >= room.capacity) {
      return res.status(400).json({
        success: false,
        message: 'Room is not available'
      });
    }

    // Update application
    application.status = 'approved';
    application.allocatedRoom = roomId;
    application.reviewedBy = req.user.id;
    application.reviewedAt = Date.now();
    await application.save();

    // Update room
    room.occupied += 1;
    room.occupants.push(application.student._id);
    await room.save();

    // Send email notification
    await sendRoomAllocationEmail(
      application.student.email,
      application.student.name,
      room.roomNumber,
      room.type
    );

    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Reject application
// @route   PUT /api/applications/:id/reject
// @access  Private/Admin
exports.rejectApplication = async (req, res) => {
  try {
    const { rejectionReason } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    if (application.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Application has already been reviewed'
      });
    }

    application.status = 'rejected';
    application.rejectionReason = rejectionReason;
    application.reviewedBy = req.user.id;
    application.reviewedAt = Date.now();
    await application.save();

    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete application
// @route   DELETE /api/applications/:id
// @access  Private
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Make sure user is authorized
    if (req.user.role === 'student' && application.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this application'
      });
    }

    // Can only delete pending applications
    if (application.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete reviewed applications'
      });
    }

    await application.deleteOne();

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
