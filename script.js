const fs = require('fs');
const path = require('path');
const dir = 'frontend/src/pages/insurance';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  if (!content.includes('PageTransition')) {
    content = content.replace(
      /^import {([^}]+)} from 'react-router-dom';/m,
      "import { $1 } from 'react-router-dom';\nimport PageTransition from '../../components/PageTransition';\nimport BackButton from '../../components/BackButton';"
    );
  }

  content = content.replace(
    /return \(\s*<div className="w-full bg-slate-50 min-h-screen pb-20">/,
    'return (\n    <PageTransition>\n      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">'
  );
  content = content.replace(
    /<\/div>\n  \);\n}/,
    '  </div>\n    </PageTransition>\n  );\n}'
  );

  content = content.replace(
    /<div className="bg-primary pt-32 pb-24 text-center px-4">\n\s*(<h1.*<\/h1>)\n\s*(<p.*<\/p>)\n\s*<\/div>/g,
    `<div className="bg-slate-900 pt-32 pb-32 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-slate-900 to-black z-0"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-teal/20 via-brand-purple/20 to-transparent z-0 blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          $1
          $2
        </div>
      </div>`
  );

  content = content.replace(
    /className="text-4xl md:text-5xl font-bold text-white mb-4"/g,
    'className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-blue to-brand-purple mb-4 drop-shadow-sm pb-2"'
  );

  if (!content.includes('<BackButton')) {
    content = content.replace(
      /<div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100">/,
      '<div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100 relative">\n          <BackButton className="-mt-2 mb-8" />'
    );
  }

  content = content.replace(/text-primary/g, 'text-brand-blue');
  content = content.replace(/bg-primary-dark/g, 'bg-slate-900');
  content = content.replace(/bg-primary/g, 'bg-brand-blue');
  content = content.replace(/text-accent/g, 'text-brand-teal');
  content = content.replace(/bg-accent/g, 'bg-brand-teal');
  content = content.replace(/ring-accent/g, 'ring-brand-teal');

  fs.writeFileSync(filePath, content, 'utf-8');
});
