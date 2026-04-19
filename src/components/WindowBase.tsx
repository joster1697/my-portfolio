import React, { ReactNode } from 'react';
import { Rnd } from 'react-rnd';
import { X, Minus, Square } from 'lucide-react';
import { useWindowContext, AppId } from '../context/WindowContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface WindowBaseProps {
  id: AppId;
  children: ReactNode;
  defaultWidth?: number;
  defaultHeight?: number;
  defaultX?: number;
  defaultY?: number;
  minWidth?: number;
  minHeight?: number;
  className?: string;
  titleBarClassName?: string;
}

export const WindowBase: React.FC<WindowBaseProps> = ({
  id,
  children,
  defaultWidth = 600,
  defaultHeight = 400,
  defaultX = 100,
  defaultY = 100,
  minWidth = 300,
  minHeight = 200,
  className,
  titleBarClassName,
}) => {
  const { windows, closeWindow, minimizeWindow, maximizeWindow, bringToFront } = useWindowContext();
  const win = windows.find(w => w.id === id);

  if (!win || !win.isOpen || win.isMinimized) {
    return null;
  }

  return (
    <Rnd
      default={{
        x: defaultX,
        y: defaultY,
        width: defaultWidth,
        height: defaultHeight,
      }}
      size={win.isMaximized ? { width: '100%', height: 'calc(100% - 24px)' } : undefined}
      position={win.isMaximized ? { x: 0, y: 24 } : undefined}
      disableDragging={win.isMaximized}
      enableResizing={!win.isMaximized}
      minWidth={minWidth}
      minHeight={minHeight}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      onMouseDown={() => bringToFront(id)}
      style={{ zIndex: win.zIndex }}
      className={twMerge('absolute rounded-lg overflow-hidden shadow-2xl flex flex-col', className)}
    >
      {/* Title Bar */}
      <div
        className={twMerge(
          'window-drag-handle h-8 bg-os-bar flex items-center justify-between px-3 cursor-grab active:cursor-grabbing border-b border-white/10 select-none',
          titleBarClassName
        )}
        onDoubleClick={() => maximizeWindow(id)}
      >
        <span className="text-sm font-medium text-slate-300">{win.title}</span>
        
        {/* Window Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
            className="p-1 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); maximizeWindow(id); }}
            className="p-1 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <Square size={12} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
            className="p-1 hover:bg-red-500 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-os-dark overflow-auto relative">
        {children}
      </div>
    </Rnd>
  );
};
