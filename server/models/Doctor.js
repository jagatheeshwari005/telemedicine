const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: String },
    experience_years: { type: Number },
    consultation_fee: { type: Number },
    available_days: { type: String }, // e.g. "Mon,Tue"
});

module.exports = mongoose.model('Doctor', DoctorSchema);
