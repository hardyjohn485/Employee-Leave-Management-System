const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers, // <-- IMPORT
  deleteUser,  // <-- IMPORT
} = require('../controllers/adminController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/stats').get(protect, admin, getDashboardStats);

// ADD THE NEW USER ROUTES
router.route('/users').get(protect, admin, getAllUsers);
router.route('/users/:id').delete(protect, admin, deleteUser);

module.exports = router;