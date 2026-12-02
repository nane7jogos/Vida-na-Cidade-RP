// Vida na Cidade RP - service worker. Cuida SÓ deste jogo (pasta do repositório Vida-na-Cidade-RP).
// Cache com prefixo próprio "vidacidaderp-"; no activate apaga apenas caches com esse prefixo.
const PREFIX='vidacidaderp-';
const CACHE=PREFIX+'v15';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>fetch(u,{cache:'no-cache'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const mine=u.origin===location.origin&&u.pathname.startsWith(new URL('./',self.registration.scope).pathname);
  if(mine){// arquivos do jogo: rede primeiro (sem cache do navegador), cópia guardada só para jogar sem internet
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})
      .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):undefined))));return;}
  if(u.origin===location.origin)return;// nunca mexe em arquivos de outros jogos do mesmo endereço
  // bibliotecas e fontes de fora (three.js, Google Fonts): cópia guardada para funcionar offline
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));});
