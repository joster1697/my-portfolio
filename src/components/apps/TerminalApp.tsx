import React, { useState, useRef, useEffect } from 'react';
import { WindowBase } from './WindowBase';

interface CommandOutput {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const TerminalApp: React.FC = () => {
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: 'init-1',
      command: 'ls -la skills/',
      output: (
        <div className="flex flex-col gap-1 text-os-green mt-1">
          <div className="flex gap-4"><span>drwxr-xr-x</span><span>React_Expertise</span></div>
          <div className="flex gap-4"><span>drwxr-xr-x</span><span>Node.js_Core</span></div>
          <div className="flex gap-4"><span>drwxr-xr-x</span><span>AWS_Cloud_Infr</span></div>
          <div className="flex gap-4"><span>drwxr-xr-x</span><span>TypeScript</span></div>
          <div className="flex gap-4"><span>drwxr-xr-x</span><span>TailwindCSS</span></div>
        </div>
      )
    }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = input.trim();
      let output: React.ReactNode = '';

      if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      } else if (cmd === 'ls') {
        output = 'about.md   projects/   skills/   contact.txt';
      } else if (cmd === 'cat about.md') {
        output = 'Senior Full Stack Developer & Tech Lead. Passionate about building robust architectures and interactive UI/UX.';
      } else if (cmd === 'cd projects') {
        output = 'Entering directory /projects...';
      } else if (cmd !== '') {
        output = `Command not found: ${cmd}`;
      }

      setHistory(prev => [...prev, { id: Date.now().toString(), command: cmd, output: <div className="mt-1 text-os-green/90">{output}</div> }]);
      setInput('');
    }
  };

  return (
    <WindowBase
      id="terminal"
      defaultWidth={650}
      defaultHeight={400}
      defaultX={150}
      defaultY={80}
      className="bg-black/95 border border-white/10"
      titleBarClassName="bg-black/80 border-b border-white/10"
    >
      <div className="p-4 font-mono text-[13px] text-os-green w-full h-full overflow-y-auto cursor-text" onClick={() => document.getElementById('terminal-input')?.focus()}>
        {history.map((item) => (
          <div key={item.id} className="mb-2">
            <div className="flex">
              <span className="text-os-cyan mr-2">guest@portfolio:~$</span>
              <span>{item.command}</span>
            </div>
            {item.output}
          </div>
        ))}
        
        <div className="flex items-center">
          <span className="text-os-cyan mr-2">guest@portfolio:~$</span>
          <input
            id="terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="flex-1 bg-transparent outline-none border-none text-os-green"
            autoComplete="off"
            spellCheck="false"
            autoFocus
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </WindowBase>
  );
};
