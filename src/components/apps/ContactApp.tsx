import React from 'react';
import { WindowBase } from '../WindowBase';
import { Send, Linkedin, Github, Download } from 'lucide-react';

export const ContactApp: React.FC = () => {
  return (
    <WindowBase
      id="contact"
      defaultWidth={400}
      defaultHeight={550}
      defaultX={500}
      defaultY={150}
      className="bg-slate-900 border border-white/10"
      titleBarClassName="bg-slate-800 border-b border-white/10"
    >
      <div className="p-6 h-full flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-6">Let's Connect</h2>
        
        <form className="flex-1 flex flex-col gap-4 mb-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Nombre</label>
            <input 
              type="text" 
              className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-os-cyan transition-colors"
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-os-cyan transition-colors"
              placeholder="tu@email.com"
            />
          </div>
          <div className="flex-1 flex flex-col">
            <label className="block text-xs font-medium text-slate-400 mb-1">Mensaje</label>
            <textarea 
              className="w-full flex-1 bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-os-cyan transition-colors resize-none"
              placeholder="¿En qué puedo ayudarte?"
            ></textarea>
          </div>
          <button className="w-full bg-white text-slate-900 font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors mt-2">
            <Send size={16} /> Enviar Mensaje
          </button>
        </form>
        
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex gap-3">
            <a href="#" className="p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white hover:bg-[#0A66C2] transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white hover:bg-black transition-colors">
              <Github size={20} />
            </a>
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-os-cyan hover:text-white transition-colors">
            <Download size={16} /> Descargar CV
          </button>
        </div>
      </div>
    </WindowBase>
  );
};
