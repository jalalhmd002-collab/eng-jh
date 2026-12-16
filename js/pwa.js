/* ======================================================== */
/* دعم تطبيق الويب التقدمي (PWA Service Worker & Install)   */
/* ======================================================== */
let deferredInstallPrompt = null;
let isIosDevice = false;

function initPwaSupport() {
    if (location.protocol !== "file:" && window.isSecureContext && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(watchUpdates).catch((error) => {
            console.warn('Service worker registration failed:', error);
        });
    }

    const isStandalone = window.matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)').matches || document.referrer.startsWith('android-app://') || window.navigator.standalone === true;
    let dismissed = false;
    try {
        dismissed = sessionStorage.getItem('jh_pwa_banner_dismissed') === '1';
    } catch (e) {}

    if (isStandalone || dismissed) return;

    const ua = window.navigator.userAgent || '';
    isIosDevice = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        showPwaBanner(false);
    });

    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        hidePwaBanner();
        showToast('تم تثبيت التطبيق بنجاح على جهازك');
    });

    if (isIosDevice) {
        setTimeout(() => showPwaBanner(true), 1200);
    }
}
function showPwaBanner(isIos) {
    const banner = document.getElementById('pwaInstallBanner');
    const iosBox = document.getElementById('pwaIosInstructions');
    const actionBtn = document.getElementById('pwaInstallActionBtn');
    if (!banner || !document.getElementById('updateBanner').hidden) return;

    if (isIos) {
        iosBox.style.display = 'flex';
        actionBtn.innerText = 'طريقة التثبيت';
    } else {
        iosBox.style.display = 'none';
        actionBtn.innerText = 'تثبيت التطبيق';
    }
    banner.hidden = false;
    banner.classList.add('show');
}

function hidePwaBanner() {
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) {
        banner.hidden = true;
        banner.classList.remove('show');
    }
}

function dismissPwaBanner() {
    hidePwaBanner();
    try {
        sessionStorage.setItem('jh_pwa_banner_dismissed', '1');
    } catch (e) {}
}

async function triggerPwaInstall() {
    if (deferredInstallPrompt) {
        const prompt = deferredInstallPrompt;
        deferredInstallPrompt = null;
        hidePwaBanner();
        try {
            await prompt.prompt();
        } catch {
            showToast('تعذّر فتح نافذة التثبيت');
        }
    } else if (isIosDevice) {
        showToast('اضغط على زر المشاركة بالأسفل ثم "إضافة إلى الصفحة الرئيسية"');
    } else {
        hidePwaBanner();
    }
}

async function readVersion(remote = false) {
    // الرابط العادي من النسخة المحلية. الاستعلام يتجاوز ذاكرة العامل ويفحص الخادم.
    const response = await fetch(remote ? './version.json?check' : './version.json', {
        cache: 'no-store', signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error('Version unavailable');
    const { version } = await response.json();
    if (!Number.isSafeInteger(version) || version < 1) throw new Error('Invalid version');
    return version;
}

function downloadUpdate(worker) {
    return new Promise((resolve, reject) => {
        const channel = new MessageChannel();
        const timer = setTimeout(() => {
            channel.port1.close();
            reject(new Error('Update timeout'));
        }, 90000);
        channel.port1.onmessage = ({ data }) => {
            clearTimeout(timer);
            channel.port1.close();
            if (data) resolve();
            else reject(new Error('Download failed'));
        };
        worker.postMessage({ type: 'DOWNLOAD_RELEASE' }, [channel.port2]);
    });
}

async function watchUpdates(registration) {
    const banner = document.getElementById('updateBanner');
    const title = document.getElementById('updateTitle');
    const check = document.getElementById('checkUpdate');
    const apply = document.getElementById('applyUpdate');
    const later = document.getElementById('laterUpdate');
    const defaultLabel = check.textContent;
    const service = navigator.serviceWorker;
    let applying = false;
    let dismissed = null;
    let latest = 0;
    let workerChanged = false;
    let lastCheck = 0;
    let activationTimer;

    await service.ready;
    const running = await readVersion();
    try {
        if (sessionStorage.getItem('jh_update_pending')) {
            sessionStorage.removeItem('jh_update_pending');
            showToast('تم تثبيت التحديث بنجاح');
        }
    } catch {}

    function pendingUpdate() {
        return registration.waiting || (workerChanged ? 'worker' : latest > running ? latest : null);
    }

    function offer(manual = false) {
        const pending = pendingUpdate();
        if (!pending || applying) return false;
        check.textContent = 'عرض التحديث المتاح';
        if (manual || dismissed !== pending) {
            hidePwaBanner();
            title.textContent = latest > running ? 'يتوفر تحديث جديد · الإصدار ' + latest : 'تحديث جديد جاهز';
            banner.hidden = false;
        }
        return true;
    }

    function watchInstall() {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
            if (worker.state === 'installed') offer();
        });
    }

    async function checkForUpdates(manual = false) {
        if (applying || check.disabled || (manual && offer(true))) return;
        if (!navigator.onLine) {
            if (manual) showToast('اتصل بالإنترنت للتحقق من التحديثات');
            return;
        }
        lastCheck = Date.now();
        check.disabled = true;
        if (manual) check.textContent = 'جارٍ التحقق…';
        try {
            if (!registration.installing && !registration.waiting) {
                registration.update().catch(() => {});
            }
            latest = await readVersion(true);
            if (!offer(manual) && manual) showToast('لديك أحدث إصدار');
        } catch {
            if (manual) showToast('تعذّر التحقق من التحديثات. حاول مرة أخرى.');
        } finally {
            check.disabled = false;
            if (!pendingUpdate()) check.textContent = defaultLabel;
        }
    }

    function reopen() {
        try { sessionStorage.setItem('jh_update_pending', '1'); } catch {}
        location.reload();
    }

    check.hidden = false;
    check.onclick = () => checkForUpdates(true);
    later.onclick = () => {
        dismissed = pendingUpdate();
        banner.hidden = true;
    };
    function retryUpdate() {
        applying = false;
        apply.disabled = later.disabled = false;
        apply.textContent = 'إعادة المحاولة';
        title.textContent = 'تعذّر التحديث. تحقّق من اتصال الإنترنت.';
    }

    apply.onclick = async () => {
        if (applying) return;
        applying = true;
        apply.disabled = later.disabled = true;
        apply.textContent = 'جارٍ تثبيت التحديث…';
        try {
            if (registration.waiting) {
                activationTimer = setTimeout(retryUpdate, 20000);
                registration.waiting.postMessage({ type: 'APPLY_UPDATE' });
                return;
            }
            if (!workerChanged && await readVersion() < latest) {
                apply.textContent = 'جارٍ تنزيل التحديث…';
                await downloadUpdate(service.controller || registration.active);
                if (await readVersion() < latest) throw new Error('Outdated cache');
            }
            reopen();
        } catch {
            clearTimeout(activationTimer);
            retryUpdate();
        }
    };

    service.addEventListener('controllerchange', () => {
        clearTimeout(activationTimer);
        if (applying) return reopen();
        workerChanged = true;
        offer();
    });
    registration.addEventListener('updatefound', watchInstall);
    watchInstall();
    offer();
    checkForUpdates();
    window.addEventListener('online', () => checkForUpdates());
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && Date.now() - lastCheck > 15000) checkForUpdates();
    });
    setInterval(() => {
        if (!document.hidden) checkForUpdates();
    }, 15 * 60 * 1000);
}
