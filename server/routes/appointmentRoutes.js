const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.post('/book', verifyToken, verifyRole(['patient']), appointmentController.bookAppointment);
router.get('/', verifyToken, appointmentController.getAppointments);
router.get('/doctors', verifyToken, appointmentController.getDoctors); // New Route
router.put('/:id/status', verifyToken, verifyRole(['doctor']), appointmentController.updateStatus);
router.get('/:id/consultation', verifyToken, appointmentController.startConsultation);

module.exports = router;
