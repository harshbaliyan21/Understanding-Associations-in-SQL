const express = require('express');
const usercontroller = require('../controller/usercontroller');
const router = express.Router();

router.post('/add',usercontroller.addentries);
router.get('/get',usercontroller.getentries);
router.post('/badd',usercontroller.addbusentries);
router.get('/bget',usercontroller.getbusentries);


 
 
module.exports = router;
