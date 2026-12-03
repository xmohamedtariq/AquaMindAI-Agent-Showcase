const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const root = process.cwd();
try {
  const app = path.join(root,'src','App.tsx');
  const need = ['src/App.tsx','src/sections/TrustCenter.tsx','src/sections/InteractiveArchitecture.tsx','src/sections/InvestigationLab.tsx','src/components/Navbar.tsx'];
  for (const file of need) if (!fs.existsSync(path.join(root,file))) throw new Error('Missing '+file+'. Install earlier updates first.');
  const original = fs.readFileSync(app,'utf8').replace(/^\uFEFF/,'');
  if (!/<InvestigationLab\s*\/>/.test(original) || !/<InteractiveArchitecture\s*\/>/.test(original)) throw new Error('Activate Investigation Lab and Architecture & Product Tour first. App.tsx was not changed.');
  let next = original;
  if (!/<TrustCenter\s*\/>/.test(next)) {
    const matches = [...next.matchAll(/<Evidence\s*\/>/g)];
    const imports = [...next.matchAll(/import\s*\{([^{}]+)\}\s*from\s*(['"])\.\/sections\/Showcase\2\s*;?/g)];
    if (matches.length !== 1 || imports.length !== 1) throw new Error('Unexpected App.tsx layout. App.tsx was not changed.');
    const symbols = imports[0][1].split(',').map(x=>x.trim()).filter(Boolean);
    if (!symbols.includes('Evidence') || symbols.length < 2) throw new Error('Unexpected Showcase import. App.tsx was not changed.');
    next = next.replace(imports[0][0],`import { ${symbols.filter(x=>x!=='Evidence').join(', ')} } from './sections/Showcase'\n`);
    next = "import { TrustCenter } from './sections/TrustCenter'\n" + next.replace(/<Evidence\s*\/>/,'<TrustCenter />');
  }
  if (!/import\s*\{\s*TrustCenter\s*\}\s*from\s*['"]\.\/sections\/TrustCenter['"]/.test(next)) throw new Error('TrustCenter import is missing. App.tsx was not changed.');
  const motion = path.join(root,'src','enhancements','siteMotion.ts');
  const oldMotion = fs.existsSync(motion) ? fs.readFileSync(motion,'utf8') : null;
  const newMotion = oldMotion === null || oldMotion.includes('main #safety') ? oldMotion : oldMotion.replace(/main > section\[id\](?:, main #product-tour)?/, 'main > section[id], main #product-tour, main #safety');
  if (next !== original || newMotion !== oldMotion) {
    const backup = fs.mkdtempSync(path.join(os.tmpdir(),'aquamind-trust-backup-'));
    fs.copyFileSync(app,path.join(backup,'App.tsx'));
    if (oldMotion !== null) fs.copyFileSync(motion,path.join(backup,'siteMotion.ts'));
    fs.writeFileSync(app,next,'utf8');
    if (newMotion !== oldMotion && newMotion !== null) fs.writeFileSync(motion,newMotion,'utf8');
    console.log('Trust Center activated. Backup: '+backup);
  } else console.log('Trust Center already activated.');
  console.log('Navigation: Product / Technology / Resources / Project films / About');
} catch (error) { console.error(error.message); process.exitCode = 1; }
