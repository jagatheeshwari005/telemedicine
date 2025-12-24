const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.get('/stats', verifyToken, verifyRole(['admin']), adminController.getStats);
router.get('/users', verifyToken, verifyRole(['admin']), adminController.getUsers);

module.exports = router;
