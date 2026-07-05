'use client';

import React from 'react';
import { WorkspaceProvider, useWorkspace } from '../context/WorkspaceContext';
import { AuraNpc } from '../components/AuraNpc';
import { FloatingCard } from '../components/FloatingCard';
import { ChatInterface } from '../components/ChatInterface';

// Card contents
import { GuidedRoutesCard } from '../components/cards/GuidedRoutesCard';
import { SkillsCard } from '../components/cards/SkillsCard';
import { ExperienceCard } from '../components/cards/ExperienceCard';
import { ActivityCard } from '../components/cards/ActivityCard';
import { KinariCard } from '../components/cards/KinariCard';
import { MyLnkerCard } from '../components/cards/MyLnkerCard';
import { HomeAutomationCard } from '../components/cards/HomeAutomationCard';

const DesktopWorkspace: React.FC = () => {
  const { cards } = useWorkspace();

  const renderCardContent = (id: string) => {
    switch (id) {
      case 'routes':
        return <GuidedRoutesCard />;
      case 'skills':
        return <SkillsCard />;
      case 'experience':
        return <ExperienceCard />;
      case 'activity':
        return <ActivityCard />;
      case 'kinari':
        return <KinariCard />;
      case 'mylnker':
        return <MyLnkerCard />;
      case 'home-automation':
        return <HomeAutomationCard />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#030712] font-sans">
      {/* Background aesthetics: Radial glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.06),transparent)] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a12_1px,transparent_1px),linear-gradient(to_bottom,#0f172a12_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Header bar */}
      <header className="absolute top-0 left-0 right-0 h-14 border-b border-slate-900/60 bg-slate-950/40 backdrop-blur-md flex items-center justify-between px-6 z-[100] pointer-events-none select-none">
        <div className="flex items-center space-x-3 pointer-events-auto">
          <span className="text-sm font-black tracking-wider text-slate-100 uppercase font-mono">
            JORGE MENDOZA <span className="text-cyan-400 font-normal">/ /</span> AURA SYSTEM
          </span>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono uppercase font-semibold">
            v2.0-ai
          </span>
        </div>
        
        {/* Time and telemetry status */}
        <div className="flex items-center space-x-4 text-xs font-mono text-slate-500 pointer-events-auto">
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-400 text-[10px] font-bold">AURA ENGINE: ONLINE</span>
          </div>
        </div>
      </header>

      {/* Main Draggable Desktop Area */}
      <main className="absolute inset-0 pt-14 pb-24 overflow-hidden pointer-events-none">
        <div className="w-full h-full relative">
          {/* Render active floating cards */}
          {cards.map((card) => (
            <FloatingCard key={card.id} card={card}>
              {renderCardContent(card.id)}
            </FloatingCard>
          ))}

          {/* Autonomous NPC (AURA) */}
          <AuraNpc />
        </div>
      </main>

      {/* Bottom Chat Bar */}
      <ChatInterface />
    </div>
  );
};

export default function Home() {
  return (
    <WorkspaceProvider>
      <DesktopWorkspace />
    </WorkspaceProvider>
  );
}
