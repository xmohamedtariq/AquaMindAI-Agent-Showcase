// Static release preflight; not a penetration test or a full secret scanner.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = process.cwd();
let passed = 0, failed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log('PASS ' + name); }
  catch (e) { failed++; console.error('FAIL ' + name + ': ' + e.message); }
}
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
function files(dir) {
  return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => {
    const file = path.join(dir,e.name);
    if (e.isSymbolicLink()) throw new Error('Unexpected symlink: ' + path.relative(root,file));
    return e.isDirectory() ? files(file) : [file];
  });
}
let base;
try {
  base = new URL(process.argv[2]);
  assert.equal(base.protocol, 'https:');
  assert.ok(!base.username && !base.password && !base.search && !base.hash);
  if (!base.pathname.endsWith('/')) base.pathname += '/';
} catch { console.error('Usage: node scripts/check-public-release.cjs https://USERNAME.github.io/REPOSITORY/'); process.exit(1); }
check('Production HTML exists', () => assert.ok(fs.statSync('dist/index.html').size > 0));
check('Canonical and sharing metadata match release URL', () => {
  const html = read('dist/index.html');
  assert.ok(html.includes(`rel="canonical" href="${base.href}"`), 'Wrong canonical URL');
  assert.ok(html.includes(`property="og:url" content="${base.href}"`), 'Wrong og:url');
  assert.ok(html.includes(`property="og:image" content="${new URL('images/social-preview.jpg',base).href}"`), 'Wrong social image URL');
  assert.match(html, /<html\s+lang="en"/i);
});
check('Sitemap and robots metadata', () => {
  assert.ok(read('dist/sitemap.xml').includes(`<loc>${base.href}</loc>`));
  assert.ok(read('dist/robots.txt').includes(new URL('sitemap.xml',base).href));
});
check('Built HTML uses existing static assets under the release path', () => {
  const html = read('dist/index.html'); let count = 0;
  for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    const ref = m[1];
    if (/^(?:https?:|mailto:|data:|\/\/)/i.test(ref)) continue;
    const url = new URL(ref,base);
    assert.ok(url.pathname.startsWith(base.pathname), 'Asset outside project path: ' + ref);
    const rel = decodeURIComponent(url.pathname.slice(base.pathname.length));
    const dest = path.resolve(root,'dist',rel);
    assert.ok(dest.startsWith(path.resolve(root,'dist')+path.sep) && fs.statSync(dest).isFile(), 'Missing asset: '+ref);
    if (rel.startsWith('assets/')) count++;
  }
  assert.ok(count >= 2,'Expected production CSS and JS bundles');
  assert.ok(!html.includes('/src/main.tsx'),'Development entry remains');
});
check('Required product and brand images exist', () => {
  for (const rel of ['brand-mark.svg','agent-dashboard.webp','developer-portrait.webp','mt-brand.png','social-preview.jpg','mosaic/investigation.webp','mosaic/operating-metrics.webp','mosaic/performance-metrics.webp','mosaic/flow-trend.webp','mosaic/system-view.webp']) {
    assert.ok(fs.statSync(path.join('dist/images',rel)).size>0,rel);
  }
});
check('All intended public documents and images copied', () => {
  for (const file of files('public')) {
    const rel=path.relative('public',file);
    assert.ok(fs.statSync(path.join('dist',rel)).isFile(),rel);
  }
});
check('No obvious private files or key patterns in published files', () => {
  const secret = /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----|AIza[0-9A-Za-z_-]{35}\b|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{32,}|AKIA[0-9A-Z]{16}/;
  for (const file of files('dist')) {
    const rel = path.relative('dist',file);
    assert.ok(!rel.split(path.sep).some(n=>/^\.env(?:\.|$)|^\.git$|^id_(?:rsa|ed25519)(?:\.|$)|^(?:credentials|secrets)\.json$|\.(?:pem|p12|pfx|key|db|sqlite3?)$/i.test(n)), 'Review private file: '+rel);
    if (/\.(?:html|js|css|json|jsonl|txt|csv|xml|svg|map)$/i.test(file)) assert.ok(!secret.test(fs.readFileSync(file,'utf8')), 'Possible secret pattern in '+rel+' (value not printed)');
  }
});
check('No training-program branding in public HTML or JS', () => {
  for(const file of files('dist').filter(f=>/\.(?:html|js)$/i.test(f))) assert.doesNotMatch(fs.readFileSync(file,'utf8'),/llm4yemen/i,'Review branding in '+path.relative(root,file));
});
console.log(`${passed} passed; ${failed} failed. Static release preflight only; browser, Lighthouse, security and live investigation remain separate.`);
process.exitCode = failed ? 1 : 0;
