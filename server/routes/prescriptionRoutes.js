const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.post('/', verifyToken, verifyRole(['doctor']), prescriptionController.createPrescription);
router.get('/:patientId', verifyToken, prescriptionController.getPatientPrescriptions); // Patient can view own, Doctor can view specific

module.exports = router;
