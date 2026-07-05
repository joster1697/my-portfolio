import React from 'react';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export const ExperienceCard: React.FC = () => {
  const { askAura } = useWorkspace();

  const experiences = [
    {
      role: 'Senior Tech Lead / Full Stack Developer',
      company: 'MyLnker',
      period: '2023 - Presente',
      location: 'Remoto',
      description: 'Liderazgo técnico en el diseño de arquitecturas B2B, plataformas modulares de marca blanca (white-label) e infraestructura de incorporación masiva de datos a gran escala. Optimización de bases de datos de alta carga y despliegues serverless en AWS.'
    },
    {
      role: 'Co-Founder & Lead Architect',
      company: 'Kinari Finance',
      period: '2022 - Presente',
      location: 'Proyecto Propio',
      description: 'Arquitectura completa y desarrollo del ecosistema Kinari: aplicación móvil y web para gestión de finanzas personales centrada en análisis inteligente de deudas y registros inmediatos de gastos. Stack: React/Next.js, Node.js, IA (LLMs para categorización).'
    },
    {
      role: 'Senior Full Stack Software Engineer',
      company: 'Proyectos de Consultoría y Desarrollo',
      period: '2019 - 2023',
      location: 'México / Remoto',
      description: 'Diseño e implementación de sistemas empresariales escalables con React, Next.js, Node.js (TypeScript) y Go. Liderazgo en integraciones de pasarelas de pago, autenticación SSO, y flujos automatizados de CI/CD.'
    }
  ];

  return (
    <div className="flex flex-col space-y-4 h-full">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase font-semibold">Experiencia Laboral</h3>
        <span className="text-[10px] text-emerald-400 border border-emerald-500/20 bg-emerald-950/20 px-2 py-0.5 rounded-full font-mono font-semibold">Timeline</span>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-1">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pl-6 pb-2 border-l border-slate-800 last:border-0 last:pb-0">
            {/* Timeline Dot */}
            <div className="absolute left-[-5.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />

            <div className="flex flex-col space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <h4 className="text-xs font-bold text-slate-100">{exp.role}</h4>
                <div className="flex items-center space-x-1 text-[10px] text-slate-400 font-mono">
                  <Calendar size={10} />
                  <span>{exp.period}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-[10px] text-slate-400 mb-2 font-mono">
                <span className="text-cyan-400 font-semibold">{exp.company}</span>
                <span>•</span>
                <div className="flex items-center space-x-0.5">
                  <MapPin size={9} />
                  <span>{exp.location}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed bg-slate-950/30 border border-slate-900/50 p-2.5 rounded-lg">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recruiting Action Button */}
      <button
        onClick={() => askAura('¿Cómo demuestra la trayectoria de Jorge en MyLnker y Kinari su capacidad para asumir roles de liderazgo técnico y arquitecto de software?')}
        className="w-full mt-1.5 py-2 px-3 border border-slate-800 bg-slate-900/50 hover:bg-slate-900/85 hover:border-slate-700 text-[10px] font-bold tracking-wide rounded-xl text-slate-300 font-mono transition-all duration-300 flex items-center justify-center space-x-1.5"
      >
        <Sparkles size={11} className="text-emerald-400 animate-pulse" />
        <span>PREGUNTAR A AURA RECLUTADORA SOBRE SU EXPERIENCIA</span>
      </button>
    </div>
  );
};
