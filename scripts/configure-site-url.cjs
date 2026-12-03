// Run only after selecting the actual public address, then rebuild/deploy.
const fs=require('node:fs');
const path=require('node:path');
const root=process.cwd();
try {
  if (!process.argv[2]) throw new Error('Usage: node scripts/configure-site-url.cjs https://YOUR-PUBLIC-HOST/PATH/');
  const url=new URL(process.argv[2]);
  if (url.protocol!=='https:' || url.username || url.password || url.search || url.hash || /[<>"\s]/.test(url.href)) throw new Error('Use a public HTTPS base URL without a query, fragment or credentials.');
  if (!url.pathname.endsWith('/')) url.pathname+='/';
  const base=url.href; const image=new URL('images/social-preview.jpg',base).href;
  const htmlPath=path.join(root,'index.html');
  let html=fs.readFileSync(htmlPath,'utf8').replace(/^\uFEFF/,'');
  if (!html.includes('<!-- AquaMind launch metadata -->')) throw new Error('Activate launch readiness first.');
  if (!fs.existsSync(path.join(root,'public/images/social-preview.jpg'))) throw new Error('Missing social image.');
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const block=`<!-- AquaMind public URL -->\n    <link rel="canonical" href="${esc(base)}" />\n    <meta property="og:url" content="${esc(base)}" />\n    <meta property="og:image" content="${esc(image)}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="AquaMind AI reverse osmosis diagnostic workspace" />\n    <meta name="twitter:image" content="${esc(image)}" />\n    <!-- /AquaMind public URL -->`;
  const old=/<!-- AquaMind public URL -->[\s\S]*?<!-- \/AquaMind public URL -->/;
  html=old.test(html)?html.replace(old,()=>block):html.replace('<!-- /AquaMind launch metadata -->',`<!-- /AquaMind launch metadata -->\n    ${block}`);
  fs.writeFileSync(htmlPath,html,'utf8');
  fs.writeFileSync(path.join(root,'public/sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${esc(base)}</loc></url></urlset>\n`);
  fs.writeFileSync(path.join(root,'public/robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml',base).href}\n`);
  console.log('Public URL configured: '+base);
  if (url.pathname!=='/') console.log('Note: crawlers use robots.txt at the host root. On a project subpath, submit sitemap.xml directly to Search Console.');
  console.log('Rebuild and verify the published canonical, image and sitemap URLs.');
} catch(error) { console.error(error.message);process.exitCode=1; }
