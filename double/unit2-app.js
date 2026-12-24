/* ====================== The Double: Unit 2, Mevrouw Bakker's kitchen ====================== */
{
  const u = units[1], W = window.NL._word;
  const t = texts.find(x => x.id === u.text), d = dialogues.find(x => x.id === u.dlg);
  Object.assign(u, { title: 'Thee, graag', en: 'Tea, please', goal: 'Ask questions, say whose something is, and talk with a neighbour.' });

  // the same words as before, each now met in the story
  const EX = {
    zaterdag: 'Het is [zaterdag] en ik ga naar mevrouw Bakker.|It is Saturday and I am going to Mrs Bakker.',
    'de man': 'Joris is de [man] van Yara.|Joris is Yara’s husband.',
    'de kok': 'Joris is [kok], dus er is appeltaart!|Joris is a cook, so there is apple pie!',
    'de appeltaart': 'De [appeltaart] is heel lekker.|The apple pie is very tasty.',
    'de zoon': 'Haar [zoon] heet Adam en haar dochter heet Noor.|Her son is called Adam and her daughter Noor.',
    'de dochter': 'Haar zoon heet Adam en haar [dochter] heet Noor.|Her son is called Adam and her daughter Noor.',
    'de foto': 'Op de kast staat een [foto] van de straat.|There is a photo of the street on the cupboard.',
    'de straat': 'Ja, dat is onze [straat].|Yes, that is our street.',
    'de bank': 'Mevrouw Bakker zit op de [bank].|Mrs Bakker is sitting on the sofa.',
    'de lamp': 'Yara zit bij de [lamp].|Yara is sitting by the lamp.',
    'de kast': 'Ik zit op een stoel naast de [kast].|I am sitting on a chair next to the cupboard.',
    'de stoel': 'Ik zit op een [stoel] naast de kast.|I am sitting on a chair next to the cupboard.',
    'de nationaliteit': 'Yara heeft nu de Nederlandse [nationaliteit].|Yara has Dutch nationality now.',
    kennen: 'Ik [ken] die man nu.|I know that man now.',
    'laten zien': 'Joris wil mij het huis [laten zien].|Joris wants to show me the house.',
    licht: 'De keuken is groot en [licht].|The kitchen is big and light.',
    'de auto': 'Adam speelt met een rode [auto] onder de tafel.|Adam is playing with a red car under the table.',
    onder: 'Adam speelt met een rode auto [onder] de tafel.|Adam is playing with a red car under the table.',
    blij: 'Noor is [blij] met de kat.|Noor is happy with the cat.',
    tevreden: 'Ik ben moe en niet [tevreden].|I am tired and not content.',
    'de chocola': 'Alex heeft altijd [chocola] voor mij.|Alex always has chocolate for me.',
    zeggen: 'Mevrouw Bakker kijkt naar mij en [zegt] niets.|Mrs Bakker looks at me and says nothing.',
    vriendelijk: 'De buren zijn heel [vriendelijk].|The neighbours are very friendly.',
    'het meisje': 'Het [meisje] geeft mij een koek.|The girl gives me a biscuit.',
    'de koek': 'Het meisje geeft mij een [koek].|The girl gives me a biscuit.',
    'de honger': 'Alleen [honger], en misschien een verhaal.|Just hunger, and maybe a story.',
    'het verhaal': 'Alleen honger, en misschien een [verhaal].|Just hunger, and maybe a story.',
    zonder: 'Vreemd. Alex drinkt altijd koffie [zonder] melk.|Strange. Alex always drinks coffee without milk.'
  };
  u.words = u.words.map(w => {
    if (!EX[w.nl]) return w;
    const x = W(`${w.nl}|${w.en}|${EX[w.nl]}`, { deck: u.id }), i = WORDS.findIndex(y => y.nl === w.nl);
    if (i >= 0) WORDS[i] = x; else WORDS.push(x);
    return x;
  });

  delete t.easy;
  Object.assign(t, { title: 'Thee, graag',
    text: 'Het is zaterdag en ik ga naar mevrouw Bakker, de buurvrouw. Haar zoon Joris doet de deur open. Joris is kok, dus er is appeltaart! Hij is de man van Yara. Joris wil mij het huis laten zien. De keuken is groot en licht. Op het fornuis staat soep en het ruikt heerlijk.\nYara zit aan de tafel met de kinderen. Haar zoon heet Adam en haar dochter heet Noor. Adam is zes jaar en Noor is vier. Adam speelt met een rode auto onder de tafel. Noor zit op de vloer en kijkt naar een boek met dieren. Haar lievelingsdier is de kat. Kroket zit naast haar, natuurlijk.\nNoor kijkt heel lang naar mij. Dan zegt zij: “Jij bent niet Alex. Alex heeft altijd chocola voor mij.” Iedereen lacht. Ik lach niet.\nMevrouw Bakker zit op de bank. Ik zit op een stoel naast de kast. Yara zit bij de lamp. Zij komt uit Marokko en heeft nu de Nederlandse nationaliteit.\n“Koffie of thee?” vraagt mevrouw Bakker. “Thee, graag,” zeg ik. Zij kijkt naar mij en zegt niets. Dan gaat zij naar de keuken.\nOp de kast staat een foto van de straat. Ik zie Alex, Robin en een oude man met een hond. Ik ken die man nu: het is agent Visser!\nHet meisje geeft mij een koek. De buren zijn heel vriendelijk. Om vijf uur ga ik weer naar huis, moe en niet tevreden. In mijn jas zit een stuk appeltaart. En een sleutel.',
    gloss: { zaterdag: 'Saturday', buurvrouw: 'neighbour', deur: 'door', kok: 'cook', dus: 'so', appeltaart: 'apple pie', man: 'husband, man', huis: 'house', keuken: 'kitchen', licht: 'light, bright', fornuis: 'cooker', ruikt: 'smells', heerlijk: 'delicious', zoon: 'son', dochter: 'daughter', jaar: 'year', onder: 'under', vloer: 'floor', dieren: 'animals', kat: 'cat', lang: 'long', altijd: 'always', iedereen: 'everyone', lacht: 'laughs', bank: 'sofa', kast: 'cupboard', nationaliteit: 'nationality', vraagt: 'asks', niets: 'nothing', foto: 'photo', oude: 'old', hond: 'dog', ken: 'know (a person)', moe: 'tired', tevreden: 'content', jas: 'coat', stuk: 'piece', sleutel: 'key', geeft: 'gives', meisje: 'girl', koek: 'biscuit', buren: 'neighbours', vriendelijk: 'friendly' },
    qs: [['Who opens the door?', 'Yara|Joris|Mrs Bakker', 1], ['What is Joris’s job?', 'Cook|Nurse|Police officer', 0], ['How old is Noor?', 'Six|Ten|Four', 2], ['Why does Noor say you are not Alex?', 'Alex always has chocolate for her|Alex is taller|Alex drinks coffee', 0], ['What is in your coat when you go home?', 'A photo|A key|A telephone', 1]] });

  Object.assign(d, { title: 'At Mrs Bakker’s table', who: ['Mevrouw Bakker', 'Metin'], lines: [
    [0, 'Welkom, Alex. Wilt u koffie of thee?'], [1, 'Thee, graag. Dank u wel.'],
    [0, 'Thee? Vreemd. Alex drinkt altijd koffie zonder melk. Wilt u een stuk appeltaart?'], [1, 'Ja, lekker! Is dat uw foto?'],
    [0, 'Ja, dat is onze straat. Dat is Robin, en dat bent u.'], [1, 'En wie is die oude man?'],
    [0, 'Dat is meneer Visser, de politieman. Hij woont op nummer acht.'], [1, 'Woont hij alleen?'],
    [0, 'Ja, maar hij heeft een grote hond. Wat doet u in het weekend?'], [1, 'Ik wandel graag. En u?'],
    [0, 'Ik kook graag. Maar u komt nooit eten.'], [1, 'Mag ik de volgende keer iets meenemen?'],
    [0, 'Nee hoor. Alleen honger, en misschien een verhaal.'], [1, 'Mijn verhaal is heel vreemd.'],
    [0, 'Dat weet ik. Alex zegt: “Als ik thee wil, geef mij de sleutel.”'], [1, 'Welke sleutel?'],
    [0, 'Deze sleutel. Hij is nu van u.']],
    qs: [['What does Metin drink?', 'Tea|Coffee|Juice', 0], ['Who is the old man in the photo?', 'Her husband|Meneer Visser|Joris', 1], ['What does meneer Visser have?', 'Two children|A cat|A big dog', 2], ['What does Metin like doing at the weekend?', 'Walking|Cooking|Working', 0], ['When must Mrs Bakker give Alex the key?', 'When Alex asks for tea|On Saturday|When Robin says so', 0]] });

  Object.assign(writing[u.write], { title: 'Thank Mevrouw Bakker', prompt: 'That evening. Put a note in Mrs Bakker’s door, 4–6 sentences: thank her (use u), say something nice about the tea or her house, and ask a question about meneer Visser or the key.',
    model: 'Beste mevrouw Bakker, dank u wel voor de thee. Uw huis is heel gezellig en Joris kookt goed. Woont meneer Visser hier al lang? En van wie is de sleutel? Groetjes, Metin.' });
  Object.assign(transfers.u1b, { title: 'Meneer Visser, off duty', who: 'meneer Visser, an older neighbour and police officer', sit: 'The next morning the officer from the photo stops you in the street, out of uniform, with a large dog. Use u.',
    goals: ['Greet him and say your name', 'Say where you live and what you do', 'Ask him a question with u', 'Accept his invitation'], open: 'Goedemorgen! U bent nieuw hier, hè?', twist: 'Waar woont u?', m1: 'Goedemorgen! Ja, ik ben Metin. Ik woon op nummer twaalf.', m2: 'Ik woon op nummer twaalf. En u?' });
  Object.assign(roleplays.find(r => r.id === u.rp), { title: 'Meneer Visser', role: 'You are meneer Visser, an older police officer off duty, walking your dog Bruno. You suspect the learner is not your neighbour Alex, and ask friendly but sharp questions. Use u. Speak very simple A1 Dutch.', start: 'Goedemorgen! U bent nieuw hier, hè?' });
  const tf = roleplays.find(r => r.id === 'tf-u1b');
  if (tf) Object.assign(tf, { title: transfers.u1b.title });

  window.NL_CONV.u1b = ['Meneer Visser',
    'Goedemorgen! U bent nieuw hier, hè?', 'Greet him and say your name|Goedemorgen! Ja, ik ben Metin.',
    'Aangenaam. Ik ben meneer Visser. Waar woont u?', 'Say where you live, and ask him back|Ik woon op nummer twaalf. En u?',
    'Op nummer acht, met mijn hond Bruno. Wat doet u voor werk?', 'Say your job|Ik ben verpleegkundige.',
    'Net als Alex. Hebt u nog een vraag voor mij?', 'Ask if he has lived here long|Woont u hier al lang?',
    'Ja, al dertig jaar. Ik ken iedereen. Houdt u van wandelen?', 'Say you like walking|Ja, ik wandel graag.',
    'Dan gaat u morgen mee met mij en Bruno!', 'Accept|Ja, graag! Tot morgen!'];

  window.NL_TALK.u1b = {
    quick: [['Wie is dat?', 'Who is that?', 'Dat is meneer Visser.'], ['Is dit jouw sleutel?', 'Is this your key?', 'Nee, dat is niet mijn sleutel.'], ['Wil je koffie of thee?', 'Coffee or tea?', 'Thee, graag.']],
    twist: { say: 'O wacht, zaterdag kan ik toch niet. Kunt u ook zondag?', en: 'Oh wait, I can’t do Saturday after all. Can you do Sunday?', opts: [['Ja, zondag is ook goed. Hoe laat?', true, 'You accept the new day and ask the time.'], ['Nee, sorry, zondag kan ik niet. Volgende week misschien?', true, 'You say no politely and suggest something else.'], ['Ja, graag. Tot zaterdag!', false, 'Saturday is not possible any more: react to the change.']] },
    talk: { who: 'Noor, four, at the garden fence', start: 'a', nodes: {
      a: ['Wie ben jij?', 'Who are you?', 'Ik heet Metin.', [[['alex'], 'Nee! Alex heeft chocola.', 'No! Alex has chocolate.', 'b'], [['metin', 'heet'], 'Metin. Oké.', 'Metin. Okay.', 'b']], 1],
      b: ['Waar woon jij?', 'Where do you live?', 'Ik woon op nummer twaalf.', [[['engeland', 'londen'], 'Dat is heel ver.', 'That is very far.', 'c'], [['twaalf', '12', 'havenstraat'], 'Dat is het huis van Alex!', 'That is Alex’s house!', 'c']], 1],
      c: ['Heb jij chocola?', 'Do you have chocolate?', 'Nee, sorry.', [[['nee', 'geen', 'niet'], 'Dan ben jij echt niet Alex.', 'Then you really are not Alex.', 'z'], [['ja', 'hier'], 'Lekker! Dank je wel.', 'Yum! Thank you.', 'z']], 1],
      z: ['Doei! Niet tegen mama zeggen.', 'Bye! Don’t tell Mum.'] } },
    chunks: [['Aangenaam.', 'Pleased to meet you.', 'greeting'], ['Van wie is dit?', 'Whose is this?', 'asking'], ['Woont u hier al lang?', 'Have you lived here long?', 'asking'], ['Tot morgen!', 'See you tomorrow!', 'leaving']]
  };

  const sen = sentences(t.text), at = x => sen.findIndex(s => s.includes(x));
  window.NL_LEARN.u1b.ev = { t: [at('doet de deur'), at('Joris is kok'), at('Noor is vier'), at('chocola voor mij'), at('sleutel')], d: [1, 6, 8, 9, 14] };

  const rename = s => JSON.parse(JSON.stringify(s).replace(/Bij Els/g, 'Bij de buren').replace(/meneer De Vries/g, 'meneer Visser').replace(/Meneer De Vries/g, 'Meneer Visser').replace(/\bEls\b/g, 'Yara').replace(/\bTom\b/g, 'Joris').replace(/\bSam\b/g, 'Metin').replace(/Dit is <b>mijn<\/b> vrouw/g, 'Dit is <b>mijn</b> hond'));
  for (const id of u.gram) { const l = grammar.find(x => x.id === id); if (l) { l.body = rename(l.body); l.ex = rename(l.ex); } }
  const le = lessonExamples;
  lessonExamples = function (un, l, from) {
    if (un && un.id === 'u1b' && l.id === 'bezit1') return { from: 'dlg', list: ['Is dat <b>uw</b> foto?', 'Dat is <b>onze</b> straat.', '<b>Mijn</b> verhaal is heel vreemd.'] };
    if (un && un.id === 'u1b' && l.id === 'vragen1') return { from: 'dlg', list: ['<b>Wilt</b> u koffie of thee?', '<b>Wie</b> is die oude man?', '<b>Woont</b> hij alleen?'] };
    return le(un, l, from);
  };

  const q = TQ.u1b.find(x => /De Vries/.test(x.line || ''));
  if (q) q.line = 'Aangenaam, ik ben meneer Visser.';
  // the second batch: words the older version of this unit wove in, all met in the story above
  for (const [nl, en, ex, exEn] of [
    ['laten zien', 'to show', 'Joris wil mij het huis [laten zien].', 'Joris wants to show me the house.'],
    ['het fornuis', 'cooker', 'Op het [fornuis] staat soep.', 'There is soup on the cooker.'],
    ['de auto', 'car', 'Adam speelt met een rode [auto].', 'Adam is playing with a red car.'],
    ['onder', 'under', 'De auto is [onder] de tafel.', 'The car is under the table.'],
    ['het dier', 'animal', 'Noor kijkt naar een boek met [dieren].', 'Noor is looking at a book with animals.'],
    ['de kat', 'cat', 'Haar lievelingsdier is de [kat].', 'Her favourite animal is the cat.'],
    ['blij', 'glad', 'Noor is [blij] met de kat.', 'Noor is happy with the cat.'],
    ['tevreden', 'content', 'Ik ben moe en niet [tevreden].', 'I am tired and not content.'],
    ['de chocola', 'chocolate', 'Alex heeft altijd [chocola] voor mij.', 'Alex always has chocolate for me.'],
    ['zeggen', 'to say', 'Mevrouw Bakker [zegt] niets.', 'Mrs Bakker says nothing.'],
    ['vriendelijk', 'friendly', 'De buren zijn heel [vriendelijk].', 'The neighbours are very friendly.'],
    ['het meisje', 'girl', 'Het [meisje] heet Noor.', 'The girl is called Noor.'],
    ['de koek', 'biscuit', 'Noor geeft mij een [koek].', 'Noor gives me a biscuit.'],
    ['ruiken', 'to smell', 'De soep [ruikt] heerlijk.', 'The soup smells delicious.'],
    ['de honger', 'hunger', 'Alleen [honger], en misschien een verhaal.', 'Just hunger, and maybe a story.'],
    ['het verhaal', 'story', 'Mijn [verhaal] is heel vreemd.', 'My story is very strange.'],
    ['zonder', 'without', 'Alex drinkt altijd koffie [zonder] melk.', 'Alex always drinks coffee without milk.'],
  ]) { const x = W(`${nl}|${en}|${ex}|${exEn}`, { deck: u.id }), i = WORDS.findIndex(y => y.nl === nl); if (i >= 0) WORDS[i] = x; else WORDS.push(x); u.words.push(x); }
  indexWords();
}
