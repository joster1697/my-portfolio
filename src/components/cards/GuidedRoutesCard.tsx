import React from 'react';
import { Compass, Zap, Code, BarChart3 } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export const GuidedRoutesCard: React.FC = () => {
  const { runGuidedRoute, activeRoute } = useWorkspace();

  const routes = [
    {
      id: 'express' as const,
      title: 'Ruta Express',
      description: 'Una visión rápida de mi perfil: experiencia laboral clave y stack de tecnologías principal.',
      icon: <Zap size={18} className="text-amber-400" />,
      color: 'hover:border-amber-400/40 hover:bg-amber-400/5'
    },
    {
      id: 'deep-dive' as const,
      title: 'Deep-Dive Técnico',
      description: 'Detalle técnico de mis habilidades y análisis profundo de la arquitectura de Kinari y MyLnker.',
      icon: <Code size={18} className="text-cyan-400" />,
      color: 'hover:border-cyan-400/40 hover:bg-cyan-400/5'
    },
    {
      id: 'roadmap' as const,
      title: 'Visión de Producto',
      description: 'Cómo abordo el liderazgo técnico, arquitectura empresarial y feed de actividades recientes.',
      icon: <BarChart3 size={18} className="text-emerald-400" />,
      color: 'hover:border-emerald-400/40 hover:bg-emerald-400/5'
    }
  ];

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center space-x-3 mb-2">
        <div className="p-2 rounded-lg bg-cyan-950/40 border border-cyan-800/40">
          <Compass className="text-cyan-400 animate-spin-slow" size={20} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-100">¿Qué te gustaría explorar hoy?</h2>
          <p className="text-xs text-slate-400">Selecciona un recorrido guiado por AURA</p>
        </div>
      </div>

      <div className="space-y-3">
        {routes.map((route) => {
          const isActive = activeRoute === route.id;
          return (
            <button
              key={route.id}
              onClick={() => runGuidedRoute(route.id)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-start space-x-3 ${route.color}
                ${isActive
                  ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                  : 'border-slate-800 bg-slate-900/30'
                }`}
            >
              <div className="mt-0.5">{route.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">{route.title}</span>
                  {isActive && <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-mono uppercase font-semibold">Activo</span>}
                </div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{route.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
