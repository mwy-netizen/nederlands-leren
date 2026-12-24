/* ====================== The Double: Unit 3, the boathouse ====================== */
{
  const u = units[2], W = window.NL._word;
  const t = texts.find(x => x.id === u.text), d = dialogues.find(x => x.id === u.dlg);
  Object.assign(u, { title: 'Het boothuis', en: 'The boathouse' });

  const EX = {
    woensdag: 'Het is [woensdag].|It is Wednesday.',
    'de hond': 'Meneer Visser staat op de hoek met zijn [hond].|Mr Visser is on the corner with his dog.',
    jarig: 'Ik ben [jarig] op drie mei.|My birthday is on the third of May.',
    'de afspraak': 'Morgen heb ik om tien uur een [afspraak].|Tomorrow I have an appointment at ten.',
    'het formulier': 'Daar vul ik een [formulier] in.|I fill in a form there.',
    'zullen': '[Zullen] we zaterdag weer wandelen?|Shall we walk again on Saturday?',
    'de vrouw': 'Vroeger ging ik hier met mijn [vrouw].|I used to come here with my wife.',
    vertellen: 'Onderweg [vertelt] hij over de straat.|On the way he tells me about the street.',
    geven: 'Meneer Visser [geeft] mij brood voor de eenden.|Mr Visser gives me bread for the ducks.',
    'de brug': 'Bij de [brug] staan we even stil.|We stop for a moment at the bridge.',
    'het dorp': 'Het is hier net een [dorp].|It is just like a village here.',
    zwemmen: 'Alex kan niet [zwemmen].|Alex cannot swim.'
  };
  u.words = u.words.map(w => {
    if (!EX[w.nl]) return w;
    const x = W(`${w.nl}|${w.en}|${EX[w.nl]}`, { deck: u.id }), i = WORDS.findIndex(y => y.nl === w.nl);
    if (i >= 0) WORDS[i] = x; else WORDS.push(x);
    return x;
  });

  delete t.easy;
  Object.assign(t, { title: 'Een wandeling',
    text: 'Het is woensdag. Ik wil alleen naar het water, maar meneer Visser staat al op de hoek met zijn hond Bruno. “Toevallig,” zegt hij. Dat is niet toevallig.\nWe wandelen samen. Meneer Visser is zestig jaar. Onderweg vertelt hij over de straat. “Daar is de school, en daar de apotheek. De supermarkt is om de hoek.”\nBruno ruikt aan elke boom en wil niet verder. Het is hier net een dorp: ik zie een kind op een balkon en een man met een krant. Bij de brug staan we even stil. Er zwemmen eenden in het water. Meneer Visser geeft mij oud brood voor de eenden. “Vroeger ging ik hier met mijn vrouw,” zegt hij. Dan is hij een tijdje stil.\n“Daar is het boothuis van Alex,” zegt hij dan. “Van u, dus.” Hij vraagt: “Hoe oud bent u?” Ik ben vijfendertig. Ik ben jarig op drie mei. “Alex ook,” zegt hij.\nMorgen heb ik om tien uur een afspraak op het havenkantoor. Daar vul ik een formulier in met mijn voornaam, mijn achternaam en mijn telefoonnummer.\nMeneer Visser vraagt: “Zullen we zaterdag weer wandelen?” Zaterdag wil ik naar het boothuis, maar dat zeg ik niet. “Ja, graag,” zeg ik. “Om drie uur.”\n“En morgen?” Nee, morgen is het druk: ’s ochtends ga ik naar het havenkantoor, ’s middags drink ik thee bij mevrouw Bakker en ’s avonds leer ik Nederlands. Gisteren was het ook al druk. Maar overmorgen, op vrijdag, ben ik vrij.\nVrijdag ga ik naar het park. Daarna misschien naar het museum of de bioscoop, of ik ga zwemmen in het zwembad. “Zwemmen?” zegt Robin. “Alex kan niet zwemmen.” Ik wel.',
    gloss: { woensdag: 'Wednesday', water: 'water', hoek: 'corner', hond: 'dog', toevallig: 'by chance', samen: 'together', zestig: 'sixty', onderweg: 'on the way', vertelt: 'tells', apotheek: 'pharmacy', boom: 'tree', verder: 'further', dorp: 'village', balkon: 'balcony', krant: 'newspaper', brug: 'bridge', eenden: 'ducks', brood: 'bread', vroeger: 'in the past', vrouw: 'wife', tijdje: 'little while', boothuis: 'boathouse', jarig: 'having a birthday', afspraak: 'appointment', havenkantoor: 'harbour office', formulier: 'form', druk: 'busy', gisteren: 'yesterday', overmorgen: 'the day after tomorrow', bioscoop: 'cinema', zwembad: 'swimming pool' },
    qs: [['How old is meneer Visser?', '35|60|17', 1], ['What swims under the bridge?', 'Fish|Dogs|Ducks', 2], ['What does meneer Visser say about your birthday?', 'Alex has the same one|He forgot it|It is on Saturday', 0], ['What is at ten tomorrow?', 'A walk|A party|An appointment', 2], ['What does Robin say about Alex?', 'Alex cannot swim|Alex hates parks|Alex has no dog', 0]] });

  Object.assign(d, { title: 'At the harbour office', who: ['Clerk', 'Metin'], lines: [
    [0, 'Goedemorgen. Wat is uw achternaam?'], [1, 'Mijn achternaam is De Wit.'],
    [0, 'Kunt u dat spellen?'], [1, 'D, E, W, I, T.'],
    [0, 'Wat is uw geboortedatum?'], [1, 'Drie mei, negentienhonderd eenennegentig.'],
    [0, 'En wat is uw adres?'], [1, 'Havenstraat twaalf in Rotterdam.'],
    [0, 'Wat is uw telefoonnummer?'], [1, 'Nul zes, twaalf, vierendertig, vijftig, achtenzeventig.'],
    [0, 'Wat is uw postcode?'], [1, 'Dertig vierentwintig, H, Z.'],
    [0, 'En wat is uw nationaliteit?'], [1, 'Ik ben … Nederlands.'],
    [0, 'Wat is uw e-mailadres?'], [1, 'Alex punt dewit, apenstaartje, post punt nl.'],
    [0, 'Dank u. En hebt u een pasfoto?'], [1, 'Ja, maar ik lach niet op deze foto.'],
    [0, 'Heel goed. Lachen mag niet. U kijkt wel een beetje boos.'],
    [0, 'O, kijk. Hier staat ook een tweede naam: Metin.'], [1, 'Sorry… wat zegt u?'],
    [0, 'Alex Metin de Wit. Kunt u vrijdag om half drie terugkomen?'], [1, 'Ja, dat is goed. Tot vrijdag.']],
    qs: [['What surname does Metin give?', 'Green|De Wit|Visser', 1], ['What address does Metin give?', 'Havenstraat 12|Havenstraat 8|Havenstraat 20', 0], ['When must Metin come back?', 'Friday at 3:30|Monday at 2:30|Friday at 2:30', 2], ['What does the clerk ask Metin to spell?', 'The surname|The street|The town', 0], ['What surprises Metin?', 'The price|Alex’s second name is Metin|The office is closed', 1]] });

  Object.assign(writing[u.write], { title: 'The harbour office form', prompt: 'Fill in the form as Alex, one line each: voornaam, achternaam, geboortedatum, adres, postcode, woonplaats, nationaliteit, telefoonnummer.',
    model: 'Voornaam: Alex\nAchternaam: De Wit\nGeboortedatum: 3 mei 1991\nAdres: Havenstraat 12\nPostcode: 3024 HZ\nWoonplaats: Rotterdam\nNationaliteit: Nederlands\nTelefoonnummer: 06 12 34 50 78' });
  Object.assign(transfers.u1c, { title: 'A date with Visser', who: 'meneer Visser', sit: 'Meneer Visser wants to walk with you on Saturday. He is very keen to keep an eye on you. Agree a time and a place, and give your phone number.' });
  const rename = s => JSON.parse(JSON.stringify(s).replace(/meneer De Vries/g, 'meneer Visser').replace(/Meneer De Vries/g, 'Meneer Visser').replace(/Negenentwintig/g, 'Vijfendertig'));
  const rp = roleplays.find(r => r.id === u.rp);
  if (rp) Object.assign(rp, rename(rp), { title: 'Meneer Visser' });
  const tf = roleplays.find(r => r.id === 'tf-u1c');
  if (tf) Object.assign(tf, { title: transfers.u1c.title });
  window.NL_CONV.u1c = rename(window.NL_CONV.u1c);
  for (const id of u.gram) { const l = grammar.find(x => x.id === id); if (l) { l.body = rename(l.body); l.ex = rename(l.ex); } }
  const le = lessonExamples;
  lessonExamples = function (un, l, from) {
    if (un && un.id === 'u1c' && l.id === 'getal1') return { from: 'text', list: ['Meneer Visser is <b>zestig</b> jaar.', 'Ik ben <b>vijfendertig</b>.', 'Ik ben jarig op <b>drie</b> mei.'] };
    if (un && un.id === 'u1c' && l.id === 'tijd1') return { from: 'text', list: ['Het is <b>woensdag</b>.', 'Morgen heb ik <b>om tien uur</b> een afspraak.', 'Zullen we <b>zaterdag</b> weer wandelen?'] };
    return le(un, l, from);
  };

  const fix = (ask, o) => { const q = TQ.u1c.find(x => x.ask.startsWith(ask)); if (q) Object.assign(q, o); };
  fix('Say your age', { model: 'Ik ben vijfendertig jaar.' });
  fix('Give your address', { model: 'Havenstraat twaalf in Rotterdam.' });
  fix('Spell the surname', { ask: 'Spell the surname De Wit.', ok: /^d e w i t$/, model: 'D, E, W, I, T.' });

  const sen = sentences(t.text), at = x => sen.findIndex(s => s.includes(x));
  const L = window.NL_LEARN.u1c;
  L.ev = { t: [at('zestig'), at('eenden in het water'), at('Alex ook'), at('om tien uur'), at('kan niet zwemmen')], d: [1, 7, 24, 2, 22] };
  L.no = rename(L.no); L.no[15] = ['Nee, ik ben Visser.', 'Tot mijn adres!'];
  L.new = L.new.map(s => s.startsWith('I am twenty-nine') ? 'I am thirty-five.|Ik ben vijfendertig.||Ik ben vijfendertig jaar.||Ik ben 35.' : s);
  // the second batch: words the older version of this unit wove in, all met in the story above
  for (const [nl, en, ex, exEn] of [
    ['onderweg', 'on the way', '[Onderweg] vertelt hij over de straat.', 'On the way he tells me about the street.'],
    ['vertellen', 'to tell', 'Onderweg [vertelt] hij over de straat.', 'On the way he tells me about the street.'],
    ['de school', 'school', 'Daar is de [school].', 'There is the school.'],
    ['de apotheek', 'pharmacy', 'En daar is de [apotheek].', 'And there is the pharmacy.'],
    ['de supermarkt', 'supermarket', 'De [supermarkt] is om de hoek.', 'The supermarket is round the corner.'],
    ['de hoek', 'corner', 'Meneer Visser staat op de [hoek].', 'Mr Visser is standing on the corner.'],
    ['de boom', 'tree', 'Bruno ruikt aan elke [boom].', 'Bruno sniffs every tree.'],
    ['verder', 'further', 'Bruno wil niet [verder].', 'Bruno will not go any further.'],
    ['de brug', 'bridge', 'Bij de [brug] staan we even stil.', 'We stop for a moment at the bridge.'],
    ['het water', 'water', 'Er zwemmen eenden in het [water].', 'Ducks are swimming in the water.'],
    ['de eend', 'duck', 'Er zwemmen [eenden] in het water.', 'Ducks are swimming in the water.'],
    ['geven', 'to give', 'Meneer Visser [geeft] mij brood.', 'Mr Visser gives me bread.'],
    ['het tijdje', 'little while', 'Dan is hij een [tijdje] stil.', 'Then he is quiet for a while.'],
    ['de vrouw', 'wife, woman', 'Ik ging hier met mijn [vrouw].', 'I used to come here with my wife.'],
    ['het e-mailadres', 'email address', 'Wat is uw [e-mailadres]?', 'What is your email address?'],
    ['het dorp', 'village', 'Het is hier net een [dorp].', 'It is just like a village here.'],
    ['het kind', 'child', 'Ik zie een [kind] op een balkon.', 'I see a child on a balcony.'],
    ['het balkon', 'balcony', 'Ik zie een kind op een [balkon].', 'I see a child on a balcony.'],
    ['de krant', 'newspaper', 'Een man leest de [krant].', 'A man is reading the newspaper.'],
    ['de pasfoto', 'passport photo', 'Hebt u een [pasfoto]?', 'Do you have a passport photo?'],
    ['boos', 'angry', 'U kijkt een beetje [boos].', 'You look a bit angry.'],
  ]) { const x = W(`${nl}|${en}|${ex}|${exEn}`, { deck: u.id }), i = WORDS.findIndex(y => y.nl === nl); if (i >= 0) WORDS[i] = x; else WORDS.push(x); u.words.push(x); }
  indexWords();
}
