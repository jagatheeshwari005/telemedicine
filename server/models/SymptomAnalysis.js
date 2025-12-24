const mongoose = require('mongoose');

const SymptomAnalysisSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    symptoms: { type: String, required: true },
    detectedDisease: { type: String },
    specialization: { type: String },
    analysisDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SymptomAnalysis', SymptomAnalysisSchema);
