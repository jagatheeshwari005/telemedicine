const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
    pharmacyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pharmacy', required: true },
    name: { type: String, required: true },
    description: String,
    price: Number,
    stock: { type: Number, default: 0 },
});

module.exports = mongoose.model('Medicine', MedicineSchema);
