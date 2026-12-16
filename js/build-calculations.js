function calculateBuildWalls() {
    const l = getFloat('wall_len'), h = getFloat('wall_h');
    if (!l || !h || l <= 0 || h <= 0) return showBuildError('يرجى إدخال طول وارتفاع الجدار بصورة صحيحة');
    const doors = getFloat('wall_doors') || 0;
    const wins = getFloat('wall_wins') || 0;
    const waste = getFloat('wall_waste') || 5;

    const gross = l * h;
    const netArea = Math.max(0, gross - (doors + wins));

    const preset = document.getElementById('wall_brick_type').value.split(',').map(Number);
    const bL = preset[0] / 100, bH = preset[1] / 100, bW = preset[2] / 100;

    const effBrickArea = (bL + 0.015) * (bH + 0.015);
    const pureCount = netArea / effBrickArea;
    const totalBricks = Math.ceil(pureCount * (1 + waste / 100));

    const factor = bW / 0.15;
    const cementBags = Math.ceil(netArea * 0.20 * factor);
    const sandM3 = netArea * 0.03 * factor;

    renderBuildResults([
        { label: 'عدد حجر الطوب المطلوب', val: `${totalBricks} طوبة`, hl: true },
        { label: 'صافي مساحة الجدار', val: `${fmt(netArea)} م²` },
        { label: 'الطوب الصافي (بدون هدر)', val: `${Math.ceil(pureCount)} طوبة` },
        { label: 'أكياس إسمنت مقدرة (50 كغم)', val: `${cementBags} كيس` },
        { label: 'رمل بناء مقدر', val: `${fmt(sandM3)} م³` }
    ], {
        name: `طوب جدار (${preset[2]} سم)`,
        unit: 'طوبة',
        qty: totalBricks,
        cat: 'brick'
    });
}

function calculateBuildSolid() {
    const l = getFloat('solid_len'), w = getFloat('solid_wid'), thickCm = getFloat('solid_thick');
    if (!l || !w || !thickCm || l <= 0 || w <= 0 || thickCm <= 0) return showBuildError('يرجى إدخال طول وعرض وسماكة السقف');
    const waste = getFloat('solid_waste') || 4;

    const area = l * w;
    let pureVol = area * (thickCm / 100);

    if (solidHasBeams) {
        const bLen = getFloat('beam_len') || 0;
        const bW = (getFloat('beam_w') || 0) / 100;
        const bDrop = (getFloat('beam_drop') || 0) / 100;
        pureVol += (bLen * bW * bDrop);
    }

    const totalVol = pureVol * (1 + waste / 100);

    renderBuildResults([
        { label: 'كمية الباطون الجاهز المطلوبة', val: `${fmt(totalVol)} كوب (م³)`, hl: true },
        { label: 'مساحة السقف الإجمالية', val: `${fmt(area)} م²` },
        { label: 'حجم الباطون الصافي الهندسي', val: `${fmt(pureVol)} كوب (م³)` }
    ], {
        name: `باطون سقف مصمت (سماكة ${thickCm} سم)`,
        unit: 'كوب (م³)',
        qty: parseFloat(fmt(totalVol)),
        cat: 'concrete'
    });
}

function calculateBuildRib() {
    const l = getFloat('rib_len'), w = getFloat('rib_wid');
    if (!l || !w || l <= 0 || w <= 0) return showBuildError('يرجى إدخال طول وعرض السقف');
    const totalThick = parseFloat(document.getElementById('rib_total_thick').value) || 30;
    const blockH = parseFloat(document.getElementById('rib_block_h').value) || 24;
    const waste = getFloat('rib_waste') || 5;

    const area = l * w;
    const toppingThick = Math.max(5, totalThick - blockH);

    const effectiveArea = area * 0.80;
    const rawBlocks = effectiveArea * 7.5;
    const totalBlocks = Math.ceil(rawBlocks * (1 + (waste * 0.7) / 100));

    const totalSlabVol = area * (totalThick / 100);
    const singleBlockVol = 0.40 * 0.20 * (blockH / 100);
    let pureConcrete = Math.max(area * (toppingThick / 100), totalSlabVol - (rawBlocks * singleBlockVol));
    pureConcrete = Math.max(pureConcrete, area * 0.17);

    const totalConcrete = pureConcrete * (1 + waste / 100);

    renderBuildResults([
        { label: 'كمية باطون الأعصاب المطلوبة', val: `${fmt(totalConcrete)} كوب (م³)`, hl: true },
        { label: 'عدد أحجار الريبس الهوردي', val: `${totalBlocks} حبة`, hl: true },
        { label: 'مساحة السقف الكلية', val: `${fmt(area)} م²` },
        { label: 'سماكة بلاطة التغطية (التكنة)', val: `${fmt(toppingThick)} سم` }
    ], {
        name: `باطون سقف ريبس (${totalThick} سم)`,
        unit: 'كوب (م³)',
        qty: parseFloat(fmt(totalConcrete)),
        cat: 'concrete',
        secondary: {
            name: `حجر ريبس هوردي (${blockH} سم)`,
            unit: 'حبة',
            qty: totalBlocks,
            cat: 'rib'
        }
    });
}

function calculateBuildStruct() {
    const waste = getFloat('struct_waste') || 4;
    let pureVol = 0;
    let labelName = '';

    if (currentStructElement === 'col') {
        const h = getFloat('col_h'), count = getFloat('col_count');
        if (!h || !count || h <= 0 || count <= 0) return showBuildError('يرجى إدخال ارتفاع وعدد الأعمدة');
        if (colShape === 'rect') {
            const w = (getFloat('col_w') || 0) / 100, l = (getFloat('col_l') || 0) / 100;
            if (!w || !l || w <= 0 || l <= 0) return showBuildError('يرجى إدخال أبعاد العمود');
            pureVol = (w * l * h) * count;
            labelName = `باطون أعمدة مستطيلة (${count} عمود)`;
        } else {
            const dia = (getFloat('col_dia') || 0) / 100;
            if (!dia || dia <= 0) return showBuildError('يرجى إدخال قطر العمود الدائري');
            const r = dia / 2;
            pureVol = (Math.PI * r * r * h) * count;
            labelName = `باطون أعمدة دائرية (${count} عمود)`;
        }
    } else if (currentStructElement === 'foot') {
        const l = getFloat('foot_l'), w = getFloat('foot_w'), d = (getFloat('foot_d') || 0) / 100, count = getFloat('foot_count');
        if (!l || !w || !d || !count || l <= 0 || w <= 0 || d <= 0 || count <= 0) return showBuildError('يرجى إدخال أبعاد وعدد القواعد');
        pureVol = (l * w * d) * count;
        labelName = `باطون قواعد منفصلة (${count} قاعدة)`;
    } else if (currentStructElement === 'beam') {
        const l = getFloat('sbeam_l'), w = (getFloat('sbeam_w') || 0) / 100, h = (getFloat('sbeam_h') || 0) / 100;
        if (!l || !w || !h || l <= 0 || w <= 0 || h <= 0) return showBuildError('يرجى إدخال أبعاد الشناجات');
        pureVol = l * w * h;
        labelName = `باطون شناجات وزنانير (${l} م.ط)`;
    }

    const totalVol = pureVol * (1 + waste / 100);

    renderBuildResults([
        { label: 'كمية باطون العنصر المطلوبة', val: `${fmt(totalVol)} كوب (م³)`, hl: true },
        { label: 'الحجم الهندسي الصافي', val: `${fmt(pureVol)} كوب (م³)` }
    ], {
        name: labelName,
        unit: 'كوب (م³)',
        qty: parseFloat(fmt(totalVol)),
        cat: 'concrete'
    });
}

function calculateBuildStone() {
    const l = getFloat('stone_l'), h = getFloat('stone_h');
    if (!l || !h || l <= 0 || h <= 0) return showBuildError('يرجى إدخال طول وارتفاع الواجهة');
    const openings = getFloat('stone_openings') || 0;
    const waste = getFloat('stone_waste') || 5;
    const courseH = parseFloat(document.getElementById('stone_course_h').value) || 25;
    const corners = getFloat('stone_corners') || 0;
    const backingThick = (getFloat('stone_backing_thick') || 7) / 100;

    const grossArea = l * h;
    const netArea = Math.max(0, grossArea - openings);
    const totalStoneArea = netArea * (1 + waste / 100);

    const courseCount = Math.ceil((h * 100) / courseH);
    const cornerLength = corners * h;
    const backingVol = netArea * backingThick * (1 + (waste / 100));

    renderBuildResults([
        { label: 'صافي مساحة حجر البناء المطلوبة', val: `${fmt(totalStoneArea)} م²`, hl: true },
        { label: 'عدد المداميك المقدرة', val: `${courseCount} مدماك` },
        { label: 'إجمالي أطوال زوايا الحجر (السلاح)', val: `${fmt(cornerLength)} م.ط` },
        { label: 'كمية باطون الحشو والصب خلف الحجر', val: `${fmt(backingVol)} كوب (م³)` }
    ], {
        name: `حجر بناء واجهات (مدماك ${courseH} سم)`,
        unit: 'م²',
        qty: parseFloat(fmt(totalStoneArea)),
        cat: 'stone',
        secondary: {
            name: `باطون حشو خلف الحجر (${fmt(backingThick * 100)} سم)`,
            unit: 'كوب (م³)',
            qty: parseFloat(fmt(backingVol)),
            cat: 'concrete'
        }
    });
}
