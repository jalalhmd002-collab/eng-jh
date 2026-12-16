const buildForms = {
    walls: `
    <!-- 2.1 نموذج الجدران والطوب -->
    <div id="form-walls" class="fields-container">
        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="wall_len">طول الجدار</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="wall_len" placeholder="0.0" onfocus="activeTargetFieldId='wall_len'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="wall_h">ارتفاع الجدار</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="wall_h" placeholder="0.0" onfocus="activeTargetFieldId='wall_h'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="wall_doors">خصم مساحة الأبواب</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">م²</span>
                    <input type="text" inputmode="decimal" id="wall_doors" placeholder="0.0" onfocus="activeTargetFieldId='wall_doors'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="wall_wins">خصم مساحة الشبابيك</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">م²</span>
                    <input type="text" inputmode="decimal" id="wall_wins" placeholder="0.0" onfocus="activeTargetFieldId='wall_wins'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="wall_brick_type">مقاس حجر الطوب</label>
                <div class="field-input-box">
                    <select id="wall_brick_type">
                        <option value="40,20,10">طوب 10 (40 × 20 × 10 سم)</option>
                        <option value="40,20,12">طوب 12 (40 × 20 × 12 سم)</option>
                        <option value="40,20,15" selected>طوب 15 (40 × 20 × 15 سم)</option>
                        <option value="40,20,20">طوب 20 (40 × 20 × 20 سم)</option>
                    </select>
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="wall_waste">نسبة الهدر والكسر</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">%</span>
                    <input type="text" inputmode="decimal" id="wall_waste" value="5" placeholder="0.0" onfocus="activeTargetFieldId='wall_waste'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="info-box">
            يتم احتساب سمك المونة الإسمنتية تلقائياً (1.5 سم) لتقدير عدد أكياس الإسمنت والرمل بدقة واقعية.
        </div>
    </div>
    `,
    solid: `
    <!-- 2.2 نموذج السقف المصمت (العقدة) -->
    <div id="form-solid" class="fields-container" style="display: none;">
        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="solid_len">طول السقف</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="solid_len" placeholder="0.0" onfocus="activeTargetFieldId='solid_len'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="solid_wid">عرض السقف</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="solid_wid" placeholder="0.0" onfocus="activeTargetFieldId='solid_wid'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="solid_thick">سماكة العقدة</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">سم</span>
                    <input type="text" inputmode="decimal" id="solid_thick" placeholder="0.0" onfocus="activeTargetFieldId='solid_thick'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="solid_waste">نسبة الهدر والطوبار</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">%</span>
                    <input type="text" inputmode="decimal" id="solid_waste" value="4" placeholder="0.0" onfocus="activeTargetFieldId='solid_waste'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="sub-mode-row">
            <button class="sub-mode-btn active" id="solidBeamToggle-no" onclick="setSolidBeamMode(false)">بدون جسور ساقطة</button>
            <button class="sub-mode-btn" id="solidBeamToggle-yes" onclick="setSolidBeamMode(true)">+ إضافة جسور ساقطة</button>
        </div>

        <div id="solidBeamInputs" class="fields-grid-3" style="display: none;">
            <div class="field-group">
                <label class="field-label" for="beam_len">أطوال الجسور (م)</label>
                <input type="text" inputmode="decimal" id="beam_len" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='beam_len'" oninput="cleanNumberInput(this)">
            </div>
            <div class="field-group">
                <label class="field-label" for="beam_w">عرض الجسر (سم)</label>
                <input type="text" inputmode="decimal" id="beam_w" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='beam_w'" oninput="cleanNumberInput(this)">
            </div>
            <div class="field-group">
                <label class="field-label" for="beam_drop">السقوط الصافي (سم)</label>
                <input type="text" inputmode="decimal" id="beam_drop" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='beam_drop'" oninput="cleanNumberInput(this)">
            </div>
        </div>
    </div>
    `,
    rib: `
    <!-- 2.3 نموذج سقف الريبس / الهوردي -->
    <div id="form-rib" class="fields-container" style="display: none;">
        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="rib_len">طول السقف</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="rib_len" placeholder="0.0" onfocus="activeTargetFieldId='rib_len'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="rib_wid">عرض السقف</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="rib_wid" placeholder="0.0" onfocus="activeTargetFieldId='rib_wid'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="rib_total_thick">سماكة العقدة الكلية</label>
                <div class="field-input-box">
                    <select id="rib_total_thick">
                        <option value="25">25 سم (ريبس 17 + تكنة 8)</option>
                        <option value="30" selected>30 سم (ريبس 24 + تكنة 6)</option>
                        <option value="32">32 سم (ريبس 24 + تكنة 8)</option>
                        <option value="35">35 سم (عقدات عريضة)</option>
                    </select>
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="rib_block_h">ارتفاع حجر الريبس</label>
                <div class="field-input-box">
                    <select id="rib_block_h">
                        <option value="14">ريبس 14 سم</option>
                        <option value="17">ريبس 17 سم</option>
                        <option value="20">ريبس 20 سم</option>
                        <option value="24" selected>ريبس 24 سم</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="field-group">
            <label class="field-label" for="rib_waste">نسبة الهدر الكلية</label>
            <div class="field-input-box">
                <span class="field-unit-tag">%</span>
                <input type="text" inputmode="decimal" id="rib_waste" value="5" placeholder="0.0" onfocus="activeTargetFieldId='rib_waste'" oninput="cleanNumberInput(this)">
            </div>
        </div>
    </div>
    `,
    struct: `
    <!-- 2.4 نموذج العناصر الإنشائية (أعمدة، قواعد، شناجات) -->
    <div id="form-struct" class="fields-container" style="display: none;">

        <!-- حقول الأعمدة -->
        <div id="structBox-col" class="fields-container">
            <div class="sub-mode-row">
                <button class="sub-mode-btn active" id="colShape-rect" onclick="setColShape('rect')">عمود مستطيل / مربع</button>
                <button class="sub-mode-btn" id="colShape-circ" onclick="setColShape('circ')">عمود دائري (أسطواني)</button>
            </div>
            <div id="colRectInputs" class="fields-grid-2">
                <div class="field-group">
                    <label class="field-label" for="col_w">عرض العمود</label>
                    <div class="field-input-box">
                        <span class="field-unit-tag">سم</span>
                        <input type="text" inputmode="decimal" id="col_w" placeholder="0.0" onfocus="activeTargetFieldId='col_w'" oninput="cleanNumberInput(this)">
                    </div>
                </div>
                <div class="field-group">
                    <label class="field-label" for="col_l">طول العمود</label>
                    <div class="field-input-box">
                        <span class="field-unit-tag">سم</span>
                        <input type="text" inputmode="decimal" id="col_l" placeholder="0.0" onfocus="activeTargetFieldId='col_l'" oninput="cleanNumberInput(this)">
                    </div>
                </div>
            </div>
            <div id="colCircInputs" class="field-group" style="display: none;">
                <label class="field-label" for="col_dia">قطر العمود الدائري</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">سم</span>
                    <input type="text" inputmode="decimal" id="col_dia" placeholder="0.0" onfocus="activeTargetFieldId='col_dia'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="fields-grid-2">
                <div class="field-group">
                    <label class="field-label" for="col_h">ارتفاع العمود</label>
                    <div class="field-input-box">
                        <span class="field-unit-tag">متر</span>
                        <input type="text" inputmode="decimal" id="col_h" placeholder="0.0" onfocus="activeTargetFieldId='col_h'" oninput="cleanNumberInput(this)">
                    </div>
                </div>
                <div class="field-group">
                    <label class="field-label" for="col_count">عدد الأعمدة</label>
                    <div class="field-input-box">
                        <span class="field-unit-tag">عمود</span>
                        <input type="text" inputmode="decimal" id="col_count" placeholder="0.0" onfocus="activeTargetFieldId='col_count'" oninput="cleanNumberInput(this)">
                    </div>
                </div>
            </div>
        </div>

        <!-- حقول القواعد المنفصلة -->
        <div id="structBox-foot" class="fields-container" style="display: none;">
            <div class="fields-grid-3">
                <div class="field-group">
                    <label class="field-label" for="foot_l">طول القاعدة (م)</label>
                    <input type="text" inputmode="decimal" id="foot_l" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='foot_l'" oninput="cleanNumberInput(this)">
                </div>
                <div class="field-group">
                    <label class="field-label" for="foot_w">عرض القاعدة (م)</label>
                    <input type="text" inputmode="decimal" id="foot_w" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='foot_w'" oninput="cleanNumberInput(this)">
                </div>
                <div class="field-group">
                    <label class="field-label" for="foot_d">عمق القاعدة (سم)</label>
                    <input type="text" inputmode="decimal" id="foot_d" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='foot_d'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="foot_count">عدد القواعد المتطابقة</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">قاعدة</span>
                    <input type="text" inputmode="decimal" id="foot_count" placeholder="0.0" onfocus="activeTargetFieldId='foot_count'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <!-- حقول الشناجات والجسور -->
        <div id="structBox-beam" class="fields-container" style="display: none;">
            <div class="fields-grid-3">
                <div class="field-group">
                    <label class="field-label" for="sbeam_l">إجمالي الأطوال (م)</label>
                    <input type="text" inputmode="decimal" id="sbeam_l" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='sbeam_l'" oninput="cleanNumberInput(this)">
                </div>
                <div class="field-group">
                    <label class="field-label" for="sbeam_w">عرض الشناج (سم)</label>
                    <input type="text" inputmode="decimal" id="sbeam_w" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='sbeam_w'" oninput="cleanNumberInput(this)">
                </div>
                <div class="field-group">
                    <label class="field-label" for="sbeam_h">ارتفاع الشناج (سم)</label>
                    <input type="text" inputmode="decimal" id="sbeam_h" placeholder="0.0" class="compact-input" onfocus="activeTargetFieldId='sbeam_h'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="field-group">
            <label class="field-label" for="struct_waste">نسبة الهدر والزيادة الميدانية</label>
            <div class="field-input-box">
                <span class="field-unit-tag">%</span>
                <input type="text" inputmode="decimal" id="struct_waste" value="4" placeholder="0.0" onfocus="activeTargetFieldId='struct_waste'" oninput="cleanNumberInput(this)">
            </div>
        </div>
    </div>
    `,
    stone: `
    <!-- 2.5 نموذج حجر البناء والواجهات -->
    <div id="form-stone" class="fields-container" style="display: none;">
        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="stone_l">طول الواجهة أو الجدار</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="stone_l" placeholder="0.0" onfocus="activeTargetFieldId='stone_l'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="stone_h">ارتفاع الواجهة</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">متر</span>
                    <input type="text" inputmode="decimal" id="stone_h" placeholder="0.0" onfocus="activeTargetFieldId='stone_h'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="stone_openings">خصم مساحة الفتحات</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">م²</span>
                    <input type="text" inputmode="decimal" id="stone_openings" placeholder="0.0" onfocus="activeTargetFieldId='stone_openings'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="stone_course_h">ارتفاع المدماك القياسي</label>
                <div class="field-input-box">
                    <select id="stone_course_h">
                        <option value="25" selected>مدماك 25 سم (قياسي بلدي)</option>
                        <option value="30">مدماك 30 سم</option>
                        <option value="12.5">مدماك 12.5 سم (شحاطات)</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="fields-grid-2">
            <div class="field-group">
                <label class="field-label" for="stone_corners">عدد الزوايا / السلاح</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">زاوية</span>
                    <input type="text" inputmode="decimal" id="stone_corners" placeholder="0.0" onfocus="activeTargetFieldId='stone_corners'" oninput="cleanNumberInput(this)">
                </div>
            </div>
            <div class="field-group">
                <label class="field-label" for="stone_backing_thick">سماكة الباطون خلف الحجر</label>
                <div class="field-input-box">
                    <span class="field-unit-tag">سم</span>
                    <input type="text" inputmode="decimal" id="stone_backing_thick" placeholder="0.0" onfocus="activeTargetFieldId='stone_backing_thick'" oninput="cleanNumberInput(this)">
                </div>
            </div>
        </div>

        <div class="field-group">
            <label class="field-label" for="stone_waste">نسبة هدر ونقش الحجر</label>
            <div class="field-input-box">
                <span class="field-unit-tag">%</span>
                <input type="text" inputmode="decimal" id="stone_waste" value="5" placeholder="0.0" onfocus="activeTargetFieldId='stone_waste'" oninput="cleanNumberInput(this)">
            </div>
        </div>
    </div>
    `
};
