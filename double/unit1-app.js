/* ====================== The Double: Unit 1 of the copy ====================== */
{
  const u = units[0], W = window.NL._word;
  const t = texts.find(x => x.id === u.text), d = dialogues.find(x => x.id === u.dlg);
  Object.assign(u, { title: 'Een andere naam', en: 'The wrong name', goal: 'Say and spell your name, say where you come from, and say what is wrong.',
    culture: 'Officials use u. Friends use je. When you do not understand, say: Sorry, wat zegt u?' });

  u.words = [
    ['het paspoort', 'passport', 'Uw [paspoort], alstublieft.', 'Your passport, please.'],
    ['de naam', 'name', 'Wat is uw [naam]?', 'What is your name?'],
    ['spellen', 'to spell', 'Kunt u dat [spellen]?', 'Can you spell that?'],
    ['komen uit', 'to come from', 'Ik [kom uit] Engeland.', 'I come from England.'],
    ['nergens', 'nowhere', 'Nog [nergens].', 'Nowhere yet.'],
    ['vreemd', 'strange', '[Vreemd]. Hier staat: u woont in Rotterdam.', 'Strange. It says here that you live in Rotterdam.'],
    ['de foto', 'photo', 'Dit is uw [foto].', 'This is your photo.'],
    ['het gezicht', 'face', 'Dat is mijn [gezicht], maar niet mijn naam.', 'That is my face, but not my name.'],
    ['eindelijk', 'at last', '[Eindelijk]! Waar was je?', 'At last! Where were you?'],
    ['de koffer', 'suitcase', 'Mijn [koffer] is nog op het vliegveld.', 'My suitcase is still at the airport.'],
    ['gezellig', 'cosy', 'Het huis is klein, maar [gezellig].', 'The house is small but cosy.'],
    ['de kast', 'cupboard', 'Op de [kast] staat een foto.', 'There is a photo on the cupboard.'],
    ['zonder', 'without', 'Jij drinkt altijd koffie [zonder] melk.', 'You always drink coffee without milk.'],
    ['het bericht', 'message', 'Er is één [bericht].', 'There is one message.'],
    ['de politie', 'police', 'De [politie] kijkt naar ons.', 'The police are looking at us.'],
    ['de melk', 'milk', 'Jij drinkt altijd koffie zonder [melk].', 'You always drink coffee without milk.'],
    // the second batch: the words the older version of this unit wove in
    ['hiernaast', 'next door', '[Hiernaast] woont mevrouw Bakker.', 'Mrs Bakker lives next door.'],
    ['leuk je te ontmoeten', 'nice to meet you', '[Leuk je te ontmoeten], zeg ik.', 'Nice to meet you, I say.'],
    ['wonen', 'to live', 'Jullie [wonen] hier al twee jaar.', 'You two have lived here for two years.'],
    ['pas', 'only, just', 'Ik ben hier [pas] zes uur.', 'I have only been here six hours.'],
    ['het bedrijf', 'company', 'Robin werkt bij een [bedrijf].', 'Robin works at a company.'],
    ['spreken', 'to speak', 'Ik [spreek] maar een beetje Nederlands.', 'I only speak a little Dutch.'],
    ['een beetje', 'a little', 'Ik spreek maar [een beetje] Nederlands.', 'I only speak a little Dutch.'],
    ['de buurvrouw', 'neighbour (woman)', 'Mevrouw Bakker is de [buurvrouw].', 'Mrs Bakker is the neighbour.'],
    ['sinds', 'since', 'Zij woont hier [sinds] 1995.', 'She has lived here since 1995.'],
    ['de kinderen', 'children', 'Zij heeft een paar [kinderen].', 'She has a few children.'],
    ['de verpleegkundige', 'nurse', 'Ik ben [verpleegkundige].', 'I am a nurse.'],
    ['uitnodigen', 'to invite', 'Zij wil mij [uitnodigen] voor koffie.', 'She wants to invite me for coffee.'],
    ['het woord', 'word', 'Ik begrijp niet elk [woord].', 'I do not understand every word.'],
    ['volgende week', 'next week', 'Kom [volgende week] koffie drinken.', 'Come for coffee next week.'],
    ['klein', 'small', 'De keuken is [klein].', 'The kitchen is small.'],
    ['een paar', 'a few', 'Zij heeft [een paar] kinderen.', 'She has a few children.'],
    ['nemen', 'to take', 'Ik [neem] een stukje brood.', 'I take a piece of bread.'],
    ['het brood', 'bread', 'Ik neem een stukje [brood].', 'I take a piece of bread.'],
    ['het werk', 'work', 'Jij vindt jouw [werk] belangrijk.', 'You find your work important.'],
    ['vaak', 'often', 'Ik werk erg [vaak] ’s nachts.', 'I very often work nights.'],
    ['sorry', 'sorry', '[Sorry], zeg ik.', 'Sorry, I say.'],
    ['gelukkig', 'luckily, happy', '[Gelukkig] ben je thuis.', 'Luckily you are home.'],
    ['praten', 'to talk', 'Robin [praat] langzaam.', 'Robin talks slowly.'],
    ['langzaam', 'slowly', 'Robin praat [langzaam].', 'Robin talks slowly.'],
    ['begrijpen', 'to understand', 'Ik [begrijp] niet elk woord.', 'I do not understand every word.'],
    ['natuurlijk', 'of course', 'Jij bent verpleegkundige, [natuurlijk].', 'You are a nurse, of course.'],
    ['de fout', 'mistake', 'Dat is geen [fout].', 'That is not a mistake.'],
    ['erg', 'very', 'Ik werk [erg] vaak ’s nachts.', 'I very often work nights.'],
    ['denken', 'to think', 'Ik [denk]: dit is een droom.', 'I think: this is a dream.'],
    ['belangrijk', 'important', 'Jij vindt jouw werk [belangrijk].', 'You find your work important.'],
    ['hopen', 'to hope', 'Ik [hoop] het.', 'I hope so.'],
    ['het donker', 'the dark', 'Robin ziet niets in het [donker].', 'Robin sees nothing in the dark.'],
    ['het licht', 'light', 'Robin doet het [licht] aan.', 'Robin turns the light on.'],
    ['lelijk', 'ugly, nasty', 'Dit is een [lelijke] droom.', 'This is a nasty dream.'],
    ['zeker', 'certain, sure', 'Ik weet het niet [zeker].', 'I do not know for sure.']
  ].map(([nl, en, ex, exEn]) => W(`${nl}|${en}|${ex}|${exEn}`, { deck: u.id }));
  for (const w of u.words) { const i = WORDS.findIndex(x => x.nl === w.nl); if (i >= 0) WORDS[i] = w; else WORDS.push(w); }

  delete t.easy;
  Object.assign(t, { title: 'Een andere naam',
    text: 'Buiten de deur staat iemand met een bord: ALEX. Die persoon rent naar mij en zegt: “Eindelijk! Waar was je?” Dit is Robin. Ik ken Robin niet.\n“Ik ben Alex niet,” zeg ik. Robin lacht niet. “Niet grappig,” zegt Robin. “Kom, we gaan naar huis.” De politie kijkt naar ons, dus ik ga mee.\nHet huis is in de Havenstraat, nummer twaalf. Het is klein, maar gezellig. Er is een tafel, een bed en een grote kast. Ik heb hier niets: geen koffer en geen telefoon. Mijn koffer is nog op het vliegveld.\nOp de kast staat een foto. Ik zie Robin, en naast Robin sta ik. Maar ik ken dit huis niet. Ik woon in Londen!\nRobin maakt koffie. “Jij drinkt altijd koffie zonder melk,” zegt Robin. Dat klopt. Hoe weet Robin dat?\nHiernaast woont mevrouw Bakker, de buurvrouw. Zij woont hier sinds 1995. Ik ben hier pas zes uur. “Leuk je te ontmoeten,” zeg ik. “Grappig,” zegt zij. “Jullie wonen hier al twee jaar.” Zij heeft een paar kinderen en zij wil mij uitnodigen voor koffie, volgende week.\nIk spreek maar een beetje Nederlands. Ik begrijp niet elk woord, dus Robin praat langzaam. “Waar werk je?” vraag ik. “Bij een bedrijf,” zegt Robin. “En jij bent verpleegkundige, natuurlijk. Jij vindt jouw werk belangrijk.” Dat is geen fout. Ik werk erg vaak ’s nachts.\nDe keuken is klein. Ik neem een stukje brood. Robin ziet niets in het donker en doet het licht aan. “Gelukkig ben je thuis,” zegt Robin. “Sorry,” zeg ik. Ik denk: dit is een lelijke droom. Ik hoop het. Maar ik weet het niet zeker.\n’s Avonds ben ik alleen. Onder het bed ligt een telefoon. Er is één bericht: “Vertrouw Robin niet. Alex.”',
    gloss: { buiten: 'outside', deur: 'door', iemand: 'someone', bord: 'sign', persoon: 'person', rent: 'runs', eindelijk: 'at last', ken: 'know (a person)', lacht: 'laughs', grappig: 'funny', huis: 'house', politie: 'police', kijkt: 'is looking', dus: 'so', nummer: 'number', gezellig: 'cosy', tafel: 'table', kast: 'cupboard', niets: 'nothing', koffer: 'suitcase', telefoon: 'phone', vliegveld: 'airport', foto: 'photo', naast: 'next to', zonder: 'without', melk: 'milk', klopt: 'is right', weet: 'know (a fact)', alleen: 'alone', onder: 'under', bericht: 'message', vertrouw: 'trust', hiernaast: 'next door', buurvrouw: 'neighbour', sinds: 'since', pas: 'only', ontmoeten: 'to meet', wonen: 'live', paar: 'few', kinderen: 'children', uitnodigen: 'to invite', volgende: 'next', spreek: 'speak', beetje: 'little', begrijp: 'understand', woord: 'word', praat: 'talks', langzaam: 'slowly', werk: 'work', bedrijf: 'company', verpleegkundige: 'nurse', natuurlijk: 'of course', belangrijk: 'important', fout: 'mistake', erg: 'very', vaak: 'often', keuken: 'kitchen', klein: 'small', neem: 'take', brood: 'bread', donker: 'dark', licht: 'light', gelukkig: 'luckily', denk: 'think', lelijke: 'nasty', droom: 'dream', hoop: 'hope', zeker: 'sure' },
    qs: [['What does the sign say?', 'Alex|Metin|Robin', 0], ['Why does Metin go with Robin?', 'The police are looking|Metin is tired|Robin has Metin’s passport', 0], ['What does Metin not have?', 'A suitcase and a phone|A bed|A table', 0], ['What does the message say?', 'Do not trust Robin|Go to the airport|Call Robin', 0], ['Who lives next door?', 'Mrs Bakker, the neighbour|Alex’s mother|The officer', 0]] });

  Object.assign(d, { title: 'At passport control', who: ['Agent', 'Metin'], lines: [
    [0, 'Goedemorgen. Uw paspoort, alstublieft.'], [1, 'Goedemorgen. Alstublieft.'],
    [0, 'Wat is uw naam?'], [1, 'Ik ben Metin.'],
    [0, 'Kunt u dat spellen?'], [1, 'M, E, T, I, N.'],
    [0, 'Waar komt u vandaan?'], [1, 'Ik kom uit Engeland.'],
    [0, 'En waar woont u nu?'], [1, 'Nog nergens. Ik ga hier werken als verpleegkundige.'],
    [0, 'Vreemd. Hier staat: u woont in de Havenstraat, nummer twaalf. Al twee jaar.'], [1, 'Sorry, wat zegt u?'],
    [0, 'Kijk. Dit is uw foto. Uw naam is Alex de Wit.'], [1, 'Dat is mijn gezicht, maar dat is niet mijn naam!'],
    [0, 'Spreekt u Nederlands?'], [1, 'Een beetje. Praat u langzaam, alstublieft.'],
    [0, 'Natuurlijk. Waar gaat u werken?'], [1, 'Bij een ziekenhuis in de stad.'],
    [0, 'Welkom thuis.'], [1, 'Maar ik ben Metin!']],
    qs: [['Where does Metin come from?', 'England|Ireland|Rotterdam', 0], ['What is Metin going to do?', 'Work as a nurse|Study|Visit a friend', 0], ['Where does the officer say Metin lives?', 'Havenstraat 12|Havenstraat 20|London', 0], ['What is strange about the photo?', 'It shows Metin’s face with another name|It is very old|It shows a child', 0], ['What does Metin ask the officer to do?', 'Speak slowly|Call a doctor|Look again', 0]] });

  window.NL_LEARN.u1 = { ev: { t: ['bord: ALEX', 'De politie', 'geen koffer', 'Vertrouw', 'Hiernaast'].map(x => sentences(t.text).findIndex(s => s.includes(x))), d: [7, 9, 10, 13, 15] }, gist: ['Buying coffee in a café', 'Looking for a lost dog'],
    no: { 1: ['Tot ziens!', 'Nee, ik drink geen koffie.'], 3: ['Ik woon in Londen.', 'Het is tien uur.'], 5: ['Ja, graag.', 'Ik kom uit Engeland.'], 7: ['Ik ben twee weken.', 'M, E, T, I, N.'], 9: ['Ik heet Metin.', 'Tot zaterdag!'], 11: ['Ja, dat klopt.', 'Graag gedaan.'], 13: ['Dank u wel. Tot ziens!', 'Ik heb een koffer.'], 15: ['Ja, ik heb een paspoort.', 'Tot morgen!'], 17: ['Ik woon in Londen.', 'Nee, dank u.'], 19: ['Ja, ik ben Alex.', 'Lekker, dank u.'] },
    new: ['My name is Metin.|Mijn naam is Metin.||Ik ben Metin.||Ik heet Metin.', 'Where do you come from?|Waar kom je vandaan?||Waar komt u vandaan?||Waar kom jij vandaan?', 'I have no suitcase.|Ik heb geen koffer.', 'That is not my house.|Dat is niet mijn huis.||Dit is niet mijn huis.'],
    order: ['Ik woon nu in Londen.||Nu woon ik in Londen.', 'Waar is mijn koffer?'] };

  window.NL_CONV.u1 = ['Robin',
    'Alex! Eindelijk! Waar was je?', 'Say: sorry, what did you say?|Sorry, wat zeg je?',
    'Waar was je? Je kijkt zo vreemd.', 'Say you are not Alex|Ik ben Alex niet.',
    'Niet grappig. Hoe heet je dan?', 'Give your name|Ik heet Metin.',
    'Metin? Spel dat eens.', 'Spell your name|M, E, T, I, N.',
    'Goed… Metin. En waar kom je dan vandaan?', 'Say your country|Ik kom uit Engeland.',
    'Engeland? En wat doe je daar?', 'Say what you do|Ik ben verpleegkundige.',
    'Dat weet ik. Alex is ook verpleegkundige.', 'Say you have no phone|Ik heb geen telefoon.',
    'Kom mee naar huis. Daar praten we.', 'Ask where the house is|Waar is het huis?',
    'In de Havenstraat. Dat weet je toch?', 'Say you do not know that|Nee, dat weet ik niet.'];

  Object.assign(writing[u.write], { title: 'Who are you?', prompt: 'Robin wants to know who you are. Write 4–5 sentences in Dutch: your name, your age, your country, where you live, your work, and that you are not Alex.',
    model: 'Hallo Robin. Ik heet Metin en ik ben vijfendertig jaar. Ik kom uit Engeland. Ik woon in Londen. Ik ben verpleegkundige. Ik ben Alex niet.' });
  Object.assign(transfers.u1, { title: 'At the door', who: 'a neighbour of Alex', sit: 'A neighbour sees you at Alex’s door and thinks you are Alex.', goals: ['Say you are not Alex', 'Give your name', 'Say where you come from', 'Ask where Alex is'], open: 'Hé Alex! Waar was je?', twist: 'Sorry, hoe heet je?', m1: 'Ik ben Alex niet. Ik heet Metin en ik kom uit Engeland. Waar is Alex?', m2: 'Ik heet Metin. M, E, T, I, N.' });
  Object.assign(roleplays.find(r => r.id === u.rp), { title: 'Talking to Robin', role: 'You are Robin, the partner of Alex de Wit. You believe the learner is Alex, who looks exactly like them. You are worried and suspicious. Speak very simple Dutch at A1 level.', start: 'Alex! Eindelijk! Waar was je?' });

  const T = window.NL_TALK.u1;
  window.NL_TALK.u1 = {
    quick: [['Hoe heet je?', 'What is your name?', 'Ik heet Metin.'], ['Waar kom je vandaan?', 'Where are you from?', 'Ik kom uit Engeland.'], ['Wat voor werk doe je?', 'What do you do for work?', 'Ik ben verpleegkundige.']],
    twist: { say: 'Wacht. Dat is Alex’ paspoort. Waarom heb jij dat?', en: 'Wait. That is Alex’s passport. Why do you have it?', opts: [['Dat weet ik niet. De agent gaf het aan mij.', true, 'You say what happened.'], ['Sorry, ik begrijp het niet. Kun je dat herhalen?', true, 'You ask to hear it again.'], ['Ja, graag. Tot zaterdag!', false, 'That does not answer the question.']] },
    talk: { who: 'Robin, at the airport', start: 'a', nodes: {
      a: ['Alex! Ben jij het?', 'Alex! Is that you?', 'Nee, ik heet Metin.', [[['ja'], 'Gelukkig! Ik ben zo blij.', 'Thank goodness! I am so happy.', 'b'], [['nee', 'metin', 'niet'], 'Metin? Niet grappig.', 'Metin? Not funny.', 'b']], 1],
      b: ['Waar kom je dan vandaan?', 'So where are you from?', 'Ik kom uit Engeland.', [[['nederland', 'rotterdam'], 'Zie je? Je bent Alex.', 'See? You are Alex.', 'c'], [['kom', 'uit', 'engeland'], 'Engeland? Alex was daar nooit.', 'England? Alex was never there.', 'c']], 1],
      c: ['Kom je mee naar huis?', 'Are you coming home with me?', 'Nee, sorry.', [[['nee', 'niet'], 'De politie kijkt. Kom nu.', 'The police are watching. Come now.', 'z'], [['ja', 'goed', 'graag'], 'Goed. De auto staat buiten.', 'Good. The car is outside.', 'z']], 1],
      z: ['Kom. We praten thuis.', 'Come. We will talk at home.'] } },
    chunks: [['Sorry, wat zegt u?', 'Sorry, what did you say?', 'asking again'], ['Hoe spel je dat?', 'How do you spell that?', 'asking for clarity'], ['Dat klopt niet.', 'That is not right.', 'saying something is wrong'], ['Ik begrijp het niet.', 'I do not understand.', 'explaining']]
  };
  window.NL_TASKS.u1 = ['write', 'I can say who I am in a short message.', 'The police want a short statement. Write who you are.', ['Your name and where you are from', 'Where you live', 'That you are not Alex'], 'Mijn naam is Metin en ik kom uit Engeland. Ik woon in Londen. Ik ben Alex niet.'];

  const note = { zijn: '<p class="small" lang="nl"><b>In het verhaal:</b> Ik <b>ben</b> Metin. Ik <b>heb</b> geen telefoon. Dat <b>is</b> niet mijn naam.</p>', present: '<p class="small" lang="nl"><b>In het verhaal:</b> Ik <b>woon</b> in Londen. Robin <b>wacht</b> buiten. Robin en Alex <b>wonen</b> in de Havenstraat.</p>' };
  for (const id in note) { const l = grammar.find(x => x.id === id); if (l) l.body = l.body.replace(/^<p class="small" lang="nl"><b>In jouw straat:<\/b>[\s\S]*?<\/p>/, note[id]); }

  TQ.u1.splice(0, TQ.u1.length, ...(() => {
    const W_ = (ask, ok, model) => ({ kind: 'write', ask, ok, model }), S_ = (ask, ok, model, line) => ({ kind: 'speak', ask, ok, model, line });
    return [
      W_('Introduce yourself: your name.', /^(hallo |hoi |dag )?(ik ben|ik heet|mijn naam is) \S+/, 'Ik ben Metin.'),
      W_('Say which country you are from.', /^ik kom uit \S+/, 'Ik kom uit Engeland.'),
      W_('Say where you live.', /^ik woon (nu |hier )?(in|op|aan|bij) \S+/, 'Ik woon in Londen.'),
      W_('Say what you do: your work or study.', /^(ik ben \S+|ik werk (als|bij|in) \S+|ik studeer)/, 'Ik ben verpleegkundige.'),
      W_('Ask Robin where they live.', /^(waar (woon (je|jij)|woont u))$/, 'Waar woon je?'),
      W_('Say that you are not Alex.', /^(ik ben alex niet|ik ben niet alex|ik heet niet alex)$/, 'Ik ben Alex niet.'),
      W_('Say that the house is small but cosy.', /^het huis is klein maar (wel |heel )?gezellig$/, 'Het huis is klein, maar gezellig.'),
      W_('Say that you have no suitcase.', /^ik heb (nog )?geen koffer( nog)?$/, 'Ik heb geen koffer.'),
      S_('The officer asks who you are. Give your name.', /^(ik ben|ik heet|mijn naam is) \S+/, 'Ik ben Metin.', 'Wat is uw naam?'),
      S_('Spell your name.', /^([a-z] ){1,}[a-z]( [a-zà-ÿ]{2,})?$/, 'M, E, T, I, N.', 'Kunt u dat spellen?'),
      S_('You did not catch that. Ask politely.', /^(sorry |pardon )?(wat zegt u|kunt u dat herhalen)$/, 'Sorry, wat zegt u?', 'U woont in de Havenstraat.'),
      S_('The officer is wrong. Correct them.', /^dat is niet mijn naam$/, 'Dat is niet mijn naam.', 'Uw naam is Alex de Wit.'),
      S_('Say that you do not know this house.', /^ik ken (dit|het) huis niet$/, 'Ik ken dit huis niet.', 'Dit is ons huis.'),
      { kind: 'note', ask: 'Write a short note to Robin: thank them for the coffee, say who you are, and ask a question.', ok: null, model: 'Hallo Robin! Dank je wel voor de koffie. Ik ben Metin, niet Alex. Waar is Alex?' }
    ];
  })());
  CAN.u1 = 'You can say who you are and what is wrong.';
  indexWords();
}

