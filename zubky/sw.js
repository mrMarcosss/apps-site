// Після зміни файлів збільш номер версії, щоб планшет оновив кеш.
const NAME='zubky-v1';
const FILES=['./','manifest.webmanifest','three.min.js','icon-180.png','icon-192.png','icon-512.png',
 'nunito-cyrillic-800.woff2','nunito-cyrillic-900.woff2','nunito-latin-800.woff2','nunito-latin-900.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zubky-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
