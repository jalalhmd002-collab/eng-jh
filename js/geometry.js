let currentGeomShape = 'square';
let triangleSubMode = 'heron';
let circleSubMode = 'radius';
let squareSubMode = 'side';
let cylinderSubMode = 'closed';
/* ======================================================== */
/* 1. منطق قسم الأشكال الهندسية والقياسات                   */
/* ======================================================== */
function renderGeomFields() {
    const container = document.getElementById('geomFieldsContainer');
    container.innerHTML = '';

    if (currentGeomShape === 'square') {
        container.innerHTML = `
            <div class="mode-choice-row">
                <button class="mode-choice-btn ${squareSubMode === 'side' ? 'active' : ''}" onclick="setSquareMode('side')">طول الضلع</button>
                <button class="mode-choice-btn ${squareSubMode === 'diag' ? 'active' : ''}" onclick="setSquareMode('diag')">طول القطر</button>
            </div>
            ${squareSubMode === 'side' 
                ? makeGeomField('sq_side', 'طول الضلع', 'متر') 
                : makeGeomField('sq_diag', 'طول القطر الداخلي', 'متر')}
        `;
    } else if (currentGeomShape === 'rect') {
        container.innerHTML = `
            ${makeGeomField('rect_len', 'الطول', 'متر')}
            ${makeGeomField('rect_wid', 'العرض', 'متر')}
        `;
    } else if (currentGeomShape === 'triangle') {
        container.innerHTML = `
            <div class="mode-choice-row">
                <button class="mode-choice-btn ${triangleSubMode === 'bh' ? 'active' : ''}" onclick="setTriMode('bh')">قاعدة + ارتفاع</button>
                <button class="mode-choice-btn ${triangleSubMode === 'heron' ? 'active' : ''}" onclick="setTriMode('heron')">3 أضلاع (هيرون)</button>
            </div>
            ${triangleSubMode === 'bh' 
                ? makeGeomField('tri_base', 'طول القاعدة', 'متر') + makeGeomField('tri_height', 'الارتفاع العمودي', 'متر')
                : makeGeomField('tri_a', 'الضلع الأول (A)', 'متر') + makeGeomField('tri_b', 'الضلع الثاني (B)', 'متر') + makeGeomField('tri_c', 'الضلع الثالث (C)', 'متر')}
        `;
    } else if (currentGeomShape === 'circle') {
        container.innerHTML = `
            <div class="mode-choice-row">
                <button class="mode-choice-btn ${circleSubMode === 'radius' ? 'active' : ''}" onclick="setCircleMode('radius')">نصف القطر (r)</button>
                <button class="mode-choice-btn ${circleSubMode === 'diameter' ? 'active' : ''}" onclick="setCircleMode('diameter')">القطر الكامل (d)</button>
            </div>
            ${circleSubMode === 'radius' 
                ? makeGeomField('circ_r', 'نصف القطر', 'متر')
                : makeGeomField('circ_d', 'القطر الكامل', 'متر')}
        `;
    } else if (currentGeomShape === 'arc_calc') {
        container.innerHTML = `
            ${makeGeomField('arc_chord', 'طول الوتر الأفقي (c)', 'متر')}
            ${makeGeomField('arc_height', 'ارتفاع القوس / السهم (h)', 'متر')}
        `;
    } else if (currentGeomShape === 'cylinder') {
        container.innerHTML = `
            <div class="mode-choice-row">
                <button class="mode-choice-btn ${cylinderSubMode === 'closed' ? 'active' : ''}" onclick="setCylinderSubMode('closed')">مغلقة بالكامل</button>
                <button class="mode-choice-btn ${cylinderSubMode === 'open_top' ? 'active' : ''}" onclick="setCylinderSubMode('open_top')">خزان (مفتوح أعلى)</button>
                <button class="mode-choice-btn ${cylinderSubMode === 'pipe' ? 'active' : ''}" onclick="setCylinderSubMode('pipe')">مفرغة (أنبوب)</button>
            </div>
            ${makeGeomField('cyl_r', 'نصف قطر القاعدة (r)', 'متر')}
            ${makeGeomField('cyl_h', 'ارتفاع الأسطوانة (h)', 'متر')}
        `;
    } else if (currentGeomShape === 'box') {
        container.innerHTML = `
            ${makeGeomField('box_l', 'الطول (L)', 'متر')}
            ${makeGeomField('box_w', 'العرض (W)', 'متر')}
            ${makeGeomField('box_h', 'الارتفاع (H)', 'متر')}
        `;
    }
}

function makeGeomField(id, label, unit, placeholder = '0.0') {
    return `
        <div class="field-group">
            <label class="field-label" for="${id}">${label}</label>
            <div class="field-input-box">
                <span class="field-unit-tag">${unit}</span>
                <input type="text" inputmode="decimal" id="${id}" placeholder="${placeholder}" 
                       onfocus="activeTargetFieldId='${id}'" oninput="cleanNumberInput(this)">
            </div>
        </div>
    `;
}

function setSquareMode(m) { squareSubMode = m; hideGeomResults(); renderGeomFields(); }
function setTriMode(m) { triangleSubMode = m; hideGeomResults(); renderGeomFields(); }
function setCircleMode(m) { circleSubMode = m; hideGeomResults(); renderGeomFields(); }
function setCylinderSubMode(m) { cylinderSubMode = m; hideGeomResults(); renderGeomFields(); }

function calculateCurrentShape() {
    hideGeomError();
    let rows = [];

    if (currentGeomShape === 'square') {
        if (squareSubMode === 'side') {
            const s = getFloat('sq_side');
            if (s === null || s <= 0) return showGeomError('يرجى إدخال طول ضلع صحيح أكبر من الصفر');
            rows = [
                { label: 'المساحة الكلية', val: `${fmt(s * s)} م²`, hl: true },
                { label: 'المحيط', val: `${fmt(4 * s)} م` },
                { label: 'طول القطر', val: `${fmt(s * Math.SQRT2)} م` }
            ];
        } else {
            const d = getFloat('sq_diag');
            if (d === null || d <= 0) return showGeomError('يرجى إدخال طول قطر صحيح أكبر من الصفر');
            const area = (d * d) / 2;
            const s = d / Math.SQRT2;
            rows = [
                { label: 'المساحة الكلية', val: `${fmt(area)} م²`, hl: true },
                { label: 'طول الضلع المحسوب', val: `${fmt(s)} م` },
                { label: 'المحيط', val: `${fmt(4 * s)} م` }
            ];
        }
    } else if (currentGeomShape === 'rect') {
        const l = getFloat('rect_len');
        const w = getFloat('rect_wid');
        if (l === null || w === null || l <= 0 || w <= 0) return showGeomError('يرجى إدخال الطول والعرض بقيم موجبة');
        rows = [
            { label: 'مساحة المستطيل', val: `${fmt(l * w)} م²`, hl: true },
            { label: 'المحيط', val: `${fmt(2 * (l + w))} م` },
            { label: 'طول القطر الداخلي', val: `${fmt(Math.sqrt(l * l + w * w))} م` }
        ];
    } else if (currentGeomShape === 'triangle') {
        if (triangleSubMode === 'bh') {
            const b = getFloat('tri_base');
            const h = getFloat('tri_height');
            if (b === null || h === null || b <= 0 || h <= 0) return showGeomError('يرجى إدخال القاعدة والارتفاع بقيم صحيحة');
            rows = [{ label: 'مساحة المثلث', val: `${fmt(0.5 * b * h)} م²`, hl: true }];
        } else {
            const a = getFloat('tri_a'), b = getFloat('tri_b'), c = getFloat('tri_c');
            if (!a || !b || !c || a <= 0 || b <= 0 || c <= 0) return showGeomError('يرجى إدخال أطوال الأضلاع الثلاثة بصورة صحيحة');
            if (a + b <= c || a + c <= b || b + c <= a) return showGeomError('أطوال الأضلاع لا تحقق متباينة المثلث');
            const s = (a + b + c) / 2;
            const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
            rows = [
                { label: 'المساحة (صيغة هيرون)', val: `${fmt(area)} م²`, hl: true },
                { label: 'المحيط الكلي', val: `${fmt(a + b + c)} م` }
            ];
        }
    } else if (currentGeomShape === 'circle') {
        let r = 0;
        if (circleSubMode === 'radius') {
            r = getFloat('circ_r');
            if (r === null || r <= 0) return showGeomError('يرجى إدخال نصف القطر بشكل صحيح');
        } else {
            const d = getFloat('circ_d');
            if (d === null || d <= 0) return showGeomError('يرجى إدخال القطر بشكل صحيح');
            r = d / 2;
        }
        rows = [
            { label: 'مساحة الدائرة', val: `${fmt(Math.PI * r * r)} م²`, hl: true },
            { label: 'المحيط', val: `${fmt(2 * Math.PI * r)} م` },
            { label: 'القطر الكامل', val: `${fmt(2 * r)} م` },
            { label: 'نصف القطر', val: `${fmt(r)} م` }
        ];
    } else if (currentGeomShape === 'arc_calc') {
        const c = getFloat('arc_chord'), h = getFloat('arc_height');
        if (!c || !h || c <= 0 || h <= 0) return showGeomError('يرجى إدخال طول الوتر وارتفاع السهم بصورة موجبة');
        const r = (h / 2) + ((c * c) / (8 * h));
        const thetaRad = 4 * Math.atan((2 * h) / c);
        const thetaDeg = thetaRad * (180 / Math.PI);
        rows = [
            { label: 'طول القوس المنحني (s)', val: `${fmt(r * thetaRad)} م`, hl: true },
            { label: 'نصف قطر الدائرة (r)', val: `${fmt(r)} م` },
            { label: 'القطر الكامل (d)', val: `${fmt(2 * r)} م` },
            { label: 'زاوية القوس (θ)', val: `${fmt(thetaDeg)}°` },
            { label: 'مساحة القطعة (بين الوتر والقوس)', val: `${fmt(0.5 * r * r * (thetaRad - Math.sin(thetaRad)))} م²` }
        ];
    } else if (currentGeomShape === 'cylinder') {
        const r = getFloat('cyl_r'), h = getFloat('cyl_h');
        if (!r || !h || r <= 0 || h <= 0) return showGeomError('يرجى إدخال نصف القطر والارتفاع');
        const baseArea = Math.PI * r * r;
        const lateralArea = 2 * Math.PI * r * h;
        const vol = baseArea * h;
        let totalA = lateralArea + (cylinderSubMode === 'closed' ? 2 * baseArea : (cylinderSubMode === 'open_top' ? baseArea : 0));
        rows = [
            { label: 'المساحة السطحية الكلية', val: `${fmt(totalA)} م²`, hl: true },
            { label: 'الحجم الاستيعابي', val: `${fmt(vol)} م³`, hl: true },
            { label: 'المساحة الجانبية فقط', val: `${fmt(lateralArea)} م²` }
        ];
    } else if (currentGeomShape === 'box') {
        const l = getFloat('box_l'), w = getFloat('box_w'), h = getFloat('box_h');
        if (!l || !w || !h || l <= 0 || w <= 0 || h <= 0) return showGeomError('يرجى إدخال الطول والعرض والارتفاع بقيم موجبة');
        rows = [
            { label: 'الحجم الكلي', val: `${fmt(l * w * h)} م³`, hl: true },
            { label: 'المساحة السطحية الكلية', val: `${fmt(2 * (l * w + l * h + w * h))} م²` },
            { label: 'محيط القاعدة', val: `${fmt(2 * (l + w))} م` }
        ];
    }

    renderGeomResults(rows);
}

function renderGeomResults(rows) {
    const card = document.getElementById('geomResultsCard');
    card.className = 'results-box theme-geom';
    let html = '';
    rows.forEach(r => {
        html += `
            <div class="res-line">
                <span class="res-label">${r.label}</span>
                <span class="res-val ${r.hl ? 'highlight' : ''}">${r.val}</span>
            </div>
        `;
    });
    card.innerHTML = html;
    card.style.display = 'flex';
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearGeomFields() {
    hideGeomError();
    hideGeomResults();
    document.querySelectorAll('#geomFieldsContainer input').forEach(inp => inp.value = '');
}

function showGeomError(msg) {
    const b = document.getElementById('geomErrorBox');
    b.innerText = msg;
    b.style.display = 'block';
}

function hideGeomError() {
    document.getElementById('geomErrorBox').style.display = 'none';
}

function hideGeomResults() {
    document.getElementById('geomResultsCard').style.display = 'none';
}
