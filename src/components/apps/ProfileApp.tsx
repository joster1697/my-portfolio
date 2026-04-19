import React from 'react';
import { WindowBase } from '../WindowBase';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

export const ProfileApp: React.FC = () => {
  return (
    <WindowBase
      id="profile"
      defaultWidth={500}
      defaultHeight={600}
      defaultX={50}
      defaultY={50}
      className="bg-slate-900 border border-white/10"
      titleBarClassName="bg-slate-800 border-b border-white/10"
    >
      <div className="p-6 h-full overflow-y-auto custom-scrollbar flex flex-col items-center">
        {/* Avatar & Title */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-os-cyan to-os-green p-1 mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
          <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
            {/* Placeholder image, using a gradient for now */}
            <div className="w-full h-full bg-gradient-to-b from-slate-700 to-slate-900 flex items-center justify-center text-4xl">👨‍💻</div>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-1">Joster</h2>
        <h3 className="text-os-cyan font-medium mb-6 tracking-wide">Senior Tech Lead & Full Stack Developer</h3>
        
        {/* Bio */}
        <div className="w-full bg-slate-800/50 p-4 rounded-xl border border-white/5 mb-6">
          <p className="text-slate-300 text-sm leading-relaxed text-center">
            Con más de 7 años de experiencia construyendo soluciones web escalables y liderando equipos de alto rendimiento. Apasionado por la arquitectura de software limpia y las interfaces de usuario interactivas.
          </p>
        </div>
        
        {/* Milestones */}
        <div className="w-full space-y-3">
          <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Hitos Clave</h4>
          
          <div className="flex items-center p-3 bg-slate-800/80 rounded-lg border border-white/5 hover:border-os-green/30 transition-colors">
            <div className="p-2 bg-os-green/10 text-os-green rounded-lg mr-4">
              <Briefcase size={20} />
            </div>
            <div>
              <p className="text-white text-sm font-medium">Liderazgo Técnico</p>
              <p className="text-slate-400 text-xs">Liderazgo y mentoría de 3 equipos técnicos simultáneos.</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-slate-800/80 rounded-lg border border-white/5 hover:border-os-cyan/30 transition-colors">
            <div className="p-2 bg-os-cyan/10 text-os-cyan rounded-lg mr-4">
              <Award size={20} />
            </div>
            <div>
              <p className="text-white text-sm font-medium">Certificación AWS</p>
              <p className="text-slate-400 text-xs">AWS Certified Solutions Architect – Associate.</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-slate-800/80 rounded-lg border border-white/5 hover:border-purple-500/30 transition-colors">
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg mr-4">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="text-white text-sm font-medium">Arquitectura Micro-frontends</p>
              <p className="text-slate-400 text-xs">Migración de monolito a arquitectura escalable.</p>
            </div>
          </div>
        </div>
      </div>
    </WindowBase>
  );
};
