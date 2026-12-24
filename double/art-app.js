/* Pictures and word meanings copied from the phone version. */
const PHONE = (() => {
const face = (skin, hair, shirt, long, s = 52) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${shirt}" opacity=".22"/><path d="M7 48c2-12 10-16 17-16s15 4 17 16z" fill="${shirt}"/>${long ? `<path d="M11 24c0-22 26-22 26 0l2 16H9z" fill="${hair}"/>` : ''}<ellipse cx="24" cy="21" rx="10.5" ry="12" fill="${skin}"/><path d="M13 19c0-15 22-15 22 0-5-1-9-4-10-7-3 4-8 6-12 7z" fill="${hair}"/><circle cx="20" cy="22" r="1.5"/><circle cx="28" cy="22" r="1.5"/><path d="M20 27q4 3 8 0" stroke="#8a3f30" stroke-width="1.4" fill="none"/></svg>`;
const FACE = { Officer: face('#c98f6b', '#2b1c16', '#14213d', false), Robin: face('#f1c6a6', '#c98a3a', '#6a5a8c', true), Metin: face('#e8b592', '#3b2a22', '#2f56a6', false),
  'Mevrouw Visser': face('#efc9ae', '#b9b6b3', '#b4533c', true), Agent: face('#c98f6b', '#2b1c16', '#14213d', false), Alex: face('#e8b592', '#3b2a22', '#14121c', false), Joost: face('#b97f58', '#1d1512', '#c8902f', false) };
/* the people you talk to, drawn where they are; mood: calm | doubt | glad */
const STAGE = (() => {
  const r = (x, y, w, h, f, q = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${more}/>`;
  const c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`;
  const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
  const line = (d, s, w = 2.4) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const txt = (x, y, t, size, f, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${f}" ${more}>${t}</text>`;
  /* eyes, brows, nose and mouth around (195, 80) */
  const face = (mood, brow, lids) => {
    const eye = x => `<g class="blink">${p(`M${x - 8} 79q8-7 16 0q-8 7-16 0z`, '#fff')}${c(x, 79, 3.4, '#1c1a22')}${c(x + 1.2, 77.8, 1, '#fff')}</g>${lids ? p(`M${x - 9} 79q9-10 18 0l0-3q-9-9-18 0z`, lids) : ''}`;
    const B = mood === 'doubt' ? ['M170 66q10-2 19 3', 'M201 62q10-8 20-3'] : mood === 'glad' ? ['M171 66q9-6 18-1', 'M201 65q9-5 18 1'] : ['M171 68q9-4 18 0', 'M201 68q9-4 18 0'];
    const M = mood === 'doubt' ? 'M185 108q10-4 21 1' : mood === 'glad' ? 'M181 102q14 14 28 0' : 'M184 106q11 3 22 0';
    return eye(180) + eye(210) + line(B[0], brow, 3.6) + line(B[1], brow, 3.6) + line('M195 82q-4 11-5 13q4 3 9 1', '#8a5540', 1.8) + line(M, '#7d3328', 2.8);
  };
  const head = skin => r(183, 108, 24, 26, skin) + p('M183 122q12 10 24 0v6q-12 9-24 0z', '#000', 'opacity=".14"') + c(160, 84, 7, skin) + c(230, 84, 7, skin) + p('M161 72q0-36 34-36t34 36v14q-3 36-34 37q-31-1-34-37z', skin);

  const desk = mood => r(0, 0, 390, 220, '#1d2946') + [0, 1, 2, 3].map(i => r(10 + i * 98, 10, 86, 92, '#2c3d69', 6)).join('')
    + p('M22 50l52-4 16-13 7 1-7 13 24-1 6-7 5 1-3 12-99 4z', '#dfe7ff', 'opacity=".85"') + c(352, 30, 9, '#fbeecb')
    + r(252, 16, 128, 30, '#f4c542', 6) + txt(316, 36, '4 · Paspoort', 13, '#1d2946')
    + p('M108 220v-52q8-34 52-42l35 14 35-14q44 8 52 42v52z', '#17213f') + p('M172 128l23 16 23-16-6-6h-34z', '#dfe6f4') + p('M192 142h6l5 34-8 10-8-10z', '#0d1326')
    + r(116, 144, 34, 9, '#f4c542', 2, 'transform="rotate(-20 133 148)"') + r(240, 144, 34, 9, '#f4c542', 2, 'transform="rotate(20 257 148)"')
    + p('M224 156l10 4v8q-2 8-10 11q-8-3-10-11v-8z', '#f4c542') + c(224, 166, 3, '#8a6d14')
    + `<g class="breathe">` + head('#c98f6b') + face(mood, '#6e625c', '#b57c5a') + p('M179 100q16-7 32 0q-6 8-16 3q-10 5-16-3z', '#7b7069')
    + p('M161 74q-4-10 0-20h68q4 10 0 20q-6-10-6-14h-56q0 4-6 14z', '#4a3d38') + p('M152 50q4-30 43-30t43 30z', '#17213f') + r(152, 48, 86, 12, '#0d1326', 4) + r(152, 46, 86, 4, '#f4c542') + p('M160 60h70q-10 9-35 9t-35-9z', '#05070f') + c(195, 34, 6, '#f4c542') + `</g>`
    + r(0, 176, 390, 44, '#8c5a3c') + r(0, 174, 390, 7, '#c08a5e')
    + r(22, 118, 74, 54, '#0d1326', 6) + r(28, 124, 62, 42, '#23314f', 3) + r(52, 172, 14, 6, '#0d1326') + txt(59, 148, '?', 24, '#8fb6ff')
    + r(286, 150, 26, 28, '#f4ece0', 5) + line('M312 156q14 6 0 15', '#f4ece0', 4) + `<g class="steam">` + line('M294 144q-6-9 0-17', '#fff', 2) + line('M305 144q-6-9 0-17', '#fff', 2) + `</g>`
    + r(330, 163, 34, 14, '#2a1d2a', 3) + r(339, 146, 16, 19, '#6b3326', 6)
    + r(150, 182, 66, 30, '#7a1f2b', 4, 'transform="rotate(-6 183 197)"') + c(183, 196, 7, 'none', 'stroke="#f4c542" stroke-width="2"');

  const arrivals = mood => r(0, 0, 390, 220, '#22304f') + [0, 1, 2].map(i => r(18 + i * 126, 16, 102, 204, '#34486f', 4) + r(66 + i * 126, 16, 5, 204, '#22304f')).join('')
    + r(120, 6, 150, 24, '#f4c542', 5) + txt(195, 23, 'AANKOMST · ARRIVALS', 10, '#1d2946')
    + [...Array(30)].map((_, i) => line(`M${(i * 53) % 390} ${(i * 37) % 200}l-4 11`, '#cfe0ff', 1)).join('')
    + p('M112 220v-60q10-36 56-42l27 16 27-16q46 6 56 42v60z', '#f2b320') + line('M195 134v86', '#c98d0b', 3) + p('M168 118l27 20 27-20 6 14-33 24-33-24z', '#ffcf4d')
    + `<g class="breathe">` + p('M155 80q-4-52 40-52t40 52l5 50q-18 4-20-12h-50q-2 16-20 12z', '#a8532a') + head('#f1c6a6') + face(mood, '#7a3b1f') + c(194, 94, 6, '#e0705c', 'opacity=".55"') + p('M161 70q2-36 34-36t34 36q-20-3-30-22q-10 18-38 22z', '#c0622f') + line('M164 60l-3 16M222 56l5 20', '#8f4321', 2) + `</g>`
    + r(118, 156, 154, 50, '#d9b98a', 4, 'transform="rotate(-3 195 180)"') + txt(196, 192, 'ALEX', 32, '#2b1c16', 'transform="rotate(-3 195 180)" letter-spacing="4"') + c(118, 182, 12, '#f1c6a6') + c(272, 176, 12, '#f1c6a6');

  const home = mood => r(0, 0, 390, 220, '#3a2c46') + r(24, 22, 100, 86, '#131c38', 6) + c(100, 44, 11, '#fbeecb') + line('M74 22v86M24 65h100', '#6a4a3a', 5)
    + line('M300 0v44', '#111', 2) + p('M276 64q24-36 48 0z', '#e0a13a') + p('M276 64h48l34 112H242z', '#ffd98a', 'opacity=".13"')
    + r(262, 104, 104, 8, '#8c5a3c') + r(276, 82, 16, 22, '#2f6f6a', 3) + r(300, 88, 22, 16, '#b4533c', 3) + r(332, 76, 12, 28, '#c8902f', 3)
    + p('M122 220v-58q8-34 48-40l25 10 25-10q40 6 48 40v58z', '#4f6d8f') + txt(195, 170, 'OKAYEST COOK', 10, '#e9f0fb')
    + `<g class="breathe">` + p('M157 80q-4-52 38-52t38 52l3 34q-14 2-18-8h-46q-4 10-18 8z', '#a8532a') + head('#f1c6a6') + face(mood, '#7a3b1f') + p('M161 70q2-36 34-36t34 36q-24-2-32-20q-8 16-36 20z', '#c0622f') + `</g>`
    + r(0, 180, 390, 40, '#8c5a3c') + r(0, 178, 390, 6, '#c08a5e') + r(96, 154, 28, 30, '#2f56a6', 5) + line('M96 160q-14 7 0 16', '#2f56a6', 4) + `<g class="steam">` + line('M105 148q-6-9 0-17', '#fff', 2) + line('M116 148q-6-9 0-17', '#fff', 2) + `</g>`
    + p('M318 184q-4-34 20-34t20 34z', '#14121c') + c(338, 146, 15, '#14121c') + p('M325 139l-1-17 14 11M351 139l1-17-14 11', '#14121c') + c(332, 145, 2.6, '#ffd24a') + c(344, 145, 2.6, '#ffd24a');

  const all = { desk, arrivals, home };
  return (name, mood = 'calm', small) => `<svg class="pstage${small ? ' small' : ''}" viewBox="${small ? '0 10 390 180' : '0 0 390 220'}" preserveAspectRatio="${small ? 'xMidYMin' : 'xMidYMid'} slice" role="img" aria-label="${{ desk: 'The officer behind desk four', arrivals: 'Robin holding a sign that says Alex', home: 'Robin at the kitchen table' }[name]}">${all[name](mood)}</svg>`;
})();
/* Alex’s passport */
const PASSPORT = () => `<svg class="pstage" viewBox="0 0 390 220" role="img" aria-label="A passport with your face and the name Alex de Wit"><rect width="390" height="220" rx="14" fill="#8c5a3c"/><g transform="rotate(-2 195 110)"><rect x="24" y="18" width="342" height="184" rx="10" fill="#7a1f2b"/><rect x="32" y="26" width="326" height="168" rx="5" fill="#f6efe0"/><text x="46" y="48" font-size="11" font-weight="800" letter-spacing="2" fill="#7a1f2b">PASPOORT · NEDERLAND</text><rect x="46" y="58" width="94" height="112" rx="4" fill="#cdd9ee"/><g transform="translate(45 66) scale(2)">${face('#e8b592', '#3b2a22', '#2f56a6', false, 48).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>${[['naam', 'ALEX DE WIT'], ['leeftijd', '35 jaar'], ['adres', 'Havenstraat 12']].map(([k, v], i) => `<text x="156" y="${72 + i * 36}" font-size="9" fill="#8a7a66">${k.toUpperCase()}</text><text x="156" y="${88 + i * 36}" font-size="15" font-weight="800" fill="#1d2946">${v}</text>`).join('')}<text x="46" y="186" font-size="10" font-family="monospace" fill="#5f667a">P&lt;NLDDE&lt;WIT&lt;&lt;ALEX&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text><circle cx="314" cy="142" r="27" fill="none" stroke="#c2410c" stroke-width="3" opacity=".6"/><text x="314" y="145" font-size="8" font-weight="800" text-anchor="middle" fill="#c2410c" opacity=".7">ROTTERDAM</text></g></svg>`;
/* a small backdrop for each place */
const ART = (() => {
  const box = (bg, g) => `<svg class="pbg" viewBox="0 0 390 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="390" height="110" fill="${bg}"/>${g}</svg>`;
  const r = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`, c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
  const rain = [...Array(36)].map((_, i) => `<path d="M${(i * 47) % 390} ${(i * 29) % 90}l-5 14" stroke="#cfe0ff" stroke-opacity=".35"/>`).join('');
  const cat = (x, y) => `<g fill="#14121c" transform="translate(${x} ${y})"><ellipse cx="0" cy="16" rx="13" ry="12"/><circle r="9"/><path d="M-9-2l1-12 8 7M9-2l-1-12-8 7"/><path d="M11 24q18 2 12-18" stroke="#14121c" stroke-width="4" fill="none"/><circle cx="-3" cy="-1" r="1.6" fill="#ffd24a"/><circle cx="3" cy="-1" r="1.6" fill="#ffd24a"/></g>`;
  return {
    boathouse: box('#101a2c', '<path d="M60 110V46l135-36 135 36v64z" fill="#3a2a22"/>' + r(160, 56, 70, 54, '#0c0f1d') + r(192, 56, 3, 54, '#ffd98a') + r(0, 98, 60, 12, '#22365e') + r(330, 98, 60, 12, '#22365e') + c(345, 24, 10, '#fbeecb')),
    passport: PASSPORT(),
    arrivals: STAGE('arrivals'),
    airport: STAGE('desk'),
    oldairport: box('#1f2b4d', [0, 1, 2, 3, 4].map(i => r(12 + i * 78, 14, 66, 58, '#31446f')).join('') + '<path d="M70 46l70-6 22-18 9 1-10 18 34-2 8-9 6 1-4 17-135 5z" fill="#e9eefc"/>' + r(0, 82, 390, 28, '#c9bfae') + r(250, 58, 70, 30, '#8c5a3c') + c(285, 44, 12, '#c98f6b')),
    car: box('#172040', r(0, 70, 390, 40, '#232a3f') + '<path d="M100 78q12-34 60-34h50q34 4 52 30l30 8v14H98z" fill="#b4533c"/><path d="M150 52h30v22h-48zM188 52h22q20 4 32 22h-54z" fill="#ffd98a"/>' + c(140, 96, 13, '#0c0f1d') + c(258, 96, 13, '#0c0f1d') + rain),
    house: box('#2a2440', r(120, 30, 150, 80, '#6a5a8c') + '<path d="M110 32l85-28 85 28z" fill="#3d3157"/>' + r(138, 46, 32, 30, '#ffd98a') + r(220, 46, 32, 30, '#ffd98a') + r(182, 66, 26, 44, '#2a1d2a') + cat(154, 56)),
    bedroom: box('#1b1a30', r(20, 14, 70, 52, '#34406a') + c(70, 30, 9, '#fbeecb') + r(130, 56, 200, 30, '#b95c40') + r(130, 40, 54, 20, '#f4ece0') + r(130, 86, 8, 18, '#4a2f22') + r(322, 86, 8, 18, '#4a2f22') + r(226, 90, 22, 13, '#9ad0ff')),
    kitchen: box('#f3dfb6', r(0, 74, 390, 36, '#8c5a3c') + r(30, 14, 90, 46, '#a9c8e8') + '<path d="M180 76l60-30 8 28z" fill="#f4c542"/>' + c(214, 66, 4, '#c8902f') + c(232, 68, 3, '#c8902f') + r(280, 52, 26, 24, '#2f56a6') + cat(350, 50)),
    street: box('#8fb3d9', [['#b4533c', 0], ['#2f6f6a', 78], ['#c8902f', 156], ['#6a5a8c', 234], ['#3f6390', 312]].map(([f, x]) => r(x, 36, 78, 66, f) + `<path d="M${x} 36l39-28 39 28z" fill="${f}"/>` + r(x + 14, 48, 18, 22, '#f4ece0') + r(x + 46, 48, 18, 22, '#f4ece0')).join('') + r(0, 100, 390, 10, '#27304c')),
    bakery: box('#7a4a2e', r(0, 76, 390, 34, '#4a2f22') + [40, 110, 180].map(x => `<ellipse cx="${x}" cy="64" rx="30" ry="15" fill="#e0a55c"/><path d="M${x - 14} 56l8 12M${x} 54l8 12M${x + 14} 56l6 10" stroke="#a96f32" stroke-width="3"/>`).join('') + r(250, 16, 110, 34, '#f4ece0') + r(262, 26, 86, 4, '#7a4a2e') + r(262, 36, 60, 4, '#7a4a2e')),
    bridge: box('#131c38', c(320, 26, 14, '#fbeecb') + r(0, 74, 390, 36, '#22365e') + '<path d="M0 66h390v10H330q-30 22-60 0H180q-30 22-60 0H30z" fill="#0c0f1d"/>' + r(70, 26, 4, 40, '#0c0f1d') + c(72, 24, 7, '#ffd98a') + c(214, 46, 6, '#05060c') + r(208, 50, 12, 18, '#05060c') + r(0, 90, 390, 2, '#fbeecb', 'opacity=".15"'))
  };
})();
const GLOSS = Object.fromEntries(`goedemorgen:good morning|goedenavond:good evening|goedenacht:good night|wat:what|is:is|uw:your (formal)|naam:name|ik:I|ben:am|kunt:can (formal)|u:you (formal)|dat:that|spellen:spell|waar:where|komt:come(s)|vandaan:from|kom:come|uit:from, out of|engeland:England|londen:London|en:and|oud:old|jaar:year(s)|vijfendertig:thirty-five|woont:live(s)|woon:live|nu:now|nog:still, yet|hier:here|werk:work, job|verpleegkundige:nurse|vreemd:strange|staat:says, stands|sorry:sorry|zegt:say(s)|zeg:say|in:in|de:the|havenstraat:Harbour Street|nummer:number|twaalf:twelve|al:already, for|twee:two|nee:no|niet:not|het:the, it|kijk:look|dit:this|foto:photo|mijn:my|gezicht:face|maar:but|welkom:welcome|thuis:home|eindelijk:at last|je:you, your|koffer:suitcase|heb:have|hebt:have|geen:no, not a|grappig:funny|telefoon:phone|wie:who|jij:you|jou:you|ken:know (a person)|we:we|gaan:go|ga:go(ing)|naar:to|huis:house|politie:police|kijkt:is looking|kom!:come!|snel:quick(ly)|klein:small|gezellig:cosy, lovely|ons:our|drinkt:drink(s)|koffie:coffee|zonder:without|melk:milk|toch:right?|ja:yes|hoe:how|weet:know (a fact)|bent:are|kat:cat|heet:am called|dan:then|met:with|vertrouw:trust|morgen:tomorrow|negen:nine|half:half|acht:eight|tien:ten|uur:o'clock, hour|om:at|kaas:cheese|boterham:slice of bread|hou:love, hold|houdt:love(s)|van:of, from|lekker:tasty|vind:find, think|vindt:finds, thinks|wil:want|graag:gladly, please|dank:thank|thee:tea|hagelslag:chocolate sprinkles|eet:eat(s)|drink:drink|altijd:always|nooit:never|nieuw:new|buurvrouw:neighbour (woman)|mevrouw:Mrs, madam|zus:sister|broer:brother|familie:family|moeder:mother|vader:father|woonde:lived|was:was|gisteren:yesterday|hier!:here!|had:had|jouw:your|die:that one, who|ook:also, too|mag:may|brood:bread|broodje:bread roll|broodjes:bread rolls|alstublieft:please / here you are|hoeveel:how much|kost:costs|euro:euro|vijf:five|drie:three|alles:everything, all|gewone:usual|bon:receipt|brug:bridge|zonder!:without!|robin:Robin|alex:Alex|metin:you|laat:late|te:too|heen:(to) where|bakker:baker(y)|goed:good|bang:afraid|kijken:look|lief:sweet, dear|moe:tired|slaap:sleep|slapen:to sleep|bed:bed|dood:dead|beter:better|een:a, one|geef:give|sleutel:key|jas:coat|kaartje:ticket|zak:pocket|water:water|boot:boat|aan:on, at|terug:back|alleen:only, alone|koud:cold|wacht:wait|kwart:quarter|over:past, over|voor:before, for|zie:see|mmf:mmf (a grunt)|hmm:hmm|eh:er, um|daar:there|echt:really|vraag:question, ask|hè:eh?|dag:hello, bye|welke:which|iets:something|iemand:someone|natuurlijk:of course|anders:else|verder:further, else|mooi:nice|zo:so|wanneer:when|eten:eat|buiten:outside|denkt:thinks|links:left|rechts:right|rechtdoor:straight on|bij:at, near, with|weer:again|botenhuis:boathouse|naast:next to|kerk:church|vrijdag:Friday|vragen:ask, questions|tegenover:opposite|café:café|ver:far|minuten:minutes|lopen:walk|lopend:on foot|fiets:bike|hm:hm|luister:listen|op:on|maandag:Monday|dinsdag:Tuesday|ziekenhuis:hospital|meer:more, any more|woensdag:Wednesday|zwem:swim|donderdag:Thursday|robins:Robin’s|verdwijn:disappear|help:help|mij:me|doe:do|begin:start|verdwijnt:disappears|blijft:stays|weg:away|licht:light|deur:door|onder:under|tafel:table|doos:box|stoel:chair|openen:open|zit:sit, am in|boek:book|ligt:lies|foto's:photos|vorige:last, previous|maand:month|wit:white (a surname)`.split('|').map(x => x.split(':')));
return { FACE, STAGE, ART, GLOSS };
})();
