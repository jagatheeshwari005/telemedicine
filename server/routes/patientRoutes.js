const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.post('/analyze-symptoms', verifyToken, verifyRole(['patient']), patientController.analyzeSymptoms);
router.get('/medicines/:disease', verifyToken, verifyRole(['patient']), patientController.getMedicinesByDisease);
router.get('/history', verifyToken, verifyRole(['patient']), patientController.getHistory);

module.exports = router;
