const fs=require('node:fs'); const path=require('node:path'); const assert=require('node:assert/strict');
let failures=0, count=0;
function check(name, fn) { try { fn(); count++; console.log('PASS '+name); } catch(e) { failures++; console.error('FAIL '+name+': '+e.message); } }
const read=f=>fs.readFileSync(f,'utf8');
const app=read('src/App.tsx');const nav=read('src/components/Navbar.tsx'); const html=read('index.html');
for(const [tag,id,file] of [['DocumentationCenter','documentation','DocumentationCenter'],['ImpactCalculator','impact','ImpactCalculator'],['Collaboration','collaboration','Collaboration']]) {
  check(tag+' mounted once and linked in navigation',()=>{assert.equal([...app.matchAll(new RegExp(`<${tag}\\s*/>`,'g'))].length,1);assert.ok(nav.includes(`href: '#${id}'`));assert.ok(read(`src/sections/${file}.tsx`).includes(`id="${id}"`));});
}
check('Previous sections preserved',()=>{for(const tag of ['Hero','CaseStudy','InvestigationLab','InteractiveArchitecture','TrustCenter','Videos','Developer']) assert.match(app,new RegExp(`<${tag}\\s*/>`));});
check('Social preview exists',()=>{assert.ok(fs.statSync('public/images/social-preview.jpg').size>10000);});
check('Metadata and social card type',()=>{assert.match(html,/charset="UTF-8"/i);assert.match(html,/name="description"/);assert.match(html,/application\/ld\+json/);assert.match(html,/summary_large_image/);});
check('JSON-LD parses',()=>{const match=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);assert.ok(match);assert.equal(JSON.parse(match[1]).name,'AquaMind AI');});
let calculate;
check('Load actual calculator module',()=>{ const calculator = require(path.resolve('src/data/impact.ts')); calculate = calculator.calculateImpact; assert.equal(typeof calculate,'function'); });
for(const [name,input,expected] of [
 ['Default calculation',{capacity:1000,decline:18,value:.65,days:30},3510],['No loss',{capacity:1000,decline:0,value:.65,days:30},0],['Total loss',{capacity:1000,decline:100,value:1,days:1},1000],['Zero water value',{capacity:1000,decline:18,value:0,days:30},0],['Invalid negative capacity',{capacity:-1,decline:18,value:.65,days:30},null],['Invalid percentage',{capacity:1000,decline:101,value:.65,days:30},null],['Invalid fractional days',{capacity:1000,decline:18,value:.65,days:1.5},null],['Invalid missing value',{capacity:NaN,decline:18,value:.65,days:30},null]]) check(name,()=>assert.equal(calculate(input)?.grossValue??null,expected));
check('No raw private keys or training-program branding in active additions',()=>{for(const f of ['src/sections/Collaboration.tsx','src/sections/DocumentationCenter.tsx','src/sections/ImpactCalculator.tsx','src/data/documentation.ts','index.html'])assert.doesNotMatch(read(f),/LLM4Yemen|GEMINI_API_KEY\s*=/i);});
if(fs.existsSync('dist/index.html'))check('Production build contains referenced local assets',()=>{const d=read('dist/index.html'); for(const match of d.matchAll(/(?:src|href)="(\.\/assets\/[^"?#]+)"/g)) assert.ok(fs.existsSync(path.join('dist',match[1])),match[1]); assert.ok(fs.existsSync('dist/images/social-preview.jpg'));});else console.log('SKIP dist checks: run npm.cmd run build first.');
if(html.includes('<!-- AquaMind public URL -->'))check('Canonical and sitemap generated',()=>{assert.match(html,/rel="canonical" href="https:\/\//);assert.ok(fs.existsSync('public/sitemap.xml'));assert.ok(fs.existsSync('public/robots.txt'));});else console.log('PENDING public URL: configure before deployment.');
console.log(`${count} passed; ${failures} failed. Browser, live service, and Lighthouse checks remain separate.`);process.exitCode=failures?1:0;
