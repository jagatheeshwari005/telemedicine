import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Video, CheckCircle, XCircle } from 'lucide-react';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await api.get('/appointments');
            setAppointments(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/appointments/${id}/status`, { status });
            fetchAppointments();
        } catch (err) {
            console.error(err);
        }
    };

    const startConsultation = async (id) => {
        try {
            const res = await api.get(`/appointments/${id}/consultation`);
            window.open(res.data.link, '_blank');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">Doctor Dashboard</h1>
            <div className="grid gap-6">
                {appointments.map(appt => (
                    <div key={appt.id} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-primary flex flex-col md:flex-row justify-between items-start md:items-center">
                        <div className="mb-4 md:mb-0">
                            <h3 className="font-bold text-lg">{appt.patient_name} <span className="text-sm font-normal text-gray-500">({appt.age}y, {appt.gender})</span></h3>
                            <p className="text-sm text-gray-600">Date: {new Date(appt.appointment_date).toLocaleDateString()} at {appt.appointment_time}</p>
                            <p className="text-sm text-gray-700 mt-1">Symptoms: {appt.symptoms}</p>
                            <div className="mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 uppercase">{appt.status}</div>
                        </div>
                        <div className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:space-x-4">
                            {appt.status === 'pending' && (
                                <>
                                    <button onClick={() => updateStatus(appt.id, 'confirmed')} className="flex items-center space-x-1 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
                                        <CheckCircle size={16} /> <span>Accept</span>
                                    </button>
                                    <button onClick={() => updateStatus(appt.id, 'cancelled')} className="flex items-center space-x-1 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                                        <XCircle size={16} /> <span>Reject</span>
                                    </button>
                                </>
                            )}
                            {appt.status === 'confirmed' && (
                                <button onClick={() => startConsultation(appt.id)} className="flex items-center space-x-1 px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 animate-pulse">
                                    <Video size={16} /> <span>Start Call</span>
                                </button>
                            )}
                        </div>
                    </div>
                ))}
                {appointments.length === 0 && <p className="text-center text-gray-500">No appointments scheduled.</p>}
            </div>
        </div>
    );
};

export default DoctorDashboard;
