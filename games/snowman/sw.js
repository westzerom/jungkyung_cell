// 인터넷이 되면 늘 새 것을 받고, 안 되면 마지막에 받은 것으로 연다
const C='snowman-app';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','Galmuri11.woff2'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  const k=q.mode==='navigate'||u.pathname.endsWith('/snowman/')?'./':q;
  e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(s=>s.put(k,c)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
