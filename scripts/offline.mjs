import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const base = path.resolve('out');
if (!fs.existsSync(base)) throw Error('No static build found in out/');
function walk(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((x) =>
      x.isDirectory() ? walk(path.join(dir, x.name)) : [path.join(dir, x.name)],
    );
}
const files = walk(base).filter(
  (f) => !f.endsWith('/sw.js') && !f.endsWith('.map'),
);
const urls = files
  .map(
    (f) =>
      '/' +
      path.relative(base, f).split(path.sep).map(encodeURIComponent).join('/'),
  )
  .sort();
const hash = crypto.createHash('sha256');
for (const f of files.sort()) hash.update(fs.readFileSync(f));
const cache = 'recall-v3-' + hash.digest('hex').slice(0, 16);
// Precache all exported content, chunks, fonts and RSC payloads. Never cache unrelated origins.
fs.writeFileSync(
  path.join(base, 'sw.js'),
  `const CACHE=${JSON.stringify(cache)};const ASSETS=${JSON.stringify(urls)};\nself.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);for(let i=0;i<ASSETS.length;i+=24)await c.addAll(ASSETS.slice(i,i+24));await self.skipWaiting()})()));\nself.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('recall-v3-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));\nself.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const u=new URL(e.request.url);e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate'){try{const res=await fetch(e.request);if(res.ok)return res}catch{}const route=u.pathname.endsWith('/')?u.pathname:u.pathname+'/';return await c.match(route+'index.html')||await c.match('/index.html')||Response.error()}const cached=await c.match(e.request)||await c.match(u.pathname);if(cached)return cached;return fetch(e.request)})())});\n`,
);
console.log(`Offline manifest generated: ${urls.length} assets, ${cache}`);
