import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LanguageSelection from './pages/LanguageSelection';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PharmacyDashboard from './pages/PharmacyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
        <Routes>
          <Route path="/" element={<LanguageSelection />} />
          <Route path="/landing" element={<><Navbar /><Landing /></>} />
          <Route path="/login" element={<><Navbar /><Login /></>} />
          <Route path="/register" element={<><Navbar /><Register /></>} />

          {/* Patient Routes */}
          <Route element={<><Navbar /><ProtectedRoute allowedRoles={['patient']} /></>}>
            <Route path="/patient-dashboard" element={<PatientDashboard />} />
          </Route>

          {/* Doctor Routes */}
          <Route element={<><Navbar /><ProtectedRoute allowedRoles={['doctor']} /></>}>
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          </Route>

          {/* Pharmacy Routes */}
          <Route element={<><Navbar /><ProtectedRoute allowedRoles={['pharmacy']} /></>}>
            <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<><Navbar /><ProtectedRoute allowedRoles={['admin']} /></>}>
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
};

export default App;
