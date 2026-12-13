/* Old TK SchoolHub worker replaced on 13 Dec 2026 (renamed TK Life): clears the old caches and removes itself. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of ['hub-static', 'hub-badge']) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://student69-debug.github.io/TK-Life/');
})()));
