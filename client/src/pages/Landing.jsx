import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, UserPlus, LogIn, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
            <header className="py-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center items-center mb-4"
                >
                    <HeartPulse size={48} className="text-primary mr-2" />
                    <h1 className="text-5xl font-extrabold text-gray-800 tracking-tight">TeleHealth Rural</h1>
                </motion.div>
                <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">Bridging the gap in healthcare access for rural communities. Quality care, anytime, anywhere.</p>

                <div className="mt-8 space-x-4">
                    <Link to="/register" className="bg-primary text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-secondary transition-transform transform hover:scale-105 inline-block">Get Started</Link>
                    <Link to="/login" className="bg-white text-primary px-8 py-3 rounded-full font-semibold shadow-md hover:bg-gray-100 transition-transform transform hover:scale-105 inline-block border border-gray-200">Login</Link>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Activity size={40} className="text-green-500" />}
                        title="Symptom Checker"
                        desc="Get preliminary health advice instantly using our intelligent system."
                    />
                    <FeatureCard
                        icon={<UserPlus size={40} className="text-blue-500" />}
                        title="Specialist Doctors"
                        desc="Connect with certified doctors for video/audio consultations."
                    />
                    <FeatureCard
                        icon={<LogIn size={40} className="text-purple-500" />}
                        title="Local Pharmacies"
                        desc="Find medicines at nearby pharmacies and check availability."
                    />
                </div>
            </main>

            <footer className="bg-gray-800 text-white py-6 text-center">
                <p>&copy; 2025 TeleHealth Rural. Academic Project.</p>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
    >
        <div className="mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600">{desc}</p>
    </motion.div>
);

export default Landing;
