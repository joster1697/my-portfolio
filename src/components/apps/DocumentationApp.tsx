import React from 'react';
import { WindowBase } from '../WindowBase';

export const DocumentationApp: React.FC = () => {
  return (
    <WindowBase
      id="docs"
      defaultWidth={700}
      defaultHeight={500}
      defaultX={400}
      defaultY={120}
      className="bg-os-lavender text-slate-800"
      titleBarClassName="bg-slate-300 border-b border-slate-400 text-slate-800"
    >
      <div className="p-8 h-full overflow-y-auto custom-scrollbar">
        <h1 className="text-3xl font-bold mb-4 font-sans text-slate-900">Tutorial: Sequelize CLI with TypeScript</h1>
        <p className="text-slate-600 mb-6 italic">Published on Aug 15, 2023 • 5 min read</p>
        
        <div className="prose prose-slate max-w-none">
          <p className="mb-4">
            Setting up Sequelize with TypeScript can be tricky due to the dynamic nature of Sequelize models. 
            In this guide, we will configure the Sequelize CLI to work seamlessly in a TypeScript environment.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800">1. Installation</h2>
          <p className="mb-4">First, install the necessary dependencies:</p>
          <div className="bg-slate-900 text-os-green p-4 rounded-md mb-6 font-mono text-sm overflow-x-auto shadow-inner">
            npm install sequelize sequelize-typescript mysql2<br/>
            npm install -D sequelize-cli @types/node ts-node typescript
          </div>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800">2. Configuration</h2>
          <p className="mb-4">Create a <code>.sequelizerc</code> file in the root of your project to tell the CLI where to find your config and models:</p>
          <div className="bg-slate-900 text-slate-300 p-4 rounded-md mb-6 font-mono text-sm overflow-x-auto shadow-inner">
            {`const path = require('path');\n\nmodule.exports = {\n  'config': path.resolve('src', 'config', 'database.json'),\n  'models-path': path.resolve('src', 'models'),\n  'seeders-path': path.resolve('src', 'seeders'),\n  'migrations-path': path.resolve('src', 'migrations')\n};`}
          </div>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800">3. Creating a Model</h2>
          <p className="mb-4">Let's create a User model using TypeScript classes:</p>
          <div className="bg-slate-900 text-slate-300 p-4 rounded-md mb-6 font-mono text-sm overflow-x-auto shadow-inner">
            {`import { Table, Column, Model } from 'sequelize-typescript';\n\n@Table\nexport class User extends Model {\n  @Column\n  name!: string;\n\n  @Column\n  email!: string;\n}`}
          </div>
        </div>
      </div>
    </WindowBase>
  );
};
