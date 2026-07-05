import React from 'react';
import { Database, RefreshCw, Cpu, Sparkles } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export const MyLnkerCard: React.FC = () => {
  const { askAura } = useWorkspace();

  return (
    <div className="flex flex-col space-y-4 h-full">
      {/* Branding and Title */}
      <div className="flex items-center space-x-3.5 mb-2.5">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/20 border border-cyan-400/30">
          <span className="text-xl font-bold font-mono text-slate-100 select-none">M</span>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-100 leading-tight">MyLnker SaaS</h3>
          <p className="text-xs text-cyan-400 font-mono">B2B White-Label Platform</p>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Desarrollado y estructurado bajo el liderazgo técnico de Jorge. MyLnker es una plataforma B2B modular que provee soluciones de marca blanca (white-label) para empresas, procesando miles de solicitudes concurrentes y sincronizaciones masivas.
      </p>

      {/* Core achievements */}
      <div className="grid grid-cols-1 gap-2.5 flex-1 overflow-y-auto pr-1">
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-start space-x-2.5">
          <Cpu size={16} className="text-cyan-400 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-200">Arquitectura White-Label</h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              Diseño de un motor dinámico para resolver estilos, dominios personalizados, esquemas de seguridad y flujos de negocio según la configuración del tenant en tiempo de ejecución.
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-start space-x-2.5">
          <RefreshCw size={16} className="text-indigo-400 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-200">Ingesta Masiva de Datos (Bulk Onboarding)</h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              Desarrollo de pipelines para la validación, transformación y carga asíncrona de archivos CSV/JSON gigantescos con control de concurrencia y notificaciones automáticas.
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-start space-x-2.5">
          <Database size={16} className="text-emerald-400 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-200">Optimización de Queries y Base de Datos</h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              Reestructuración de índices, normalización de tablas y optimización de queries SQL complejas (Sequelize) que redujeron el tiempo de respuesta del servidor en un 40%.
            </p>
          </div>
        </div>
      </div>

      {/* Recruiting Action Button */}
      <button
        onClick={() => askAura('¿Qué impacto tuvo el liderazgo técnico de Jorge en el rendimiento de base de datos de MyLnker y por qué hace de él un excelente Senior Tech Lead?')}
        className="w-full mt-1.5 py-2 px-3 border border-cyan-500/20 bg-cyan-950/20 hover:bg-cyan-950/40 hover:border-cyan-400/40 text-[10px] font-bold tracking-wide rounded-xl text-cyan-300 font-mono transition-all duration-300 flex items-center justify-center space-x-1.5"
      >
        <Sparkles size={11} className="animate-pulse" />
        <span>PREGUNTAR A AURA RECLUTADORA SOBRE MYLNKER</span>
      </button>
    </div>
  );
};
