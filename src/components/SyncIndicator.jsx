import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const SyncIndicator = ({ isOnline }) => {
  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${isOnline ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
      {isOnline ? (
        <>
          <Wifi size={12} />
          Online
        </>
      ) : (
        <>
          <WifiOff size={12} />
          Offline
        </>
      )}
    </div>
  );
};

export default SyncIndicator;