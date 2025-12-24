const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    age: { type: Number },
    gender: { type: String },
    address: { type: String },
    medicalHistory: { type: String }, // keeping it simple as per original req, though user mentioned 'medicalRecords'
});

module.exports = mongoose.model('Patient', PatientSchema);
