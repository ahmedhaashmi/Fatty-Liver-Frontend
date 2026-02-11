
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
