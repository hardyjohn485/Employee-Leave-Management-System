const express = require('express');
const router = express.Router();
const {
  applyForLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus
} = require('../controllers/leaveController');
const { protect, admin } = require('../middleware/authMiddleware');

router
  .route('/')
  .post(protect, applyForLeave)
  .get(protect, admin, getAllLeaves);

router.route('/my-leaves').get(protect, getMyLeaves);

// THIS IS THE ROUTE THAT MUST EXIST FOR YOUR BUTTONS TO WORK
router
  .route('/:id')
  .put(protect, admin, updateLeaveStatus);

module.exports = router;