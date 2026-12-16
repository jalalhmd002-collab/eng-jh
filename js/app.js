let currentView = 'home'; // 'home' | 'geom' | 'build' | 'boq'
/* ======================================================== */
/* إدارة الوضع الليلي الدافئ (Warm Slate Gray Dark Mode)     */
/* ======================================================== */
function initTheme() {
    try {
        const savedTheme = localStorage.getItem('jh_calc_theme_mode');
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const useDark = savedTheme ? savedTheme === 'dark' : prefersDark;
        applyTheme(useDark, false);
    } catch (e) {
        applyTheme(false, false);
    }
}

function toggleDarkMode() {
    const isCurrentlyDark = document.body.classList.contains('dark-mode');
    applyTheme(!isCurrentlyDark, true);
}

function applyTheme(isDark, persist) {
    document.body.classList.toggle('dark-mode', isDark);
    document.getElementById('themeLabel').textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
    const moonIcon = document.getElementById('themeIconMoon');
    const sunIcon = document.getElementById('themeIconSun');
    const metaTheme = document.getElementById('metaThemeColor');

    if (moonIcon) moonIcon.style.display = isDark ? 'none' : 'block';
    if (sunIcon) sunIcon.style.display = isDark ? 'block' : 'none';
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#1E293B' : '#2563EB');

    if (persist) {
        try {
            localStorage.setItem('jh_calc_theme_mode', isDark ? 'dark' : 'light');
        } catch (e) {}
    }
}
// العودة إلى الشاشة الرئيسية (شبكة الأيقونات)
function goHome() {
    currentView = 'home';
    document.getElementById('view-home').style.display = 'flex';
    document.getElementById('section-geom').style.display = 'none';
    document.getElementById('section-build').style.display = 'none';
    document.getElementById('section-boq').style.display = 'none';
}

// فتح أداة محددة من الشبكة الرئيسية
function openTool(category, itemKey) {
    document.getElementById('view-home').style.display = 'none';
    document.getElementById('section-boq').style.display = 'none';

    if (category === 'geom') {
        currentView = 'geom';
        currentGeomShape = itemKey;
        document.getElementById('section-geom').style.display = 'flex';
        document.getElementById('section-build').style.display = 'none';
        document.getElementById('geomActiveTitle').innerText = toolTitles[itemKey] || 'حاسبة هندسية';
        const geomBadgeEl = document.getElementById('geomHeaderBadge');
        if (geomBadgeEl && toolHeaderSvgs[itemKey]) {
            geomBadgeEl.innerHTML = toolHeaderSvgs[itemKey];
        }
        hideGeomError();
        hideGeomResults();
        renderGeomFields();
    } else if (category === 'build') {
        currentView = 'build';
        document.getElementById('section-geom').style.display = 'none';
        document.getElementById('section-build').style.display = 'flex';
        document.getElementById('buildActiveTitle').innerText = toolTitles[itemKey] || 'كميات البناء';

        if (itemKey === 'col' || itemKey === 'foot' || itemKey === 'beam') {
            switchBuildTab('struct');
            setStructElement(itemKey);
        } else {
            switchBuildTab(itemKey);
        }

        // توحيد لون الشارة وأيقونتها والزر الأساسي حسب نوع البند
        const isMasonry = itemKey === 'walls' || itemKey === 'stone';
        const badgeEl = document.getElementById('buildHeaderBadge');
        const calcBtnEl = document.getElementById('buildPrimaryCalcBtn');
        if (badgeEl) {
            badgeEl.className = `tool-squircle-badge ${isMasonry ? 'badge-masonry' : 'badge-concrete'}`;
            if (toolHeaderSvgs[itemKey]) {
                badgeEl.innerHTML = toolHeaderSvgs[itemKey];
            }
        }
        if (calcBtnEl) {
            calcBtnEl.className = `btn-action-primary ${isMasonry ? 'btn-grad-masonry' : 'btn-grad-concrete'}`;
        }
    }
}

// فتح شاشة كشف الكميات (BOQ)
function openBoqView() {
    currentView = 'boq';
    document.getElementById('view-home').style.display = 'none';
    document.getElementById('section-geom').style.display = 'none';
    document.getElementById('section-build').style.display = 'none';
    document.getElementById('section-boq').style.display = 'flex';
    renderBoqTable();
}

const appMenu = document.getElementById('appMenu');
document.addEventListener('click', (event) => {
    if (!appMenu.contains(event.target) || event.target.closest('button')) appMenu.open = false;
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && appMenu.open) {
        appMenu.open = false;
        appMenu.querySelector('summary').focus();
    }
});
document.addEventListener('focusin', (event) => {
    if (!appMenu.contains(event.target)) appMenu.open = false;
});

initTheme();
loadBoqFromStorage();
goHome();
initPwaSupport();
