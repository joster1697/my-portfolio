import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CardState, useWorkspace } from '../context/WorkspaceContext';

interface FloatingCardProps {
  card: CardState;
  children: React.ReactNode;
}

export const FloatingCard: React.FC<FloatingCardProps> = ({ card, children }) => {
  const { closeCard, highlightCard, updateCardRect } = useWorkspace();
  const cardRef = React.useRef<HTMLDivElement>(null);

  const measureAndReport = () => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    updateCardRect(card.id, {
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
    });
  };

  React.useEffect(() => {
    measureAndReport();
    const timer = setTimeout(measureAndReport, 600); // Re-measure after spring animations settle
    return () => {
      clearTimeout(timer);
      updateCardRect(card.id, null);
    };
  }, [card.isOpen, card.position.x, card.position.y]);

  if (!card.isOpen) return null;

  return (
    <motion.div
      ref={cardRef}
      drag
      dragMomentum={false}
      dragElastic={0.05}
      onDrag={measureAndReport}
      onDragEnd={measureAndReport}
      onDragStart={() => highlightCard(card.id)}
      onPointerDown={() => highlightCard(card.id)}
      className={`absolute select-none pointer-events-auto flex flex-col rounded-2xl border 
        ${card.isHighlighted 
          ? 'border-cyan-400/60 shadow-[0_0_25px_rgba(6,182,212,0.15)] bg-slate-900/80' 
          : 'border-slate-800 bg-slate-950/60'
        } backdrop-blur-md transition-shadow duration-300 overflow-hidden`}
      style={{
        width: card.size.width,
        height: card.size.height,
        zIndex: card.zIndex,
      }}
      animate={{
        // Smoothly animate spatial coordinates when altered by AURA or routes
        left: card.position.x,
        top: card.position.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 80,
        damping: 18,
      }}
    >
      {/* Header bar (Drag Handle) */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950/40 border-b border-slate-800/60 cursor-grab active:cursor-grabbing select-none">
        <div className="flex items-center space-x-2">
          {/* Subtle status dot */}
          <span className={`w-2.5 h-2.5 rounded-full ${card.isHighlighted ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`} />
          <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase font-mono">
            {card.title}
          </span>
        </div>

        {/* Window controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => closeCard(card.id)}
            className="p-1 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content wrapper */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-5 select-text pointer-events-auto">
        {children}
      </div>
    </motion.div>
  );
};
