const V="expenses-2",F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));skipWaiting()});
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// сначала сеть, без неё сохранённая копия: приложение открывается и без интернета
addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(q=>q.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))))});
