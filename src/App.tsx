import React from 'react';
import { WindowProvider, useWindowContext } from './context/WindowContext';
import { TopBar } from './components/TopBar';
import { Dock } from './components/Dock';
import { TerminalApp } from './components/apps/TerminalApp';
import { DocumentationApp } from './components/apps/DocumentationApp';
import { ProfileApp } from './components/apps/ProfileApp';
import { ProjectsApp } from './components/apps/ProjectsApp';
import { ContactApp } from './components/apps/ContactApp';

const Desktop: React.FC = () => {
  const { windows } = useWindowContext();

  return (
    <div className="relative w-full h-full overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
      <TopBar />
      <Dock />
      
      {/* Desktop Area for Windows */}
      <div className="absolute inset-0 pt-6">
        <TerminalApp />
        <DocumentationApp />
        <ProfileApp />
        <ProjectsApp />
        <ContactApp />
      </div>
    </div>
  );
};

function App() {
  return (
    <WindowProvider>
      <Desktop />
    </WindowProvider>
  );
}

export default App;
