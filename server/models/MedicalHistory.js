const mongoose = require('mongoose');

const MedicalHistorySchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    disease: { type: String, required: true },
    diagnosisDate: { type: Date, default: Date.now },
    treatment: { type: String },
    prescribedMedicines: [{
        name: String,
        dosage: String
    }]
});

module.exports = mongoose.model('MedicalHistory', MedicalHistorySchema);
