import React, { useState, useEffect } from 'react';
import { Gamepad2, Bike, Plane, Activity } from 'lucide-react';

export const ActivityCard: React.FC = () => {
  const [heartRate, setHeartRate] = useState(132);
  const [watts, setWatts] = useState(210);

  // Simulate Wahoo telemetry shifting slightly
  useEffect(() => {
    const timer = setInterval(() => {
      setHeartRate(prev => Math.floor(Math.max(120, Math.min(160, prev + (Math.random() * 6 - 3)))));
      setWatts(prev => Math.floor(Math.max(180, Math.min(260, prev + (Math.random() * 10 - 5)))));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const activities = [
    {
      type: 'gaming',
      title: 'Rocket League (Competitive Match)',
      status: 'Rank: Champion II | Division III',
      time: 'Hace 2 horas',
      icon: <Gamepad2 size={15} className="text-blue-400" />,
      detail: 'Última partida: Victoria 4-2 (MVP: 2 goles, 1 asistencia).'
    },
    {
      type: 'cycling',
      title: 'Entrenamiento Wahoo KICKR',
      status: 'Indoor Cycling Setup (Zwift)',
      time: 'Transmitiendo En Vivo',
      icon: <Bike size={15} className="text-orange-400" />,
      detail: (
        <div className="flex space-x-4 mt-1.5 font-mono text-[10px] text-orange-400">
          <div>POTENCIA: <span className="font-bold text-slate-200">{watts} W</span></div>
          <div>PULSO: <span className="font-bold text-slate-200">{heartRate} PPM</span></div>
        </div>
      )
    },
    {
      type: 'travel',
      title: 'Próximo Viaje Planificado',
      status: 'Destino: San Francisco, CA',
      time: 'Agosto 2026',
      icon: <Plane size={15} className="text-purple-400" />,
      detail: 'Conferencia de tecnología y visitas a oficinas locales.'
    }
  ];

  return (
    <div className="flex flex-col space-y-4 h-full">
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center space-x-1.5">
          <Activity size={14} className="text-cyan-400 animate-pulse" />
          <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase font-semibold">Live Telemetry</h3>
        </div>
        <span className="text-[10px] text-cyan-400 border border-cyan-500/20 bg-cyan-950/20 px-2 py-0.5 rounded-full font-mono font-semibold">En Vivo</span>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto pr-1">
        {activities.map((act, idx) => (
          <div key={idx} className="p-3 rounded-xl border border-slate-800/80 bg-slate-950/30 hover:border-slate-700/40 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                  {act.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200 leading-tight">{act.title}</h4>
                  <span className="text-[10px] text-slate-400 font-mono leading-none">{act.status}</span>
                </div>
              </div>
              <span className="text-[9px] text-slate-500 font-mono">{act.time}</span>
            </div>

            <div className="mt-2 text-[11px] text-slate-400 border-t border-slate-900 pt-2 pl-1 leading-relaxed">
              {act.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
