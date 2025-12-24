const express = require('express');
const router = express.Router();
const pharmacyController = require('../controllers/pharmacyController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.post('/medicines', verifyToken, verifyRole(['pharmacy']), pharmacyController.addMedicine);
router.get('/medicines', verifyToken, pharmacyController.getInventory); // Public for logged in users
router.put('/medicines/:id', verifyToken, verifyRole(['pharmacy']), pharmacyController.updateStock);

module.exports = router;
