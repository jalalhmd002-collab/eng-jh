/* ======================================================== */
/* دعم تطبيق الويب التقدمي (PWA Service Worker & Install)   */
/* ======================================================== */
let deferredInstallPrompt = null;
let isIosDevice = false;

function initPwaSupport() {
    if (location.protocol !== "file:" && window.isSecureContext && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch((error) => {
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
    if (!banner) return;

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
