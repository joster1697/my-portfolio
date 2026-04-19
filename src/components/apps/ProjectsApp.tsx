import React from 'react';
import { WindowBase } from '../WindowBase';
import { ExternalLink, Github, Code2 } from 'lucide-react';

export const ProjectsApp: React.FC = () => {
  return (
    <WindowBase
      id="projects"
      defaultWidth={850}
      defaultHeight={600}
      defaultX={100}
      defaultY={60}
      className="bg-slate-950 border border-white/10"
      titleBarClassName="bg-slate-900 border-b border-white/10"
    >
      <div className="p-6 h-full overflow-y-auto custom-scrollbar">
        <h1 className="text-3xl font-bold text-white mb-2">Mis Proyectos</h1>
        <p className="text-slate-400 mb-8">Una selección de productos en producción y experimentos técnicos.</p>

        {/* Featured Products */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-os-cyan mb-4 flex items-center gap-2">
            <Code2 size={20} /> Featured Products (En Producción)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="bg-slate-900 rounded-xl border border-white/10 overflow-hidden group hover:border-os-cyan/50 transition-all duration-300 shadow-lg">
              <div className="h-48 bg-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-2xl font-bold text-white">App de Finanzas</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                  Plataforma integral para gestión de activos y finanzas personales. Procesamiento en tiempo real e integración con múltiples APIs bancarias.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-2 py-1 text-xs rounded-md bg-blue-500/20 text-blue-300">React</span>
                  <span className="px-2 py-1 text-xs rounded-md bg-green-500/20 text-green-300">Node.js</span>
                  <span className="px-2 py-1 text-xs rounded-md bg-purple-500/20 text-purple-300">GraphQL</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-os-cyan hover:bg-os-cyan/90 text-slate-900 font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm">
                    <ExternalLink size={16} /> Live Demo
                  </button>
                  <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors border border-white/10 text-sm">
                    <Github size={16} /> Repo
                  </button>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-slate-900 rounded-xl border border-white/10 overflow-hidden group hover:border-os-green/50 transition-all duration-300 shadow-lg">
              <div className="h-48 bg-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-2xl font-bold text-white">Gestión de Flotas</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                  Sistema de monitoreo GPS en tiempo real para flotas de vehículos. Redujo los tiempos de inactividad en un 35% el primer trimestre.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-2 py-1 text-xs rounded-md bg-yellow-500/20 text-yellow-300">Vue.js</span>
                  <span className="px-2 py-1 text-xs rounded-md bg-red-500/20 text-red-300">NestJS</span>
                  <span className="px-2 py-1 text-xs rounded-md bg-orange-500/20 text-orange-300">AWS</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-os-green hover:bg-os-green/90 text-slate-900 font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm">
                    <ExternalLink size={16} /> Live Demo
                  </button>
                  <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors border border-white/10 text-sm">
                    <Github size={16} /> Repo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dev Lab & Utilities */}
        <section>
          <h2 className="text-xl font-semibold text-slate-300 mb-4 flex items-center gap-2">
            🧪 Dev Lab & Utilities
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Utility 1 */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:bg-slate-800 transition-colors cursor-pointer group">
              <h3 className="text-white font-medium mb-2 group-hover:text-os-cyan transition-colors">useAutoSave (Debounce)</h3>
              <p className="text-slate-400 text-xs mb-3">
                Custom Hook de React que resuelve el reto técnico de guardar borradores automáticamente sin saturar la API, implementando debounce eficiente.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 text-[10px] rounded bg-slate-700 text-slate-300">React Hooks</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-slate-700 text-slate-300">Performance</span>
              </div>
            </div>
            
            {/* Utility 2 */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:bg-slate-800 transition-colors cursor-pointer group">
              <h3 className="text-white font-medium mb-2 group-hover:text-os-green transition-colors">Virtual Scroll Logger</h3>
              <p className="text-slate-400 text-xs mb-3">
                Componente para renderizar cientos de miles de líneas de logs en el navegador manteniendo 60fps usando virtualización.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 text-[10px] rounded bg-slate-700 text-slate-300">UI/UX</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-slate-700 text-slate-300">Algorithms</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </WindowBase>
  );
};
