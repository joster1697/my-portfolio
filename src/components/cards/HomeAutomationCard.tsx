import React, { useState, useEffect } from 'react';
import { Shield, Home, Cpu, Eye } from 'lucide-react';

export const HomeAutomationCard: React.FC = () => {
  const [cpuUsage, setCpuUsage] = useState(14.8);
  const [ramUsage, setRamUsage] = useState(48.2);
  const [livingRoomTemp, setLivingRoomTemp] = useState(22.4);

  // Mocks fluctuating sensor states
  useEffect(() => {
    const timer = setInterval(() => {
      setCpuUsage(prev => parseFloat((Math.max(10, Math.min(60, prev + (Math.random() * 4 - 2)))).toFixed(1)));
      setRamUsage(prev => parseFloat((Math.max(45, Math.min(55, prev + (Math.random() * 1 - 0.5)))).toFixed(1)));
      setLivingRoomTemp(prev => parseFloat((Math.max(21.8, Math.min(23.2, prev + (Math.random() * 0.4 - 0.2)))).toFixed(1)));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col space-y-4 h-full">
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center space-x-1.5">
          <Home size={14} className="text-orange-400" />
          <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase font-semibold">Smart Home Ecosystem</h3>
        </div>
        <span className="text-[10px] text-orange-400 border border-orange-500/20 bg-orange-950/20 px-2 py-0.5 rounded-full font-mono font-semibold">Active Node</span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Ecosistema local autohospedado en un servidor doméstico. Conecta Home Assistant, almacenamiento centralizado, redes virtuales aisladas y telemetría avanzada de seguridad.
      </p>

      {/* Grid of Telemetry */}
      <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto pr-1">
        {/* Node Status - Proxmox */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 col-span-2">
          <div className="flex items-center space-x-2 mb-2">
            <Cpu size={14} className="text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">Hipervisor Proxmox VE</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-900">
              <div className="text-[10px] text-slate-500">CPU LOAD</div>
              <div className="text-slate-200 font-bold mt-0.5">{cpuUsage}%</div>
            </div>
            <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-900">
              <div className="text-[10px] text-slate-500">RAM USAGE</div>
              <div className="text-slate-200 font-bold mt-0.5">{ramUsage}%</div>
            </div>
          </div>
        </div>

        {/* Security System */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40">
          <div className="flex items-center space-x-1.5 mb-2">
            <Shield size={13} className="text-cyan-400" />
            <span className="text-xs font-bold text-slate-200">Seguridad</span>
          </div>
          <div className="text-[11px] font-mono space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-400">Cámaras:</span>
              <span className="text-emerald-400 font-semibold">OK (4/4)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Grabación:</span>
              <span className="text-emerald-400 font-semibold">24/7 (NAS)</span>
            </div>
          </div>
        </div>

        {/* Home Assistant Integration */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40">
          <div className="flex items-center space-x-1.5 mb-2">
            <Eye size={13} className="text-orange-400" />
            <span className="text-xs font-bold text-slate-200">Sensores</span>
          </div>
          <div className="text-[11px] font-mono space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-400">Clima Sala:</span>
              <span className="text-slate-200 font-semibold">{livingRoomTemp}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Luces ON:</span>
              <span className="text-slate-200 font-semibold">2 relés</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
