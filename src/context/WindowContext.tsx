import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type AppId = 'terminal' | 'docs' | 'profile' | 'projects' | 'contact';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

interface WindowContextType {
  windows: WindowState[];
  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  maximizeWindow: (id: AppId) => void;
  bringToFront: (id: AppId) => void;
  getHighestZIndex: () => number;
}

const WindowContext = createContext<WindowContextType | undefined>(undefined);

const initialWindows: WindowState[] = [
  { id: 'terminal', title: 'Terminal', isOpen: true, isMinimized: false, isMaximized: false, zIndex: 2 },
  { id: 'docs', title: 'Tutorial: Sequelize CLI with TypeScript', isOpen: true, isMinimized: false, isMaximized: false, zIndex: 1 },
  { id: 'profile', title: 'About Me', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0 },
  { id: 'projects', title: 'Mis Proyectos', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0 },
  { id: 'contact', title: 'Contact', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0 },
];

export const WindowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<WindowState[]>(initialWindows);

  const getHighestZIndex = () => {
    return Math.max(...windows.map(w => w.zIndex), 0);
  };

  const bringToFront = (id: AppId) => {
    setWindows(prev => {
      const highest = Math.max(...prev.map(w => w.zIndex), 0);
      const targetWindow = prev.find(w => w.id === id);
      if (targetWindow && targetWindow.zIndex === highest && highest > 0) {
        return prev; // Already at front
      }
      return prev.map(w => w.id === id ? { ...w, zIndex: highest + 1 } : w);
    });
  };

  const openWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: true, isMinimized: false, zIndex: getHighestZIndex() + 1 };
      }
      return w;
    }));
  };

  const closeWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
  };

  const minimizeWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const maximizeWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
    bringToFront(id);
  };

  return (
    <WindowContext.Provider value={{
      windows, openWindow, closeWindow, minimizeWindow, maximizeWindow, bringToFront, getHighestZIndex
    }}>
      {children}
    </WindowContext.Provider>
  );
};

export const useWindowContext = () => {
  const context = useContext(WindowContext);
  if (context === undefined) {
    throw new Error('useWindowContext must be used within a WindowProvider');
  }
  return context;
};
