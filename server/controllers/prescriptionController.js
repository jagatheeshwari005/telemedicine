const Prescription = require('../models/Prescription');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const Medicine = require('../models/Medicine');

exports.createPrescription = async (req, res) => {
    const { patientId, appointmentId, medicines, notes } = req.body;
    const userId = req.user.id; // Logged in Doctor's User ID

    try {
        const doctor = await Doctor.findOne({ userId });
        if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });

        // Validate patient exists (patientId passed from frontend is likely the Patient Model ID)
        const patient = await Patient.findById(patientId);
        if (!patient) return res.status(404).json({ message: 'Patient not found' });

        const newPrescription = new Prescription({
            doctorId: doctor._id,
            patientId: patientId, // Using the Patient Model ID
            appointmentId,
            medicines,
            notes
        });

        await newPrescription.save();
        res.status(201).json({ message: 'Prescription created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getPatientPrescriptions = async (req, res) => {
    const { patientId } = req.params; // Expecting Patient Model ID or 'me'

    try {
        let targetPatientId = patientId;

        // If patient requests their own
        if (req.user.role === 'patient') {
            const p = await Patient.findOne({ userId: req.user.id });
            targetPatientId = p._id;
        }

        const prescriptions = await Prescription.find({ patientId: targetPatientId })
            .populate({
                path: 'doctorId',
                populate: { path: 'userId', select: 'name specialization' }
            })
            .sort({ createdAt: -1 });

        // Enrich with inventory status
        const enriched = await Promise.all(prescriptions.map(async (rx) => {
            const medsWithStatus = await Promise.all(rx.medicines.map(async (m) => {
                const stockItem = await Medicine.findOne({
                    name: { $regex: m.name, $options: 'i' },
                    stock: { $gt: 0 }
                });
                return {
                    ...m.toObject(),
                    status: stockItem ? 'Available' : 'Out of Stock',
                    price: stockItem ? stockItem.price : null
                };
            }));

            return {
                ...rx.toObject(),
                medicines: medsWithStatus,
                doctorName: rx.doctorId?.userId?.name,
                doctorSpec: rx.doctorId?.specialization
            };
        }));

        res.json(enriched);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};
