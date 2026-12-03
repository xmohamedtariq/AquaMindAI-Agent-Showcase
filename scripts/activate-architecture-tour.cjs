// Run once (or again safely) from the existing Showcase project root.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const app = path.join('src', 'App.tsx');
const component = path.join('src','sections','InteractiveArchitecture.tsx');
const assets = ['images/agent-dashboard.webp', ...['investigation','operating-metrics','performance-metrics','flow-trend','system-view'].map(x => `images/mosaic/${x}.webp`)];
try {
  for(const file of [app, component, 'src/styles/architecture-tour.css', ...assets.map(x=>path.join('public',x))]) {
    if(!fs.existsSync(file)) throw new Error(`Missing ${file}. Extract the update and ensure the earlier Dashboard Mosaic update is installed.`);
  }
  const original = fs.readFileSync(app,'utf8');
  if (/<InteractiveArchitecture\s*\/>/.test(original)) {
    if(!/import\s*\{\s*InteractiveArchitecture\s*\}\s*from\s*['"]\.\/sections\/InteractiveArchitecture['"]/.test(original)) throw new Error('InteractiveArchitecture already appears but its import is missing. No files changed.');
    console.log('Architecture & Product Tour already activated.');
    process.exit(0);
  }
  const matches = [...original.matchAll(/<Technology\s*\/>/g)];
  const imports = [...original.matchAll(/import\s*\{([^{}]+)\}\s*from\s*(['"])\.\/sections\/Showcase\2\s*;?/g)];
  if(matches.length !== 1 || imports.length !== 1) throw new Error('Unexpected App.tsx layout. No existing files changed. Send the content of src/App.tsx for a targeted update.');
  const symbols = imports[0][1].split(',').map(x=>x.trim()).filter(Boolean);
  if(!symbols.includes('Technology')) throw new Error('Technology import not found. No existing files changed.');
  const remaining = symbols.filter(x=>x!=='Technology');
  if(!remaining.length) throw new Error('Unexpected Showcase import. No existing files changed.');
  let next = original.replace(imports[0][0], `import { ${remaining.join(', ')} } from './sections/Showcase'\n`);
  next = next.replace(/<Technology\s*\/>/, '<InteractiveArchitecture />');
  next = next.replace(/^\uFEFF/,'');
  next = "import { InteractiveArchitecture } from './sections/InteractiveArchitecture'\n" + next;
  const backup = fs.mkdtempSync(path.join(os.tmpdir(), 'aquamind-architecture-backup-'));
  fs.copyFileSync(app,path.join(backup,'App.tsx'));
  fs.writeFileSync(app,next,'utf8');
  console.log('Architecture & Product Tour activated. Backup: '+backup);
} catch(error) { console.error(error.message); process.exitCode = 1; }
