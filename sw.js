/* Offline support: the page's own files are kept on the phone so it opens without a connection.
   Spotify is never stored; the player simply needs the internet. Bump CACHE with every release. */
const CACHE='afterglow-1.21';
const CORE=['./','index.html','privacy.html','CHANGELOG.md','manifest.webmanifest','assets/style.css','assets/fonts.css','assets/logo.svg',
 'assets/portfolio.js','assets/songs.js','assets/examples.js','assets/app.js','assets/gallery.js','assets/studio.js','assets/updates.js','assets/ownfile.js','assets/story.js','assets/early.js','assets/compare.js','assets/radio.js','assets/tour.js','assets/stats.js','assets/beatgrid.js',
 'assets/vendor/gsap.min.js','assets/vendor/ScrollTrigger.min.js','assets/vendor/qrcode.js','assets/icons/icon-192.png','assets/fonts/inter-400-normal.woff2','assets/fonts/inter-500-normal.woff2','assets/fonts/inter-600-normal.woff2','assets/fonts/space-mono-400-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 /* always the newest copy from the network, so a new page never runs with last version's scripts;
    the stored copy is only used when there is no connection */
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));});
