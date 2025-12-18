const express = require('express');
const router = express.Router();
// ADD loginUser to the import
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser); // <-- ADD THIS LINE

module.exports = router;