const Medicine = require('../models/Medicine');
const Pharmacy = require('../models/Pharmacy');

exports.addMedicine = async (req, res) => {
    const { name, description, price, stock } = req.body;
    const pharmacyUserId = req.user.id;

    try {
        const pharmacy = await Pharmacy.findOne({ userId: pharmacyUserId });
        if (!pharmacy) return res.status(404).json({ message: 'Pharmacy profile not found' });

        await Medicine.create({
            pharmacyId: pharmacy._id,
            name,
            description,
            price,
            stock
        });

        res.status(201).json({ message: 'Medicine added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getInventory = async (req, res) => {
    const { role, id } = req.user;

    try {
        if (role === 'pharmacy') {
            const pharmacy = await Pharmacy.findOne({ userId: id });
            if (!pharmacy) return res.json([]);

            const medicines = await Medicine.find({ pharmacyId: pharmacy._id });
            res.json(medicines.map(m => ({
                id: m._id,
                name: m.name,
                description: m.description,
                price: m.price,
                stock: m.stock
            })));
        } else {
            const medicines = await Medicine.find({ stock: { $gt: 0 } }).populate('pharmacyId');
            res.json(medicines.map(m => ({
                id: m._id,
                name: m.name,
                description: m.description,
                price: m.price,
                stock: m.stock,
                pharmacy_name: m.pharmacyId ? m.pharmacyId.pharmacy_name : 'Unknown Pharmacy'
            })));
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateStock = async (req, res) => {
    const { id } = req.params;
    const { stock } = req.body;
    try {
        const pharmacy = await Pharmacy.findOne({ userId: req.user.id });
        if (!pharmacy) return res.status(403).json({ message: 'Unauthorized' });

        const medicine = await Medicine.findOne({ _id: id, pharmacyId: pharmacy._id });
        if (!medicine) return res.status(404).json({ message: 'Medicine not found or unauthorized' });

        medicine.stock = stock;
        await medicine.save();
        res.json({ message: 'Stock updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};
