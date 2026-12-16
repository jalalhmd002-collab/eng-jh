let currentBuildTab = 'walls'; // 'walls' | 'solid' | 'rib' | 'struct' | 'stone'
let currentStructElement = 'col'; // 'col' | 'foot' | 'beam'
let colShape = 'rect'; // 'rect' | 'circ'
let solidHasBeams = false;
/* ======================================================== */
/* 2. منطق قسم كميات البناء والباطون والحجر                 */
/* ======================================================== */
function switchBuildTab(tab) {
    const previous = document.getElementById('form-' + currentBuildTab);
    if (previous) previous.style.display = 'none';

    const container = document.getElementById('buildFormsContainer');
    if (!document.getElementById('form-' + tab)) {
        container.insertAdjacentHTML('beforeend', buildForms[tab]);
    }
    currentBuildTab = tab;
    document.getElementById('form-' + tab).style.display = 'flex';

    hideBuildResults();
    hideBuildError();
}

function setSolidBeamMode(hasBeams) {
    solidHasBeams = hasBeams;
    document.getElementById('solidBeamToggle-no').classList.toggle('active', !hasBeams);
    document.getElementById('solidBeamToggle-yes').classList.toggle('active', hasBeams);
    document.getElementById('solidBeamInputs').style.display = hasBeams ? 'grid' : 'none';
}

function setStructElement(el) {
    currentStructElement = el;
    document.getElementById('structBox-col').style.display = el === 'col' ? 'flex' : 'none';
    document.getElementById('structBox-foot').style.display = el === 'foot' ? 'flex' : 'none';
    document.getElementById('structBox-beam').style.display = el === 'beam' ? 'flex' : 'none';
    hideBuildResults();
}

function setColShape(shape) {
    colShape = shape;
    document.getElementById('colShape-rect').classList.toggle('active', shape === 'rect');
    document.getElementById('colShape-circ').classList.toggle('active', shape === 'circ');
    document.getElementById('colRectInputs').style.display = shape === 'rect' ? 'grid' : 'none';
    document.getElementById('colCircInputs').style.display = shape === 'circ' ? 'flex' : 'none';
}

function calculateCurrentBuildSection() {
    hideBuildError();
    if (currentBuildTab === 'walls') calculateBuildWalls();
    else if (currentBuildTab === 'solid') calculateBuildSolid();
    else if (currentBuildTab === 'rib') calculateBuildRib();
    else if (currentBuildTab === 'struct') calculateBuildStruct();
    else if (currentBuildTab === 'stone') calculateBuildStone();
}
function renderBuildResults(rows, boqPayload) {
    const card = document.getElementById('buildResultsCard');
    const isMasonry = currentBuildTab === 'walls' || currentBuildTab === 'stone';
    card.className = `results-box ${isMasonry ? 'theme-masonry' : 'theme-concrete'}`;
    const primaryColor = isMasonry ? '#d97706' : '#1d4ed8';

    let html = '';
    rows.forEach(r => {
        html += `
            <div class="res-line">
                <span class="res-label">${r.label}</span>
                <span class="res-val ${r.hl ? 'highlight' : ''}">${r.val}</span>
            </div>
        `;
    });

    if (boqPayload) {
        html += `
            <button class="btn-add-boq" style="color:${primaryColor};" onclick='addPayloadToBoq(${JSON.stringify(boqPayload)})'>
                <span>+ أضف بند [${boqPayload.name}] للجدول التجميعي</span>
            </button>
        `;
        if (boqPayload.secondary) {
            html += `
                <button class="btn-add-boq secondary-boq" onclick='addPayloadToBoq(${JSON.stringify(boqPayload.secondary)})'>
                    <span>+ أضف بند [${boqPayload.secondary.name}] للجدول التجميعي</span>
                </button>
            `;
        }
    }

    card.innerHTML = html;
    card.style.display = 'flex';
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearCurrentBuildFields() {
    hideBuildError();
    hideBuildResults();
    const activeForm = document.getElementById('form-' + currentBuildTab);
    if (activeForm) {
        activeForm.querySelectorAll('input').forEach(inp => inp.value = '');
    }
}

function showBuildError(msg) {
    const b = document.getElementById('buildErrorBox');
    b.innerText = msg;
    b.style.display = 'block';
}

function hideBuildError() {
    document.getElementById('buildErrorBox').style.display = 'none';
}

function hideBuildResults() {
    document.getElementById('buildResultsCard').style.display = 'none';
}
