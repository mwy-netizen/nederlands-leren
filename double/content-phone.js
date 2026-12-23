/* ---------- content ---------- */
const GLOSS = { goedemorgen: 'good morning', wat: 'what', is: 'is', uw: 'your (formal)', naam: 'name', ik: 'I', ben: 'am', kunt: 'can (formal)', u: 'you (formal)', dat: 'that', spellen: 'spell', waar: 'where', komt: 'come', vandaan: 'from', kom: 'come', uit: 'from, out of', engeland: 'England', en: 'and', woont: 'live', nu: 'now', nog: 'still, yet', nergens: 'nowhere', ga: 'am going to', hier: 'here', werken: 'work', als: 'as', verpleegkundige: 'nurse', vreemd: 'strange', staat: 'it says, stands', sorry: 'sorry', zegt: 'say', in: 'in', de: 'the', nummer: 'number', twaalf: 'twelve', al: 'already, for', twee: 'two', jaar: 'year', nee: 'no', kan: 'can', niet: 'not', voor: 'for', het: 'the, it', eerst: 'first', kijk: 'look', dit: 'this', foto: 'photo', mijn: 'my', gezicht: 'face', maar: 'but', welkom: 'welcome', thuis: 'home', eindelijk: 'at last', je: 'you, your', koffer: 'suitcase', heb: 'have', geen: 'no, not a', grappig: 'funny', telefoon: 'phone', wie: 'who', jij: 'you', ken: 'know (a person)', we: 'we', gaan: 'go', naar: 'to', huis: 'house', politie: 'police', kijkt: 'is looking', ons: 'our', klein: 'small', gezellig: 'cosy', drinkt: 'drink', koffie: 'coffee', zonder: 'without', melk: 'milk', toch: 'right?', ja: 'yes', hoe: 'how', weet: 'know (a fact)', bent: 'are', met: 'with' };

const listen = (title, lines) => ({ t: 'listen', title, lines });
const ask = (q, opts, why) => ({ t: 'ask', q, opts, why });
const gap = (before, after, right, others, en) => ({ t: 'gap', before, after, right, others, en });
const tip = (title, rows) => ({ t: 'tip', title, rows });
const talk = (title, turns, free) => ({ t: 'talk', title, turns, free });
const turn = (them, goal, model, ok, hint) => ({ them, goal, model, ok, hint: hint || `Start with “${model.split(' ').slice(0, 2).join(' ')} …”` });
const write = (title, task, need, model) => ({ t: 'write', title, task, need, model });
const end = (title, text) => ({ t: 'end', title, text });

const NAME = /^(?:(?:hallo|hoi|dag|goedemorgen|ja) )*(?:ik ben|ik heet|mijn naam is) sam(?: brown)?$/;
const FROM = /^(?:ik kom (?:oorspronkelijk )?uit|ik ben uit) engeland$/;
const JOB = /^(?:ik ben (?:een )?verpleegkundige|ik werk als verpleegkundige)$/;

const EPS = [
  { title: 'Passport control', goal: 'Give and spell your name.', steps: [
    listen('Rotterdam airport', [['Officer', 'Goedemorgen. Wat is uw naam?'], ['Sam', 'Ik ben Sam Brown.'], ['Officer', 'Kunt u dat spellen?'], ['Sam', 'B, R, O, W, N.'], ['Officer', 'Waar komt u vandaan?'], ['Sam', 'Ik kom uit Engeland.']]),
    ask('What does the officer ask you to spell?', ['Your surname', 'Your street', 'Your job'], '“Kunt u dat spellen?” You spell Brown.'),
    gap('Waar komt u', '?', 'vandaan', ['nergens', 'koffie'], 'Where do you come from?'),
    gap('Kunt u dat', '?', 'spellen', ['werken', 'drinken'], 'Can you spell that?'),
    tip('Two words for “you”', ['<b>u</b>: officials and strangers. Wat is <b>uw</b> naam?', '<b>je</b>: friends and family. Wat is <b>je</b> naam?']),
    talk('At the desk', [
      turn('Goedemorgen. Wat is uw naam?', 'Give your name: Sam Brown.', 'Ik ben Sam Brown.', NAME),
      turn('Kunt u uw achternaam spellen?', 'Spell Brown.', 'B, R, O, W, N.', /^b r o w n$/),
      turn('Waar komt u vandaan?', 'You’re from England.', 'Ik kom uit Engeland.', FROM),
      turn('En wat is uw werk?', 'You’re a nurse.', 'Ik ben verpleegkundige.', JOB)]),
    write('Arrival card', 'Fill in your arrival card with two sentences: your name, and where you’re from.', [[/\b(ik ben|ik heet|mijn naam is) sam\b/, 'your name'], [/\bik (kom uit|ben uit) engeland\b/, 'where you’re from']], 'Mijn naam is Sam Brown. Ik kom uit Engeland.'),
    end('“Vreemd…”', 'The officer looks at the screen, then at you, then at the screen again.')] },

  { title: 'The wrong name', goal: 'Say that something is wrong.', steps: [
    listen('The screen', [['Officer', 'Vreemd. Hier staat: u woont in de Havenstraat, nummer twaalf. Al twee jaar.'], ['Sam', 'Sorry, wat zegt u?'], ['Officer', 'Kijk. Dit is uw foto. Uw naam is Alex de Wit.'], ['Sam', 'Dat is mijn gezicht, maar dat is niet mijn naam!'], ['Officer', 'Welkom thuis.']]),
    ask('What is wrong with the photo?', ['It shows your face with another name', 'It is very old', 'It shows another face'], '“Dat is mijn gezicht, maar dat is niet mijn naam.”'),
    gap('Dat is mijn', ', maar niet mijn naam.', 'gezicht', ['huis', 'koffer'], 'That is my face, but not my name.'),
    ask('“I am not Alex.”', ['Ik ben Alex niet.', 'Ik niet ben Alex.'], 'The verb stays second. “Niet” comes later.'),
    tip('Saying no', ['Ik ben Alex <b>niet</b>.', 'Dat is <b>niet</b> mijn naam.']),
    talk('Convince the officer', [
      turn('U bent Alex de Wit.', 'No! Give your own name.', 'Nee, ik ben Sam Brown.', /^(?:nee )?(?:ik ben|ik heet) sam(?: brown)?$/),
      turn('Mmf… Havenstraat… hmm…', 'You didn’t catch that. Ask politely.', 'Sorry, wat zegt u?', /^(?:sorry |pardon )?wat zegt u$/),
      turn('U woont in de Havenstraat.', 'No, you live in London (Londen).', 'Nee, ik woon in Londen.', /^(?:nee )?ik woon in londen$/),
      turn('Maar dit is uw foto.', 'Say it is not your name.', 'Dat is niet mijn naam.', /^dat is niet mijn naam$/)]),
    write('A note for the officer', 'Write two sentences: you are not Alex, and where you live.', [[/\bik (ben alex niet|ben niet alex|heet niet alex)\b/, 'that you are not Alex'], [/\bik woon in londen\b/, 'where you live']], 'Ik ben Alex niet. Ik woon in Londen.'),
    end('“Welkom thuis.”', 'The officer gives you Alex’s passport. Behind the doors, someone is holding a sign: ALEX.')] },

  { title: 'Robin', goal: 'Say what you have and don’t have.', steps: [
    listen('The sign', [['Robin', 'Alex! Eindelijk! Waar is je koffer?'], ['Sam', 'Ik ben Alex niet. En ik heb geen koffer.'], ['Robin', 'Niet grappig. Heb je je telefoon?'], ['Sam', 'Nee, ik heb geen telefoon. Wie ben jij?'], ['Robin', 'Ik ben Robin! Kom, we gaan naar huis. De politie kijkt.']]),
    ask('Why does Robin want to leave now?', ['The police are watching', 'Robin is tired', 'The bus is coming'], '“De politie kijkt.”'),
    gap('Ik heb', 'koffer.', 'geen', ['niet', 'al'], 'I have no suitcase.'),
    gap('We gaan naar', '.', 'huis', ['melk', 'naam'], 'We’re going home.'),
    tip('geen or niet?', ['<b>geen</b> + thing: Ik heb <b>geen</b> telefoon.', '<b>niet</b> for the rest: Dat is <b>niet</b> grappig.']),
    talk('Talk to Robin', [
      turn('Alex! Eindelijk!', 'Say you are not Alex.', 'Ik ben Alex niet.', /^(?:nee )?(?:ik ben alex niet|ik ben niet alex|ik heet niet alex)$/),
      turn('Hoe heet je dan?', 'Give your name.', 'Ik heet Sam.', NAME),
      turn('Waar is je telefoon?', 'You have no phone.', 'Ik heb geen telefoon.', /^(?:nee )?ik heb geen telefoon$/),
      turn('Ik ben Robin. Dat weet je toch?', 'You don’t know Robin.', 'Sorry, ik ken je niet.', /^(?:nee )?(?:sorry )?ik ken (?:je|jou|robin) niet$/)]),
    write('A note to yourself', 'Write two sentences: one thing you have (Alex’s passport: een paspoort) and one thing you don’t have.', [[/\bik heb (een |wel een )[a-z]+/, '“Ik heb een …”'], [/\bgeen [a-z]+/, '“… geen …”']], 'Ik heb een paspoort. Ik heb geen telefoon.'),
    end('Into the car', 'Two police officers walk towards you. You get in with a stranger.')] },

  { title: 'Havenstraat 12', goal: 'Ask questions and find out the truth.', steps: [
    listen('A house you don’t know', [['Robin', 'Dit is ons huis.'], ['Sam', 'Het is klein, maar gezellig.'], ['Robin', 'Jij drinkt koffie zonder melk, toch?'], ['Sam', 'Ja. Hoe weet je dat?'], ['Robin', 'Jij bent Alex. Ik ken je.']]),
    ask('What is frightening about the coffee?', ['Robin knows how you drink it', 'It is cold', 'There is no milk in the house'], '“Hoe weet je dat?”'),
    gap('Jij drinkt koffie', 'melk.', 'zonder', ['met', 'voor'], 'You drink coffee without milk.'),
    ask('Which is a question?', ['Is dit mijn huis?', 'Dit is mijn huis.'], 'In a yes/no question the verb goes first.'),
    tip('Asking', ['<b>Is</b> dit mijn huis?', '<b>Waar</b> is Alex? <b>Wie</b> is dat?']),
    { t: 'doc', title: 'A phone under the bed', text: 'Vertrouw Robin niet.<br>Morgen, negen uur.<br>Alex' },
    ask('What does the message tell you?', ['Don’t trust Robin', 'Call Robin', 'Go back to London'], '“Vertrouw Robin niet.” = Don’t trust Robin.'),
    talk('Without help', [
      turn('Hoe heet jij echt?', 'Answer Robin.', 'Ik heet Sam.', NAME),
      turn('Waar kom je vandaan?', 'Answer Robin.', 'Ik kom uit Engeland.', FROM),
      turn('Wat is je werk?', 'Answer Robin.', 'Ik ben verpleegkundige.', JOB),
      turn('Je hebt vragen, hè?', 'Ask where Alex is.', 'Waar is Alex?', /^waar is alex(?: dan)?(?: nu)?$/)], true),
    write('Reply to Alex', 'Write back with a question.', [[/\b(wie|waar|wat|waarom|hoe) \S+|\b(ben|is|heb) (je|jij|dit|dat|alex)\b/, 'a question, such as “Waar ben je?”']], 'Wie ben je? Waar ben je?'),
    end('“Met wie praat je?”', 'Robin is standing in the doorway, looking at the phone in your hand.')] }
];

