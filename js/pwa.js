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

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    let dismissed = false;
    try {
        dismissed = sessionStorage.getItem('jh_pwa_banner_dismissed') === '1';
    } catch (e) {}

    if (isStandalone || dismissed) return;

    const ua = window.navigator.userAgent || '';
    isIosDevice = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isMobile = isIosDevice || /Android/i.test(ua);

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
    } else if (isMobile) {
        setTimeout(() => {
            if (!deferredInstallPrompt) {
                showPwaBanner(false);
            }
        }, 2500);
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
    banner.classList.add('show');
}

function hidePwaBanner() {
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.classList.remove('show');
}

function dismissPwaBanner() {
    hidePwaBanner();
    try {
        sessionStorage.setItem('jh_pwa_banner_dismissed', '1');
    } catch (e) {}
}

async function triggerPwaInstall() {
    if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choiceResult = await deferredInstallPrompt.userChoice;
        if (choiceResult && choiceResult.outcome === 'accepted') {
            hidePwaBanner();
        }
        deferredInstallPrompt = null;
        return;
    }

    if (isIosDevice) {
        const iosBox = document.getElementById('pwaIosInstructions');
        iosBox.style.display = 'flex';
        showToast('اضغط على زر المشاركة بالأسفل ثم "إضافة إلى الصفحة الرئيسية"');
    } else {
        showToast('افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "الإضافة إلى الشاشة الرئيسية"');
    }
}

function watchUpdates(registration) {
    const banner = document.getElementById('updateBanner');
    const check = document.getElementById('checkUpdate');
    const apply = document.getElementById('applyUpdate');
    const later = document.getElementById('laterUpdate');
    const defaultLabel = check.textContent;
    let applying = false;
    let lastCheck = Date.now();

    function offerUpdate() {
        if (!registration.waiting || !navigator.serviceWorker.controller) return;
        hidePwaBanner();
        check.textContent = 'عرض التحديث المتاح';
        banner.hidden = false;
    }

    function watchInstall() {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
            if (worker.state === 'installed') offerUpdate();
            if (worker.state === 'redundant' && !registration.waiting && !applying) {
                showToast('تعذّر تنزيل التحديث. حاول مجددًا لاحقًا.');
            }
        });
    }

    async function checkForUpdates(manual = false) {
        if (registration.waiting) {
            if (manual) offerUpdate();
            return;
        }
        if (check.disabled || applying) return;
        if (!navigator.onLine) {
            if (manual) showToast('اتصل بالإنترنت للتحقق من التحديثات');
            return;
        }
        lastCheck = Date.now();
        check.disabled = true;
        if (manual) check.textContent = 'جارٍ التحقق…';
        try {
            if (!registration.installing) await registration.update();
            if (registration.waiting) offerUpdate();
            else if (manual) showToast(registration.installing ? 'جارٍ تنزيل التحديث…' : 'لديك أحدث إصدار');
        } catch {
            if (manual) showToast('تعذّر التحقق من التحديثات. حاول مرة أخرى.');
        } finally {
            check.disabled = false;
            if (!registration.waiting) check.textContent = defaultLabel;
        }
    }

    check.hidden = false;
    check.onclick = () => checkForUpdates(true);
    later.onclick = () => { banner.hidden = true; };
    apply.onclick = () => {
        if (applying) return;
        if (!registration.waiting) {
            banner.hidden = true;
            checkForUpdates(true);
            return;
        }
        applying = true;
        apply.disabled = later.disabled = true;
        apply.textContent = 'جارٍ التحديث…';
        registration.waiting.postMessage({ type: 'APPLY_UPDATE' });
    };

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        // لا نعيد تحميل جلسات أخرى قد تحتوي على حسابات غير محفوظة.
        if (applying) {
            applying = false;
            location.reload();
        } else {
            banner.hidden = true;
            check.textContent = defaultLabel;
        }
    });
    registration.addEventListener('updatefound', watchInstall);
    watchInstall();
    offerUpdate();
    if (registration.active) checkForUpdates();
    window.addEventListener('online', () => checkForUpdates());
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && Date.now() - lastCheck > 60000) checkForUpdates();
    });
    setInterval(() => {
        if (!document.hidden) checkForUpdates();
    }, 30 * 60 * 1000);
}
