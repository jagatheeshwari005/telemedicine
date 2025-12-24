import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-primary">TeleHeath Rural</Link>
                <div className="flex items-center space-x-4">
                    {user ? (
                        <>
                            <span className="text-gray-700 font-medium hidden md:block">Welcome, {user.name} ({user.role})</span>
                            <button onClick={() => navigate(`/${user.role}-dashboard`)} className="btn btn-ghost text-sm">Dashboard</button>
                            <button
                                onClick={logout}
                                className="flex items-center space-x-1 text-red-600 hover:text-red-800 transition"
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-primary font-medium">Login</Link>
                            <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
