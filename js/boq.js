let boqItems = [];
/* ======================================================== */
/* 3. منطق كشف الكميات والتكاليف (BOQ)                      */
/* ======================================================== */
function addPayloadToBoq(item) {
    addBoqItem(item.name, item.unit, item.qty, item.cat);
}

function addBoqItem(name, unit, qty, cat) {
    if (!qty || qty <= 0) return;
    const newItem = {
        id: Date.now() + Math.random(),
        name: name,
        unit: unit,
        qty: parseFloat(fmt(qty)),
        cat: cat
    };
    boqItems.push(newItem);
    saveBoqToStorage();
    renderBoqTable();
    showToast(`تمت إضافة [${name}] إلى كشف الكميات`);
}

function removeBoqItem(id) {
    boqItems = boqItems.filter(item => item.id !== id);
    saveBoqToStorage();
    renderBoqTable();
}

function clearBoqItems() {
    if (boqItems.length === 0) return;
    boqItems = [];
    saveBoqToStorage();
    renderBoqTable();
    showToast('تم إفراغ كشف الكميات بالكامل');
}

function renderBoqTable() {
    const badge = document.getElementById('boqBadge');
    badge.textContent = boqItems.length;
    badge.style.display = boqItems.length ? 'inline-block' : 'none';
    if (currentView !== 'boq') return;

    document.getElementById('boqEmptyMessage').style.display = boqItems.length ? 'none' : 'block';
    const rows = document.createDocumentFragment();
    boqItems.forEach((item, index) => {
        const row = document.createElement('tr');
        row.insertCell().textContent = index + 1;
        row.insertCell().textContent = item.name;
        const tag = document.createElement('span');
        tag.className = 'boq-tag';
        tag.textContent = getCatArabicName(item.cat);
        row.insertCell().append(tag);
        row.insertCell().textContent = fmt(item.qty);
        row.insertCell().textContent = item.unit;
        row.insertCell().className = 'boq-cost';
        const button = document.createElement('button');
        button.className = 'btn-del-item';
        button.title = 'حذف';
        button.setAttribute('aria-label', 'حذف ' + item.name);
        button.textContent = '✕';
        button.onclick = () => removeBoqItem(item.id);
        row.insertCell().append(button);
        rows.append(row);
    });
    document.getElementById('boqTableBody').replaceChildren(rows);
    updateBoqTotals();
}

function getCatArabicName(cat) {
    if (cat === 'concrete') return 'باطون';
    if (cat === 'brick') return 'طوب';
    if (cat === 'rib') return 'ريبس';
    if (cat === 'stone') return 'حجر';
    return 'عام';
}

function updateBoqTotals() {
    const pConcrete = parseFloat(document.getElementById('price_concrete').value) || 0;
    const pBricks = parseFloat(document.getElementById('price_bricks').value) || 0;
    const pRib = parseFloat(document.getElementById('price_rib').value) || 0;
    const pStone = parseFloat(document.getElementById('price_stone').value) || 0;

    let sumConcrete = 0, sumBricks = 0, sumRib = 0, sumStone = 0, totalCost = 0;

    const rows = document.getElementById('boqTableBody').rows;
    boqItems.forEach((item, index) => {
        let cost = 0;
        if (item.cat === 'concrete') {
            sumConcrete += item.qty;
            cost = item.qty * pConcrete;
        } else if (item.cat === 'brick') {
            sumBricks += item.qty;
            cost = (item.qty / 1000) * pBricks;
        } else if (item.cat === 'rib') {
            sumRib += item.qty;
            cost = item.qty * pRib;
        } else if (item.cat === 'stone') {
            sumStone += item.qty;
            cost = item.qty * pStone;
        }
        totalCost += cost;
        const cell = rows[index].cells[5];
        const value = cost > 0 ? fmt(cost) : '-';
        if (cell.textContent !== value) cell.textContent = value;
    });

    document.getElementById('kpiTotalConcrete').innerText = fmt(sumConcrete);
    document.getElementById('kpiTotalBricks').innerText = fmt(sumBricks);
    document.getElementById('kpiTotalRib').innerText = fmt(sumRib);
    document.getElementById('kpiTotalStone').innerText = fmt(sumStone);
    document.getElementById('kpiTotalCost').innerText = fmt(totalCost);
}

function saveBoqToStorage() {
    try {
        localStorage.setItem('contractor_unified_calc_items', JSON.stringify(boqItems));
    } catch (e) {}
}

function loadBoqFromStorage() {
    try {
        const data = localStorage.getItem('contractor_unified_calc_items');
        if (data) {
            boqItems = JSON.parse(data);
            renderBoqTable();
        }
    } catch (e) {
        boqItems = [];
    }
}

function printOrExportReport() {
    openBoqView();
    setTimeout(() => window.print(), 300);
}
