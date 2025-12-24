const mongoose = require('mongoose');

const PharmacySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    pharmacy_name: { type: String },
    address: { type: String },
    contact_number: { type: String },
});

module.exports = mongoose.model('Pharmacy', PharmacySchema);
