// Service worker minimal : rend l'application installable.
// Aucune donnée n'est mise en cache : tout passe toujours par internet (données à jour).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
