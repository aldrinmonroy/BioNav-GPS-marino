const CACHE_NAME = "bionav-gps-v1.0.1";
const TILE_CACHE_NAME = "bionav-tiles-v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.css",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.js",
  "https://cdn.jsdelivr.net/npm/@turf/turf@7/turf.min.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          APP_SHELL.map((url) =>
            cache.add(new Request(url, { cache: "reload" })).catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const validCaches = [CACHE_NAME, TILE_CACHE_NAME];
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !validCaches.includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isMapTileRequest(urlObj) {
  const host = urlObj.hostname;
  return (
    host.includes("tile.openstreetmap.org") ||
    host.includes("arcgisonline.com") ||
    /\/tile\/\d+\/\d+\/\d+/i.test(urlObj.pathname)
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // 1. Tiles de mapa: intentar red con timeout corto y caer a caché o 204 sin bloquear
  if (isMapTileRequest(url)) {
    event.respondWith(
      (async () => {
        const tileCache = await caches.open(TILE_CACHE_NAME);
        const cachedTile = await tileCache.match(req);

        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 3500);
          const netRes = await fetch(req, { signal: controller.signal });
          clearTimeout(timer);

          if (netRes && netRes.ok) {
            tileCache.put(req, netRes.clone()).catch(() => null);
            return netRes;
          }
        } catch (err) {
          // Sin red o timeout en campo/mar
        }

        if (cachedTile) return cachedTile;
        return new Response("", { status: 204, statusText: "Offline Tile" });
      })()
    );
    return;
  }

  // 2. Navegación de página: network-first con fallback a index.html cacheado
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy)).catch(() => null);
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match("./index.html");
          return cached || caches.match("./");
        })
    );
    return;
  }

  // 3. Recursos estáticos y librerías: cache-first con actualización en segundo plano
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);

      const networkFetch = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === "opaque")) {
            cache.put(req, res.clone()).catch(() => null);
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        networkFetch;
        return cached;
      }

      const fresh = await networkFetch;
      return fresh || new Response("Recurso no disponible sin conexión", { status: 503 });
    })()
  );
});
