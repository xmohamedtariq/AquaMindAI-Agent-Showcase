const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const root = process.cwd();
const read = file => fs.readFileSync(path.join(root,file),'utf8').replace(/^\uFEFF/,'');
function uniqueReplace(text, pattern, replacement, label) {
  const flags = pattern.flags.includes('g') ? pattern.flags : pattern.flags+'g';
  if ([...text.matchAll(new RegExp(pattern.source, flags))].length !== 1) throw new Error('Unexpected '+label+'. No existing files were changed.');
  return text.replace(pattern,replacement);
}
try {
  const required = ['src/sections/DocumentationCenter.tsx','src/sections/ImpactCalculator.tsx','src/sections/Collaboration.tsx','src/sections/TrustCenter.tsx','src/App.tsx','src/components/Navbar.tsx','index.html','public/images/social-preview.jpg'];
  for (const file of required) if (!fs.existsSync(path.join(root,file))) throw new Error('Missing '+file+'. Extract this and all earlier updates first.');
  const changes = new Map();
  let app = read('src/App.tsx');
  for (const tag of ['InvestigationLab','InteractiveArchitecture','TrustCenter','Videos','Developer']) if (!new RegExp(`<${tag}\\s*/>`).test(app)) throw new Error('Previous section not activated: '+tag+'. Activate the previous updates first.');
  if (!/<DocumentationCenter\s*\/>/.test(app)) {
    app = uniqueReplace(app,/<TrustCenter\s*\/>/,'<TrustCenter />\n      <DocumentationCenter />\n      <ImpactCalculator />\n      <Collaboration />','TrustCenter placement');
    app = "import { DocumentationCenter } from './sections/DocumentationCenter'\nimport { ImpactCalculator } from './sections/ImpactCalculator'\nimport { Collaboration } from './sections/Collaboration'\n"+app;
  }
  for (const tag of ['DocumentationCenter','ImpactCalculator','Collaboration']) if (!new RegExp(`<${tag}\\s*/>`).test(app) || !app.includes(`from './sections/${tag}'`)) throw new Error('Incomplete section activation: '+tag);
  changes.set('src/App.tsx',app);
  let nav = read('src/components/Navbar.tsx');
  if (!nav.includes("label: 'Product'") || !nav.includes("label: 'Technology'") || !nav.includes("label: 'Resources'")) throw new Error('Grouped Navigation is missing. Activate the Trust Center update first.');
  if (!nav.includes("href: '#impact'")) nav = uniqueReplace(nav,/\{ label: 'Product tour', href: '#product-tour' \}/,"{ label: 'Product tour', href: '#product-tour' }, { label: 'Impact calculator', href: '#impact' }",'Product menu');
  if (!nav.includes("href: '#documentation'")) nav = uniqueReplace(nav,/\{ label: 'Agent specification', href: site\.evidence\.specification, external: true \}/,"{ label: 'Documentation', href: '#documentation' }, { label: 'Collaboration', href: '#collaboration' }, { label: 'Agent specification', href: site.evidence.specification, external: true }",'Resources menu');
  changes.set('src/components/Navbar.tsx',nav);
  // Extend the existing motion targets, without modifying previous motion behavior.
  const motionFile='src/enhancements/siteMotion.ts';
  if (fs.existsSync(path.join(root,motionFile))) {
    let motion=read(motionFile);
    if (!motion.includes('main .docs-panel')) motion=motion.replace("'main .tool-list', 'main .evidence-list', 'main .video-heading',", "'main .tool-list', 'main .evidence-list', 'main .video-heading',\n    'main .docs-panel', 'main .impact-panel', 'main .pilot-list',");
    changes.set(motionFile,motion);
  }
  let html = read('index.html');
  if (!html.includes('<!-- AquaMind launch metadata -->')) {
    const metadata = `    <!-- AquaMind launch metadata -->\n    <meta name="robots" content="index, follow, max-image-preview:large" />\n    <meta property="og:site_name" content="AquaMind AI" />\n    <meta property="og:locale" content="en_US" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="AquaMind AI | Reverse osmosis diagnostics" />\n    <meta name="twitter:description" content="Explore an evidence-grounded RO investigation, engineering methodology and verification records." />\n    <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","name":"AquaMind AI","description":"Web-based reverse osmosis diagnostic agent project showcase","inLanguage":"en","creator":{"@type":"Person","name":"Mohammed Tariq"}}</script>\n    <!-- /AquaMind launch metadata -->\n`;
    html = uniqueReplace(html,/<\/head>/,metadata+'  </head>','HTML head');
  }
  changes.set('index.html',html);
  const changed=[...changes].filter(([f,c])=>read(f)!==c);
  if (changed.length) {
    const backup=fs.mkdtempSync(path.join(os.tmpdir(),'aquamind-launch-backup-'));
    for(const [f] of changed) { const dest=path.join(backup,f); fs.mkdirSync(path.dirname(dest),{recursive:true}); fs.copyFileSync(path.join(root,f),dest); }
    for(const [f,c] of changed) fs.writeFileSync(path.join(root,f),c,'utf8');
    console.log('Launch readiness activated. Backup: '+backup);
  } else console.log('Launch readiness already activated.');
  console.log('Sections: #documentation / #impact / #collaboration');
  console.log('SEO: run configure-site-url.cjs with the confirmed public URL before deployment.');
} catch(error) { console.error(error.message); process.exitCode=1; }
