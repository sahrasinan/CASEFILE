// Çevrimdışı destek: kurulumda tüm uygulama dosyalarını önbelleğe alır.
const ONBELLEK = "casefile-v2";
// Dosya listesi deploy sırasında fix-dist.js tarafından otomatik doldurulur.
const DOSYALAR = /*PRECACHE*/ [];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(ONBELLEK).then(async (c) => {
      await Promise.all(
        ["./", ...DOSYALAR].map((d) => c.add(d).catch(() => {}))
      );
      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== ONBELLEK).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((cevap) => {
        if (cevap && cevap.ok) {
          const kopya = cevap.clone();
          caches.open(ONBELLEK).then((c) => c.put(e.request, kopya));
        }
        return cevap;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true }).then(
          (x) =>
            x ||
            (e.request.mode === "navigate" ? caches.match("./") : undefined) ||
            Response.error()
        )
      )
  );
});