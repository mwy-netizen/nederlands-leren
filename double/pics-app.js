/* One illustration per story screen. A spec is "place item item …"; an item is name[=text][@x,y[,size]] with _ for spaces. */
const PICS = (() => {
  const r = (x, y, w, h, f, q = 0, m = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${m}/>`;
  const c = (x, y, q, f, m = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${m}/>`;
  const p = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`;
  const l = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const t = (x, y, v, z, f = '#14213d', m = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" ${m}>${v.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
  const floor = (col, y = 172) => r(0, y, 390, 220 - y, col);
  const PLACE = {
    air: r(0, 0, 390, 220, '#22304f') + [18, 144, 270].map(x => r(x, 16, 102, 156, '#34486f', 4)).join('') + floor('#c9bfae'),
    car: r(0, 0, 390, 220, '#172040') + [...Array(24)].map((_, i) => l(`M${(i * 53) % 390} ${(i * 37) % 120}l-5 14`, '#3b4d80', 1.5)).join('') + floor('#232a3f', 160),
    night: r(0, 0, 390, 220, '#141a33') + [...Array(14)].map((_, i) => c((i * 89) % 390, (i * 31) % 90, 1.4, '#cfe0ff')).join('') + floor('#22203a'),
    kitchen: r(0, 0, 390, 220, '#f3dfb6') + r(20, 18, 90, 66, '#a9c8e8', 4) + l('M65 18v66M20 51h90', '#f4ece0', 4) + floor('#8c5a3c'),
    bath: r(0, 0, 390, 220, '#cfe0e4') + [...Array(8)].map((_, i) => l(`M${i * 52 + 18} 0v172`, '#bcd2d8', 2)).join('') + l('M0 58h390M0 116h390', '#bcd2d8', 2) + floor('#8fa9b1'),
    hall: r(0, 0, 390, 220, '#6a5a8c') + r(26, 30, 46, 60, '#f4ece0', 3) + r(32, 36, 34, 48, '#8fb3d9') + floor('#4a2f22'),
    desk: r(0, 0, 390, 220, '#1d2946') + [10, 108, 206, 304].map(x => r(x, 12, 76, 80, '#2c3d69', 6)).join('') + floor('#8c5a3c'),
    street: r(0, 0, 390, 220, '#8fb3d9') + [['#b4533c', 0], ['#2f6f6a', 78], ['#c8902f', 156], ['#6a5a8c', 234], ['#3f6390', 312]].map(([f, x]) => r(x, 66, 78, 108, f) + p(`M${x} 66l39-30 39 30z`, f) + r(x + 14, 80, 18, 24, '#f4ece0') + r(x + 46, 80, 18, 24, '#f4ece0')).join('') + floor('#4b5570'),
    water: r(0, 0, 390, 220, '#a9c8e8') + floor('#3f6390', 138) + [0, 1, 2, 3].map(i => l(`M${i * 100 + 20} ${160 + (i % 2) * 24}q15-7 30 0t30 0`, '#a9c8e8', 2)).join(''),
    boat: r(0, 0, 390, 220, '#1c2338') + [...Array(10)].map((_, i) => l(`M${i * 42 + 8} 0v172`, '#2a3352', 5)).join('') + floor('#3a2a22')
  };
  const person = (name, mood, x, y, s) => {
    const z = 120 * s, face = PHONE.FACE[name].replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/^<rect[^>]*\/>/, '');
    const brow = mood === 'doubt' ? l('M17.5 18.5l5 1.5M25.5 17l5-2', '#3b2a22', 1) : mood === 'glad' ? l('M17.5 19q2.5-3 5 0M25.5 19q2.5-3 5 0', '#3b2a22', 1) : '';
    return `<svg x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}" viewBox="0 0 48 48">${face}${brow}</svg>`;
  };
  const WHO = { robin: 'Robin', you: 'Metin', officer: 'Officer', bakker: 'Mevrouw Visser', alex: 'Alex', joris: 'Joost' };
  const ITEM = {
    case: () => r(-34, -24, 68, 52, '#b4533c', 9) + l('M-13-24v-11h26v11', '#4a2f22', 5) + l('M-16-22v48M16-22v48', '#8c3a28', 4),
    passport: () => r(-26, -36, 52, 72, '#7a1f2b', 5) + c(0, -6, 12, 'none', 'stroke="#f4c542" stroke-width="3"') + t(0, 24, 'PASPOORT', 8, '#f4c542'),
    sign: v => l('M0 20v34', '#8c5a3c', 7) + r(-62, -26, 124, 48, '#d9b98a', 5) + t(0, 7, v, 24),
    plane: () => p('M-60 4l74-7 24-19 10 1-10 20 36-2 9-10 7 1-4 19-144 6z', '#e9eefc'),
    board: v => r(-74, -20, 148, 40, '#f4c542', 5) + t(0, 6, v, 15),
    say: v => { const w = Math.min(190, 26 + v.length * 8); return r(-w / 2, -24, w, 44, '#fff', 14) + p('M-18 20l-14 18 30-18z', '#fff') + t(0, 4, v, Math.min(15, 330 / v.length + 4)); },
    q: () => t(0, 24, '?', 72, '#f4c542'),
    bang: () => t(0, 24, '!', 72, '#c2410c'),
    cross: () => l('M-30-30L30 30M30-30L-30 30', '#c2410c', 9),
    phone: v => r(-30, -52, 60, 104, '#0d1326', 11) + r(-25, -44, 50, 86, '#24406f', 5) + String(v || '').split('|').map((s, i) => t(0, -14 + i * 17, s, 10, '#fff')).join(''),
    ring: () => l('M-52-30q-12 20 0 40M52-30q12 20 0 40M-64-42q-20 32 0 64M64-42q20 32 0 64', '#f4c542', 3),
    towel: () => r(-32, -26, 64, 20, '#f4ece0', 8) + r(-32, -6, 64, 20, '#dfe6f4', 8) + l('M-24-16h48M-24 4h48', '#9fb0d8', 2),
    brush: () => r(-40, -5, 70, 10, '#2f56a6', 5) + r(30, -13, 16, 13, '#fff', 3) + r(-46, -18, 98, 36, 'none', 6, 'stroke="#c9bfae" stroke-width="2"'),
    moon: () => c(0, 0, 22, '#fbeecb') + c(9, -7, 19, '#141a33'),
    bed: () => r(-80, 0, 160, 30, '#b95c40', 6) + r(-80, -18, 46, 22, '#f4ece0', 7) + r(-86, -34, 8, 80, '#4a2f22') + r(80, -2, 8, 48, '#4a2f22'),
    mug: () => r(-20, -16, 40, 40, '#2f56a6', 7) + l('M20-6q20 8 0 22', '#2f56a6', 5) + l('M-7-24q-8-9 0-18M9-24q-8-9 0-18', '#9fb0d8', 2),
    milk: () => p('M-18-18l8-18h20l8 18v54h-36z', '#fff') + t(0, 12, 'MELK', 9),
    mirror: () => p('M-58 62v-86q0-54 58-54t58 54v86z', '#e9f3f6') + l('M-58 62v-86q0-54 58-54t58 54v86z', '#c8902f', 7),
    tap: () => r(-50, 6, 100, 16, '#fff', 8) + l('M0 6v-18h16v8', '#8b97ab', 6),
    coat: () => p('M-26-50l26 10 26-10 30 22-14 24-10-8v78h-64v-78l-10 8-14-24z', '#2f6f6a') + l('M0-38v102', '#1f4d49', 2) + r(-26, 14, 18, 20, '#1f4d49', 2),
    card: v => r(-64, -36, 128, 72, '#fff', 8) + r(-54, -24, 34, 44, '#cdd9ee', 3) + c(-37, -10, 9, '#c98f6b') + String(v).split('|').map((s, i) => t(20, -10 + i * 17, s, 10)).join(''),
    cat: () => p('M-22 40q-6-42 22-42t22 42z', '#d97a2b') + c(0, -14, 17, '#d97a2b') + p('M-16-22l-2-22 16 14zM16-22l2-22-16 14z', '#d97a2b') + c(-6, -15, 2.6, '#22301a') + c(6, -15, 2.6, '#22301a') + l('M22 34q28 2 18-28', '#d97a2b', 7) + l('M-8-6l-18-2M8-6l18-2', '#f7d9b8', 1.5),
    hiss: () => t(0, 0, 'Hsss!', 26, '#c2410c'),
    dog: () => r(-42, -6, 74, 34, '#8c5a3c', 16) + c(34, -18, 19, '#a96f45') + p('M24-32l-10 26 16-6zM46-32l12 26-18-6z', '#5b3826') + c(30, -21, 2.6, '#111') + c(42, -21, 2.6, '#111') + c(36, -10, 4, '#111') + l('M-34 24v20M-14 26v18M8 26v18M24 22v22M-42 0q-16-6-14-24', '#8c5a3c', 7),
    door: () => r(-38, -70, 76, 130, '#2f6f6a', 5) + r(-24, -54, 48, 40, '#8fb3d9', 4) + c(24, 4, 5, '#f4c542'),
    bell: () => p('M-20 12q0-36 20-36t20 36z', '#f4c542') + r(-26, 12, 52, 7, '#c8902f', 3) + c(0, 26, 6, '#c8902f') + l('M-32-16l-12-8M32-16l12-8', '#fff', 3),
    folder: () => p('M-40-30h30l10 10h40v52h-80z', '#c8902f') + r(-34, -10, 68, 36, '#f4ece0', 3),
    form: v => r(-44, -58, 88, 116, '#fffdf7', 5) + t(0, -38, v || 'FORMULIER', 10) + [-22, -4, 14, 32].map(y => l(`M-32 ${y}h64`, '#c9bfae', 2)).join(''),
    pen: () => p('M-40 30l8-20 52-48 14 14-52 48z', '#2f56a6') + p('M-40 30l8-20 12 12z', '#f1c6a6'),
    window: () => r(-44, -40, 88, 80, '#a9c8e8', 4) + p('M-44-40h30q-6 40-30 80zM44-40H14q6 40 30 80z', '#c2410c'),
    can: () => r(-26, -16, 46, 40, '#2e7d4f', 8) + l('M20-4l34-18M-26-8q-22 10 0 24M-16-16q12-20 30 0', '#2e7d4f', 6) + l('M58-20l6 12M66-24l8 10', '#a9c8e8', 2),
    zz: () => t(0, 0, 'z', 26, '#cfe0ff') + t(20, -20, 'z', 34, '#cfe0ff') + t(48, -46, 'z', 44, '#cfe0ff'),
    key: () => c(-26, 0, 18, 'none', 'stroke="#e0a13a" stroke-width="9"') + l('M-8 0h50M30 0v16M42 0v12', '#e0a13a', 9),
    calendar: v => r(-56, -50, 112, 104, '#fffdf7', 7) + r(-56, -50, 112, 24, '#c2410c', 7) + t(0, -33, v || 'MAART', 11, '#fff') + [...Array(15)].map((_, i) => c(-36 + (i % 5) * 18, -10 + Math.floor(i / 5) * 22, 6, i % 4 === 1 ? 'none' : '#e6ddce', i % 4 === 1 ? 'stroke="#c2410c" stroke-width="3"' : '')).join(''),
    clock: v => { const [h, m = 0] = String(v || '3').split(':').map(Number), at = (a, n) => `${Math.sin(a * Math.PI / 180) * n} ${-Math.cos(a * Math.PI / 180) * n}`; return c(0, 0, 44, '#fff', 'stroke="#14213d" stroke-width="5"') + l(`M0 0L${at(h * 30 + m / 2, 22)}`, '#14213d', 6) + l(`M0 0L${at(m * 6, 34)}`, '#c2410c', 4); },
    pie: () => p('M-40 18L40-22 40 18z', '#e0a55c') + r(-40, 18, 80, 14, '#c8902f', 4) + l('M-12 16L4-2M10 16l18-20', '#a96f32', 3),
    biscuit: () => c(0, 0, 24, '#d9a35c') + [[-8, -6], [8, 2], [-4, 10], [10, -12]].map(([x, y]) => c(x, y, 3, '#5b3826')).join(''),
    table: () => r(-110, 0, 220, 12, '#a96f45', 5) + r(-96, 12, 10, 40, '#5b3826') + r(86, 12, 10, 40, '#5b3826'),
    photo: v => r(-58, -44, 116, 88, '#fffdf7', 4) + r(-50, -36, 100, 62, '#8fb3d9') + [-24, 4, 30].map((x, i) => c(x, -10, 9, ['#e8b592', '#f1c6a6', '#c98f6b'][i]) + r(x - 11, 0, 22, 26, ['#2f56a6', '#6a5a8c', '#14213d'][i], 6)).join('') + t(0, 39, v || '', 9),
    kid: () => c(0, -12, 20, '#f1c6a6') + c(-22, -18, 9, '#5b3826') + c(22, -18, 9, '#5b3826') + p('M-20-18q2-22 20-22t20 22q-20-10-40 0z', '#5b3826') + c(-7, -10, 2.4, '#111') + c(7, -10, 2.4, '#111') + l('M-7 0q7 6 14 0', '#8a3f30', 2) + p('M-24 46q2-36 24-36t24 36z', '#e0705c'),
    car: () => p('M-70 10q12-36 60-36h36q30 4 50 30l26 8v22H-70z', '#b4533c') + p('M-34-16h36v20h-52zM10-16h14q20 4 30 20H10z', '#ffd98a') + c(-38, 36, 14, '#0c0f1d') + c(60, 36, 14, '#0c0f1d'),
    cup: () => r(-18, -10, 36, 28, '#fff', 6) + l('M18-4q16 6 0 16', '#fff', 4) + r(-30, 18, 60, 6, '#fff', 3) + r(-14, -8, 28, 5, '#8c5a3c'),
    wrist: () => r(-70, -16, 140, 32, '#e8b592', 16) + r(-14, -20, 30, 40, '#fff', 4) + t(1, 4, 'NU', 8),
    lens: () => c(0, 0, 34, 'none', 'stroke="#c9bfae" stroke-width="7"') + l('M24 24l30 30', '#8c5a3c', 11),
    note: v => r(-62, -40, 124, 80, '#fffdf7', 3, 'transform="rotate(-3)"') + String(v || '').split('|').map((s, i, a) => t(0, 5 - (a.length - 1) * 9 + i * 19, s, 13, '#1f6b45')).join(''),
    mail: () => r(-40, -26, 80, 52, '#fffdf7', 4) + l('M-40-26L0 6l40-32', '#c9bfae', 3),
    stairs: () => p('M-90 50h36V26h36V2h36v-24h36v-24h36v96z', '#5b3826') + l('M-90 20L90-76', '#c8902f', 5),
    shadow: () => c(0, -40, 20, '#05060c') + p('M-30 60v-52q0-28 30-28t30 28v52z', '#05060c'),
    feet: () => [[-26, 16], [-6, -6], [14, 16], [34, -6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="11" fill="#14213d" opacity=".75"/>`).join(''),
    boathouse: () => p('M-90 60v-60l90-46 90 46v60z', '#3a2a22') + r(-24, -4, 48, 64, '#2f6f6a', 3) + c(14, 30, 4, '#f4c542'),
    bridge: () => p('M-130-8h260v16h-30q-36 40-72 0h-56q-36 40-72 0h-30z', '#8c6a4c') + l('M-130-28h260M-110-28v20M-55-28v20M0-28v20M55-28v20M110-28v20', '#5b3826', 3),
    duck: () => `<ellipse cx="0" cy="8" rx="22" ry="13" fill="#f4ece0"/>` + c(17, -8, 10, '#2e7d4f') + p('M26-10l13 4-13 4z', '#f4a32b') + c(20, -11, 1.6, '#111'),
    tree: () => r(-6, 0, 12, 56, '#5b3826') + c(0, -14, 32, '#2e7d4f') + c(-20, 4, 18, '#2e7d4f') + c(20, 4, 18, '#2e7d4f'),
    kettle: () => p('M-26 30l6-44h40l6 44z', '#8b97ab') + l('M-20-12q20-26 40 0M26-4l20-12', '#5f667a', 5),
    counter: () => r(-100, -8, 200, 14, '#c08a5e', 4) + r(-90, 6, 180, 42, '#8c5a3c'),
    stamp: () => r(-20, 4, 40, 14, '#2a1d2a', 3) + r(-8, -22, 16, 26, '#6b3326', 5) + r(-28, 24, 56, 7, '#c2410c', 2),
    pocket: () => r(-44, -30, 88, 62, '#1f4d49', 10) + l('M-44-18h88', '#2f6f6a', 3),
    heart: () => p('M0 24C-44-4-24-38 0-16 24-38 44-4 0 24z', '#c0365a'),
    eyes: () => [-22, 22].map(x => `<ellipse cx="${x}" cy="0" rx="14" ry="10" fill="#fff"/>` + c(x, 0, 5, '#14213d')).join(''),
    moustache: () => p('M0-4q-20-14-42 8 24 10 42-2 18 12 42 2-22-22-42-8z', '#5b3826')
  };
  return (spec) => {
    const [place, ...items] = spec.split(' ');
    const g = items.map(item => {
      const [, name, mood, text, pos] = /^([a-z]+)(?::([a-z]+))?(?:=([^@]*))?(?:@(.+))?$/.exec(item);
      const [x = 195, y = 120, s = 1] = pos ? pos.split(',').map(Number) : [];
      if (WHO[name]) return person(WHO[name], mood, x, y, s);
      return `<g transform="translate(${x} ${y}) scale(${s})">${ITEM[name]((text || '').replace(/_/g, ' '))}</g>`;
    }).join('');
    return `<svg class="pstage" viewBox="0 0 390 220" role="img" aria-label="Illustration">${PLACE[place]}${g}</svg>`;
  };
})();

/* one spec per screen, in order; "a||b" for a screen that depends on an earlier choice */
const SHOTS = {
  'u1.read': ['air case@110,140,1.3 you@265,130,1.4', 'air counter@195,160 officer:doubt@195,92,1.4 passport@90,135,.8', 'air door@90,120 case@265,145,1.2 q@265,75', 'air robin:glad@195,105,1.5 sign=ALEX@195,175', 'air sign=ALEX@120,120,1.3 eyes@285,80,1.2 q@285,150', 'air robin:glad@150,120,1.6 you:doubt@260,130,1.5 heart@205,45,.7', 'air officer@110,125,1.3 officer:doubt@280,125,1.3 eyes@195,40'],
  'u1.g1': ['car car@195,135,1.5 robin@180,112,.45', 'car robin@195,115,1.8 zz@300,90,.6', 'car you:doubt@195,115,1.8 zz@295,90', 'car robin:doubt@120,120,1.4 phone@285,115', 'car you@130,120,1.5 phone@290,110 cross@290,110,1.3', 'car you:doubt@100,125,1.3 alex:doubt@290,125,1.3 bang@195,80'],
  'u1.listen': ['night towel@120,150,1.2 brush@280,140 moon@340,35', 'night bed@180,150,1.3 eyes@140,105,.6 moon@320,45', 'night counter@195,170 officer@195,100,1.4 stamp@95,140 say=?@320,55'],
  'u1.g2': ['kitchen calendar=2_JAAR@195,105,1.3', 'kitchen robin@130,110,1.6 mug@270,150,1.3 milk@335,150,.8 cross@335,150,.6', 'kitchen mug@195,135,2.2', 'kitchen robin:doubt@195,105,1.7 cup@95,155 cup@300,155', 'kitchen mug@140,140,1.6 milk@265,135,1.2 cross@265,135,1.2'],
  'u1.speak': ['bath mirror@195,120 you:doubt@195,115,1.3 tap@325,165', 'bath mirror@130,120 you@130,115,1.3 say=Ik_heet_…@280,70', 'bath door@330,125 say=Wat_zeg_je?@215,60 you:doubt@90,130,1.5', 'bath mirror@195,120 you:glad@195,115,1.3 heart@310,70,.7', 'hall door@300,115 coat@140,110 clock=9:10@230,60,.7', 'hall pocket@195,150,1.6 card=ZIEKENHUIS@195,95', 'hall card=A._de_Wit|verpleegkundige@195,110,1.8', 'hall table@110,150,.8 cat@260,140,1.6 hiss@330,60', 'hall robin:doubt@100,115,1.5 cat@270,140,1.3 say=Kroket!@200,45', 'hall cat@195,130,2 q@320,70'],
  'u1.write': ['hall door@120,120 bell@230,80 officer@300,135,1.2 folder@260,170,.8', 'hall officer:doubt@195,110,1.7 say=Alex_de_Wit?@315,45', 'hall you:doubt@120,120,1.6 card=ALEX|DE_WIT@285,120 cross@285,120,1.4', 'hall officer@110,110,1.5 calendar=LEEFTIJD@280,110', 'hall you@195,105,1.7 board=35_jaar@195,185', 'hall pen@90,130 form=VERKLARING@195,120 robin:doubt@315,115,1.3'],
  'u1.transfer': ['street folder@120,160 officer@230,130,1.3 clock=12@320,60,.6', 'street window@130,110 bakker:glad@270,125,1.3 can@200,175,.8', 'street bakker:doubt@130,115,1.6 cat@300,160 say=Je_kat!@270,55', 'street window@195,100,1.5 bakker@195,115,.7 eyes@195,40,.7'],
  'u1.test': ['night bed@195,150,1.5 robin@105,115,.7 zz@185,90,.8', 'night bed@195,60,.9 phone=Vertrouw|Robin_niet@195,145,1.2', 'night phone=Van:|METIN@195,110,1.7', 'night card=METIN|onbekend@195,110,1.6 q@330,80', 'night phone=…@110,130 you:doubt@260,115,1.6 moon@345,35,.7'],
  'u1.finale': ['night clock=9@110,100,1.2 phone=METIN@270,120 ring@270,120', 'night phone=Goedemorgen,|Metin@195,110,1.7', 'night you:doubt@110,125,1.6 alex@285,125,1.6 q@195,70', 'night phone=Ben_je|alleen?@195,110,1.7 eyes@60,60,.6', 'night you@105,130,1.4 say=Wie_ben_je?@230,55 ring@330,140,.6', 'night stairs@230,140 feet@80,180', 'night stairs@130,140 robin:doubt@300,105,1.4', 'night phone=METIN@140,120,1.3 you:doubt@280,120,1.4', 'night stairs@90,150,.8 robin:glad@240,115,1.6 heart@335,60,.6||night robin:doubt@195,110,1.8 mug@60,165 mug@330,165'],
  'u1.end': ['night phone=METIN|09:00@130,110,1.3 q@270,110,1.5 moon@345,35,.7'],
  'u1b.end': ['night boathouse@195,130 moon@340,40 q@70,100'],
  'u1c.end': ['boat calendar=LONDEN@115,100 clock=3@280,100'],
  'u1b.read': ['hall door@195,115 mail@195,150 clock=3@320,60,.7', 'hall robin:glad@120,120,1.5 note=Thee|15.00_uur@275,110||hall robin:doubt@120,120,1.5 note=Thee|15.00_uur@275,110', 'street cat@130,150,1.2 door@300,135 feet@215,190,.7'],
  'u1b.g1': ['street door@195,125,1.2 q@90,80 q@310,80', 'kitchen bakker@195,110,1.8 pie@320,155', 'kitchen you:glad@110,125,1.5 bakker@285,120,1.5 say=Hoe_gaat…?@180,40', 'kitchen bakker:doubt@130,115,1.6 pie@285,150,1.5 eyes@285,70,.8'],
  'u1b.listen': ['kitchen kid@140,125,1.5 biscuit@270,150 say=chocola!@280,60', 'kitchen table@195,160 cup@130,148 cup@260,148 bakker:doubt@195,95,1.3 kid@340,150,.7'],
  'u1b.g2': ['hall table@195,150 biscuit@130,130 pie@200,130,.8 key@280,140,.8', 'hall robin:doubt@120,115,1.6 key@280,120,1.3', 'hall robin:doubt@195,110,2 eyes@60,50,.5', 'hall boathouse@195,130 say=de_boot@300,45', 'hall key@120,130,1.2 boathouse@280,120,.9'],
  'u1b.speak': ['bath mirror@195,120 you@195,115,1.3 q@320,60', 'bath mirror@120,120 you:glad@120,115,1.3 mug@265,150 cup@335,160', 'bath cup@195,140,2.4 door@330,120,.8'],
  'u1b.write': ['night table@195,165 bakker:doubt@130,100,1.2 q@280,100,1.2', 'night table@195,165 note=Dank_u_wel@150,120 pen@300,140'],
  'u1b.transfer': ['street officer@110,120,1.3 dog@270,160,1.5', 'street officer:glad@110,110,1.4 dog@280,165 say=Zit!@260,60', 'street dog@180,140,2 pocket@330,170,.7 key@330,155,.5', 'street officer:doubt@195,105,1.8 folder@70,165 q@320,70'],
  'u1b.test': ['night photo=ZOMER@195,110,1.3 phone@60,150,.8', 'night photo@130,110 lens@260,100,1.4 dog@330,175,.6', 'night wrist@195,110,1.8', 'night photo@110,120 calendar=VANDAAG@285,110 q@195,50,.7'],
  'u1b.finale': ['night bed@195,60,.8 phone=Van:|METIN@195,145,1.1 ring@195,145', 'night phone=Heb_je|de_sleutel?@195,110,1.7', 'night key@120,130,1.3 say=Ja,_ik_heb…@270,70 you@280,150', 'night feet@90,185 robin:doubt@250,110,1.6 bang@340,70,.7', 'night stairs@150,140 cat@310,165,.9'],
  'u1c.read': ['water boathouse@260,100 key@90,90', 'street tree@90,120 officer@260,120,.6 eyes@260,60,.5', 'street officer:glad@130,115,1.6 say=Toevallig!@285,60', 'street dog@195,140,2.2 clock=7@320,50,.6'],
  'u1c.g1': ['water bridge@195,120 officer@150,75,.8 you@240,75,.8', 'water officer:doubt@195,100,1.8 duck@60,175 duck@330,190', 'water you@120,100,1.6 board=35@285,100 duck@285,175', 'water officer@195,95,1.5 pen@310,100 cross@310,100'],
  'u1c.listen': ['desk counter@195,170 mug@90,140 form@195,110,.7 door@330,110,.7', 'desk mirror@310,120,.8 alex@310,115 you:glad@120,120,1.5 card=ALEX@215,185,.6'],
  'u1c.g2': ['hall card=Alex_Metin|de_Wit@195,110,1.8', 'hall robin@120,115,1.6 clock=2:30@280,110,1.2', 'hall calendar=VRIJDAG@195,100,1.2 cross@195,100,1.5'],
  'u1c.speak': ['bath officer@90,110,1.1 calendar=ZATERDAG@200,110 boathouse@325,125,.45', 'bath mirror@195,120 you@195,115,1.3 say=Zullen_we…?@315,45', 'bath mirror@130,120 you:glad@130,115,1.3 calendar=WEEKEND@290,115,.9'],
  'u1c.write': ['night table@195,170 form=HAVENKANTOOR@195,100,1.1', 'night form=ALEX@120,115 you:doubt@280,115,1.6'],
  'u1c.transfer': ['street officer@120,120,1.5 calendar=AGENDA@260,120 pen@335,160,.6', 'street officer:doubt@110,110,1.4 clock=2:30@280,90 q@280,180,.6'],
  'u1c.test': ['desk counter@195,170 mail@195,130,1.4 board=CODE_4_·_·_@195,50', 'water boathouse@195,110,1.4 bang@340,60,.6', 'boat table@195,155 mug@195,128,1.4 feet@320,190'],
  'u1c.finale': ['boat bed@110,160,.9 kettle@250,150 calendar@320,80,.6', 'boat calendar=NACHTEN@195,110,1.7', 'boat calendar=LONDEN@130,110,1.3 you:doubt@300,120,1.5', 'boat phone@195,110,1.5 ring@195,110,1.2', 'boat phone=Hoe_laat|is_het?@195,110,1.7', 'boat clock=3@195,105,2', 'boat door@195,110,1.2 robin:glad@90,135,1.3 cat@310,165||boat door@195,110,1.2 shadow@195,135 key@300,110']
};
