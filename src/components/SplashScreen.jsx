import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const SplashScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[99] flex flex-col items-center justify-center bg-indigo-600 text-white"
  >
    <motion.div 
      animate={{ scale: [1, 1.1, 1] }} 
      transition={{ repeat: Infinity, duration: 2 }}
    >
      <GraduationCap size={80} />
    </motion.div>
    <h1 className="text-3xl font-black tracking-tighter mt-4 uppercase">AONE Izin Santri</h1>
    <p className="text-indigo-200 text-sm font-medium tracking-widest mt-2 animate-pulse">
      AONE SMART PRESENT
    </p>
  </motion.div>
);

export default SplashScreen;