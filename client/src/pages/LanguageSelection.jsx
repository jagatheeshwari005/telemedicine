import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';

const LanguageSelection = () => {
    const navigate = useNavigate();

    const selectLanguage = (lang) => {
        localStorage.setItem('language', lang);
        navigate('/landing');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-blue-900 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-blue-100 rounded-full">
                        <Globe size={48} className="text-primary" />
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome</h1>
                <p className="text-gray-500 mb-8">Please select your preferred language</p>

                <div className="space-y-4">
                    <LangButton onClick={() => selectLanguage('en')} label="English" sub="English" />
                    <LangButton onClick={() => selectLanguage('hi')} label="हिंदी" sub="Hindi" />
                    <LangButton onClick={() => selectLanguage('pa')} label="ਪੰਜਾਬੀ" sub="Punjabi" />
                </div>
            </div>
        </div>
    );
};

const LangButton = ({ onClick, label, sub }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 border rounded-xl hover:border-primary hover:bg-blue-50 transition-all group"
    >
        <span className="text-lg font-bold text-gray-800 group-hover:text-primary">{label}</span>
        <span className="text-sm text-gray-500">{sub}</span>
    </button>
);

export default LanguageSelection;
