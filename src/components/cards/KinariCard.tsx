import React from 'react';
import { Target, Sparkles, Server } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export const KinariCard: React.FC = () => {
  const { askAura } = useWorkspace();

  return (
    <div className="flex flex-col space-y-4 h-full">
      {/* Branding and Title */}
      <div className="flex items-center space-x-3.5 mb-2.5">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 border border-emerald-400/30">
          <span className="text-xl font-bold font-mono text-slate-900 select-none">K</span>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-100 leading-tight">Kinari Finance</h3>
          <p className="text-xs text-emerald-400 font-mono">AI-Driven Personal Debt & Expenses</p>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Kinari es una plataforma inteligente enfocada en la optimización financiera. Su valor central radica en simplificar el registro de transacciones e implementar motores de IA para analizar y estructurar deudas, calculando trayectorias óptimas de pago.
      </p>

      {/* Main Pillars */}
      <div className="grid grid-cols-1 gap-2.5 flex-1 overflow-y-auto pr-1">
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-start space-x-2.5">
          <Sparkles size={16} className="text-emerald-400 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-200">Análisis Predictivo de Deuda</h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              Algoritmo que proyecta el costo real de deudas (interés compuesto) y genera un plan personalizado aplicando metodologías de Bola de Nieve y Avalancha.
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-start space-x-2.5">
          <Target size={16} className="text-teal-400 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-200">Categorización Inteligente</h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              Clasificación de gastos mediante procesamiento de lenguaje natural y modelos LLM integrados, agrupando transacciones informales sin requerir flujos complejos.
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-start space-x-2.5">
          <Server size={16} className="text-cyan-400 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-200">Arquitectura de Software</h4>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              Frontend modular en React Native y Next.js con Tailwind. Backend robusto en Node.js configurado en AWS ECS con PostgreSQL y caché de alto desempeño en Redis.
            </p>
          </div>
        </div>
      </div>

      {/* Recruiting Action Button */}
      <button
        onClick={() => askAura('¿Cómo demuestra la arquitectura en la nube de Kinari la capacidad de Jorge para liderar proyectos escalables de alto rendimiento?')}
        className="w-full mt-1.5 py-2 px-3 border border-emerald-500/20 bg-emerald-950/20 hover:bg-emerald-950/40 hover:border-emerald-400/40 text-[10px] font-bold tracking-wide rounded-xl text-emerald-300 font-mono transition-all duration-300 flex items-center justify-center space-x-1.5"
      >
        <Sparkles size={11} className="animate-pulse" />
        <span>PREGUNTAR A AURA RECLUTADORA SOBRE KINARI</span>
      </button>
    </div>
  );
};
