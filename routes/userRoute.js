const express = require('express')
const router = express.Router();
const {createUser,getUser,Login,verifyToken} = require('../controllers/userController');


router.post('/signup', createUser);
router.get('/', getUser);
router.post('/login', Login); 
router.post('/verifytoken',verifyToken)


    
module.exports = router;