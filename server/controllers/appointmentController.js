const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

exports.bookAppointment = async (req, res) => {
    const { doctorId, appointmentDate, appointmentTime, symptoms } = req.body;

    try {
        const patient = await Patient.findOne({ userId: req.user.id });
        if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

        const newAppointment = new Appointment({
            patientId: patient._id,
            doctorId, // Assuming doctorId passed from frontend is the Doctor Model ID, not User ID. 
            // NOTE: Frontend currently might be passing UserID or DoctorID. 
            // Frontend Select: value={d.id}. Since I used SQL numeric IDs before, existing logic might be tricky.
            // But since we are fresh, MongoDB ObjectIds are unique strings.
            date: appointmentDate,
            time: appointmentTime,
            symptoms
        });

        await newAppointment.save();
        res.status(201).json({ message: 'Appointment booked successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getAppointments = async (req, res) => {
    const { role, id } = req.user;
    try {
        let appointments = [];

        if (role === 'patient') {
            const patient = await Patient.findOne({ userId: id });
            if (!patient) return res.json([]);

            appointments = await Appointment.find({ patientId: patient._id })
                .populate({
                    path: 'doctorId',
                    populate: { path: 'userId', select: 'name' }
                })
                .sort({ date: -1, time: 1 });

            // Format for frontend
            return res.json(appointments.map(a => ({
                id: a._id,
                doctor_name: a.doctorId && a.doctorId.userId ? a.doctorId.userId.name : 'Unknown Doctor',
                specialization: a.doctorId ? a.doctorId.specialization : '',
                appointment_date: a.date,
                appointment_time: a.time,
                status: a.status,
                symptoms: a.symptoms
            })));

        } else if (role === 'doctor') {
            const doctor = await Doctor.findOne({ userId: id });
            if (!doctor) return res.json([]);

            appointments = await Appointment.find({ doctorId: doctor._id })
                .populate({
                    path: 'patientId',
                    populate: { path: 'userId', select: 'name' }
                })
                .sort({ date: 1, time: 1 });

            return res.json(appointments.map(a => ({
                id: a._id,
                patient_name: a.patientId && a.patientId.userId ? a.patientId.userId.name : 'Unknown Patient',
                age: a.patientId ? a.patientId.age : '',
                gender: a.patientId ? a.patientId.gender : '',
                appointment_date: a.date,
                appointment_time: a.time,
                status: a.status,
                symptoms: a.symptoms
            })));
        } else {
            return res.status(403).json({ message: 'Unauthorized' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status });
        res.json({ message: 'Status updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.startConsultation = async (req, res) => {
    res.json({ link: `https://meet.jit.si/TelemedicineConsultation-${req.params.id}` });
};

// NEW: Helper to get Doctors list for booking
exports.getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find().populate('userId', 'name');
        res.json(doctors.map(d => ({
            id: d._id,
            name: d.userId ? d.userId.name : 'Unknown',
            specialization: d.specialization
        })));
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
}
