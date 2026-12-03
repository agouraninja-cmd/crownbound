// The phone's Quest Board, kept for when there is no network: the app's own
// files (its page, script, style, icon) are remembered as they are fetched, so
// the board still opens in a tunnel or on a plane and shows the save as it last
// stood. Only this folder (app/) and the build's assets beside it are in its
// keeping — never the game's own page, and never the server (the account and
// the Sage are always asked live; the board keeps its own queue of unsent deeds).
//
// The page itself is fetched fresh whenever the network answers (a new build is
// seen at the next opening); its hashed assets never change under a name, so a
// kept one is always right.
const KEEP = 'crownbound-board-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('crownbound-board-') && n !== KEEP).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // the server, the fonts: not ours to keep
  const scope = new URL('./', location.href).pathname; // …/app/
  const assets = new URL('../assets/', location.href).pathname; // the build's hashed files, beside it
  const ours = url.pathname.startsWith(scope) || url.pathname.startsWith(assets);
  if (!ours) return;
  const hashed = url.pathname.startsWith(assets) || url.pathname.startsWith(`${scope}assets/`);
  e.respondWith(
    (async () => {
      const cache = await caches.open(KEEP);
      if (hashed) {
        const kept = await cache.match(req);
        if (kept) return kept;
      }
      try {
        const fresh = await fetch(req);
        if (fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        const kept = (await cache.match(req)) ?? (req.mode === 'navigate' ? await cache.match(scope) : null);
        if (kept) return kept;
        throw err;
      }
    })()
  );
});
