const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/users', authController.getUsers);
router.get('/user/role/:role', authController.getUserByRole);
router.get('/user/did/:did', authController.getUserByDid);

module.exports = router;
