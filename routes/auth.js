// const express = require('express');
// const router = express.Router();
// const { register, login, deleteUser } = require('../controllers/authController');

// router.post('/register', register);
// router.post('/login', login);

// // FIXED: Remove :id since JWT determines user
// router.delete('/delete', deleteUser);

// module.exports = router;

const express = require('express');
const router = express.Router();
const { register, login, deleteUser } = require('../controllers/authController');

// Register and login routes
router.post('/register', register);
router.post('/login', login);

// DELETE user route — must match exactly
router.delete('/delete', deleteUser);

module.exports = router;
