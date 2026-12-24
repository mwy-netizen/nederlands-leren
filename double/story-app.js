/* ====================== The Double: playable story scenes ====================== */
{
  /* A beat is one screen.
     'text'                              narration (English)
     [who, nl, en]                       a line someone says in Dutch
     { pick, opts: [[nl, en, trust, [who, nl, en]]] }   choose a reply; every option is valid Dutch, each has a consequence
     { say, model, ok, then: [who,nl,en] }   answer yourself, typed or spoken
     { clue: [id, nl, en] }              goes onto the Story page
     { trustIf: n, hi: beat, lo: beat }  the story remembers what you chose */
  const EPS = { u1: { no: 1, title: 'The Wrong Name', end: 'Episode 2 · Tea, Please', clues: 4, over: ['Robin knows. What Robin does with it is up to Robin.', 'Robin suspects. You are still pretending.'], scenes: {
    read: { name: 'Arrivals', place: 'airport', when: 'Rotterdam · 17:40', goal: 'Read what happened to you.', beats: [
      'You are Metin. Thirty-five. A nurse from England. One suitcase, one new job, zero Dutch friends.',
      'Ten minutes ago a border officer looked at your passport, then at you, and said “Welkom thuis”. Welcome home. You have never been here in your life.',
      'Your suitcase did not arrive. Behind the doors, someone is holding a sign.',
      ['Robin', 'Alex! Eindelijk!', 'Alex! At last!'],
      'The name on the sign is not yours. The look on Robin’s face is for you.',
      { pick: 'Robin is already hugging you. Say something.', opts: [
        ['Ik ben Alex niet.', 'I am not Alex.', -1, ['Robin', 'Ha, ha. Heel grappig.', 'Ha, ha. Very funny.']],
        ['Sorry, wat zeg je?', 'Sorry, what did you say?', 0, ['Robin', 'Ik zeg: eindelijk!', 'I said: at last!']],
        ['Hallo… Robin.', 'Hello… Robin.', 1, ['Robin', 'Zo netjes? Wat is er met jou?', 'So polite? What has happened to you?']]] },
      'Two police officers are watching the hug with professional interest. Right. Walk and talk.'] },
    g1: { name: 'The Passenger Seat', place: 'car', when: 'The car · 18:05', goal: 'Get the two verbs you need to say who you are: zijn and hebben.', beats: [
      'Robin drives like someone who has been waiting a long time. Very fast, and in silence. Then:',
      ['Robin', 'Ben je moe?', 'Are you tired?'],
      { say: 'Say that you are tired.', model: 'Ja, ik ben moe.', ok: /^(ja )?(ik ben (heel |erg |een beetje |zo )?moe)$/, then: ['Robin', 'Dat zie ik.', 'I can see that.'] },
      ['Robin', 'En waar is je telefoon?', 'And where is your phone?'],
      { say: 'Say that you have no phone.', model: 'Ik heb geen telefoon.', ok: /^(ik heb (hier )?geen telefoon|geen idee)$/, then: ['Robin', 'Jij? Geen telefoon? Jij slaapt met je telefoon.', 'You? No phone? You sleep with your phone.'] },
      'Note to self: whoever Alex is, Alex and you would not get on.'] },
    listen: { name: 'Replay', place: 'night', when: 'Havenstraat 12 · 23:50', goal: 'Listen to the interview again, word for word. One sentence in it is impossible.', beats: [
      'Havenstraat 12. Robin gives you a towel, a toothbrush still in its packet, and a long look.',
      'You cannot sleep. A stranger’s ceiling is very interesting at midnight.',
      'So you do what nurses do after a bad shift: you replay it. The desk, the stamp, the officer’s voice. What did he say, exactly?'] },
    g2: { name: 'No Milk', place: 'kitchen', when: 'The kitchen · 07:30', goal: 'Learn the present tense, so you can say what you do and where you live.', beats: [
      { clue: ['two', 'U woont hier al twee jaar.', 'The officer: “You have lived here for two years.” Two years ago you were on night shifts in London.'] },
      ['Robin', 'Koffie. Zonder melk, natuurlijk.', 'Coffee. Without milk, of course.'],
      'It is exactly how you drink it. That is the worst part.',
      { pick: 'Robin watches you over the cup.', opts: [
        ['Lekker, dank je.', 'Lovely, thank you.', 1, ['Robin', 'Jij zegt nooit dank je.', 'You never say thank you.']],
        ['Mag ik melk?', 'May I have some milk?', -1, ['Robin', 'Melk? Jij?', 'Milk? You?']],
        ['Hoe weet je dat?', 'How do you know that?', 0, ['Robin', 'Ik woon met je.', 'I live with you.']]] },
      { clue: ['coffee', 'Koffie zonder melk.', 'Alex drinks coffee exactly the way you do.'] }] },
    speak: { name: 'Mirror', place: 'bathroom', when: 'The bathroom · 08:10', goal: 'Practise out loud until your own name sounds true.', beats: [
      'You lock the door. The face in the mirror has been promoted to evidence.',
      { say: 'Tell the mirror your name.', model: 'Ik heet Metin.', ok: /^(ik ben|ik heet|mijn naam is) metin$/, then: ['Robin, through the door', 'Wat zeg je?', 'What did you say?'] },
      { say: 'Quick. Say that it is nothing.', model: 'Niets!', ok: /^(o |oh |nee |sorry )?(niets|niks|het is niets|het is niks|ik zeg niets)$/, then: ['Robin, through the door', 'Oké… Je praat tegen de spiegel.', 'Okay… You are talking to the mirror.'] },
      'Rehearse properly. Quietly.',
      'Robin goes out for bread. You have perhaps ten minutes and a coat that is not yours.',
      'In the left pocket: a hospital pass. Your face. Your profession. Not your name.',
      { clue: ['pass', 'A. de Wit · verpleegkundige', 'Alex is a nurse too. One coincidence too many.'] },
      'From under the sofa, a large orange cat looks at you, then at the coat, then at you again. It hisses.',
      ['Robin, coming in', 'Kroket! Dat is Alex!', 'Kroket! That is Alex!'],
      'Kroket is not convinced. Kroket is the first sensible person you have met in this country.'] },
    write: { name: 'Statement', place: 'desk', when: 'The front door · 11:00', goal: 'Put your story on paper for the police. Make it short and true.', beats: [
      'The doorbell. A small officer with a large folder and the face of someone who has missed lunch.',
      ['Agent Visser', 'Goedemorgen. U bent Alex de Wit?', 'Good morning. You are Alex de Wit?'],
      { say: 'Correct the officer: that name is wrong.', model: 'Nee, dat is niet mijn naam.', ok: /^(nee )?(dat is niet mijn naam|ik ben alex niet|ik ben niet alex)( ik ben metin| ik heet metin)?$/, then: ['Agent Visser', 'Aha. Schrijf dat maar op.', 'Aha. Write that down, then.'] },
      ['Agent Visser', 'En hoe oud bent u?', 'And how old are you?'],
      { say: 'Say your age. You are thirty-five.', model: 'Ik ben vijfendertig.', ok: /^ik ben (vijfendertig|35)( jaar( oud)?)?$/, then: ['Agent Visser', 'Vijfendertig. Alex ook. Toevallig.', 'Thirty-five. So is Alex. What a coincidence.'] },
      'Visser hands you a pen. Robin, behind them, very slowly shakes their head.'] },
    transfer: { name: 'Next Door', place: 'street', when: 'Havenstraat · 16:00', goal: 'Get past the neighbour. Then ask where Alex is.', beats: [
      'Statement delivered. Visser will “look into it”, which in any language means lunch.',
      'You step outside for air. The curtain next door moves, then the door, then an entire woman with a watering can.',
      ['Mevrouw Bakker', 'Hé, Alex! Je kat zit in mijn tuin.', 'Hey, Alex! Your cat is in my garden.'],
      'Not your cat. Not your name. Possibly your only witness: neighbours see everything.'] },
    test: { name: 'Lights Out', place: 'night', when: 'Havenstraat 12 · 22:00', goal: 'Prove you can hold your own. The phone under the bed is waiting.', beats: [
      'Robin is asleep, or doing a very good impression.',
      'Under the bed, the phone’s message still glows: “Vertrouw Robin niet.” Do not trust Robin.',
      'It was sent from a number saved as… METIN.',
      { clue: ['metin', 'Van: METIN', 'The warning came from a contact saved under your name.'] },
      'Before you answer anyone tomorrow, make sure your Dutch can carry it.'] },
    finale: { name: 'Nine O’Clock', place: 'night', when: 'The next day · 09:00', goal: 'End of Episode 1.', beats: [
      'Nine o’clock exactly. The hidden phone rings.',
      ['The voice', 'Goedemorgen, Metin.', 'Good morning, Metin.'],
      'You know that voice. You have heard it on every voicemail you ever hated. It is yours.',
      ['The voice', 'Ben je alleen?', 'Are you alone?'],
      { say: 'Ask who this is.', model: 'Wie ben je?', ok: /^(wie ben (je|jij)|wie bent u|wie is dit|met wie (praat|spreek) ik|ben (je|jij) alex)$/, then: ['The voice', 'Dat weet je al. Drinkt Robin koffie met jou?', 'You know that already. Is Robin having coffee with you?'] },
      'Footsteps on the stairs.',
      ['Robin', 'Met wie praat je?', 'Who are you talking to?'],
      { pick: 'The phone is warm in your hand.', opts: [
        ['Met niemand.', 'With nobody.', -1, ['Robin', 'Niemand heeft een mooie stem.', 'Nobody has a lovely voice.']],
        ['Met Alex.', 'With Alex.', 1, ['Robin', '…Zeg dat nog eens.', '…Say that again.']]] },
      { trustIf: 1,
        hi: 'Robin sits down on the stairs. No anger, only relief and fear. “Ik weet dat je Alex niet bent,” Robin says. I know you are not Alex. “Ik wist het op het vliegveld.” I knew at the airport.',
        lo: 'Robin looks at the phone, then at you, and smiles without any of it reaching the eyes. “Goed,” Robin says. “Dan drinken we koffie.” Somehow that is much worse.' }] }
  } }, u1b: { no: 2, title: 'Tea, Please', end: 'Episode 3 · The Boathouse', clues: 3,
    over: ['Noor knows. The cat knows. Mrs Bakker certainly knows.', 'You have a key and no door. Yet.'], scenes: {
    read: { name: 'The Invitation', place: 'street', when: 'Saturday · 14:55', goal: 'Read about the afternoon next door. Somebody there is not fooled.', beats: [
      'A note through the door: thee, Saturday, three o’clock. Signed, Mevrouw Bakker. It is not a request.',
      { trustIf: 1, ep: 'u1',
        hi: 'Robin reads it over your shoulder. “Ga,” Robin says. “En wees Alex.” Go. And be Alex. You are in this together now, apparently.',
        lo: 'Robin reads it over your shoulder. “Leuk,” Robin says. “Ik hoor alles.” Lovely. I hear everything. Robin does not say from whom.' },
      'Kroket escorts you to the gate, to make sure you are handed over.'] },
    g1: { name: 'Interrogation With Cake', place: 'kitchen', when: 'Mrs Bakker’s door · 15:00', goal: 'Learn to ask questions. In this house, whoever asks is not being asked.', beats: [
      'Nurse’s trick, learned on difficult families: if you do not want questions, ask them.',
      ['Mevrouw Bakker', 'Daar bent u.', 'There you are.'],
      { say: 'Get in first. Ask how she is. Be polite: use u.', model: 'Hoe gaat het met u?', ok: /^(hallo |goedemiddag |dag )?(mevrouw( bakker)? )?(hoe gaat het( met u)?|hoe is het( met u)?|alles goed( met u)?)$/, then: ['Mevrouw Bakker', 'Goed. Dat vraagt u nooit.', 'Fine. You never ask that.'] },
      'Two minutes in, and you are already too polite to be Alex.'] },
    listen: { name: 'The Table', place: 'kitchen', when: 'The table · 15:20', goal: 'Listen to what was said over tea, especially the last three lines.', beats: [
      { clue: ['noor', 'Alex heeft altijd chocola voor mij.', 'Noor, aged four: “Alex always has chocolate for me.” Her testimony is admissible.'] },
      'Then there is what Mrs Bakker said, quietly, under the noise of children. You want to hear every word again.'] },
    g2: { name: 'Whose?', place: 'hall', when: 'Havenstraat 12 · 17:10', goal: 'Learn mine, yours, theirs. There is a key in your pocket and it must belong to someone.', beats: [
      'Home. You empty your pockets on the hall table: one biscuit, one slice of pie, one brass key.',
      ['Robin', 'Is dat jouw sleutel?', 'Is that your key?'],
      { pick: 'Robin has gone very still.', opts: [
        ['Ja, dat is mijn sleutel.', 'Yes, that is my key.', 1, ['Robin', 'Jouw sleutel. Natuurlijk.', 'Your key. Of course.']],
        ['Nee, dat is haar sleutel.', 'No, that is her key.', -1, ['Robin', 'Mevrouw Bakker heeft geen boot.', 'Mrs Bakker does not have a boat.']],
        ['Van wie is die sleutel?', 'Whose is that key?', 0, ['Robin', 'Van ons. Van Alex en mij.', 'Ours. Alex’s and mine.']]] },
      ['Robin, very quietly', 'Die is van de boot.', 'That one is for the boat.'],
      { clue: ['boat', 'Een sleutel. Een boot?', 'Alex and Robin have a boat. Nobody had mentioned a boat.'] }] },
    speak: { name: 'Small Talk', place: 'bathroom', when: 'The bathroom · 21:00', goal: 'Practise asking and answering until it sounds like gossip, not an exam.', beats: [
      'Tomorrow the street will have questions. The mirror volunteers to be the street.',
      { say: 'Offer the mirror something: coffee or tea?', model: 'Wil je koffie of thee?', ok: /^(wil (je|jij)|wilt u) (koffie of thee|thee of koffie)$/, then: ['Robin, through the door', 'Thee! En jij praat weer tegen de spiegel.', 'Tea! And you are talking to the mirror again.'] },
      'At least somebody is getting a drink out of this.'] },
    write: { name: 'A Note', place: 'desk', when: 'The kitchen table · 22:15', goal: 'Thank Mrs Bakker, and slip in one careful question.', beats: [
      'Mrs Bakker knows something. A direct question would frighten it off.',
      'A thank-you note, on the other hand, is above suspicion. Thank, compliment, and then, as if it had only just occurred to you: ask.'] },
    transfer: { name: 'Off Duty', place: 'street', when: 'Sunday · 09:30', goal: 'Meet the man from the photograph without becoming the next one.', beats: [
      'A man in a cardigan and an enormous dog block the pavement. It takes you a moment to recognise him without the folder.',
      ['Meneer Visser', 'Bruno, zit! Goedemorgen.', 'Bruno, sit! Good morning.'],
      'Bruno does not sit. Bruno sniffs your pocket, where the key is, and looks at his owner.',
      'He asked about your name in uniform. Now he asks as a neighbour. Which answer goes in the folder?'] },
    test: { name: 'The Photograph', place: 'night', when: 'Sunday · 23:30', goal: 'Get your questions and your whose straight. Tomorrow you find the door.', beats: [
      'You photographed Mrs Bakker’s photograph. Nurses photograph everything.',
      'Alex, Robin, Visser, the dog. A summer street. You zoom in on Alex’s hand.',
      'On the wrist: a hospital bracelet. With today’s date.',
      { clue: ['date', 'De foto is van … morgen?', 'The bracelet in an old photo carries today’s date. Either the photo lies, or somebody printed it very recently.'] }] },
    finale: { name: 'The Door', place: 'night', when: 'Monday · 00:10', goal: 'End of Episode 2.', beats: [
      'The phone, under the bed. One message, from METIN.',
      ['Message', 'Heb je de sleutel?', 'Do you have the key?'],
      { say: 'Answer: yes, you have it.', model: 'Ja, ik heb de sleutel.', ok: /^(ja )?(ik heb (de|een|jouw|je|die) sleutel|die heb ik)$/, then: ['Message', 'Goed. Kom alleen. Neem de kat niet mee.', 'Good. Come alone. Do not bring the cat.'] },
      { pick: 'A floorboard. Robin is awake.', opts: [
        ['Ga je mee?', 'Are you coming with me?', 1, ['Robin', 'Eindelijk een goede vraag.', 'At last, a good question.']],
        ['Slaap lekker.', 'Sleep well.', -1, ['Robin', 'Slaap lekker… Alex.', 'Sleep well… Alex.']]] },
      'Behind you on the stairs, very softly, a large orange cat begins to follow.'] }
  } }, u1c: { no: 3, title: 'The Boathouse', end: 'Episode 4 · Night Shift', clues: 3,
    over: ['Robin is beside you. So is the cat, against instructions.', 'You came alone. You are fairly sure you were meant to.'], scenes: {
    read: { name: 'Coincidence', place: 'street', when: 'Wednesday · 10:00', goal: 'Read about a walk that is absolutely not surveillance.', beats: [
      'The key is for a boat. The boat lives in a boathouse. The boathouse is somewhere along the water, and you intend to find it quietly.',
      'You make it as far as the corner.',
      ['Meneer Visser', 'Toevallig!', 'What a coincidence!'],
      'It is not a coincidence. Bruno has the face of a dog who has been waiting since seven.'] },
    g1: { name: 'Numbers', place: 'street', when: 'The bridge · 10:40', goal: 'Learn numbers. An officer is about to collect yours.', beats: [
      'Police officers, you discover, make small talk exclusively out of facts.',
      ['Meneer Visser', 'Hoe oud bent u eigenlijk?', 'How old are you, actually?'],
      { say: 'Tell him. You are thirty-five.', model: 'Ik ben vijfendertig.', ok: /^ik ben (vijfendertig|35)( jaar( oud)?)?$/, then: ['Meneer Visser', 'Net als Alex.', 'Just like Alex.'] },
      'He did not write it down. He did not need to.'] },
    listen: { name: 'Window Three', place: 'desk', when: 'Harbour office · Thursday 10:00', goal: 'Listen to the whole interview. One name in it should not be there.', beats: [
      'The harbour office smells of wet rope and instant coffee. No key opens anything until the paperwork agrees.',
      'Today you are not mistaken for Alex. Today you do it on purpose. It is alarming how easy that is.'] },
    g2: { name: 'Second Name', place: 'hall', when: 'Havenstraat 12 · 16:00', goal: 'Learn days and times. There is an appointment to keep, and one to avoid.', beats: [
      { clue: ['name', 'Alex Metin de Wit', 'Your first name is Alex’s second name. That is not something a stranger shares.'] },
      { say: 'Robin asks what time you must go back. Say: on Friday at half past two.', model: 'Vrijdag om half drie.', ok: /^(op )?vrijdag om (half drie|14 30|14 30 uur)$/, then: ['Robin', 'Alex haat vrijdag. Jij ook?', 'Alex hates Fridays. You too?'] },
      'You have always hated Fridays. You decide not to mention it.'] },
    speak: { name: 'Rehearsal', place: 'bathroom', when: 'The bathroom · 22:00', goal: 'Make and change an appointment out loud.', beats: [
      'Visser wants Saturday. You want Saturday. Only one of you can have it.',
      { say: 'Ask the mirror: shall we walk on Saturday?', model: 'Zullen we zaterdag wandelen?', ok: /^zullen we (op )?zaterdag (gaan )?wandelen$|^zullen we (gaan )?wandelen (op )?zaterdag$/, then: ['Robin, through the door', 'Met wie? De spiegel?', 'With whom? The mirror?'] },
      'The mirror is free all weekend.'] },
    write: { name: 'Paper Trail', place: 'desk', when: 'The kitchen table · 23:00', goal: 'Fill in Alex’s form without a single hesitation.', beats: [
      'One form stands between you and the boathouse code. Surname, birthday, address: a whole life in eight lines.',
      'The unsettling part is how many of the answers you do not need to invent.'] },
    transfer: { name: 'The Appointment', place: 'street', when: 'Friday · 09:00', goal: 'Put Visser off without making him curious.', beats: [
      'Meneer Visser, again, with diary. An actual paper diary. He licks the pencil.',
      'He must be elsewhere at half past two, and he must think it was his idea.'] },
    test: { name: 'The Code', place: 'night', when: 'Friday · 14:30', goal: 'Collect the code. Days, times and numbers, no slips.', beats: [
      'Window three hands you an envelope with four numbers in it, and does not ask a single question. Suspicious.',
      'The boathouse door is green, swollen with damp, and already unlocked.',
      { clue: ['cup', 'De koffie is nog warm.', 'A mug on the workbench, no milk, still warm. Someone left minutes ago.'] }] },
    finale: { name: 'Inside', place: 'night', when: 'The boathouse · 15:00', goal: 'End of Episode 3.', beats: [
      'No boat. A camp bed, a kettle, and a wall calendar.',
      'Red circles on the calendar. Nights. You know the pattern before you understand it: you lived it.',
      { clue: ['shifts', 'Londen. Nachtdienst.', 'Alex’s calendar shows your night shifts in London, a year back. Someone was counting.'] },
      'The phone buzzes.',
      ['Message', 'Hoe laat is het?', 'What time is it?'],
      { say: 'Look at your watch: it is three o’clock. Answer.', model: 'Het is drie uur.', ok: /^(het is )?(drie uur|15 uur|15 00)$/, then: ['Message', 'Dan komt Robin nu. Weet je nog wie je bent?', 'Then Robin is coming now. Do you still remember who you are?'] },
      { trustIf: 1, ep: 'u1b',
        hi: 'Two shadows at the door. Robin, out of breath, and behind Robin an orange cat. “Samen,” Robin says. Together. You almost believe it.',
        lo: 'One shadow at the door. Robin, holding the other key. You did not know there was another key.' }] }
  } } };

  const G = () => (S.story = S.story || { seen: {}, clues: {}, trust: {} });
  const trust = uid => Object.entries(G().trust).filter(([k]) => k.startsWith(uid + '.')).reduce((a, [, b]) => a + b, 0);
  const clues = uid => Object.entries(G().clues).filter(([k]) => k.startsWith(uid + '.')).map(x => x[1]);

  const BG = {
    airport: '<path d="M0 420h800M60 420V180h680v240M60 180l340-90 340 90M180 420V230M300 420V230M420 420V230M540 420V230M660 420V230"/><path d="M470 130l90-14 26-34 16 2-10 36 58-6 8 14-176 18z"/>',
    car: '<path d="M0 330h800M400 330L180 500M400 330L620 500M400 370v30M400 430v45"/><path d="M80 330v-90h60v-40h50v130M580 330v-120l40-40 40 40v120"/><circle cx="400" cy="200" r="44"/>',
    night: '<circle cx="640" cy="90" r="40"/><path d="M0 420h800M80 420V240l60-60 60 60v180M260 420V190h110v230M430 420V250l50-70 50 70v170M590 420V220h120v200"/><path d="M120 270h30v40h-30zM290 230h25v35h-25zM620 260h25v35h-25z"/>',
    kitchen: '<path d="M0 400h800M250 400v-90h120v90M370 325c40 0 40 50 0 50M280 290q-14-20 0-40t0-40M330 290q-14-20 0-40t0-40M520 90h180v160H520zM610 90v160M520 170h180"/>',
    bathroom: '<ellipse cx="400" cy="200" rx="130" ry="165"/><path d="M230 420h340M400 420v-30M350 190q20-14 40 0M430 190q20-14 40 0M370 290q30 14 60 0"/>',
    hall: '<path d="M150 470V60h220v410M340 265h6M480 110h200M580 110v28M580 138l-70 45v190h140V183zM580 183v190"/>',
    desk: '<path d="M0 400h800M230 400l50-250h240l50 250M320 200h160M310 240h180M300 280h200M560 130l-70 140"/>',
    street: '<path d="M0 420h800M90 420V170h40v-30h30v-30h60v30h30v30h40v250M330 420V200l80-90 80 90v220M530 420V160h150v260M385 420v-80h50v80M140 220h40v50h-40zM570 210h70v60h-70z"/>'
  };

  document.head.insertAdjacentHTML('beforeend', `<style>
  #scene{position:fixed;inset:0;z-index:1000;background:#0d1220;color:#f2efe8;display:flex;flex-direction:column;overflow:auto;animation:scin .5s}
  @keyframes scin{from{opacity:0}}@keyframes beat{from{opacity:0;transform:translateY(8px)}}
  @media(prefers-reduced-motion:reduce){#scene,#scene .stage>*{animation:none!important}}
  #scene .art{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#7f97c9;stroke-width:2;opacity:.17;pointer-events:none}
  #scene header,#scene footer,#scene .stage{position:relative;width:min(680px,100%);margin:0 auto;padding:16px 22px}
  #scene header{display:flex;justify-content:space-between;gap:12px;align-items:center;font-size:14px}
  #scene header b{display:block;font:800 18px Archivo,sans-serif}#scene header span{opacity:.65}
  #scene .stage{flex:1;display:flex;flex-direction:column;justify-content:center;gap:16px}
  #scene .stage>*{animation:beat .35s}
  #scene .narr{font:400 clamp(20px,3vw,25px)/1.55 Georgia,serif;margin:0}
  #scene .who{font:700 13px Archivo,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f0b27a;margin:0}
  #scene .nl{font:800 clamp(28px,5vw,40px)/1.2 Archivo,sans-serif;margin:0}
  #scene .en{opacity:.75;margin:0}
  #scene button{background:rgba(255,255,255,.08);color:inherit;border:1.5px solid rgba(255,255,255,.22);text-align:left}
  #scene button.go{background:#f2efe8;color:#0d1220;border:0;text-align:center}
  #scene button.link{background:none;border:0;padding:4px 0;min-height:32px;opacity:.7;text-decoration:underline;font-weight:400;align-self:flex-start}
  #scene button{white-space:nowrap}#scene .opt{display:flex;gap:8px}#scene .opt button[data-s=pick]{white-space:normal}#scene .opt button[data-s=pick]{flex:1;font-size:19px}
  #scene input{background:rgba(255,255,255,.07);color:inherit;border-color:rgba(255,255,255,.3)}
  #scene .msg{color:#f3c98b;margin:0;min-height:1.4em}
  #scene footer{display:flex;justify-content:space-between;align-items:center;gap:12px}
  #scene .dots{display:flex;gap:5px;flex-wrap:wrap}#scene .dots i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.2)}#scene .dots i.on{background:#f0b27a}
  #scene .clue{border:1.5px dashed #f0b27a;border-radius:12px;padding:16px 18px}
  .casebar{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap;background:#0d1220;color:#f2efe8;border-radius:var(--r);padding:16px 20px;margin:14px 0}
  .casebar b{font:800 19px Archivo,sans-serif}.casebar p{margin:2px 0 0;opacity:.8;font-size:15px}
  .casebar button{background:rgba(255,255,255,.1);color:inherit;border:1.5px solid rgba(255,255,255,.25)}
  </style>`);

  let P = null; // the scene being played
  const close = () => { if (!P) return; const then = P.then; document.getElementById('scene')?.remove(); document.body.style.overflow = ''; document.querySelector('.app').inert = false; stopVoice(); P = null; then && then(); };
  const frame = (ep, title, when, place) => {
    let el = document.getElementById('scene');
    if (!el) { el = document.createElement('div'); el.id = 'scene'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Story scene'); document.body.appendChild(el); document.body.style.overflow = 'hidden'; document.querySelector('.app').inert = true; }
    el.innerHTML = `<svg class="art" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${BG[place] || ''}</svg>
      <header><div><b>${esc(title)}</b><span>Episode ${ep.no} · ${esc(when)}</span></div><button class="sm" data-s="close">Close</button></header><div class="stage" aria-live="polite"></div><footer></footer>`;
    return el;
  };
  function play(uid, k, then) {
    const ep = EPS[uid], sc = ep && ep.scenes[k]; if (!sc) return then && then();
    // closed halfway: carry on from the same screen
    P = { uid, k, ep, sc, i: (G().pos || {})[uid + '.' + k] || 0, then };
    if (P.i >= sc.beats.length) P.i = 0;
    frame(ep, sc.name, sc.when, sc.place); show();
  }
  const line = ([who, nl, en]) => `<p class="who">${esc(who)}</p><p class="nl" lang="nl">${esc(nl)}</p><div class="row"><button class="sm" data-s="hear" data-t="${esc(nl)}">▶ Hear it</button><button class="link" data-s="en">Show English</button></div><p class="en" hidden>${esc(en)}</p>`;
  const nextBtn_ = (label = 'Continue') => `<button class="go" data-s="next">${label}</button>`;
  function show() {
    const { sc, i } = P, el = document.getElementById('scene'), st_ = el.querySelector('.stage'), ft = el.querySelector('footer');
    let b = sc.beats[i]; if (b && b.trustIf != null) b = trust(b.ep || P.uid) >= b.trustIf ? b.hi : b.lo;
    Object.assign(P, { b, tries: 0, answered: false });
    ft.innerHTML = `<button class="sm" data-s="back" ${i ? '' : 'style="visibility:hidden"'}>← Back</button><div class="dots">${sc.beats.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>`;
    const last = i === sc.beats.length - 1, label = !last ? 'Continue' : P.k === 'finale' ? 'End of episode' : 'Start the lesson';
    if (typeof b === 'string') st_.innerHTML = `<p class="narr">${esc(b)}</p>${last ? `<p class="who">Your aim</p><p class="en">${esc(sc.goal)}</p>` : ''}${nextBtn_(label)}`;
    else if (Array.isArray(b)) { st_.innerHTML = line(b) + nextBtn_(label); say(b[1]); }
    else if (b.clue) { G().clues[P.uid + '.' + b.clue[0]] = b.clue; save(); st_.innerHTML = `<p class="who">New clue · saved on the Story page</p><div class="clue"><p class="nl" lang="nl">${esc(b.clue[1])}</p><p class="en">${esc(b.clue[2])}</p></div>${nextBtn_(label)}`; }
    else if (b.pick) st_.innerHTML = `<p class="narr">${esc(b.pick)}</p>${b.opts.map((o, j) => `<div class="opt"><button data-s="pick" data-j="${j}" lang="nl">${esc(o[0])}</button><button data-s="gloss" data-j="${j}" aria-label="Show English for ${esc(o[0])}">EN</button></div>`).join('')}`;
    else {
      const mic = window.SpeechRecognition || window.webkitSpeechRecognition;
      st_.innerHTML = `<p class="narr">${esc(b.say)}</p><form class="row" style="flex-wrap:nowrap" data-s="form"><input type="text" lang="nl" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer in Dutch" placeholder="In Dutch…">${mic ? '<button type="button" data-s="mic" aria-label="Speak your answer">🎤</button>' : ''}<button class="go">Say it</button></form><p class="msg"></p><button class="link" data-s="help">I’m stuck</button>`;
    }
    const f = st_.querySelector('input') || st_.querySelector('.go') || st_.querySelector('button'); f && f.focus({ preventScroll: true });
  }
  function answered(reply, lead) {
    const st_ = document.querySelector('#scene .stage');
    P.answered = true;
    st_.innerHTML = `${lead ? `<p class="en" lang="nl">${esc(lead)}</p>` : ''}${line(reply)}${nextBtn_(P.i === P.sc.beats.length - 1 ? (P.k === 'finale' ? 'End of episode' : 'Start the lesson') : 'Continue')}`;
    say(reply[1]); st_.querySelector('.go').focus({ preventScroll: true });
  }
  function judge(v) {
    const b = P.b, msg = document.querySelector('#scene .msg');
    const r = JUDGE.check({ ask: b.say, ok: b.ok, model: b.model, turn: true }, v);
    if (r.state === 'ok' || b.ok.test(norm(v))) return answered(b.then, 'You: ' + v);
    if (!v.trim()) return;
    P.tries++;
    if (P.tries >= 3) return stuck(true);
    msg.textContent = [r.msg || 'Not quite.', r.hint || `Start with “${b.model.split(' ')[0]}”.`].filter(Boolean).join(' ');
  }
  function stuck(force) {
    const b = P.b, msg = document.querySelector('#scene .msg'), inp = document.querySelector('#scene input');
    P.tries++;
    const w = b.model.split(' ');
    if (!force && P.tries < 2) msg.textContent = `It starts: “${w.slice(0, Math.ceil(w.length / 2)).join(' ')} …”`;
    else { msg.innerHTML = `Say: <b lang="nl">${esc(b.model)}</b>`; inp.value = ''; say(b.model); P.tries = 2; }
  }
  function ending() {
    const s = document.querySelector('#scene .stage'), c = clues(P.uid);
    document.querySelector('#scene footer').innerHTML = '';
    s.innerHTML = `<p class="who">To be continued</p><p class="nl">${esc(P.ep.end)}</p><p class="en">Clues found: ${c.length} of ${P.ep.clues}. ${P.ep.over[trust(P.uid) >= 1 ? 0 : 1]}</p><button class="go" data-s="close">Back to the course</button>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-s]'); if (!b || b.tagName === 'FORM') return;
    const a = b.dataset.s;
    if (a === 'page') return openPage(b.dataset.u);
    if (a === 'story') return play(b.dataset.u, b.dataset.k, view === 'story' ? () => V.story() : null);
    if (!P) return;
    if (a === 'close') { if (P.sc) { G().seen[P.uid + '.' + P.k] = 1; (G().pos = G().pos || {})[P.uid + '.' + P.k] = P.i; save(); } return close(); }
    if (a === 'back') { if (P.i > 0) { P.i--; stopVoice(); show(); } return; }
    if (a === 'hear') return say(b.dataset.t);
    if (a === 'en') { b.closest('.stage').querySelector('p.en[hidden]')?.removeAttribute('hidden'); return b.remove(); }
    if (a === 'gloss') { b.textContent = P.b.opts[b.dataset.j][1]; return; }
    if (a === 'pick') { const o = P.b.opts[b.dataset.j]; G().trust[P.uid + '.' + P.k] = o[2]; save(); return answered(o[3], 'You: ' + o[0]); }
    if (a === 'help') return stuck();
    if (a === 'mic') {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition, r = new R(), inp = document.querySelector('#scene input'), msg = document.querySelector('#scene .msg');
      r.lang = 'nl-NL'; r.onresult = ev => { inp.value = ev.results[0][0].transcript; judge(inp.value); }; r.onerror = () => { msg.textContent = 'The microphone did not work. Type your answer instead.'; };
      stopVoice(); msg.textContent = 'Listening…'; try { r.start(); } catch (_) { r.onerror(); }
      return;
    }
    if (a === 'next') {
      if (++P.i < P.sc.beats.length) return show();
      G().seen[P.uid + '.' + P.k] = 1; if (G().pos) delete G().pos[P.uid + '.' + P.k]; save();
      return P.k === 'finale' ? ending() : close();
    }
  });
  document.addEventListener('submit', e => { if (!e.target.closest('#scene')) return; e.preventDefault(); judge(e.target.querySelector('input').value); });
  // capture phase: while a scene is open, keys belong to the scene and not to the lesson underneath
  window.addEventListener('keydown', e => { if (!P) return; e.stopPropagation(); if (e.key === 'Escape') document.querySelector('#scene header button').click(); }, true);

  // a step's scene plays the first time you open the step
  const ustep = A.ustep;
  A.ustep = b => { const uid = st.unit, k = b.dataset.k; ustep(b); if (EPS[uid] && EPS[uid].scenes[k] && !G().seen[uid + '.' + k] && st.uk === k) play(uid, k); };

  // a way back into the scene from every lesson step that has one
  const bar = flowBar;
  flowBar = function () {
    bar.apply(this, arguments);
    const f = $('#flowbar'), ep = EPS[st.unit];
    if (!f || f.hidden || !ep || !ep.scenes[st.uk]) return;
    // its own child of the bar: the row with "Course" is hidden on phones
    f.querySelector('.row')?.insertAdjacentHTML('beforebegin', `<button class="ghost sm" data-s="story" data-u="${st.unit}" data-k="${st.uk}" style="flex:none;margin-left:auto">▶ Story</button>`);
  };

  // the case bar on the home page, and each finale once its test is done
  const home = V.home;
  V.home = () => {
    home();
    // the episode on screen: the first one not finished
    const id = G().seen['u1b.finale'] ? 'u1c' : G().seen['u1.finale'] ? 'u1b' : 'u1';
    const ep = EPS[id], u = units.find(x => x.id === id), done = unitState(u.id).done;
    const nx = uSteps(u).find(x => !stepDone(u, x.k)), sc = ep.scenes[nx && nx.k] || (nx ? ep.scenes.read : ep.scenes.finale);
    const over = !!G().seen[id + '.finale'];
    main.querySelector('h1')?.insertAdjacentHTML('afterend', `<div class="casebar"><div><b>The Double ${ep.no} · ${over ? 'complete' : esc(sc.name)}</b><p>${over ? 'To be continued.' : esc(sc.goal)}</p></div>
      <div class="row">${done.test && !over ? `<button data-a="finale" data-u="${id}">▶ ${esc(ep.scenes.finale.name)}</button>` : ''}<button data-s="page" data-u="${id}">★ Story page</button></div></div>`);
    main.querySelector('.ustepsc ol')?.insertAdjacentHTML('beforebegin', `<button class="ghost sm" style="margin-top:10px" data-s="page" data-u="${id}">★ Story page</button>`);
  };
  V.course = V.home;
  A.finale = b => play(b.dataset.u, 'finale', () => V.home());
  // the Story page of a unit: every scene in order, and the clues
  V.story = () => {
    const uid = EPS[st.storyUnit] ? st.storyUnit : 'u1', ep = EPS[uid], u = units.find(x => x.id === uid), steps = uSteps(u), done = unitState(uid).done, c = clues(uid);
    const rows = Object.entries(ep.scenes).map(([k, sc], i) => {
      const step = steps.find(x => x.k === k), seen = G().seen[uid + '.' + k], open = seen || (k === 'finale' && done.test);
      const btn = open ? `<button class="${seen ? 'ghost' : 'pri'} sm" data-s="story" data-u="${uid}" data-k="${k}">▶ Play</button>` : step ? `<button class="ghost sm" data-a="ugo" data-u="${uid}" data-k="${k}">Go to step</button>` : `<span class="small muted">After the test</span>`;
      return `<li><span class="small muted">${i + 1}</span><div><b>${open || step ? esc(sc.name) : 'The ending'}</b><div class="small muted">${step ? 'With: ' + esc(step.n) : 'Finale'}</div></div>${btn}</li>`;
    }).join('');
    main.innerHTML = `<div class="calm"><p><button class="ghost sm" data-a="nav" data-v="home">← Course</button></p>
      <h1 style="margin:0">Story</h1><p class="muted">Episode ${ep.no} · ${esc(ep.title)}</p>
      <div class="row" style="margin:8px 0">${Object.keys(EPS).map(k => `<button class="${k === uid ? 'blue' : 'ghost'} sm" data-s="page" data-u="${k}">Episode ${EPS[k].no}</button>`).join('')}</div>
      <ol class="chapters">${rows}</ol>
      <h3>Clues ${c.length}/${ep.clues}</h3>${c.map(x => `<p style="margin:6px 0"><b lang="nl">${esc(x[1])}</b><br><span class="small muted">${esc(x[2])}</span></p>`).join('') || '<p class="muted">None yet.</p>'}</div>`;
  };
  document.head.insertAdjacentHTML('beforeend', `<style>.chapters{list-style:none;padding:0;margin:8px 0 18px}.chapters li{display:flex;gap:14px;align-items:center;padding:7px 0;border-bottom:1px solid var(--line)}.chapters li>div{flex:1}</style>`);
  const openPage = uid => { st.storyUnit = uid; st.unit = null; st.uk = null; go('story'); };

  // "Story" in the side menu, first under each unit that has one
  const map = unitMap;
  unitMap = function () {
    map.apply(this, arguments);
    document.querySelectorAll('#unitmap details.um-unit[open]').forEach(d => { const id = d.dataset.u; if (!EPS[id] || d.querySelector('[data-s=page]')) return;
      d.querySelector('summary').insertAdjacentHTML('afterend', `<button class="um-step ${view === 'story' && st.storyUnit === id ? 'on' : ''}" data-s="page" data-u="${id}"><span>★ Story</span></button>`); });
  };

  window.__story = { EPS, play };
}
