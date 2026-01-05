import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Calendar, Activity, Pill, Clock, Search, AlertTriangle } from 'lucide-react';

const PatientDashboard = () => {
    const [activeTab, setActiveTab] = useState('symptoms');
    const [lastDisease, setLastDisease] = useState(localStorage.getItem('lastDetectedDisease') || '');

    const handleDiseaseDetected = (disease) => {
        setLastDisease(disease);
        localStorage.setItem('lastDetectedDisease', disease);
    };

    return (
        <div className="container mx-auto p-4 pb-20 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Patient Dashboard</h1>

            {/* Tab Navigation */}
            <div className="flex overflow-x-auto space-x-2 mb-8 pb-2 border-b">
                <TabButton active={activeTab === 'symptoms'} onClick={() => setActiveTab('symptoms')} icon={<Activity size={18} />} label="Symptoms Analysis" />
                <TabButton active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')} icon={<Calendar size={18} />} label="Appointments" />
                <TabButton active={activeTab === 'medicines'} onClick={() => setActiveTab('medicines')} icon={<Pill size={18} />} label="Disease-Based Medicines" />
                <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<Clock size={18} />} label="Medical History" />
            </div>

            <div className="min-h-[50vh] transition-all duration-300">
                {activeTab === 'symptoms' && <SymptomChecker onAnalyze={handleDiseaseDetected} />}
                {activeTab === 'appointments' && <AppointmentManager />}
                {activeTab === 'medicines' && <MedicinesView disease={lastDisease} />}
                {activeTab === 'profile' && <HistoryView />}
            </div>
        </div>
    );
};

const TabButton = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-2 px-6 py-3 rounded-full whitespace-nowrap transition-all duration-200 ${active ? 'bg-primary text-white shadow-lg transform scale-105' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
    >
        {icon} <span className="font-medium">{label}</span>
    </button>
);

// --- 1. AI SYMPTOM CHECKER ---
const SymptomChecker = ({ onAnalyze }) => {
    const [symptoms, setSymptoms] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkSymptoms = async () => {
        if (!symptoms) return;
        setLoading(true);
        try {
            const res = await api.post('/patient/analyze-symptoms', { symptoms });
            setResult(res.data);
            onAnalyze(res.data.disease);
        } catch (err) {
            console.error(err);
            alert("Analysis failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-3xl mx-auto border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center"><Activity className="mr-2 text-primary" /> AI Symptom Analysis</h2>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Describe your symptoms</label>
                <textarea
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition h-32 resize-none"
                    placeholder="e.g., I have a severe headache and nausea..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                ></textarea>
            </div>

            <button
                onClick={checkSymptoms}
                disabled={loading}
                className="w-full bg-primary text-white py-3 rounded-xl font-bold text-lg hover:bg-secondary transition disabled:opacity-50 flex justify-center items-center"
            >
                {loading ? 'Analyzing...' : 'Analyze Symptoms'}
            </button>

            {result && (
                <div className="mt-8 animate-fade-in-up">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl mb-6">
                        <h3 className="text-xl font-bold text-blue-900 mb-2">{result.disease}</h3>
                        <p className="text-blue-800">{result.description}</p>
                        <div className="mt-4 flex items-center text-sm font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full w-fit">
                            Recommended Specialist: {result.specialization}
                        </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 p-6 rounded-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><Activity size={100} /></div>
                        <h4 className="font-bold text-green-800 mb-3 text-lg">Self-Care Advice</h4>
                        <ul className="space-y-2 z-10 relative">
                            {result.care.map((tip, i) => (
                                <li key={i} className="flex items-start text-green-900"><span className="mr-2">•</span> {tip}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-6 flex items-start p-4 bg-yellow-50 text-yellow-800 rounded-xl border border-yellow-200">
                        <AlertTriangle className="mr-3 flex-shrink-0" size={24} />
                        <p className="text-sm font-medium">{result.disclaimer}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- 2. APPOINTMENTS (Existing Logic Refined) ---
const AppointmentManager = () => {
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [form, setForm] = useState({ doctorId: '', date: '', time: '', symptoms: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [apptRes, docRes] = await Promise.all([
                api.get('/appointments'),
                api.get('/appointments/doctors')
            ]);
            setAppointments(apptRes.data);
            setDoctors(docRes.data);
        } catch (e) { console.error(e); }
    };

    const book = async (e) => {
        e.preventDefault();
        try {
            await api.post('/appointments/book', {
                doctorId: form.doctorId,
                appointmentDate: form.date,
                appointmentTime: form.time,
                symptoms: form.symptoms
            });
            alert('Booked!');
            setForm({ doctorId: '', date: '', time: '', symptoms: '' });
            fetchData();
        } catch (e) { alert('Failed'); }
    };

    return (
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg h-fit">
                <h3 className="text-xl font-bold mb-4">Book a Doctor</h3>
                <form onSubmit={book} className="space-y-4">
                    <select className="w-full p-3 border rounded-xl bg-gray-50" value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })}>
                        <option value="">Select Specialist</option>
                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                    </select>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="date" className="p-3 border rounded-xl" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
                        <input type="time" className="p-3 border rounded-xl" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} required />
                    </div>
                    <textarea placeholder="Brief Symptoms" className="w-full p-3 border rounded-xl" value={form.symptoms} onChange={e => setForm({ ...form, symptoms: e.target.value })} />
                    <button className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-secondary">Book Appointment</button>
                </form>
            </div>
            <div className="space-y-4">
                {appointments.map(a => (
                    <div key={a.id} className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-primary">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-lg">{a.doctor_name}</h4>
                                <p className="text-gray-500 text-sm">{a.specialization}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${a.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{a.status}</span>
                        </div>
                        <div className="mt-3 text-sm text-gray-600">
                            <p>📅 {a.appointment_date} at {a.appointment_time}</p>
                            <p>📝 {a.symptoms}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- 3. MEDICINES TAB ---
const MedicinesView = ({ disease }) => {
    const [medicines, setMedicines] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (disease || true) fetchMedicines(); // Always fetch prescriptions even if no disease
    }, [disease]);

    const fetchMedicines = async () => {
        setLoading(true);
        try {
            const [aiRes, rxRes] = await Promise.all([
                api.get(`/patient/medicines/${disease}`),
                api.get('/prescriptions/me')
            ]);
            // Merge logic or keep separate? 
            // The prompt says "Display prescriptions in Medicines tab".
            // So I will combine them or show two sections.
            setMedicines(aiRes.data);
            setPrescriptions(rxRes.data);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };


    return (
        <div>
            {loading ? <p>Loading...</p> : (
                <div className="space-y-8">
                    {/* Doctor Prescriptions Section */}
                    {prescriptions.length > 0 && (
                        <div>
                            <h3 className="text-xl font-bold mb-4 flex items-center"><Pill className="mr-2 text-green-600" /> Doctor Prescribed Medicines</h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {prescriptions.flatMap(rx => rx.medicines.map((med, idx) => (
                                    <div key={`${rx._id}-${idx}`} className="bg-green-50 p-6 rounded-xl shadow border border-green-200">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-bold text-green-700 bg-green-200 px-2 py-1 rounded">PRESCRIBED</span>
                                            <span className={`px-2 py-1 text-xs rounded font-bold ${med.status === 'Available' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>{med.status}</span>
                                        </div>
                                        <h4 className="text-lg font-bold text-gray-800">{med.name}</h4>
                                        <p className="text-sm text-gray-600 mb-2">{med.dosage} for {med.duration}</p>
                                        <p className="text-xs text-gray-500 italic">By {rx.doctorName}</p>
                                    </div>
                                )))}
                            </div>
                        </div>
                    )}

                    {/* AI Recommendations Section */}
                    {medicines.length > 0 && (
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-gray-700">AI Recommendations</h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {medicines.map((med, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl transition">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="bg-blue-100 p-3 rounded-full"><Pill className="text-primary" /></div>
                                            <span className={`px-2 py-1 text-xs rounded font-bold ${med.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{med.status}</span>
                                        </div>
                                        <h4 className="text-xl font-bold text-gray-800 mb-2">{med.name}</h4>
                                        <p className="text-sm text-gray-500 mb-4">{med.usage}</p>

                                        {med.price && (
                                            <p className="text-primary font-bold mb-2">₹{med.price}</p>
                                        )}

                                        <div className="bg-gray-50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-500 uppercase font-bold">Dosage</p>
                                            <p className="text-gray-800 font-medium">{med.dosage}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// --- 4. HISTORY TAB ---
const HistoryView = () => {
    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        api.get('/patient/history').then(res => setHistory(res.data)).catch(console.error);
    }, []);

    const filtered = history.filter(h => h.patientName.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Medical History</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                        className="pl-10 pr-4 py-2 border rounded-full focus:ring-2 focus:ring-primary outline-none"
                        placeholder="Search Patient Name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-600 text-sm uppercase">
                            <th className="p-4 rounded-tl-xl">Date</th>
                            <th className="p-4">Condition</th>
                            <th className="p-4">Patient</th>
                            <th className="p-4 rounded-tr-xl">Prescribed Medicines</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filtered.length === 0 ? <tr><td colSpan="4" className="p-8 text-center text-gray-500">No records found.</td></tr> :
                            filtered.map((h, i) => (
                                <tr key={i} className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-medium text-gray-700">{h.date}</td>
                                    <td className="p-4">
                                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{h.disease}</span>
                                    </td>
                                    <td className="p-4 text-gray-600">{h.patientName}</td>
                                    <td className="p-4 text-sm text-gray-500">
                                        {h.medicines.map(m => m.name).join(', ')}
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PatientDashboard;
