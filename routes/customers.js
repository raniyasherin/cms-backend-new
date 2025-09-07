// const express = require('express');
// const router = express.Router();
// const { getAllCustomers, addCustomer, deleteCustomer } = require('../controllers/customerController');
// const authenticateToken = require('./auth'); // JWT middleware

// // Get all customers — protected
// router.get('/', authenticateToken, getAllCustomers);

// // Add a new customer — protected
// router.post('/', authenticateToken, addCustomer);

// // Delete a customer by id — protected
// router.delete('/:id', authenticateToken, deleteCustomer);

// module.exports = router;
const express = require('express');
const router = express.Router();
const {
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

// Customer routes
router.post('/add', addCustomer);
router.get('/', getCustomers);
router.put('/:id', updateCustomer);
router.delete('/:id', deleteCustomer);

module.exports = router;
