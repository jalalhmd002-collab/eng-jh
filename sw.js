const CACHE_PREFIX = `jh-calc-offline:${self.registration.scope}:`;
// ارفع رقم الإصدار مع كل نشر حتى تكتشف الهواتف الملفات الجديدة.
const CACHE_NAME = `${CACHE_PREFIX}v4`;
const APP_SHELL = new URL('./index.html', self.registration.scope).href;
const ASSETS = new Set([
    './manifest.json',
    './css/base.css',
    './css/tools.css',
    './css/boq.css',
    './css/overlays.css',
    './js/common.js',
    './js/tools.js',
    './js/geometry.js',
    './js/build-forms.js',
    './js/build.js',
    './js/build-calculations.js',
    './js/boq.js',
    './js/calculator.js',
    './js/pwa.js',
    './js/app.js',
    './icons/favicon.ico',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/icon-maskable-512.png',
    './icons/apple-touch-icon.png'
].map((path) => new URL(path, self.registration.scope).href));

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll([APP_SHELL, ...ASSETS].map((url) => new Request(url, { cache: 'reload' })));
    })());
});

self.addEventListener('message', (event) => {
    if (event.data?.type === 'APPLY_UPDATE') {
        event.waitUntil(self.skipWaiting());
    }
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
        event.respondWith((async () => {
            const cache = await caches.open(CACHE_NAME);
            return (await cache.match(APP_SHELL)) || fetch(request);
        })());
    } else if (ASSETS.has(request.url)) {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE_NAME);
            return (await cache.match(request)) || fetch(request);
        })());
    }
});
