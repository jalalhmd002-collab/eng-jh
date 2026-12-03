const CACHE_PREFIX = `jh-calc-offline:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v1`;
const APP_SHELL = new URL('./index.html', self.registration.scope).href;
const ASSETS = new Set([
    './manifest.json',
    './icon.png',
    './favicon.ico',
    './icon-192.png',
    './icon-512.png',
    './icon-maskable-512.png',
    './apple-touch-icon.png'
].map((path) => new URL(path, self.registration.scope).href));

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll([APP_SHELL, ...ASSETS].map((url) => new Request(url, { cache: 'reload' })));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
            .map((name) => caches.delete(name)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    url.search = '';

    if (request.mode === 'navigate' && (url.href === self.registration.scope || url.href === APP_SHELL)) {
        event.respondWith(fetch(request).catch(async () => {
            const cache = await caches.open(CACHE_NAME);
            return (await cache.match(APP_SHELL)) || Response.error();
        }));
    } else if (ASSETS.has(request.url)) {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE_NAME);
            return (await cache.match(request)) || fetch(request);
        })());
    }
});
