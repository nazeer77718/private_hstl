const Complaint = require('../models/Complaint');
const { sendComplaintResolutionEmail } = require('../utils/emailService');

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
exports.getComplaints = async (req, res) => {
  try {
    let query = {};

    // If student, only show their complaints
    if (req.user.role === 'student') {
      query.student = req.user.id;
    }

    // Filter by status if provided
    if (req.query.status) {
      query.status = req.query.status;
    }

    const complaints = await Complaint.find(query)
      .populate('student', 'name email studentId')
      .populate('room', 'roomNumber floor')
      .populate('resolvedBy', 'name')
      .sort('-createdAt');

    res.json({
      success: true,
      count: complaints.length,
      data: complaints
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single complaint
// @route   GET /api/complaints/:id
// @access  Private
exports.getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('student', 'name email studentId phone')
      .populate('room', 'roomNumber floor type')
      .populate('resolvedBy', 'name');

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }

    // Make sure user is authorized
    if (req.user.role === 'student' && complaint.student._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this complaint'
      });
    }

    res.json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create complaint
// @route   POST /api/complaints
// @access  Private/Student
exports.createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create({
      student: req.user.id,
      ...req.body
    });

    res.status(201).json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private/Admin
exports.updateComplaint = async (req, res) => {
  try {
    let complaint = await Complaint.findById(req.params.id).populate('student');

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }

    const { status, resolution } = req.body;

    complaint.status = status || complaint.status;

    if (status === 'resolved' || status === 'closed') {
      complaint.resolution = resolution;
      complaint.resolvedBy = req.user.id;
      complaint.resolvedAt = Date.now();

      // Send email notification
      if (resolution) {
        await sendComplaintResolutionEmail(
          complaint.student.email,
          complaint.student.name,
          complaint.title,
          resolution
        );
      }
    }

    await complaint.save();

    res.json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private
exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }

    // Make sure user is authorized
    if (req.user.role === 'student' && complaint.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this complaint'
      });
    }

    await complaint.deleteOne();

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
