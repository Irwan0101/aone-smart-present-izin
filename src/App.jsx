import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BottomSheet from './components/BootomSheet';
import { Toaster } from 'react-hot-toast';


export default function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null); // Simpan data user, bukan cuma boolean
  const [showForm, setShowForm] = useState(false);
const [refreshTrigger, setRefreshTrigger] = useState(0);
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
    // Opsional: ambil session dari localStorage jika ingin auto-login
    const savedUser = localStorage.getItem('santri_session');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('santri_session', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('santri_session');
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex justify-center">
      <AnimatePresence>
        {loading && <SplashScreen key="splash" />}
      </AnimatePresence>
      <Toaster position="top-center" reverseOrder={false} toastOptions={{
    success: {
      style: { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' },
    },
    error: {
      style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' },
    },
  }}/>
      {!loading && (
        <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden flex flex-col">
          
          {/* LOGIC ROUTING - SINKRONKAN DISINI */}
          {!user ? (
            <LoginPage onLoginSuccess={handleLoginSuccess} /> 
          ) : (
            
            <DashboardPage 
              user={user} // Kirim data santri ke dashboard
              onLogout={handleLogout} 
              refreshTrigger={refreshTrigger}
              onOpenForm={() => setShowForm(true)} 
            />
          )}

          <AnimatePresence>
            {showForm && (
              <BottomSheet 
              onClose={() => setShowForm(false) } 
              user={user}
              />
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}