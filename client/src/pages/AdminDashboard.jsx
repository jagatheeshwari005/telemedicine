import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Users, UserPlus, Home, Calendar } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ patients: 0, doctors: 0, pharmacies: 0, appointments: 0 });

    useEffect(() => {
        api.get('/admin/stats').then(res => setStats(res.data)).catch(console.error);
    }, []);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid gap-6 md:grid-cols-4">
                <StatCard icon={<Users className="text-blue-500" />} title="Patients" value={stats.patients} />
                <StatCard icon={<UserPlus className="text-green-500" />} title="Doctors" value={stats.doctors} />
                <StatCard icon={<Home className="text-purple-500" />} title="Pharmacies" value={stats.pharmacies} />
                <StatCard icon={<Calendar className="text-orange-500" />} title="Appointments" value={stats.appointments} />
            </div>

            <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-bold mb-4">Platform Overview</h2>
                <p className="text-gray-600">Analytics charts and user management tables would go here.</p>
            </div>
        </div>
    );
};

const StatCard = ({ icon, title, value }) => (
    <div className="bg-white p-6 rounded-xl shadow border-l-4 border-primary flex items-center justify-between">
        <div>
            <p className="text-gray-500 text-sm font-medium uppercase">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div className="p-3 bg-gray-50 rounded-full">{icon}</div>
    </div>
);

export default AdminDashboard;
