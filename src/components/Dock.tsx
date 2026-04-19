import React from 'react';
import { User, LayoutGrid, Terminal, BookOpen, Mail } from 'lucide-react';
import { useWindowContext, AppId } from '../context/WindowContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface DockIconProps {
  id: AppId;
  icon: React.ReactNode;
  label: string;
}

const DockIcon: React.FC<DockIconProps> = ({ id, icon, label }) => {
  const { windows, openWindow, minimizeWindow, bringToFront } = useWindowContext();
  const win = windows.find(w => w.id === id);
  const isOpen = win?.isOpen;
  const isMinimized = win?.isMinimized;
  const isActive = isOpen && !isMinimized && win.zIndex === Math.max(...windows.map(w => w.zIndex), 0);

  const handleClick = () => {
    if (!isOpen) {
      openWindow(id);
    } else if (isMinimized) {
      openWindow(id); // Reopens/unminimizes
    } else if (isActive) {
      minimizeWindow(id);
    } else {
      bringToFront(id);
    }
  };

  return (
    <div className="relative group flex items-center">
      <button
        onClick={handleClick}
        className={twMerge(
          'p-3 rounded-2xl transition-all duration-300 ease-in-out',
          'hover:bg-white/10 hover:scale-110 active:scale-95',
          isActive ? 'bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]' : 'bg-transparent'
        )}
        title={label}
      >
        <div className={twMerge(
          'text-slate-300 transition-colors',
          isActive && 'text-os-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]'
        )}>
          {icon}
        </div>
      </button>
      
      {/* Active Indicator */}
      {isOpen && (
        <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-1 h-1.5 rounded-r-full bg-white/50" />
      )}
      
      {/* Tooltip */}
      <div className="absolute left-full ml-4 px-2 py-1 bg-os-bar border border-white/10 rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
        {label}
      </div>
    </div>
  );
};

export const Dock: React.FC = () => {
  return (
    <div className="absolute left-2 top-1/2 -translate-y-1/2 z-50">
      <div className="flex flex-col gap-2 p-2 bg-os-bar/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
        <DockIcon id="profile" icon={<User size={24} strokeWidth={1.5} />} label="About Me" />
        <DockIcon id="projects" icon={<LayoutGrid size={24} strokeWidth={1.5} />} label="Mis Proyectos" />
        <DockIcon id="terminal" icon={<Terminal size={24} strokeWidth={1.5} />} label="Terminal" />
        <DockIcon id="docs" icon={<BookOpen size={24} strokeWidth={1.5} />} label="Documentation" />
        
        <div className="w-8 h-px bg-white/10 mx-auto my-1" />
        
        <DockIcon id="contact" icon={<Mail size={24} strokeWidth={1.5} />} label="Contact" />
      </div>
    </div>
  );
};
