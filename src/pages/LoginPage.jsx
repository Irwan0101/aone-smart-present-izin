import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient'; 
import { GraduationCap } from 'lucide-react';
import logo from '../assets/favicon.svg'; // Pastikan path ini benar
export default function LoginPage({ onLoginSuccess }) {
  const [nis, setNis] = useState('');
  const [password, setPassword] = useState(''); // Tetap kita simpan state-nya untuk UI
  const [loading, setLoading] = useState(false);

const handleProcessLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('nis', nis)
        .single();

      if (error) {
        // Tampilkan error spesifik dari Supabase di console
        console.error("Detail Error Supabase:", error.message);
        alert('Error: ' + error.message); 
      } else if (!data) {
        alert('Data tidak ditemukan!');
      } else {
        onLoginSuccess(data);
      }
    } catch (err) {
      console.error("Koneksi gagal:", err);
      alert('Koneksi internet bermasalah atau URL Supabase salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center p-8 pt-20 w-full"
    >
      {/* Icon Logo */}
      <div className=" rounded-3xl flex items-center justify-center mb-6 shadow-xl ">
        <img 
        src={logo} 
        alt="Foto Santri" 
        className="w-24 h-24 " 
      />
      </div>
      
      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Masuk Santri</h2>
      <p className="text-slate-400 text-[10px] mb-8 font-black uppercase tracking-[0.2em]">AONE Smart Present V1</p>
      
      <form onSubmit={handleProcessLogin} className="w-full space-y-4">
        {/* Input NIS */}
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Masukkan NIS" 
            className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-700"
            value={nis}
            onChange={(e) => setNis(e.target.value)}
            required
          />
        </div>
        
        {/* Input Password (diisi NIS oleh user) */}
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="password" 
            placeholder="Password (NIS Anda)" 
            className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-indigo-100 active:scale-95 transition-all flex items-center justify-center gap-3 tracking-wide"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : "MASUK SEKARANG"}
        </button>
      </form>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest italic">AONE Smart Present v1.0</p>
      </div>
    </motion.div>
  );
}

// Tambahkan import GraduationCap jika belum ada di file ini
