const toolTitles = {
    square: 'حاسبة المربع',
    rect: 'حاسبة المستطيل',
    triangle: 'حاسبة المثلث',
    circle: 'حاسبة الدائرة',
    arc_calc: 'حاسبة القوس والسهم',
    cylinder: 'حاسبة الأسطوانة (3D)',
    box: 'حاسبة المكعب والمتوازي (3D)',
    walls: 'كميات الجدران والطوب',
    solid: 'كميات السقف المصمت (عقدة)',
    rib: 'كميات سقف الريبس (الهوردي)',
    stone: 'كميات حجر البناء والواجهات',
    col: 'كميات باطون الأعمدة',
    foot: 'كميات باطون القواعد',
    beam: 'كميات باطون الشناجات والجسور'
};

const toolHeaderSvgs = {
    square: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor" fill-opacity="0.2"/></svg>`,
    rect: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.8" fill="currentColor" fill-opacity="0.2"/></svg>`,
    triangle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10.4 4.3a1.85 1.85 0 0 1 3.2 0l7.5 13a1.85 1.85 0 0 1-1.6 2.7H4.5a1.85 1.85 0 0 1-1.6-2.7l7.5-13z" fill="currentColor" fill-opacity="0.2"/></svg>`,
    circle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.8" fill="currentColor" fill-opacity="0.2"/><line x1="12" y1="12" x2="19.5" y2="7.6" stroke-width="1.9"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/></svg>`,
    arc_calc: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17.5a9.5 9.5 0 0 1 18 0H3z" fill="currentColor" fill-opacity="0.22"/></svg>`,
    cylinder: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6.2v11.6c0 1.66 3.13 3 7 3s7-1.34 7-3V6.2" fill="currentColor" fill-opacity="0.16"/><ellipse cx="12" cy="6.2" rx="7" ry="2.8" fill="currentColor" fill-opacity="0.3"/></svg>`,
    box: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 20.5 7.8 12 12.6 3.5 7.8" fill="currentColor" fill-opacity="0.32"/><path d="M20.5 16.4V7.8L12 3 3.5 7.8v8.6L12 21.2l8.5-4.8z"/><polyline points="3.5 7.8 12 12.6 20.5 7.8"/><line x1="12" y1="21.2" x2="12" y2="12.6"/></svg>`,
    walls: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.5" fill="currentColor" fill-opacity="0.18"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><line x1="3" y1="14.5" x2="21" y2="14.5"/><line x1="12" y1="4.5" x2="12" y2="9.5"/><line x1="8.5" y1="9.5" x2="8.5" y2="14.5"/><line x1="15.5" y1="9.5" x2="15.5" y2="14.5"/></svg>`,
    solid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 4.5 21.5 9.5 12 14.5 2.5 9.5" fill="currentColor" fill-opacity="0.32"/><polygon points="12 4.5 21.5 9.5 12 14.5 2.5 9.5"/><polyline points="2.5 13.5 12 18.5 21.5 13.5"/></svg>`,
    rib: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6h19v3.5h-2.2v8h-2.6v-8h-3.4v8h-2.6v-8H7.3v8H4.7v-8H2.5V6z" fill="currentColor" fill-opacity="0.28"/></svg>`,
    stone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.5" fill="currentColor" fill-opacity="0.18"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><line x1="3" y1="14.5" x2="21" y2="14.5"/><line x1="14" y1="4.5" x2="14" y2="9.5"/><line x1="9.5" y1="9.5" x2="9.5" y2="14.5"/></svg>`,
    col: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="3.5" width="8" height="17" rx="1.5" fill="currentColor" fill-opacity="0.24"/><line x1="5.5" y1="3.5" x2="18.5" y2="3.5"/><line x1="5.5" y1="20.5" x2="18.5" y2="20.5"/></svg>`,
    foot: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9.5" y="3" width="5" height="8.5" rx="0.8" fill="currentColor" fill-opacity="0.24"/><path d="M6.5 11.5h11l2.5 4.5H4l2.5-4.5z" fill="currentColor" fill-opacity="0.16"/><rect x="3" y="16" width="18" height="4.5" rx="1.4" fill="currentColor" fill-opacity="0.3"/></svg>`,
    beam: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="6.5" rx="1.5" fill="currentColor" fill-opacity="0.28"/><rect x="4.5" y="12" width="4" height="8" rx="0.8" fill="currentColor" fill-opacity="0.16"/><rect x="15.5" y="12" width="4" height="8" rx="0.8" fill="currentColor" fill-opacity="0.16"/></svg>`
};
