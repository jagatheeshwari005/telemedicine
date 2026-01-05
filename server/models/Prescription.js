const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' }, // Optional link to appointment
    medicines: [{
        name: { type: String, required: true },
        dosage: String,
        duration: String,
        instructions: String
    }],
    notes: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prescription', PrescriptionSchema);
