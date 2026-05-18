const express = require('express');
const {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply protection middleware to all employee routes
router.use(protect);

router.route('/')
  .get(getAllEmployees)
  .post(addEmployee);

router.get('/search', searchEmployees);

router.route('/:id')
  .put(updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
