const Leave = require('../models/Leave');

// @desc    Apply for a new leave
// @route   POST /api/leaves
// @access  Private (Employee)
const applyForLeave = async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;

  if (!leaveType || !startDate || !endDate || !reason) {
    res.status(400); // Bad Request
    return res.json({ message: 'Please fill in all fields' });
  }

  try {
    const leave = new Leave({
      user: req.user._id, // The user's ID is attached from the 'protect' middleware
      leaveType,
      startDate,
      endDate,
      reason,
    });

    const createdLeave = await leave.save();
    res.status(201).json(createdLeave);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

// @desc    Get leave history for the logged-in user
// @route   GET /api/leaves/my-leaves
// @access  Private (Employee)
const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

// @desc    Get all leave applications
// @route   GET /api/leaves
// @access  Private (Admin)
const getAllLeaves = async (req, res) => {
  try {
    // .populate() will fetch the name and email from the User model
    const leaves = await Leave.find({}).populate('user', 'name email').sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

// @desc    Update leave status
// @route   PUT /api/leaves/:id
// @access  Private (Admin)
const updateLeaveStatus = async (req, res) => {
  const { status } = req.body;

  // Basic validation for the status field
  if (!['Approved', 'Rejected'].includes(status)) {
    res.status(400);
    return res.json({ message: 'Invalid status update' });
  }

  try {
    const leave = await Leave.findById(req.params.id);

    if (leave) {
      leave.status = status;
      const updatedLeave = await leave.save();
      res.json(updatedLeave);
    } else {
      res.status(404); // Not Found
      throw new Error('Leave application not found');
    }
  } catch (error) {
    res.status(res.statusCode || 500).json({ message: error.message });
  }
};


module.exports = {
  applyForLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus, // <-- ADD THIS
};