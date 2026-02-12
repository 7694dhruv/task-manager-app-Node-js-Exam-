const express = require('express');
const router = express.Router();
const { register, login, logout, getLogin, getRegister } = require('../controllers/authController');

router.get('/register', getRegister);
router.post('/register', register);
router.get('/login', getLogin);
router.post('/login', login);
router.get('/logout', logout);

module.exports = router;
