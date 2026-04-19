import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Wifi, BatteryMedium, Search } from 'lucide-react';

export const TopBar: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-6 w-full bg-os-bar/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 text-xs font-medium text-slate-200 z-50 absolute top-0 select-none">
      <div className="flex items-center space-x-4">
        <span className="font-bold text-white tracking-wide">KernelOS</span>
        <span className="hover:text-white cursor-pointer transition-colors">File</span>
        <span className="hover:text-white cursor-pointer transition-colors">Edit</span>
        <span className="hover:text-white cursor-pointer transition-colors">View</span>
        <span className="hover:text-white cursor-pointer transition-colors">Help</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <Search size={14} className="hover:text-white cursor-pointer transition-colors" />
        <Wifi size={14} className="hover:text-white cursor-pointer transition-colors" />
        <BatteryMedium size={14} className="hover:text-white cursor-pointer transition-colors" />
        <span className="tabular-nums">{format(time, 'EEE MMM d  HH:mm')}</span>
      </div>
    </div>
  );
};
