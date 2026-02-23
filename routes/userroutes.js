const express = require('express');
const controller = require('../controllers/userController');

const router = express.Router();

router.post('/', controller.addstudent);
router.post('/add', controller.addingvalue);


module.exports = router;