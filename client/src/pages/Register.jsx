import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'patient',
        age: '', gender: '', address: '', // Patient
        specialization: '', experience_years: '', consultation_fee: '', // Doctor
        pharmacy_name: '', contact_number: '' // Pharmacy
    });
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const extraData = {};
            if (formData.role === 'patient') {
                extraData.age = formData.age;
                extraData.gender = formData.gender;
                extraData.address = formData.address;
            } else if (formData.role === 'doctor') {
                extraData.specialization = formData.specialization;
                extraData.experience_years = formData.experience_years;
                extraData.consultation_fee = formData.consultation_fee;
            } else if (formData.role === 'pharmacy') {
                extraData.pharmacy_name = formData.pharmacy_name;
                extraData.address = formData.address;
                extraData.contact_number = formData.contact_number;
            }

            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                extraData
            });
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create Account</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">I am a...</label>
                        <select name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none">
                            <option value="patient">Patient</option>
                            <option value="doctor">Doctor</option>
                            <option value="pharmacy">Pharmacy</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <input placeholder="Full Name" name="name" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                        <input placeholder="Email" type="email" name="email" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                    </div>
                    <input placeholder="Password" type="password" name="password" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />

                    {/* Dynamic Fields */}
                    {formData.role === 'patient' && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Age" type="number" name="age" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                                <select name="gender" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>
                            <textarea placeholder="Address" name="address" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                        </>
                    )}

                    {formData.role === 'doctor' && (
                        <>
                            <input placeholder="Specialization" name="specialization" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Experience (Yrs)" type="number" name="experience_years" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                                <input placeholder="Fee (₹)" type="number" name="consultation_fee" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                            </div>
                        </>
                    )}

                    {formData.role === 'pharmacy' && (
                        <>
                            <input placeholder="Pharmacy Name" name="pharmacy_name" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                            <input placeholder="Contact Number" name="contact_number" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                            <textarea placeholder="Address" name="address" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" required />
                        </>
                    )}

                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-secondary transition">Register</button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
