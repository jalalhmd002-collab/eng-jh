const CACHE_PREFIX = `jh-calc-offline:${self.registration.scope}:`;
// رقم إصدار التطبيق في version.json. هذا الاسم ثابت لتحديث الملفات دفعة واحدة.
const CACHE_NAME = `${CACHE_PREFIX}releases-2`;
const APP_SHELL = new URL('./index.html', self.registration.scope).href;
const ASSETS = new Set([
    './version.json',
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
    './icons/favicon.ico?icon=triangle-7',
    './icons/icon-192.png?icon=triangle-7',
    './icons/icon-512.png?icon=triangle-7',
    './icons/icon-maskable-512.png?icon=triangle-7',
    './icons/apple-touch-icon.png?icon=triangle-7'
].map((path) => new URL(path, self.registration.scope).href));

// addAll يحدّث الدفعة كاملة أو يترك النسخة السابقة سليمة عند فشل أي ملف.
async function downloadRelease() {
    const cache = await caches.open(CACHE_NAME);
    const requests = [APP_SHELL, ...ASSETS].map(url => new Request(url, { cache: 'reload' }));
    await cache.addAll(requests);
}

self.addEventListener('install', event => {
    event.waitUntil(downloadRelease());
});

let downloading;
self.addEventListener('message', event => {
    if (event.data?.type === 'APPLY_UPDATE') {
        // التوافق مع زر التحديث في الإصدارات السابقة وعند تغيير العامل نفسه.
        event.waitUntil(self.skipWaiting());
    } else if (event.data?.type === 'DOWNLOAD_RELEASE') {
        if (!downloading) downloading = downloadRelease().finally(() => { downloading = null; });
        event.waitUntil(downloading.then(
            () => event.ports[0].postMessage(true),
            () => event.ports[0].postMessage(false)
        ));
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
