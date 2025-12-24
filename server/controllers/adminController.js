const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Pharmacy = require('../models/Pharmacy');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

exports.getStats = async (req, res) => {
    try {
        const patients = await Patient.countDocuments();
        const doctors = await Doctor.countDocuments();
        const pharmacies = await Pharmacy.countDocuments();
        const appointments = await Appointment.countDocuments();

        res.json({
            patients,
            doctors,
            pharmacies,
            appointments
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};
