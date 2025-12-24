const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Pharmacy = require('../models/Pharmacy');

exports.register = async (req, res) => {
    const { name, email, password, role, extraData } = req.body;

    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            name,
            email,
            password: hashedPassword,
            role
        });

        await user.save();

        if (role === 'patient') {
            await Patient.create({
                userId: user._id,
                age: extraData.age,
                gender: extraData.gender,
                address: extraData.address
            });
        } else if (role === 'doctor') {
            await Doctor.create({
                userId: user._id,
                specialization: extraData.specialization,
                experience_years: extraData.experience_years,
                consultation_fee: extraData.consultation_fee,
                available_days: extraData.available_days || 'Mon,Tue,Wed'
            });
        } else if (role === 'pharmacy') {
            await Pharmacy.create({
                userId: user._id,
                pharmacy_name: extraData.pharmacy_name,
                address: extraData.address,
                contact_number: extraData.contact_number
            });
        }

        res.status(201).json({ message: 'User registered successfully' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        // Fetch Role Specific ID
        let roleId = null;
        let extraInfo = {};

        if (user.role === 'patient') {
            const patient = await Patient.findOne({ userId: user._id });
            if (patient) roleId = patient._id;
        } else if (user.role === 'doctor') {
            const doctor = await Doctor.findOne({ userId: user._id });
            if (doctor) roleId = doctor._id;
        } else if (user.role === 'pharmacy') {
            const pharmacy = await Pharmacy.findOne({ userId: user._id });
            if (pharmacy) roleId = pharmacy._id;
        }

        res.json({ token, user: { id: user._id, name: user.name, role: user.role, roleId } });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
