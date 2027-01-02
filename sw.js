/* RoboCAD service worker: network-first (selalu ambil versi terbaru bila online), cadangan cache untuk offline */
const CACHE = "robocad-v20270102c";
const CORE = ["./", "./index.html", "./viewer_3d.html", "./css/index.css", "./css/viewer_3d.css", "./js/index.js", "./js/viewer_3d.js", "./manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || !/^https?:/.test(req.url)) return;
  e.respondWith(fetch(req, req.mode === "navigate" ? undefined : { cache: "no-cache" }).then(res => {
    if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: false }).then(r => r || caches.match(req, { ignoreSearch: true }))));
});
