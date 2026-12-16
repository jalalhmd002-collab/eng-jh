let activeTargetFieldId = null;
// إشعار غير مزعج
function showToast(msg) {
    const toast = document.getElementById('toastNotification');
    const text = document.getElementById('toastMsg');
    text.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2300);
}

// تنظيف المدخلات وتقييد الأرقام بعد الفاصلة بخانتين كحد أقصى
function cleanNumberInput(input) {
    const arabicNums = '٠١٢٣٤٥٦٧٨٩';
    const persianNums = '۰۱۲۳۴۵۶۷۸۹';
    let val = input.value
        .replace(/[٠-٩]/g, d => arabicNums.indexOf(d))
        .replace(/[۰-۹]/g, d => persianNums.indexOf(d))
        .replace(/,/g, '.');
    val = val.replace(/[^0-9.]/g, '');
    const parts = val.split('.');
    if (parts.length > 2) {
        val = parts[0] + '.' + parts.slice(1).join('');
    }
    if (val.includes('.')) {
        const [intPart, decPart] = val.split('.');
        val = intPart + '.' + decPart.slice(0, 2);
    }
    input.value = val;
}

// دالة التنسيق: خانتان كحد أقصى بعد الفاصلة
function fmt(num) {
    if (num === null || num === undefined || isNaN(num)) return '0';
    const rounded = Math.round((Number(num) + Number.EPSILON) * 100) / 100;
    return parseFloat(rounded.toFixed(2)).toString();
}

function getFloat(id) {
    const el = document.getElementById(id);
    if (!el || el.value.trim() === '') return null;
    const val = parseFloat(el.value);
    return isNaN(val) ? null : val;
}
