/* ======================================================== */
/* 4. محرك الآلة الحاسبة المنبثقة الذكية                    */
/* ======================================================== */
let calcCurrent = '0';
let calcPrev = null;
let calcOperation = null;
let calcResetDisplay = false;

function getCalcTarget() {
    const active = activeTargetFieldId && document.getElementById(activeTargetFieldId);
    if (active && active.offsetParent !== null) return active;
    const inputs = Array.from(document.querySelectorAll('input[type="text"]'))
        .filter(input => input.offsetParent !== null);
    return inputs.find(input => !input.value.trim()) || inputs[0];
}

document.querySelector('.pricing-section').addEventListener('focusin', (event) => {
    if (event.target.matches('input')) activeTargetFieldId = event.target.id;
});

function openCalcModal(fieldId) {
    if (fieldId) activeTargetFieldId = fieldId;
    document.querySelector('.calc-insert-btn').style.display = getCalcTarget() ? '' : 'none';
    document.getElementById('calcModal').style.display = 'flex';
}

function closeCalcModal() {
    document.getElementById('calcModal').style.display = 'none';
}

function closeModalOnOutside(e) {
    if (e.target.id === 'calcModal') closeCalcModal();
}

function updateCalcScreen() {
    document.getElementById('calcDisplay').innerText = calcCurrent;
    document.getElementById('calcSubExpr').innerText = (calcPrev !== null && calcOperation !== null) ? `${calcPrev} ${calcOperation}` : '';
}

function calcDigit(digit) {
    if (calcCurrent === '0' || calcResetDisplay) {
        calcCurrent = digit;
        calcResetDisplay = false;
    } else {
        if (calcCurrent.includes('.')) {
            const decPart = calcCurrent.split('.')[1];
            if (decPart && decPart.length >= 2) return;
        }
        calcCurrent += digit;
    }
    updateCalcScreen();
}

function calcDot() {
    if (calcResetDisplay) {
        calcCurrent = '0.';
        calcResetDisplay = false;
    } else if (!calcCurrent.includes('.')) {
        calcCurrent += '.';
    }
    updateCalcScreen();
}

function calcNegate() {
    if (calcCurrent !== '0') {
        calcCurrent = calcCurrent.startsWith('-') ? calcCurrent.substring(1) : '-' + calcCurrent;
        updateCalcScreen();
    }
}

function calcPercent() {
    let val = parseFloat(calcCurrent);
    if (!isNaN(val)) {
        calcCurrent = fmt(val / 100);
        updateCalcScreen();
    }
}

function calcBackspace() {
    if (calcResetDisplay) return;
    calcCurrent = calcCurrent.length > 1 ? calcCurrent.slice(0, -1) : '0';
    updateCalcScreen();
}

function calcClear() {
    calcCurrent = '0';
    calcPrev = null;
    calcOperation = null;
    calcResetDisplay = false;
    updateCalcScreen();
}

function calcOp(op) {
    if (calcOperation !== null && !calcResetDisplay) calcEquals();
    calcPrev = calcCurrent;
    calcOperation = op;
    calcResetDisplay = true;
    updateCalcScreen();
}

function calcEquals() {
    if (calcPrev === null || calcOperation === null) return;
    const prev = parseFloat(calcPrev);
    const curr = parseFloat(calcCurrent);
    let res = 0;

    switch (calcOperation) {
        case '+': res = prev + curr; break;
        case '-': res = prev - curr; break;
        case '×': res = prev * curr; break;
        case '÷': 
            if (curr === 0) {
                calcCurrent = '0';
                calcPrev = null;
                calcOperation = null;
                calcResetDisplay = true;
                updateCalcScreen();
                return;
            }
            res = prev / curr; 
            break;
    }

    calcCurrent = fmt(res);
    calcPrev = null;
    calcOperation = null;
    calcResetDisplay = true;
    updateCalcScreen();
}

function insertCalcResultToActiveField() {
    const num = parseFloat(calcCurrent);
    const valToInsert = isNaN(num) ? calcCurrent : fmt(num);
    
    const target = getCalcTarget();
    if (target) {
        target.value = valToInsert;
        if (target.closest('.pricing-section')) target.dispatchEvent(new Event('input', { bubbles: true }));
        target.focus();
    }

    closeCalcModal();
}
