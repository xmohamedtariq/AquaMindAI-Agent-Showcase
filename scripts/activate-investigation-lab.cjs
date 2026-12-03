// Run from the existing AquaMind showcase root. No package installation needed.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const appPath = path.join('src','App.tsx');
const navPath = path.join('src','components','Navbar.tsx');
function read(p) { return fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''); }
function once(text, pattern, replacement, label) {
  const matches = [...text.matchAll(new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags+'g'))];
  if(matches.length !== 1) throw new Error(`Expected exactly one ${label}, found ${matches.length}. No existing source files modified.`);
  return text.replace(pattern,replacement);
}
try {
  if(!fs.existsSync('src/sections/InvestigationLab.tsx')) throw new Error('Extract the update into the project root first.');
  const app = read(appPath), nav = read(navPath);
  let nextApp = app, nextNav = nav;
  if(!/import\s*\{\s*InvestigationLab\s*\}\s*from\s*['"]\.\/sections\/InvestigationLab['"]/.test(nextApp)) nextApp = "import { InvestigationLab } from './sections/InvestigationLab'\n" + nextApp;
  if(!/<InvestigationLab\s*\/>/.test(nextApp)) nextApp = once(nextApp, /<CaseStudy\s*\/>/, '$&\n      <InvestigationLab />','CaseStudy component');
  if(!/#investigation-lab/.test(nextNav)) nextNav = once(nextNav, /const\s+nav\s*=\s*\[/, "$&\n  { href: '#investigation-lab', label: 'Case library' },", 'navigation array');
  if(nextApp === app && nextNav === nav) { console.log('Investigation Lab is already activated.'); process.exit(0); }
  const backup = fs.mkdtempSync(path.join(os.tmpdir(),'aquamind-lab-backup-'));
  fs.copyFileSync(appPath,path.join(backup,'App.tsx')); fs.copyFileSync(navPath,path.join(backup,'Navbar.tsx'));
  fs.writeFileSync(appPath,nextApp,'utf8'); fs.writeFileSync(navPath,nextNav,'utf8');
  console.log('Investigation Lab activated. Existing source backups: '+backup);
} catch (err) { console.error(err.message); process.exitCode = 1; }
