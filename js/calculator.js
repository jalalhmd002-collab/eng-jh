/* ======================================================== */
/* 4. محرك الآلة الحاسبة المنبثقة الذكية                    */
/* ======================================================== */
let calcCurrent = '0';
let calcPrev = null;
let calcOperation = null;
let calcResetDisplay = false;

function openCalcModal(fieldId) {
    if (fieldId) activeTargetFieldId = fieldId;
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
    
    let target = activeTargetFieldId ? document.getElementById(activeTargetFieldId) : null;

    if (!target) {
        const visibleInputs = Array.from(document.querySelectorAll('input[type="text"]')).filter(inp => inp.offsetParent !== null);
        for (let inp of visibleInputs) {
            if (inp.value.trim() === '') {
                target = inp;
                break;
            }
        }
        if (!target && visibleInputs.length > 0) target = visibleInputs[0];
    }

    if (target) {
        target.value = valToInsert;
        target.focus();
    }

    closeCalcModal();
}
