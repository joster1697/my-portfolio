import React from 'react';
import { Layers, Server, Monitor, HardDrive, Sparkles } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export const SkillsCard: React.FC = () => {
  const { askAura } = useWorkspace();

  const categories = [
    {
      title: 'Arquitectura & Cloud',
      icon: <Layers size={16} className="text-cyan-400" />,
      skills: ['Serverless', 'AWS Cloud (IAM, Lambda, ECS, RDS)', 'Microservicios', 'REST / GraphQL APIs', 'Diseño de Base de Datos']
    },
    {
      title: 'Backend Systems',
      icon: <Server size={16} className="text-emerald-400" />,
      skills: ['Node.js', 'TypeScript', 'Express / NestJS', 'Go (Golang)', 'Sequelize / Prisma ORM', 'PostgreSQL / MySQL', 'Redis']
    },
    {
      title: 'Frontend Web',
      icon: <Monitor size={16} className="text-indigo-400" />,
      skills: ['React', 'Next.js (App Router)', 'Framer Motion', 'Tailwind CSS', 'Redux / Zustand', 'HTML5 / Modern CSS']
    },
    {
      title: 'DevOps & Infraestructura',
      icon: <HardDrive size={16} className="text-pink-400" />,
      skills: ['Proxmox VE', 'Home Assistant Ecosystem', 'Docker / Containerization', 'CI/CD Pipelines (GitHub Actions)', 'Linux SysAdmin']
    }
  ];

  return (
    <div className="flex flex-col space-y-4 h-full">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">Habilidades Técnicas</h3>
        <span className="text-[10px] text-cyan-400 border border-cyan-500/20 bg-cyan-950/20 px-2 py-0.5 rounded-full font-mono">Senior Stack</span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 flex-1 overflow-y-auto pr-1">
        {categories.map((cat, idx) => (
          <div key={idx} className="p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/40 hover:border-slate-700/50 transition-all duration-300">
            <div className="flex items-center space-x-2 mb-2.5">
              {cat.icon}
              <span className="text-xs font-bold text-slate-200">{cat.title}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="text-[10px] bg-slate-900/80 text-slate-300 border border-slate-800/80 px-2 py-1 rounded-md font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Recruiting Action Button */}
      <button
        onClick={() => askAura('¿Cómo se complementan las habilidades de frontend y backend de Jorge para hacerlo un desarrollador Full Stack de alto calibre?')}
        className="w-full mt-1.5 py-2 px-3 border border-slate-800 bg-slate-900/50 hover:bg-slate-900/85 hover:border-slate-700 text-[10px] font-bold tracking-wide rounded-xl text-slate-300 font-mono transition-all duration-300 flex items-center justify-center space-x-1.5"
      >
        <Sparkles size={11} className="text-cyan-400 animate-pulse" />
        <span>PREGUNTAR A AURA RECLUTADORA SOBRE SU STACK</span>
      </button>
    </div>
  );
};
