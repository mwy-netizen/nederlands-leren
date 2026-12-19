/* Extra A1 units 5–16: each = one dialogue + one text; the key words come from them, in the sentence where they appear.
   Loaded after content.js and extras.js; inserts the units after Unit 4 and adds their grammar, writing, role-plays and real-life tasks. */
(function () {
  const NL = window.NL, word = NL._word;
  const D = (id, title, who, lines, qs) => ({ id, level: 'A1', title, who, lines, qs });
  const T = (id, title, text, gloss, qs) => ({ id, level: 'A1', title, text, gloss, qs });
  const W = (title, prompt, model) => ({ level: 'A1', title, prompt, model });
  const R = (id, title, role, start) => ({ id, level: 'A1', title, role, start });
  const units = [], dialogues = [], texts = [], writing = [], roleplays = [], transfer = {};
  const base = NL.writing.length;
  function unit(o) {
    dialogues.push(o.dlg); texts.push(o.text); roleplays.push(o.rp); writing.push(o.write); transfer[o.id] = o.transfer;
    units.push({ id: o.id, level: 'A1', title: o.title, en: o.en, goal: o.goal, dlg: o.dlg.id, text: o.text.id, gram: o.gram, rp: o.rp.id,
      write: base + writing.length - 1, culture: o.culture, words: o.words.trim().split('\n').map(l => word(l, { deck: o.id })) });
  }

  /* ---------- Unit 5 · Familie ---------- */
  unit({ id: 'u10', title: 'Familie', en: 'Family', gram: ['bezit', 'vraag'],
    goal: 'Talk about your family: who they are, how old they are, where they live and what they do.',
    culture: 'Dutch birthdays are family events: you congratulate everyone in the room ("Gefeliciteerd met je zus!"). Many grandparents look after their grandchildren one fixed day a week (opa- en omadag).',
    dlg: D('foto', 'A family photo', ['Mila', 'Karim'], [
      [0, 'Karim, wie zijn die mensen op die foto?'],
      [1, 'Dat is mijn familie. Dit zijn mijn ouders.'],
      [0, 'Wat leuk! Waar wonen ze?'],
      [1, 'Ze wonen in Rotterdam. Mijn vader is gepensioneerd, mijn moeder werkt nog.'],
      [0, 'En wie is die jongen naast je moeder?'],
      [1, 'Dat is mijn broer Samir. Hij is vierentwintig.'],
      [0, 'Hoeveel broers en zussen heb je?'],
      [1, 'Eén broer en twee zussen. Mijn oudste zus is getrouwd en heeft twee kinderen.'],
      [0, 'Dus je bent al oom!'],
      [1, 'Ja, van een neefje en een nichtje. En jij? Heb jij een grote familie?'],
      [0, 'Nee, ik ben enig kind. Maar ik heb veel neven en nichten.'],
      [1, 'Zie je ze vaak?'],
      [0, 'Niet zo vaak. Met kerst komt de hele familie bij mijn oma.']],
      [['Where do Karim\'s parents live?', 'Rotterdam|Amsterdam|Utrecht', 0],
       ['Who is standing next to his mother?', 'His brother|His father|His uncle', 0],
       ['How many brothers and sisters does Karim have?', 'Two|Three|Four', 1],
       ['What does Mila say about herself?', 'She is an only child|She is the oldest|She has a twin', 0],
       ['When does Mila\'s whole family get together?', 'At Christmas|At Easter|Every Sunday', 0]]),
    text: T('familie', 'Mijn familie', `Ik heet Ana en ik ben vijfendertig jaar. Ik kom uit Brazilië, maar ik woon nu met mijn gezin in Eindhoven. Mijn man heet Joris. Hij is Nederlands en hij werkt bij een bank. We hebben twee kinderen: Lucas is acht en Sofia is vijf. Lucas zit in groep vijf van de basisschool. Sofia gaat dit jaar voor het eerst naar school.
Mijn ouders en mijn broer wonen nog in Brazilië. Ik bel elke zondag met mijn moeder. Ze mist haar kleinkinderen. In de zomer komen mijn ouders op bezoek. Dan blijven ze een maand bij ons. De ouders van Joris wonen dichtbij, in Veldhoven. Op woensdagmiddag passen zij op de kinderen. Dat is heel handig, want dan werk ik.`,
      { heet: 'is called', gezin: 'family (household)', man: 'husband', bank: 'bank', kinderen: 'children', groep: 'year (at primary school)', basisschool: 'primary school', 'voor het eerst': 'for the first time', ouders: 'parents', broer: 'brother', bel: 'call (phone)', mist: 'misses', kleinkinderen: 'grandchildren', zomer: 'summer', 'op bezoek': 'to visit', blijven: 'stay', maand: 'month', dichtbij: 'nearby', woensdagmiddag: 'Wednesday afternoon', passen: 'look after (oppassen op)', handig: 'handy, convenient', want: 'because' },
      [['Where does Ana live now?', 'Brazil|Eindhoven|Veldhoven', 1],
       ['Where does Joris work?', 'At a bank|At a school|At a hospital', 0],
       ['When does Ana call her mother?', 'Every Sunday|Every day|On Wednesdays', 0],
       ['Who looks after the children on Wednesday afternoon?', 'Ana\'s parents|Joris\'s parents|A neighbour', 1]]),
    words: `
de familie|family (relatives)|Dat is mijn [familie].|That's my family.
de ouders|parents|Dit zijn mijn [ouders].|These are my parents.
gepensioneerd|retired|Mijn vader is [gepensioneerd], mijn moeder werkt nog.|My father is retired, my mother still works.
de broer|brother|Dat is mijn [broer] Samir.|That's my brother Samir.
de zus|sister|Mijn oudste [zus] is getrouwd en heeft twee kinderen.|My oldest sister is married and has two children.
getrouwd|married|Mijn oudste zus is [getrouwd] en heeft twee kinderen.|My oldest sister is married and has two children.
de oom|uncle|Dus je bent al [oom]!|So you're already an uncle!
de neef|nephew; (male) cousin|Maar ik heb veel [neven] en nichten.|But I have lots of cousins.
de nicht|niece; (female) cousin|Maar ik heb veel neven en [nichten].|But I have lots of cousins.
enig kind|only child|Nee, ik ben [enig kind].|No, I'm an only child.
vaak|often|Zie je ze [vaak]?|Do you see them often?
de oma|grandma|Met kerst komt de hele familie bij mijn [oma].|At Christmas the whole family comes to my grandma's.
het gezin|family (parents and children)|Ik kom uit Brazilië, maar ik woon nu met mijn [gezin] in Eindhoven.|I'm from Brazil, but I now live in Eindhoven with my family.
de man|husband; man|Mijn [man] heet Joris.|My husband is called Joris.
de basisschool|primary school|Lucas zit in groep vijf van de [basisschool].|Lucas is in year five of primary school.
bellen|to call (phone)|Ik [bel] elke zondag met mijn moeder.|I call my mother every Sunday.
missen|to miss|Ze [mist] haar kleinkinderen.|She misses her grandchildren.
op bezoek komen|to come to visit|In de zomer [komen] mijn ouders [op bezoek].|In summer my parents come to visit.
dichtbij|nearby|De ouders van Joris wonen [dichtbij], in Veldhoven.|Joris's parents live nearby, in Veldhoven.
oppassen op|to look after (children)|Op woensdagmiddag [passen] zij [op] de kinderen.|On Wednesday afternoons they look after the children.
handig|handy, convenient|Dat is heel [handig], want dan werk ik.|That's very handy, because I work then.`,
    write: W('Your family', 'Schrijf 5–7 zinnen over je familie: wie zijn het, hoe oud zijn ze, waar wonen ze en wat doen ze?', 'Ik heb een kleine familie. Mijn ouders wonen in Spanje, in Valencia. Mijn vader is zestig en hij is gepensioneerd. Mijn moeder werkt nog in een winkel. Ik heb één zus. Zij heet Lucía en ze is dertig. Ze is getrouwd en ze heeft een zoontje. Ik bel elke week met mijn familie.'),
    rp: R('familie', 'Talking about family', 'You are Mila, a friendly colleague of the learner, during lunch. Ask about their family: who they live with, brothers and sisters, where their parents live, ages. Share short facts about your own family. Keep to simple A1 Dutch.', 'Hé, is dat een foto van je familie? Wie zijn dat?'),
    transfer: { title: 'Meeting a friend\'s grandmother', who: 'Oma Riet, your Dutch friend\'s grandmother',
      sit: 'Your Dutch friend takes you to a family birthday party. Their grandmother, Oma Riet, wants to know all about your family. She is older, so you say u.',
      goals: ['Say who is in your family and how old they are', 'Say where your family lives', 'Answer politely with u and ask a question back'],
      open: 'Dag, ik ben oma Riet. Vertel eens, heeft u een grote familie?',
      twist: 'En ziet u uw ouders vaak? Dat is toch moeilijk, zo ver weg?',
      m1: 'Nee, niet zo groot. Ik heb één broer en één zus. Mijn broer is dertig en mijn zus is zesentwintig. Mijn ouders wonen in Spanje. En u? Hoeveel kleinkinderen heeft u?',
      m2: 'Niet zo vaak, twee keer per jaar. Maar ik bel elke week met mijn moeder.' } });

  /* ---------- Unit 6 · Thuis ---------- */
  unit({ id: 'u11', title: 'Thuis', en: 'Your home', gram: ['eris'],
    goal: 'Describe your home: the rooms, what is in them and where things are.',
    culture: 'Dutch stairs are famously steep, and many living rooms have big windows with the curtains open. On old canal houses, furniture goes in through the window, lifted by a hook on the roof (hijsbalk).',
    dlg: D('huis', 'Noor\'s new flat', ['Bas', 'Noor'], [
      [0, 'Wat een mooi appartement, Noor! Hoe groot is het?'],
      [1, 'Zestig vierkante meter. Kom, ik laat het je zien. Dit is de woonkamer.'],
      [0, 'Lekker licht! Er zijn veel ramen.'],
      [1, 'Ja, en vanaf het balkon zie je het park.'],
      [0, 'Hoeveel slaapkamers zijn er?'],
      [1, 'Twee. De grote slaapkamer is voor mij, de kleine is mijn werkkamer.'],
      [0, 'En waar is de badkamer?'],
      [1, 'Naast de slaapkamer. Er is een douche, maar helaas geen bad.'],
      [0, 'Geeft niks. De keuken is ook mooi. Is die nieuw?'],
      [1, 'Ja, alles is nieuw. Alleen de bank is oud. Die heb ik al tien jaar.'],
      [0, 'Betaal je veel huur?'],
      [1, 'Negenhonderd euro per maand. Dat is duur, maar het huis is perfect.']],
      [['How big is the flat?', '60 m²|16 m²|90 m²', 0],
       ['What can you see from the balcony?', 'The park|The sea|The station', 0],
       ['What is the small bedroom used for?', 'A study|A guest room|Storage', 0],
       ['What is missing in the bathroom?', 'A shower|A bath|A toilet', 1],
       ['How much is the rent?', '€900 a month|€600 a month|€1,900 a month', 0]]),
    text: T('mijnhuis', 'Een huis in Nederland', `Veel Nederlanders wonen in een rijtjeshuis. Dat is een huis in een rij met andere huizen. Beneden is de woonkamer met een open keuken. Vaak is er ook een kleine tuin achter het huis. Boven zijn de slaapkamers en de badkamer. De trap is in Nederland vaak heel steil!
In de grote steden wonen veel mensen in een appartement. Een appartement heeft geen tuin, maar vaak wel een balkon. Nederlandse huizen hebben grote ramen, en de gordijnen in de woonkamer zijn vaak open. Je kunt dus gewoon naar binnen kijken. Voor Nederlanders is dat normaal. De fiets staat meestal in een schuur in de tuin of in de gang.`,
      { rijtjeshuis: 'terraced house', rij: 'row', andere: 'other', beneden: 'downstairs', woonkamer: 'living room', keuken: 'kitchen', tuin: 'garden', achter: 'behind', boven: 'upstairs', slaapkamers: 'bedrooms', badkamer: 'bathroom', trap: 'stairs', steil: 'steep', steden: 'cities', appartement: 'apartment, flat', balkon: 'balcony', ramen: 'windows', gordijnen: 'curtains', gewoon: 'just, simply', 'naar binnen': 'inside', schuur: 'shed', gang: 'hallway' },
      [['What is a rijtjeshuis?', 'A house in a row of houses|A big villa|A houseboat', 0],
       ['Where are the bedrooms in a rijtjeshuis?', 'Upstairs|Downstairs|Behind the house', 0],
       ['What is typical of Dutch stairs?', 'They are steep|They are wide|There are none', 0],
       ['Why can you look into Dutch living rooms?', 'The curtains are often open|There are no walls|People invite you', 0]]),
    words: `
het appartement|apartment, flat|Wat een mooi [appartement], Noor!|What a lovely flat, Noor!
vierkante meter|square metre|Zestig [vierkante meter].|Sixty square metres.
laten zien|to show|Kom, ik [laat] het je [zien].|Come, I'll show you.
de woonkamer|living room|Dit is de [woonkamer].|This is the living room.
licht|light, bright|Lekker [licht]! Er zijn veel ramen.|Nice and bright! There are lots of windows.
het raam|window|Er zijn veel [ramen].|There are lots of windows.
het balkon|balcony|Ja, en vanaf het [balkon] zie je het park.|Yes, and from the balcony you can see the park.
de slaapkamer|bedroom|Hoeveel [slaapkamers] zijn er?|How many bedrooms are there?
de badkamer|bathroom|En waar is de [badkamer]?|And where's the bathroom?
de douche|shower|Er is een [douche], maar helaas geen bad.|There's a shower, but no bath, unfortunately.
helaas|unfortunately|Er is een douche, maar [helaas] geen bad.|There's a shower, but no bath, unfortunately.
de keuken|kitchen|De [keuken] is ook mooi.|The kitchen is nice too.
de bank|sofa (also: bank)|Alleen de [bank] is oud.|Only the sofa is old.
de huur|rent|Betaal je veel [huur]?|Do you pay a lot of rent?
per maand|a month|Negenhonderd euro [per maand].|Nine hundred euros a month.
beneden|downstairs|[Beneden] is de woonkamer met een open keuken.|Downstairs is the living room with an open kitchen.
boven|upstairs|[Boven] zijn de slaapkamers en de badkamer.|Upstairs are the bedrooms and the bathroom.
de tuin|garden|Vaak is er ook een kleine [tuin] achter het huis.|Often there's also a small garden behind the house.
de trap|stairs|De [trap] is in Nederland vaak heel steil!|In the Netherlands the stairs are often very steep!
steil|steep|De trap is in Nederland vaak heel [steil]!|In the Netherlands the stairs are often very steep!
de gang|hallway|De fiets staat meestal in een schuur in de tuin of in de [gang].|The bike is usually in a shed in the garden or in the hallway.`,
    write: W('Your home', 'Een vriend vraagt hoe je huis is. Schrijf 5–7 zinnen: hoe groot is het, welke kamers zijn er, wat staat er in de woonkamer, en wat vind je mooi?', 'Ik woon in een appartement op de tweede verdieping. Het is niet groot: zeventig vierkante meter. Er is een woonkamer, een keuken, twee slaapkamers en een badkamer. In de woonkamer staan een bank, een tafel en vier stoelen. Naast het raam staat een grote plant. Ik vind het balkon het mooist, want daar zit ik in de zomer vaak.'),
    rp: R('huis', 'Showing your home', 'You are Bas, the learner\'s friend, on a video call. Ask them to describe their home: how many rooms, what is in the living room, where things are, what they like. Use er is / er zijn and simple A1 Dutch.', 'Hoi! Laat je huis eens zien! Hoeveel kamers heb je?'),
    transfer: { title: 'Your friend can\'t find the cat food', who: 'Bas, your friend who is looking after your cat',
      sit: 'You are on holiday. Your friend Bas is looking after your cat and calls you from your home. Help him find things.',
      goals: ['Say where things are (in, op, onder, naast)', 'Use er is / er zijn', 'Name the rooms'],
      open: 'Hoi! Ik ben bij jou thuis. Waar is het kattenvoer?',
      twist: 'Gevonden, dank je! O, en waar liggen de sleutels van de schuur?',
      m1: 'Het kattenvoer staat in de keuken, in de kast naast de koelkast. Er zijn twee zakken.',
      m2: 'De sleutels liggen in de gang, op het kastje naast de deur.' } });

  /* ---------- Unit 7 · Uit eten ---------- */
  unit({ id: 'u12', title: 'Uit eten', en: 'Eating out', gram: ['demo', 'getal'],
    goal: 'Book a table, order food and drinks, ask what is in a dish and pay the bill.',
    culture: 'Spa rood is sparkling water, spa blauw is still. Tap water (kraanwater) is safe and you can ask for it. Among friends, everyone usually pays for themselves; a tip is not required, but people often round up.',
    dlg: D('restaurant', 'At the restaurant', ['Ober', 'Linda'], [
      [0, 'Goedenavond! Heeft u gereserveerd?'],
      [1, 'Ja, op naam van De Vries. Voor twee personen.'],
      [0, 'Komt u maar mee. Is deze tafel goed?'],
      [1, 'Liever die tafel bij het raam, als dat kan.'],
      [0, 'Natuurlijk. Hier is de kaart. Wat wilt u drinken?'],
      [1, 'Een spa rood en een glas witte wijn, graag.'],
      [0, 'Heeft u al gekozen?'],
      [1, 'Ja. Ik neem de tomatensoep vooraf en daarna de vis van de dag. Wat zit er bij de vis?'],
      [0, 'Aardappels en een salade.'],
      [1, 'Lekker. En mijn vriendin wil graag de vegetarische pasta.'],
      [0, 'Prima. Eet smakelijk!'],
      [1, 'Mogen we afrekenen?'],
      [0, 'Natuurlijk. Dat is samen vierenvijftig euro tachtig.'],
      [1, 'Maak er maar zestig van.'],
      [0, 'Dank u wel! Nog een fijne avond.']],
      [['In whose name is the reservation?', 'De Vries|De Jong|Linda', 0],
       ['Where do they want to sit?', 'At the table by the window|Outside|At the bar', 0],
       ['What does Linda order as a starter?', 'Tomato soup|A salad|Fish soup', 0],
       ['What comes with the fish?', 'Potatoes and a salad|Rice|Chips', 0],
       ['How much does Linda pay in total?', '€54.80|€60|€50', 1]]),
    text: T('eten', 'Eten in Nederland', `Nederlanders eten drie keer per dag. Het ontbijt is meestal simpel: brood met kaas of hagelslag, en een kop koffie of thee. Ook de lunch is vaak koud. Veel mensen nemen een paar boterhammen mee naar hun werk. Een warme lunch is niet gewoon.
Het avondeten is de belangrijkste maaltijd. Veel gezinnen eten al om zes uur. Een traditionele maaltijd is aardappels, groente en vlees. Maar tegenwoordig eten Nederlanders ook veel pasta, rijst en gerechten uit andere landen.
Uit eten gaan is voor veel mensen iets speciaals. Met vrienden betaalt iedereen meestal voor zichzelf. Een fooi is niet verplicht. Veel mensen ronden het bedrag af, bijvoorbeeld van € 27,50 naar € 30.`,
      { keer: 'times', ontbijt: 'breakfast', meestal: 'usually', simpel: 'simple', hagelslag: 'chocolate sprinkles', kop: 'cup', koud: 'cold', boterhammen: 'slices of bread, sandwiches', warme: 'hot, warm', gewoon: 'normal, usual', avondeten: 'dinner', belangrijkste: 'most important', maaltijd: 'meal', gezinnen: 'families', groente: 'vegetables', vlees: 'meat', tegenwoordig: 'nowadays', rijst: 'rice', gerechten: 'dishes', landen: 'countries', 'uit eten gaan': 'to eat out', zichzelf: 'themselves', fooi: 'tip', verplicht: 'compulsory', ronden: 'round (up)', bedrag: 'amount', bijvoorbeeld: 'for example' },
      [['What do many people eat for lunch?', 'Sandwiches they bring from home|A hot meal|Soup at a restaurant', 0],
       ['At what time do many families eat dinner?', '18:00|20:00|17:00', 0],
       ['How do friends usually pay in a restaurant?', 'Everyone pays for themselves|The oldest pays|The host pays', 0],
       ['What does the text say about tips?', 'Not required; people often round up|Always 20%|Not allowed', 0]]),
    words: `
reserveren|to book (a table)|Heeft u [gereserveerd]?|Have you booked?
op naam van|in the name of|Ja, [op naam van] De Vries.|Yes, in the name of De Vries.
de persoon|person|Voor twee [personen].|For two people.
de tafel|table|Is deze [tafel] goed?|Is this table all right?
de kaart|menu|Hier is de [kaart].|Here's the menu.
de wijn|wine|Een spa rood en een glas witte [wijn], graag.|A sparkling water and a glass of white wine, please.
kiezen|to choose|Heeft u al [gekozen]?|Have you chosen yet?
vooraf|as a starter|Ik neem de tomatensoep [vooraf] en daarna de vis van de dag.|I'll have the tomato soup as a starter and then the fish of the day.
de vis|fish|Wat zit er bij de [vis]?|What comes with the fish?
vegetarisch|vegetarian|En mijn vriendin wil graag de [vegetarische] pasta.|And my friend would like the vegetarian pasta.
eet smakelijk|enjoy your meal|Prima. [Eet smakelijk]!|Fine. Enjoy your meal!
afrekenen|to pay (the bill)|Mogen we [afrekenen]?|Can we pay?
samen|together; in total|Dat is [samen] vierenvijftig euro tachtig.|That's fifty-four euros eighty in total.
het ontbijt|breakfast|Het [ontbijt] is meestal simpel: brood met kaas of hagelslag, en een kop koffie of thee.|Breakfast is usually simple: bread with cheese or chocolate sprinkles, and a cup of coffee or tea.
meestal|usually|Het ontbijt is [meestal] simpel: brood met kaas of hagelslag, en een kop koffie of thee.|Breakfast is usually simple: bread with cheese or chocolate sprinkles, and a cup of coffee or tea.
meenemen|to take along|Veel mensen [nemen] een paar boterhammen [mee] naar hun werk.|Many people take a few sandwiches to work.
het avondeten|dinner|Het [avondeten] is de belangrijkste maaltijd.|Dinner is the most important meal.
de maaltijd|meal|Het avondeten is de belangrijkste [maaltijd].|Dinner is the most important meal.
de fooi|tip|Een [fooi] is niet verplicht.|A tip is not required.
verplicht|compulsory, required|Een fooi is niet [verplicht].|A tip is not required.`,
    write: W('Booking a table', 'Schrijf een korte e-mail aan een restaurant. Reserveer een tafel: welke dag, hoe laat en voor hoeveel personen. Vraag ook of er vegetarische gerechten zijn.', 'Beste meneer, mevrouw,\nIk wil graag een tafel reserveren voor vrijdag 12 april om half acht. Het is voor vier personen. Eén persoon eet geen vlees. Heeft u ook vegetarische gerechten?\nAlvast bedankt.\nMet vriendelijke groet,\nAlex Smith'),
    rp: R('restaurant', 'Ordering in a restaurant', 'You are a waiter in a restaurant in Haarlem. Greet the learner, ask about a reservation, take their drink order, a starter and a main course, answer what comes with a dish, and handle the bill. Use u. Keep to A1 Dutch.', 'Goedenavond! Welkom. Heeft u gereserveerd?'),
    transfer: { title: 'Lunch, and the bill is wrong', who: 'a waiter in a lunchroom',
      sit: 'You are having lunch alone in a lunchroom in Leiden. You order a drink and a sandwich. Then you check the bill.',
      goals: ['Order a drink and something to eat', 'Ask what is in a dish', 'Say politely that the bill is wrong'],
      open: 'Hallo! Wat mag het zijn?',
      twist: 'Alstublieft, de rekening. Dat is dan samen tweeëndertig euro.',
      m1: 'Ik wil graag een cappuccino en een broodje. Wat zit er op het broodje gezond?',
      m2: 'Sorry, ik denk dat de rekening niet klopt. Ik heb alleen een cappuccino en een broodje gehad. Dat is toch geen tweeëndertig euro?' } });

  /* ---------- Unit 8 · Afspraken ---------- */
  unit({ id: 'u13', title: 'Afspraken', en: 'Appointments & the calendar', gram: ['klok', 'tijd'],
    goal: 'Make an appointment on the phone, understand days, dates and times, and plan your week.',
    culture: 'Dutch life runs on the agenda: friends plan coffee weeks ahead, and being on time matters. If you will be late, send a message. Many homes have a birthday calendar (verjaardagskalender), often hanging in the toilet!',
    dlg: D('kapper', 'Calling the hairdresser', ['Inge', 'Yusuf'], [
      [0, 'Kapsalon Knip, goedemiddag, met Inge.'],
      [1, 'Goedemiddag, met Yusuf Demir. Ik wil graag een afspraak maken om te knippen.'],
      [0, 'Prima. Wanneer komt het u uit?'],
      [1, 'Kan het donderdag?'],
      [0, 'Donderdag zitten we helemaal vol. Vrijdag om kwart over tien kan wel.'],
      [1, 'Dan moet ik werken. Heeft u ook iets aan het eind van de middag?'],
      [0, 'Vrijdag om half vijf?'],
      [1, 'Ja, dat is goed.'],
      [0, 'Dus vrijdag 14 juni om half vijf. Mag ik uw telefoonnummer?'],
      [1, 'Nul zes, twaalf, vierendertig, achtenvijftig, nul negen.'],
      [0, 'Dank u. U krijgt een dag van tevoren een sms\'je.'],
      [1, 'Fijn. Tot vrijdag!']],
      [['Why does Yusuf call?', 'To make an appointment for a haircut|To cancel an appointment|To ask the price', 0],
       ['Why can\'t he come on Thursday?', 'The salon is fully booked|The salon is closed|He has to work', 0],
       ['Why can\'t he come on Friday at 10:15?', 'He has to work|He is at the doctor\'s|It is too early', 0],
       ['When is the appointment?', 'Friday 14 June at 16:30|Friday 14 June at 15:30|Thursday 14 June at 16:30', 0],
       ['How will he be reminded?', 'A text message the day before|An email|A phone call', 0]]),
    text: T('agenda', 'Een drukke week', `Marieke heeft een drukke week. Op maandag werkt ze van negen tot vijf. 's Avonds heeft ze om half acht Nederlandse les. Op dinsdag moet ze om tien over negen bij de tandarts zijn. Daarna gaat ze naar haar werk.
Woensdag is haar vrije dag. Dan brengt ze haar zoon om half negen naar school en doet ze boodschappen. Om twaalf uur luncht ze met haar vriendin Ellen. Op donderdag en vrijdag werkt ze weer. Vrijdagavond gaat ze met collega's naar de kroeg.
Zaterdag 21 september is haar zus jarig. Het feest begint om drie uur. En zondag? Op zondag staat er niets in haar agenda. Dan slaapt ze lekker uit!`,
      { drukke: 'busy', 'van negen tot vijf': 'from nine to five', "'s avonds": 'in the evening', 'half acht': 'half past seven', les: 'lesson, class', moet: 'has to', 'tien over negen': 'ten past nine', tandarts: 'dentist', daarna: 'after that', vrije: 'free, day off', brengt: 'takes (someone)', 'half negen': 'half past eight', boodschappen: 'shopping, groceries', luncht: 'has lunch', vriendin: '(female) friend', weer: 'again', collega: 'colleague', "collega's": 'colleagues', kroeg: 'pub', jarig: 'having a birthday', feest: 'party', niets: 'nothing', agenda: 'diary, calendar', slaapt: 'sleeps', uit: '(sleep) in' },
      [['What does Marieke do on Monday evening?', 'Dutch class|The dentist|A party', 0],
       ['When is the dentist?', 'Tuesday at 9:10|Tuesday at 8:50|Wednesday at 9:10', 0],
       ['Who does she have lunch with on Wednesday?', 'Ellen|Her sister|Her colleagues', 0],
       ['What does she do on Sunday?', 'She sleeps in|She works|She goes to a party', 0]]),
    words: `
knippen|to cut (hair)|Ik wil graag een afspraak maken om te [knippen].|I'd like to make an appointment for a haircut.
uitkomen|to suit (a time)|Wanneer [komt] het u [uit]?|When suits you?
vol|full|Donderdag zitten we helemaal [vol].|On Thursday we're fully booked.
helemaal|completely|Donderdag zitten we [helemaal] vol.|On Thursday we're fully booked.
het eind|end|Heeft u ook iets aan het [eind] van de middag?|Do you have anything at the end of the afternoon?
het telefoonnummer|phone number|Mag ik uw [telefoonnummer]?|May I have your phone number?
van tevoren|in advance|U krijgt een dag [van tevoren] een sms'je.|You'll get a text a day in advance.
krijgen|to get, receive|U [krijgt] een dag van tevoren een sms'je.|You'll get a text a day in advance.
de les|lesson, class|'s Avonds heeft ze om half acht Nederlandse [les].|In the evening she has Dutch class at half past seven.
de tandarts|dentist|Op dinsdag moet ze om tien over negen bij de [tandarts] zijn.|On Tuesday she has to be at the dentist's at ten past nine.
vrij|free, off (work)|Woensdag is haar [vrije] dag.|Wednesday is her day off.
brengen|to take (someone somewhere)|Dan [brengt] ze haar zoon om half negen naar school en doet ze boodschappen.|Then she takes her son to school at half past eight and does the shopping.
boodschappen doen|to do the shopping|Dan brengt ze haar zoon om half negen naar school en [doet] ze [boodschappen].|Then she takes her son to school at half past eight and does the shopping.
de collega|colleague|Vrijdagavond gaat ze met [collega's] naar de kroeg.|On Friday evening she goes to the pub with colleagues.
de kroeg|pub|Vrijdagavond gaat ze met collega's naar de [kroeg].|On Friday evening she goes to the pub with colleagues.
jarig zijn|to have a birthday|Zaterdag 21 september [is] haar zus [jarig].|On Saturday 21 September it's her sister's birthday.
het feest|party|Het [feest] begint om drie uur.|The party starts at three o'clock.
de agenda|diary, calendar|Op zondag staat er niets in haar [agenda].|On Sunday there's nothing in her diary.
uitslapen|to sleep in|Dan [slaapt] ze lekker [uit]!|Then she has a nice lie-in!`,
    write: W('Moving an appointment', 'Je hebt dinsdag om 14.00 uur een afspraak bij de kapper, maar je kunt niet. Schrijf een berichtje: zeg sorry, geef een reden en vraag een nieuwe dag en tijd.', 'Goedemorgen,\nIk heb dinsdag om twee uur een afspraak om te knippen. Helaas kan ik dan niet, want ik moet werken. Kan het ook op donderdag, aan het eind van de middag? Of op zaterdag om tien uur?\nSorry en bedankt!\nGroeten, Alex Smith'),
    rp: R('kapper', 'Making an appointment', 'You are the assistant at a dental practice (tandartspraktijk). The learner calls to make an appointment. Offer days and times, one of which does not work, confirm the date and time, and ask for their name and phone number. Use u, A1 Dutch.', 'Tandartspraktijk De Witte Tand, goedemorgen. Waarmee kan ik u helpen?'),
    transfer: { title: 'Finding a time with a friend', who: 'a friend',
      sit: 'A friend wants to meet for coffee next week. You work Monday to Thursday until five. Find a day and time that works for both of you.',
      goals: ['Say which days and times you can', 'Use op + day and om + time', 'Agree on a date and repeat it to check'],
      open: 'Hoi! Zullen we volgende week koffie drinken? Wanneer kun jij?',
      twist: 'O nee, vrijdag kan ik toch niet. Dan moet ik naar de tandarts. Kan het ook een dag later?',
      m1: 'Leuk! Ik werk van maandag tot donderdag tot vijf uur. Kan het vrijdag om tien uur?',
      m2: 'Ja, zaterdag kan ook. Zaterdag om half drie in het café bij het station? Dus zaterdag 12 oktober om half drie.' } });

  /* ---------- Unit 9 · In de stad ---------- */
  unit({ id: 'u14', title: 'In de stad', en: 'Around town', gram: ['imp'],
    goal: 'Ask the way, understand directions and talk about the shops and places in your neighbourhood.',
    culture: 'Most post offices are now small service points in supermarkets or shops. Many neighbourhoods have a buurthuis (community centre) with free taalcafés, where volunteers help you practise Dutch.',
    dlg: D('apotheek', 'Asking the way', ['Amir', 'Mevrouw'], [
      [0, 'Pardon, mag ik u iets vragen? Ik zoek de apotheek.'],
      [1, 'De apotheek? Die is in de Kerkstraat. Dat is niet ver.'],
      [0, 'Hoe kom ik daar?'],
      [1, 'Ga hier rechtdoor tot het stoplicht. Daar gaat u linksaf.'],
      [0, 'Bij het stoplicht linksaf. En dan?'],
      [1, 'Dan neemt u de tweede straat rechts. Dat is de Kerkstraat. De apotheek is aan de linkerkant, tegenover de bakker.'],
      [0, 'Is het ver lopen?'],
      [1, 'Nee hoor, vijf minuten.'],
      [0, 'En weet u ook waar de bibliotheek is?'],
      [1, 'Ja, die is naast het gemeentehuis, op het plein. Maar de bibliotheek is nu dicht. Op maandag gaat hij pas om één uur open.'],
      [0, 'O, dan ga ik morgen. Hartelijk bedankt!'],
      [1, 'Graag gedaan. Succes!']],
      [['What is Amir looking for first?', 'The pharmacy|The station|The library', 0],
       ['Where does he turn left?', 'At the traffic lights|At the church|At the bakery', 0],
       ['Where is the pharmacy?', 'Opposite the bakery|Next to the bakery|Behind the church', 0],
       ['How far is it?', 'Five minutes on foot|Fifteen minutes|Half an hour', 0],
       ['Why doesn\'t he go to the library today?', 'It only opens at one on Mondays|It is too far|It is being renovated', 0]]),
    text: T('wijk', 'Mijn buurt', `Ik woon in de wijk Oost, vlak bij het centrum. Mijn buurt is niet mooi, maar wel heel handig. Op de hoek van mijn straat is een supermarkt. Daar is ook een servicepunt voor de post, dus ik kan daar pakketjes versturen. Naast de supermarkt zijn een bakker, een slager en een drogist.
Aan het eind van de straat is een groot park. Daar wandel ik elke ochtend met de hond. Achter het park ligt het station. Met de trein ben ik in twintig minuten in Amsterdam.
Er is ook een buurthuis. Daar kun je gratis koffie drinken, en op dinsdag is er een taalcafé. Ik ga daar elke week naartoe, want dan kan ik Nederlands praten met mensen uit de buurt.`,
      { wijk: 'district', 'vlak bij': 'very close to', centrum: 'centre', buurt: 'neighbourhood', handig: 'handy, convenient', hoek: 'corner', servicepunt: 'service point', post: 'post', pakketjes: 'parcels', versturen: 'send', slager: 'butcher', drogist: 'chemist\'s (drugstore)', eind: 'end', wandel: 'walk', ochtend: 'morning', hond: 'dog', achter: 'behind', ligt: 'is (lies)', buurthuis: 'community centre', gratis: 'free (of charge)', taalcafé: 'language café', naartoe: 'there (to it)', praten: 'talk' },
      [['What is on the corner of the street?', 'A supermarket|A park|The station', 0],
       ['Where can the writer send parcels?', 'At the supermarket|At the station|At the bakery', 0],
       ['What does the writer do in the park every morning?', 'Walk the dog|Go running|Drink coffee', 0],
       ['What is there on Tuesdays at the community centre?', 'A language café|A market|A concert', 0]]),
    words: `
pardon|excuse me|[Pardon], mag ik u iets vragen?|Excuse me, may I ask you something?
zoeken|to look for|Ik [zoek] de apotheek.|I'm looking for the pharmacy.
de apotheek|pharmacy|Ik zoek de [apotheek].|I'm looking for the pharmacy.
ver|far|Dat is niet [ver].|That's not far.
rechtdoor|straight on|Ga hier [rechtdoor] tot het stoplicht.|Go straight on here to the traffic lights.
het stoplicht|traffic lights|Ga hier rechtdoor tot het [stoplicht].|Go straight on here to the traffic lights.
linksaf|(turn) left|Daar gaat u [linksaf].|There you turn left.
rechts|(on the) right|Dan neemt u de tweede straat [rechts].|Then you take the second street on the right.
aan de linkerkant|on the left-hand side|De apotheek is [aan de linkerkant], tegenover de bakker.|The pharmacy is on the left, opposite the baker's.
tegenover|opposite|De apotheek is aan de linkerkant, [tegenover] de bakker.|The pharmacy is on the left, opposite the baker's.
de bibliotheek|library|En weet u ook waar de [bibliotheek] is?|And do you also know where the library is?
het plein|square|Ja, die is naast het gemeentehuis, op het [plein].|Yes, it's next to the town hall, on the square.
dicht|closed|Maar de bibliotheek is nu [dicht].|But the library is closed now.
graag gedaan|you're welcome|[Graag gedaan]. Succes!|You're welcome. Good luck!
de wijk|district|Ik woon in de [wijk] Oost, vlak bij het centrum.|I live in the Oost district, close to the centre.
de buurt|neighbourhood|Mijn [buurt] is niet mooi, maar wel heel handig.|My neighbourhood isn't pretty, but it's very handy.
de hoek|corner|Op de [hoek] van mijn straat is een supermarkt.|On the corner of my street there's a supermarket.
versturen|to send|Daar is ook een servicepunt voor de post, dus ik kan daar pakketjes [versturen].|There's also a postal service point, so I can send parcels there.
wandelen|to walk (for pleasure)|Daar [wandel] ik elke ochtend met de hond.|I walk the dog there every morning.
gratis|free (of charge)|Daar kun je [gratis] koffie drinken, en op dinsdag is er een taalcafé.|You can drink coffee there for free, and on Tuesdays there's a language café.
het buurthuis|community centre|Er is ook een [buurthuis].|There's also a community centre.`,
    write: W('Explaining the way', 'Een vriend komt met de trein naar jouw huis. Schrijf een berichtje: hoe loopt hij van het station naar jouw huis? Gebruik ga, neem, sla … af, links, rechts en rechtdoor.', 'Hoi Bram! Leuk dat je komt. Loop bij het station naar buiten en ga rechtdoor tot het stoplicht. Sla daar rechtsaf. Neem dan de eerste straat links. Dat is de Lindenlaan. Mijn huis is nummer 14, aan de rechterkant, tegenover de bakker. Het is tien minuten lopen. Tot straks!'),
    rp: R('buurt', 'Your new neighbourhood', 'You are a friendly neighbour. The learner just moved in and asks about the neighbourhood: where the supermarket, pharmacy, park and library are. Give simple directions with the imperative (ga, neem, loop) and links, rechts, rechtdoor. A1 Dutch.', 'Hallo! Jij bent nieuw hier, hè? Kan ik je ergens mee helpen?'),
    transfer: { title: 'Helping a lost tourist', who: 'an older tourist',
      sit: 'You are standing in front of the station in your town. An older tourist asks you the way to the market square. The way: straight on, the second street left, then the market is on the right, next to the church.',
      goals: ['Give directions with the imperative (ga, neem, loop)', 'Use links, rechts, rechtdoor, naast and tegenover', 'Say how far it is'],
      open: 'Pardon, kunt u mij helpen? Hoe kom ik bij de Grote Markt?',
      twist: 'Dank u wel! O, en is er hier ook een toilet in de buurt?',
      m1: 'Ja hoor. Loop hier rechtdoor. Neem de tweede straat links. Dan ziet u de markt aan de rechterkant, naast de kerk. Het is ongeveer tien minuten lopen.',
      m2: 'Ja, in het station is een toilet. Of in het café op de markt.' } });

  /* ---------- Unit 10 · Kleding en weer ---------- */
  unit({ id: 'u15', title: 'Kleding en weer', en: 'Clothes & weather', gram: ['adje'],
    goal: 'Buy clothes (size, colour, trying on, price) and talk about the weather and the seasons.',
    culture: '"Lekker weertje, hè?" is the classic small-talk opener. When you walk into a small shop, say hallo or goedemiddag: staff notice. Young shop staff often say je to customers.',
    dlg: D('jas', 'Buying a coat', ['Verkoper', 'Sophie'], [
      [0, 'Hallo, kan ik je helpen?'],
      [1, 'Ja, ik zoek een warme jas voor de winter.'],
      [0, 'Welke maat heb je?'],
      [1, 'Meestal maat achtendertig.'],
      [0, 'Kijk, deze zwarte jas is heel warm. En hij is waterdicht.'],
      [1, 'Mooi. Heeft u hem ook in het blauw?'],
      [0, 'Even kijken… Ja, hier is een blauwe in maat achtendertig. Wil je hem passen?'],
      [1, 'Graag. Waar is de paskamer?'],
      [0, 'Daar achterin, naast de spiegel.'],
      [1, 'Hij zit lekker, maar de mouwen zijn een beetje lang.'],
      [0, 'Dan kun je maat zesendertig proberen.'],
      [1, 'Ja, deze is perfect. Hoeveel kost hij?'],
      [0, 'Hij kost honderdtwintig euro, maar deze week is er twintig procent korting.'],
      [1, 'Super, dan neem ik hem!']],
      [['What is Sophie looking for?', 'A warm winter coat|A raincoat|A dress', 0],
       ['Which colour does she want?', 'Blue|Black|Green', 0],
       ['What is wrong with the first coat she tries?', 'The sleeves are a bit long|It is too small|It is too expensive', 0],
       ['Which size does she take?', '36|38|40', 0],
       ['How much discount is there this week?', '20%|10%|€20', 0]]),
    text: T('weer', 'Het Nederlandse weer', `Nederlanders praten graag over het weer, want het weer verandert vaak. In de ochtend schijnt de zon, en een uur later regent het. Daarom zeggen ze: "Er bestaat geen slecht weer, alleen slechte kleding."
De winter is koud en nat, maar het sneeuwt niet vaak. Je hebt een warme jas, een sjaal en handschoenen nodig. In de lente wordt het warmer en zijn er overal bloemen. De zomer is meestal niet heel heet: twintig tot vijfentwintig graden. Dan zitten mensen graag buiten op een terras. In de herfst waait het hard en valt er veel regen.
Kijk elke ochtend even naar de weersverwachting, of gebruik een app met een buienradar. Dan weet je precies wanneer de regen komt. En neem altijd een regenjas mee!`,
      { praten: 'talk', weer: 'weather', verandert: 'changes', vaak: 'often', schijnt: 'shines', zon: 'sun', regent: 'rains', daarom: 'that\'s why', bestaat: 'exists', slecht: 'bad', slechte: 'bad', kleding: 'clothes', koud: 'cold', nat: 'wet', sneeuwt: 'snows', sjaal: 'scarf', handschoenen: 'gloves', nodig: 'needed', lente: 'spring', warmer: 'warmer', overal: 'everywhere', bloemen: 'flowers', heet: 'hot', graden: 'degrees', buiten: 'outside', terras: 'café terrace', herfst: 'autumn', waait: 'blows (wind)', hard: 'hard, strongly', regen: 'rain', weersverwachting: 'weather forecast', buienradar: 'rain radar', precies: 'exactly', regenjas: 'raincoat' },
      [['Why do Dutch people talk about the weather so much?', 'It changes often|It is always sunny|It is on TV every hour', 0],
       ['What do you need in winter?', 'A warm coat, a scarf and gloves|Only an umbrella|Nothing special', 0],
       ['What is a typical summer temperature?', '20–25 degrees|30–35 degrees|10–15 degrees', 0],
       ['What does a rain radar app tell you?', 'Exactly when the rain comes|What to wear|Where the shops are', 0]]),
    words: `
de jas|coat|Ja, ik zoek een warme [jas] voor de winter.|Yes, I'm looking for a warm winter coat.
warm|warm|Ja, ik zoek een [warme] jas voor de winter.|Yes, I'm looking for a warm winter coat.
de maat|size|Welke [maat] heb je?|What size are you?
zwart|black|Kijk, deze [zwarte] jas is heel warm.|Look, this black coat is very warm.
waterdicht|waterproof|En hij is [waterdicht].|And it's waterproof.
blauw|blue|Heeft u hem ook in het [blauw]?|Do you also have it in blue?
passen|to try on; to fit|Wil je hem [passen]?|Would you like to try it on?
de paskamer|fitting room|Waar is de [paskamer]?|Where's the fitting room?
de mouw|sleeve|Hij zit lekker, maar de [mouwen] zijn een beetje lang.|It's comfortable, but the sleeves are a bit long.
proberen|to try|Dan kun je maat zesendertig [proberen].|Then you can try size thirty-six.
de korting|discount|Hij kost honderdtwintig euro, maar deze week is er twintig procent [korting].|It costs a hundred and twenty euros, but this week there's twenty percent off.
het weer|weather|Nederlanders praten graag over het [weer], want het weer verandert vaak.|Dutch people like talking about the weather, because it changes often.
veranderen|to change|Nederlanders praten graag over het weer, want het weer [verandert] vaak.|Dutch people like talking about the weather, because it changes often.
schijnen|to shine|In de ochtend [schijnt] de zon, en een uur later regent het.|In the morning the sun shines, and an hour later it rains.
regenen|to rain|In de ochtend schijnt de zon, en een uur later [regent] het.|In the morning the sun shines, and an hour later it rains.
nat|wet|De winter is koud en [nat], maar het sneeuwt niet vaak.|Winter is cold and wet, but it doesn't snow often.
sneeuwen|to snow|De winter is koud en nat, maar het [sneeuwt] niet vaak.|Winter is cold and wet, but it doesn't snow often.
nodig hebben|to need|Je [hebt] een warme jas, een sjaal en handschoenen [nodig].|You need a warm coat, a scarf and gloves.
de graad|degree|De zomer is meestal niet heel heet: twintig tot vijfentwintig [graden].|Summer usually isn't very hot: twenty to twenty-five degrees.
buiten|outside|Dan zitten mensen graag [buiten] op een terras.|Then people like to sit outside on a terrace.
waaien|to blow (wind)|In de herfst [waait] het hard en valt er veel regen.|In autumn the wind blows hard and there's a lot of rain.
de weersverwachting|weather forecast|Kijk elke ochtend even naar de [weersverwachting], of gebruik een app met een buienradar.|Have a quick look at the weather forecast every morning, or use an app with a rain radar.`,
    write: W('What to wear', 'Een vriend komt in november naar Nederland. Schrijf een berichtje: hoe is het weer in november, en welke kleding moet hij meenemen?', 'Hoi Sam! Leuk dat je in november komt. Het weer is dan vaak koud en nat. Het is ongeveer tien graden en het waait vaak hard. Neem dus een warme jas mee, en een sjaal en handschoenen. Een regenjas is ook handig. Een paraplu niet: die waait kapot! Tot snel!'),
    rp: R('winkel', 'Buying clothes', 'You are a shop assistant in a clothes shop. The learner wants to buy something. Ask what they are looking for, their size and colour, offer the fitting room, and give the price (maybe with a discount). Say je. A1 Dutch.', 'Hallo! Kan ik je ergens mee helpen?'),
    transfer: { title: 'Taking something back to the shop', who: 'a shop assistant',
      sit: 'Last week you bought a jumper (trui) for €40. At home it is too small. You go back to the shop with the receipt (de bon).',
      goals: ['Say what the problem is', 'Ask for another size', 'React to the shop\'s answer'],
      open: 'Goedemiddag! Kan ik je helpen?',
      twist: 'Helaas, deze trui hebben we niet meer in een grotere maat. Wil je een andere kleur, of wil je je geld terug?',
      m1: 'Ja, graag. Ik heb vorige week deze trui gekocht, maar hij is te klein. Heeft u hem ook in maat L? Hier is de bon.',
      m2: 'Dan wil ik graag mijn geld terug, alstublieft.' } });

  /* ---------- Unit 11 · Vrije tijd ---------- */
  unit({ id: 'u16', title: 'Hobby\'s', en: 'Hobbies & free time', gram: ['graag'],
    goal: 'Say what you like doing and how often, ask others about their hobbies, and join a club.',
    culture: 'Dutch sports clubs run on volunteers: parents drive children to matches, wash the team shirts and work behind the club bar. Offering to help is a fast way into Dutch social life.',
    dlg: D('hobby', 'What do you do in your free time?', ['Eva', 'Tariq'], [
      [0, 'Wat doe jij eigenlijk in je vrije tijd, Tariq?'],
      [1, 'Ik sport veel. Ik voetbal twee keer per week bij een club.'],
      [0, 'Leuk! Speel je ook wedstrijden?'],
      [1, 'Ja, elke zaterdag. En jij? Wat doe jij graag?'],
      [0, 'Ik hou van muziek. Ik speel gitaar en ik zing in een koor.'],
      [1, 'O, wat leuk! Hoe vaak oefen je?'],
      [0, 'Elke donderdagavond. In december geven we een concert. Kom je ook?'],
      [1, 'Ja, graag! Ik vind klassieke muziek mooi, maar ik ga liever naar een popconcert.'],
      [0, 'Wij zingen ook popmuziek! Lees je ook graag?'],
      [1, 'Niet zo graag. Ik kijk liever series.'],
      [0, 'Ik ook! Welke serie kijk je nu?'],
      [1, 'Een Nederlandse serie, met Nederlandse ondertiteling. Zo leer ik ook nieuwe woorden.']],
      [['How often does Tariq play football?', 'Twice a week|Every day|Once a month', 0],
       ['When does he play matches?', 'On Saturdays|On Sundays|On Thursdays', 0],
       ['What does Eva do?', 'She plays guitar and sings in a choir|She plays the piano|She dances', 0],
       ['When does the choir practise?', 'On Thursday evenings|On Monday evenings|On Saturdays', 0],
       ['How does Tariq learn new words?', 'Dutch series with Dutch subtitles|Reading books|Singing songs', 0]]),
    text: T('club', 'Lid worden van een club', `In Nederland zijn er veel verenigingen: voor voetbal, hockey, tennis en zwemmen, maar ook voor muziek, toneel of schaken. Ongeveer een kwart van de Nederlanders is lid van een sportvereniging.
Als je lid wordt, betaal je contributie. Dat is een bedrag per jaar of per maand. Bij veel clubs mag je eerst een paar keer gratis meedoen. Dat heet een proeftraining.
Een vereniging is meer dan sport. Na de training of de wedstrijd drinken de leden samen iets in de kantine. Leden helpen ook als vrijwilliger, bijvoorbeeld achter de bar of als trainer van de kinderen. Voor nieuwkomers is een club heel goed: je leert nieuwe mensen kennen en je praat veel Nederlands.`,
      { verenigingen: 'clubs, associations', vereniging: 'club, association', zwemmen: 'swimming', toneel: 'theatre, drama', schaken: 'chess', ongeveer: 'about', kwart: 'quarter', lid: 'member', sportvereniging: 'sports club', 'als': 'if, when', wordt: 'become', contributie: 'membership fee', bedrag: 'amount', mag: 'may, are allowed to', gratis: 'free (of charge)', meedoen: 'take part', heet: 'is called', proeftraining: 'trial session', training: 'training session', wedstrijd: 'match', leden: 'members', kantine: 'club bar, canteen', vrijwilliger: 'volunteer', bijvoorbeeld: 'for example', nieuwkomers: 'newcomers', 'leert … kennen': 'get to know' },
      [['How many Dutch people are members of a sports club?', 'About a quarter|Almost all|One in ten', 0],
       ['What is contributie?', 'A membership fee|A match|A prize', 0],
       ['What can you often do first?', 'Take part a few times for free|Watch a match|Buy a shirt', 0],
       ['Where do members have a drink after training?', 'In the club bar (kantine)|At home|In town', 0]]),
    words: `
eigenlijk|actually, by the way|Wat doe jij [eigenlijk] in je vrije tijd, Tariq?|What do you actually do in your free time, Tariq?
de vrije tijd|free time|Wat doe jij eigenlijk in je [vrije tijd], Tariq?|What do you actually do in your free time, Tariq?
sporten|to do sport|Ik [sport] veel.|I do a lot of sport.
voetballen|to play football|Ik [voetbal] twee keer per week bij een club.|I play football twice a week at a club.
twee keer per week|twice a week|Ik voetbal [twee keer per week] bij een club.|I play football twice a week at a club.
de wedstrijd|match|Speel je ook [wedstrijden]?|Do you play matches too?
zingen|to sing|Ik speel gitaar en ik [zing] in een koor.|I play the guitar and I sing in a choir.
het koor|choir|Ik speel gitaar en ik zing in een [koor].|I play the guitar and I sing in a choir.
oefenen|to practise|Hoe vaak [oefen] je?|How often do you practise?
het concert|concert|In december geven we een [concert].|In December we're giving a concert.
liever|rather|Ik vind klassieke muziek mooi, maar ik ga [liever] naar een popconcert.|I like classical music, but I'd rather go to a pop concert.
de ondertiteling|subtitles|Een Nederlandse serie, met Nederlandse [ondertiteling].|A Dutch series, with Dutch subtitles.
de vereniging|club, association|In Nederland zijn er veel [verenigingen]: voor voetbal, hockey, tennis en zwemmen, maar ook voor muziek, toneel of schaken.|In the Netherlands there are lots of clubs: for football, hockey, tennis and swimming, but also for music, drama or chess.
bijna|almost|[Bijna] de helft van de Nederlanders is lid van een sportvereniging.|Almost half of the Dutch are members of a sports club.
het lid|member|Ongeveer een kwart van de Nederlanders is [lid] van een sportvereniging.|About a quarter of Dutch people are members of a sports club.
het lid|member|Bijna de helft van de Nederlanders is [lid] van een sportvereniging.|Almost half of the Dutch are members of a sports club.
de contributie|membership fee|Als je lid wordt, betaal je [contributie].|When you become a member, you pay a membership fee.
meedoen|to take part, join in|Bij veel clubs mag je eerst een paar keer gratis [meedoen].|At many clubs you can first join in a few times for free.
de kantine|club bar, canteen|Na de training of de wedstrijd drinken de leden samen iets in de [kantine].|After training or the match, the members have a drink together in the club bar.
de vrijwilliger|volunteer|Leden helpen ook als [vrijwilliger], bijvoorbeeld achter de bar of als trainer van de kinderen.|Members also help as volunteers, for example behind the bar or as a coach for the children.
leren kennen|to get to know|Voor nieuwkomers is een club heel goed: je [leert] nieuwe mensen [kennen] en je praat veel Nederlands.|For newcomers a club is great: you get to know new people and you speak a lot of Dutch.`,
    write: W('Joining a club', 'Je wilt lid worden van een sportclub of een koor. Schrijf een korte e-mail: stel je voor, zeg wat je graag doet en hoe vaak, en vraag of je eerst gratis mag meedoen.', 'Beste meneer, mevrouw,\nIk heet Alex en ik woon sinds kort in Leiden. Ik zing heel graag. In mijn land zong ik ook in een koor. Ik wil graag lid worden van uw koor. Mag ik eerst een keer gratis meedoen? Ik kan op dinsdag- en donderdagavond.\nMet vriendelijke groet,\nAlex Smith'),
    rp: R('hobby', 'Talking about hobbies', 'You are a colleague of the learner at lunch. Talk about free time: ask what they like doing and how often, share your own hobbies (you swim and play in a band), and maybe suggest doing something together. Use graag, liever, leuk. A1 Dutch.', 'Zeg, wat doe jij eigenlijk graag in je vrije tijd?'),
    transfer: { title: 'Signing up at a sports club', who: 'a volunteer at the club',
      sit: 'You go to a local tennis club to ask about joining. You have only played a few times before.',
      goals: ['Say which sport you want to do and how often', 'Ask about the price (contributie) and a trial session', 'Say when you are free'],
      open: 'Hoi! Welkom bij de club. Wat kan ik voor je doen?',
      twist: 'Op dinsdag zit de beginnersgroep helaas vol. We hebben nog wel plek op zaterdagochtend. Is dat iets voor jou?',
      m1: 'Hoi! Ik wil graag tennissen. Ik heb nog niet vaak gespeeld. Hoeveel is de contributie per jaar? En mag ik eerst een proefles doen?',
      m2: 'Zaterdagochtend? Ja, dat is prima. Hoe laat begint de les?' } });

  /* ---------- Unit 12 · Werk en studie ---------- */
  unit({ id: 'u17', title: 'Werk en studie', en: 'Work & study', gram: ['tmp'],
    goal: 'Say what you do for work or study, your hours and days, and what you find easy or difficult.',
    culture: 'Part-time work is very common in the Netherlands, for men and women. For newcomers, volunteer work or an internship (stage) is a common first step to Dutch work experience.',
    dlg: D('baan', 'What do you do?', ['Peter', 'Ling'], [
      [0, 'Wat doe jij voor werk, Ling?'],
      [1, 'Ik werk als kok in een restaurant in het centrum.'],
      [0, 'O, leuk! Werk je fulltime?'],
      [1, 'Nee, parttime. Ik werk vier dagen per week, van twee uur \'s middags tot tien uur \'s avonds.'],
      [0, 'Dat zijn lange dagen. Vind je het leuk?'],
      [1, 'Ja, heel leuk. Mijn collega\'s zijn aardig en ik leer veel. En jij?'],
      [0, 'Ik ben leraar op een middelbare school. Ik geef les in aardrijkskunde.'],
      [1, 'Werk je daar al lang?'],
      [0, 'Al vijftien jaar. Maar volgend jaar ga ik iets anders doen.'],
      [1, 'Wat dan?'],
      [0, 'Ik ga een opleiding tot fietsenmaker doen. Ik werk graag met mijn handen.'],
      [1, 'Wat goed! Ik wil later een eigen restaurant beginnen.'],
      [0, 'Dan kom ik zeker bij je eten!']],
      [['What is Ling\'s job?', 'Cook|Waitress|Teacher', 0],
       ['How many days a week does she work?', 'Four|Five|Three', 0],
       ['What is Peter\'s job now?', 'Secondary school teacher|Bike mechanic|Cook', 0],
       ['How long has Peter worked there?', '15 years|5 years|50 years', 0],
       ['What does Ling want to do later?', 'Start her own restaurant|Become a teacher|Repair bikes', 0]]),
    text: T('taalschool', 'Op de taalschool', `Karim komt uit Syrië en woont nu twee jaar in Nederland. Elke dinsdag en donderdag gaat hij naar de taalschool. De les begint om negen uur en duurt drie uur. In zijn groep zitten twaalf cursisten uit tien verschillende landen. De docent heet Margriet. Ze praat alleen Nederlands in de les, ook als het moeilijk is.
Karim vindt luisteren het moeilijkst. "Nederlanders praten zo snel!", zegt hij. Daarom luistert hij elke dag naar de radio en kijkt hij het Jeugdjournaal. Thuis maakt hij ook huiswerk: woorden leren en korte teksten schrijven.
In Syrië was Karim elektricien. Hier wil hij ook graag weer als elektricien werken. Na de zomer doet hij examen. Daarna wil hij een stage zoeken bij een bedrijf.`,
      { taalschool: 'language school', duurt: 'lasts', groep: 'group, class', cursisten: 'students (on a course)', verschillende: 'different', landen: 'countries', docent: 'teacher', alleen: 'only', 'ook als': 'even if', moeilijk: 'difficult', luisteren: 'listening', moeilijkst: 'most difficult', snel: 'fast', zegt: 'says', daarom: 'that\'s why', luistert: 'listens', jeugdjournaal: 'children\'s news programme', thuis: 'at home', huiswerk: 'homework', korte: 'short', teksten: 'texts', was: 'was', elektricien: 'electrician', weer: 'again', examen: 'exam', stage: 'internship, work placement', bedrijf: 'company' },
      [['How often does Karim go to the language school?', 'Twice a week|Every day|Once a week', 0],
       ['How long is a lesson?', 'Three hours|One hour|Two hours', 0],
       ['What does Karim find most difficult?', 'Listening|Writing|Grammar', 0],
       ['What job does he want in the Netherlands?', 'Electrician|Teacher|Cook', 0]]),
    words: `
het werk|work, job|Wat doe jij voor [werk], Ling?|What do you do for work, Ling?
werken als|to work as|Ik [werk als] kok in een restaurant in het centrum.|I work as a cook in a restaurant in the centre.
de kok|cook, chef|Ik werk als [kok] in een restaurant in het centrum.|I work as a cook in a restaurant in the centre.
parttime|part-time|Nee, [parttime].|No, part-time.
aardig|nice, kind|Mijn collega's zijn [aardig] en ik leer veel.|My colleagues are nice and I learn a lot.
de leraar|teacher|Ik ben [leraar] op een middelbare school.|I'm a teacher at a secondary school.
de middelbare school|secondary school|Ik ben leraar op een [middelbare school].|I'm a teacher at a secondary school.
lesgeven|to teach|Ik [geef] [les] in aardrijkskunde.|I teach geography.
volgend jaar|next year|Maar [volgend jaar] ga ik iets anders doen.|But next year I'm going to do something else.
de opleiding|training, course (of study)|Ik ga een [opleiding] tot fietsenmaker doen.|I'm going to train as a bike mechanic.
eigen|own|Ik wil later een [eigen] restaurant beginnen.|Later I want to start my own restaurant.
beginnen|to start|Ik wil later een eigen restaurant [beginnen].|Later I want to start my own restaurant.
de taalschool|language school|Elke dinsdag en donderdag gaat hij naar de [taalschool].|Every Tuesday and Thursday he goes to the language school.
duren|to last|De les begint om negen uur en [duurt] drie uur.|The class starts at nine and lasts three hours.
de cursist|student (on a course)|In zijn groep zitten twaalf [cursisten] uit tien verschillende landen.|There are twelve students from ten different countries in his group.
verschillend|different|In zijn groep zitten twaalf cursisten uit tien [verschillende] landen.|There are twelve students from ten different countries in his group.
de docent|teacher (at a course)|De [docent] heet Margriet.|The teacher is called Margriet.
moeilijk|difficult|Ze praat alleen Nederlands in de les, ook als het [moeilijk] is.|She only speaks Dutch in class, even when it's difficult.
snel|fast|"Nederlanders praten zo [snel]!", zegt hij.|"Dutch people talk so fast!", he says.
het huiswerk|homework|Thuis maakt hij ook [huiswerk]: woorden leren en korte teksten schrijven.|At home he also does homework: learning words and writing short texts.
het examen|exam|Na de zomer doet hij [examen].|After the summer he takes an exam.
de stage|internship, work placement|Daarna wil hij een [stage] zoeken bij een bedrijf.|After that he wants to look for an internship at a company.`,
    write: W('Your work or study', 'Schrijf 6 zinnen over je werk of studie: wat doe je, waar, hoeveel dagen per week, en wat vind je leuk of moeilijk?', 'Ik werk als verkoper in een fietsenwinkel in Utrecht. Ik werk vier dagen per week, van maandag tot donderdag. Ik fiets elke dag met mijn collega naar de winkel. Mijn werk is leuk, want ik praat veel met klanten. Nederlands praten is soms moeilijk, maar ik leer veel. Op vrijdag ga ik naar de taalschool.'),
    rp: R('baan', 'Small talk about work', 'You are Peter, a guest at a birthday party. Make small talk with the learner about work or study: what they do, where, how many days, whether they like it. Share about your own job (you are a teacher). A1 Dutch, simple word order.', 'Hoi! Ik ben Peter, een collega van Anna. En wat doe jij voor werk?'),
    transfer: { title: 'First day as a volunteer', who: 'the coordinator at the food bank',
      sit: 'It is your first day as a volunteer at the local food bank (voedselbank). The coordinator asks you some questions.',
      goals: ['Say what work you did before and what you are doing now', 'Say which days and hours you are free', 'Ask what your task is today'],
      open: 'Welkom! Fijn dat je komt helpen. Vertel eens, wat voor werk heb je vroeger gedaan?',
      twist: 'Prima. Kun je ook op zaterdag? Dan is het hier het drukst.',
      m1: 'In mijn land was ik kok. Nu leer ik Nederlands op de taalschool. Ik kan op maandag en woensdag helpen, van negen tot één. Wat moet ik vandaag doen?',
      m2: 'Op zaterdag kan ik helaas niet, want dan werk ik. Maar op vrijdagmiddag kan ik wel.' } });

  /* ---------- Unit 13 · Bij de gemeente ---------- */
  unit({ id: 'u18', title: 'Bij de gemeente', en: 'Official matters', gram: ['formeel'],
    goal: 'Give your personal details at a desk or on the phone, spell them, fill in a form and understand an official letter.',
    culture: 'Soon after moving you must register at your gemeente (municipality). Your BSN (burgerservicenummer) is needed for work, the doctor, the bank and taxes. Official letters and desks always use u.',
    dlg: D('gemeente', 'At the town hall', ['Medewerker', 'Elena'], [
      [0, 'Goedemorgen. Heeft u een afspraak?'],
      [1, 'Goedemorgen. Ja, om tien uur. Ik wil me inschrijven op mijn nieuwe adres.'],
      [0, 'Mag ik uw paspoort of identiteitskaart?'],
      [1, 'Alstublieft.'],
      [0, 'Dank u. U bent Elena Popescu, geboren op 12 april 1994 in Roemenië?'],
      [1, 'Ja, dat klopt.'],
      [0, 'Wat is uw nieuwe adres?'],
      [1, 'Lindenlaan 27, in Oosterveld. De postcode is 8022 AB.'],
      [0, 'Kunt u de postcode nog een keer zeggen? Langzaam, graag.'],
      [1, 'Acht, nul, twee, twee, A, B.'],
      [0, 'Woont u daar alleen?'],
      [1, 'Nee, met mijn man. Hij komt volgende week naar Nederland.'],
      [0, 'Dan moet hij zelf ook een afspraak maken. Hier is een formulier. Wilt u dat invullen en hier onderaan tekenen?'],
      [1, 'Natuurlijk. Wanneer krijg ik mijn BSN?'],
      [0, 'U krijgt over een week een brief met uw burgerservicenummer.']],
      [['Why is Elena at the town hall?', 'To register at her new address|To get a passport|To get married', 0],
       ['Where was she born?', 'Romania|Poland|Spain', 0],
       ['What does the clerk ask her to repeat?', 'The postcode|Her name|Her date of birth', 0],
       ['What must her husband do?', 'Make his own appointment|Nothing|Call the town hall', 0],
       ['How will she get her BSN?', 'By letter, in a week|By email, today|She can take it with her now', 0]]),
    text: T('brief', 'Een brief van de gemeente', `Gemeente Oosterveld
Mevrouw E. Popescu, Lindenlaan 27, 8022 AB Oosterveld
Oosterveld, 3 mei
Onderwerp: uw afspraak
Geachte mevrouw Popescu,
U heeft een afspraak bij de gemeente op dinsdag 13 mei om 10.40 uur. Het adres is: Stadskantoor, Marktplein 2. Kom met de bus of de fiets, want parkeren is duur. Neem deze documenten mee: uw paspoort of identiteitskaart, uw huurcontract en deze brief.
Bent u te laat? Dan kunnen wij u misschien niet helpen. Kunt u niet komen? Bel dan uiterlijk één dag van tevoren. U kunt de afspraak ook verzetten op de website van de gemeente.
Met vriendelijke groet,
Afdeling Burgerzaken`,
      { gemeente: 'municipality', mevrouw: 'Mrs, Ms', onderwerp: 'subject', geachte: 'dear (formal)', afspraak: 'appointment', stadskantoor: 'municipal office', parkeren: 'parking', duur: 'expensive', documenten: 'documents', paspoort: 'passport', identiteitskaart: 'ID card', huurcontract: 'rental contract', brief: 'letter', 'te laat': 'late', misschien: 'maybe', uiterlijk: 'at the latest', 'van tevoren': 'in advance', verzetten: 'reschedule', website: 'website', 'met vriendelijke groet': 'kind regards', afdeling: 'department', burgerzaken: 'civil affairs' },
      [['When is the appointment?', 'Tuesday 13 May at 10:40|Tuesday 3 May at 10:40|Thursday 13 May at 10:14', 0],
       ['How should you travel there?', 'By bus or bike|By car|By taxi', 0],
       ['What must you bring?', 'Passport or ID, rental contract and the letter|Only the letter|Passport photos', 0],
       ['What should you do if you can\'t come?', 'Call at least a day before|Just stay away|Send an email afterwards', 0]]),
    words: `
inschrijven|to register|Ik wil me [inschrijven] op mijn nieuwe adres.|I'd like to register at my new address.
het adres|address|Ik wil me inschrijven op mijn nieuwe [adres].|I'd like to register at my new address.
het paspoort|passport|Mag ik uw [paspoort] of identiteitskaart?|May I have your passport or ID card?
de identiteitskaart|ID card|Mag ik uw paspoort of [identiteitskaart]?|May I have your passport or ID card?
geboren|born|U bent Elena Popescu, [geboren] op 12 april 1994 in Roemenië?|You are Elena Popescu, born on 12 April 1994 in Romania?
dat klopt|that's right|Ja, [dat klopt].|Yes, that's right.
de postcode|postcode|De [postcode] is 8022 AB.|The postcode is 8022 AB.
langzaam|slowly|Kunt u de postcode nog een keer zeggen? [Langzaam], graag.|Could you say the postcode again? Slowly, please.
het formulier|form|Hier is een [formulier].|Here's a form.
invullen|to fill in|Wilt u dat [invullen] en hier onderaan tekenen?|Would you fill it in and sign here at the bottom?
tekenen|to sign|Wilt u dat invullen en hier onderaan [tekenen]?|Would you fill it in and sign here at the bottom?
de brief|letter|U krijgt over een week een [brief] met uw burgerservicenummer.|In a week you'll get a letter with your citizen service number.
het burgerservicenummer|citizen service number (BSN)|U krijgt over een week een brief met uw [burgerservicenummer].|In a week you'll get a letter with your citizen service number.
de gemeente|municipality|U heeft een afspraak bij de [gemeente] op dinsdag 13 mei om 10.40 uur.|You have an appointment at the municipality on Tuesday 13 May at 10:40.
geachte|dear (formal letter)|[Geachte] mevrouw Popescu,|Dear Mrs Popescu,
parkeren|to park|Kom met de bus of de fiets, want [parkeren] is duur.|Come by bus or bike, because parking is expensive.
het huurcontract|rental contract|Neem deze documenten mee: uw paspoort of identiteitskaart, uw [huurcontract] en deze brief.|Bring these documents: your passport or ID card, your rental contract and this letter.
te laat|late|Bent u [te laat]?|Are you late?
uiterlijk|at the latest|Bel dan [uiterlijk] één dag van tevoren.|Then call one day in advance at the latest.
verzetten|to reschedule|U kunt de afspraak ook [verzetten] op de website van de gemeente.|You can also reschedule the appointment on the municipality's website.
met vriendelijke groet|kind regards|[Met vriendelijke groet],|Kind regards,`,
    write: W('A formal email', 'Je kunt niet naar je afspraak bij de gemeente. Schrijf een korte formele e-mail: zeg sorry, geef de reden en vraag een nieuwe afspraak. Gebruik u, Geachte… en Met vriendelijke groet.', 'Geachte heer, mevrouw,\nIk heb op dinsdag 13 mei om 10.40 uur een afspraak bij de gemeente. Helaas kan ik dan niet komen, want mijn zoon is ziek. Kan ik een nieuwe afspraak maken? Ik kan in de week van 19 mei elke ochtend.\nMet vriendelijke groet,\nElena Popescu\nTelefoon: 06 12 34 56 78'),
    rp: R('balie', 'At the municipality desk', 'You are a clerk at the municipality (gemeente) desk. The learner wants to register. Ask for their name (and how to spell it), date of birth, address and postcode, and who they live with. Ask them to fill in a form. Use u, be polite and clear. A1 Dutch.', 'Goedemorgen. Waarmee kan ik u helpen?'),
    transfer: { title: 'Registering with a GP by phone', who: 'the assistant at a GP practice',
      sit: 'You have just moved. You call a GP practice (huisartsenpraktijk) to register as a new patient. The assistant asks for your details.',
      goals: ['Give your name, date of birth and address', 'Spell your name and postcode', 'Ask the other person to repeat or speak slowly'],
      open: 'Huisartsenpraktijk Het Hof, goedemorgen, u spreekt met Ingrid.',
      twist: 'Sorry, de verbinding is slecht. Wat is uw postcode? Kunt u die spellen?',
      m1: 'Goedemorgen, u spreekt met Ana Silva. Ik woon sinds kort in Oosterveld en ik wil me graag inschrijven bij uw praktijk. Ik ben geboren op 4 maart 1990. Mijn adres is Molenstraat 12.',
      m2: 'Natuurlijk. Mijn postcode is 1234 AB. Eén, twee, drie, vier, A, B. Zal ik het nog een keer zeggen?' } });

  /* ---------- Unit 14 · Ziek ---------- */
  unit({ id: 'u19', title: 'Ik ben ziek', en: 'Feeling ill', gram: ['refl1'],
    goal: 'Call in sick, say what is wrong, and know where to go: drogist, huisarts or apotheek.',
    culture: 'You call in sick (ziekmelden) by phone to your manager, usually before nine. Don\'t expect antibiotics for a cold: Dutch GPs usually advise rest and paracetamol.',
    dlg: D('ziek', 'Calling in sick', ['Marieke', 'Joost'], [
      [0, 'Goedemorgen, met Marieke.'],
      [1, 'Hoi Marieke, met Joost. Ik voel me niet lekker. Ik kan vandaag niet komen werken.'],
      [0, 'O, wat vervelend. Wat heb je?'],
      [1, 'Ik heb hoofdpijn en koorts. Ik heb vannacht bijna niet geslapen.'],
      [0, 'Ga lekker in bed liggen en drink veel water.'],
      [1, 'Ja, dat doe ik. Ik heb ook een beetje buikpijn.'],
      [0, 'Moet je naar de dokter?'],
      [1, 'Ik denk het niet. Als het morgen niet beter is, bel ik de huisarts.'],
      [0, 'Goed. Heb je vandaag afspraken?'],
      [1, 'Ja, om twee uur met een klant. Kan Sander dat overnemen?'],
      [0, 'Ik vraag het hem. Maak je geen zorgen. Beterschap!'],
      [1, 'Dank je. Ik laat morgen weten hoe het gaat.']],
      [['Why does Joost call Marieke?', 'He is ill|He is late|He is on holiday', 0],
       ['What are his symptoms?', 'Headache, fever and a bit of stomach ache|A sore throat|Back pain', 0],
       ['When will he call the GP?', 'If it isn\'t better tomorrow|Today|Never', 0],
       ['What does he have at two o\'clock?', 'A meeting with a client|The doctor|Training', 0],
       ['What does Marieke say at the end?', 'Get well soon|See you tomorrow|Hurry up', 0]]),
    text: T('apotheek', 'Ziek? Dit kun je doen', `Ben je verkouden of heb je een beetje koorts? Dan hoef je meestal niet naar de dokter. Rust goed uit, drink veel water en neem eventueel een paracetamol. Bij de drogist kun je zelf medicijnen kopen, zoals paracetamol, neusspray en hoestdrank.
Ben je na een paar dagen nog steeds ziek, of heb je veel pijn? Bel dan de huisarts. Bel 's ochtends, want dan heeft de praktijk tijd voor nieuwe afspraken. De assistent vraagt eerst wat je klachten zijn. Soms geeft zij direct advies, soms krijg je een afspraak.
Heeft de huisarts een recept voor je? Dan haal je je medicijnen bij de apotheek. Neem je zorgpas mee. Is het een noodgeval? Bel dan 112.`,
      { verkouden: 'having a cold', koorts: 'fever', hoef: 'need (to)', dokter: 'doctor', rust: 'rest', uit: '(rest) up', eventueel: 'if needed', drogist: 'chemist\'s (drugstore)', zelf: 'yourself', medicijnen: 'medicines', zoals: 'such as', neusspray: 'nasal spray', hoestdrank: 'cough syrup', 'nog steeds': 'still', ziek: 'ill', pijn: 'pain', huisarts: 'GP, family doctor', praktijk: 'practice', assistent: 'assistant', klachten: 'symptoms, complaints', direct: 'straight away', advies: 'advice', recept: 'prescription', haal: 'fetch, pick up', apotheek: 'pharmacy', zorgpas: 'health insurance card', noodgeval: 'emergency' },
      [['What should you do if you have a cold?', 'Rest, drink water and maybe take paracetamol|Go to hospital|Call 112', 0],
       ['Where can you buy paracetamol yourself?', 'At the drogist|Only at the pharmacy, with a prescription|Only at the GP', 0],
       ['When should you call the GP?', 'In the morning|In the evening|At night', 0],
       ['What do you take to the pharmacy?', 'Your health insurance card|Your passport|Your rental contract', 0]]),
    words: `
zich niet lekker voelen|to feel unwell|Ik [voel] me [niet lekker].|I don't feel well.
vervelend|annoying, unpleasant|O, wat [vervelend].|Oh, that's a pity.
de hoofdpijn|headache|Ik heb [hoofdpijn] en koorts.|I've got a headache and a fever.
vannacht|last night|Ik heb [vannacht] bijna niet geslapen.|I hardly slept last night.
liggen|to lie (down)|Ga lekker in bed [liggen] en drink veel water.|Go and lie in bed and drink lots of water.
de buikpijn|stomach ache|Ik heb ook een beetje [buikpijn].|I've also got a bit of a stomach ache.
de dokter|doctor|Moet je naar de [dokter]?|Do you need to see a doctor?
beter|better|Als het morgen niet [beter] is, bel ik de huisarts.|If it isn't better tomorrow, I'll call the GP.
de klant|customer, client|Ja, om twee uur met een [klant].|Yes, at two o'clock with a client.
overnemen|to take over|Kan Sander dat [overnemen]?|Can Sander take that over?
zich zorgen maken|to worry|[Maak] je geen [zorgen].|Don't worry.
beterschap|get well soon|[Beterschap]!|Get well soon!
laten weten|to let (someone) know|Ik [laat] morgen [weten] hoe het gaat.|I'll let you know tomorrow how it's going.
verkouden|having a cold|Ben je [verkouden] of heb je een beetje koorts?|Do you have a cold or a slight fever?
uitrusten|to rest|[Rust] goed [uit], drink veel water en neem eventueel een paracetamol.|Rest well, drink lots of water and take a paracetamol if needed.
de drogist|chemist's (drugstore)|Bij de [drogist] kun je zelf medicijnen kopen, zoals paracetamol, neusspray en hoestdrank.|At the chemist's you can buy medicines yourself, such as paracetamol, nasal spray and cough syrup.
het medicijn|medicine|Bij de drogist kun je zelf [medicijnen] kopen, zoals paracetamol, neusspray en hoestdrank.|At the chemist's you can buy medicines yourself, such as paracetamol, nasal spray and cough syrup.
nog steeds|still|Ben je na een paar dagen [nog steeds] ziek, of heb je veel pijn?|Are you still ill after a few days, or are you in a lot of pain?
de pijn|pain|Ben je na een paar dagen nog steeds ziek, of heb je veel [pijn]?|Are you still ill after a few days, or are you in a lot of pain?
het recept|prescription|Heeft de huisarts een [recept] voor je?|Does the GP have a prescription for you?
halen|to fetch, pick up|Dan [haal] je je medicijnen bij de apotheek.|Then you pick up your medicines at the pharmacy.
het noodgeval|emergency|Is het een [noodgeval]? Bel dan 112.|Is it an emergency? Then call 112.`,
    write: W('Your child is ill', 'Je kind is ziek en gaat vandaag niet naar school. Schrijf een berichtje aan de juf of meester: wie is ziek, wat heeft hij of zij, en wanneer komt je kind waarschijnlijk weer?', 'Goedemorgen juf Anne,\nMijn dochter Sara is vandaag ziek. Ze heeft koorts en hoofdpijn, en ze heeft vannacht slecht geslapen. Ze blijft vandaag thuis. Ik denk dat ze woensdag weer naar school komt.\nMet vriendelijke groet,\nAhmed (vader van Sara)'),
    rp: R('ziek', 'Calling in sick', 'You are Marieke, the learner\'s manager, answering the phone. The learner calls in sick. Ask what is wrong, whether they need a doctor, whether they have appointments today, and when they expect to be back. Be kind: wish them beterschap. A1 Dutch.', 'Goedemorgen, met Marieke.'),
    transfer: { title: 'At the chemist\'s', who: 'an assistant at the drogist',
      sit: 'You have had a cold and a cough for three days. You go to the drogist to buy something for it.',
      goals: ['Say what is wrong and since when', 'Answer questions about fever and other medicines', 'Ask how often you should take it'],
      open: 'Goedemiddag. Kan ik u helpen?',
      twist: 'Heeft u ook koorts? En neemt u al andere medicijnen?',
      m1: 'Ja, graag. Ik ben verkouden en ik hoest veel, al drie dagen. Heeft u iets tegen hoesten?',
      m2: 'Nee, ik heb geen koorts. En ik neem geen andere medicijnen. Hoe vaak per dag moet ik dit nemen?' } });

  /* ---------- Unit 15 · Het weekend ---------- */
  unit({ id: 'u20', title: 'Het weekend', en: 'Last weekend', gram: ['perf1'],
    goal: 'Say what you did last weekend or on a special day, and ask others about theirs.',
    culture: 'On Monday morning every Dutch colleague asks: "Hoe was je weekend?" Sinterklaas (5 December) is a big family evening with presents and funny poems that gently tease the person who gets them.',
    dlg: D('maandag', 'How was your weekend?', ['Fleur', 'Ravi'], [
      [0, 'Goedemorgen, Ravi! Hoe was je weekend?'],
      [1, 'Heel leuk! Zaterdag ben ik met mijn vriendin naar Utrecht gegaan.'],
      [0, 'O, wat hebben jullie daar gedaan?'],
      [1, 'We hebben door de stad gewandeld en we hebben een rondvaart door de grachten gemaakt.'],
      [0, 'Wat leuk! Was het mooi weer?'],
      [1, '\'s Ochtends wel, maar \'s middags heeft het geregend. Toen hebben we in een café appeltaart gegeten.'],
      [0, 'Lekker. En zondag?'],
      [1, 'Zondag heb ik uitgeslapen en de hele middag op de bank gelegen. En jij? Wat heb jij gedaan?'],
      [0, 'Ik heb mijn moeder geholpen met verhuizen. We hebben de hele dag dozen gesjouwd.'],
      [1, 'Zwaar, zeg! Ben je nu moe?'],
      [0, 'Heel moe. Ik ben gisteravond om negen uur al naar bed gegaan.'],
      [1, 'Haha. Nou, dan maar veel koffie vandaag!']],
      [['Where did Ravi go on Saturday?', 'Utrecht|Amsterdam|Leiden', 0],
       ['What did they do there?', 'Walked through town and took a canal boat tour|Went shopping|Visited a museum', 0],
       ['What was the weather like in the afternoon?', 'It rained|It snowed|It was sunny', 0],
       ['What did Fleur do at the weekend?', 'She helped her mother move house|She went to the beach|She worked', 0],
       ['When did Fleur go to bed last night?', 'At nine|At midnight|At eleven', 0]]),
    text: T('sinterklaas', 'Mijn eerste Sinterklaas', `Zaterdag 5 december
Vandaag heb ik voor het eerst Sinterklaas gevierd! Mijn buren Jan en Hanneke hebben mij uitgenodigd. 's Middags hebben we samen pepernoten gebakken. 's Avonds is hun hele familie gekomen.
We hebben een spel gespeeld met cadeautjes en gedichten. Iedereen heeft voor één persoon een cadeau gekocht en een gedicht geschreven. Ik heb een gedicht voor Hanneke gemaakt, in het Nederlands! Het was moeilijk, maar iedereen heeft gelachen.
Om tien uur hebben we warme chocolademelk gedronken en ik heb een chocoladeletter gekregen: een A, voor Ana. Ik heb zo veel gegeten! Het was een heel gezellige avond.`,
      { 'voor het eerst': 'for the first time', gevierd: 'celebrated', buren: 'neighbours', uitgenodigd: 'invited', pepernoten: 'small spiced biscuits', gebakken: 'baked', gekomen: 'come', spel: 'game', gespeeld: 'played', cadeautjes: 'presents', gedichten: 'poems', iedereen: 'everyone', cadeau: 'present', gekocht: 'bought', gedicht: 'poem', geschreven: 'written', gemaakt: 'made', was: 'was', moeilijk: 'difficult', gelachen: 'laughed', chocolademelk: 'hot chocolate', gedronken: 'drunk', chocoladeletter: 'chocolate letter', gekregen: 'got, received', 'zo veel': 'so much', gegeten: 'eaten', gezellige: 'cosy, fun' },
      [['Who invited Ana?', 'Her neighbours|Her colleagues|Her teacher', 0],
       ['What did they bake?', 'Pepernoten|A cake|Bread', 0],
       ['What did everyone do for one person?', 'Buy a present and write a poem|Cook a meal|Sing a song', 0],
       ['Which chocolate letter did Ana get?', 'A|S|J', 0]]),
    words: `
het weekend|weekend|Hoe was je [weekend]?|How was your weekend?
de vriendin|girlfriend; (female) friend|Zaterdag ben ik met mijn [vriendin] naar Utrecht gegaan.|On Saturday I went to Utrecht with my girlfriend.
gegaan (gaan)|gone (to go)|Zaterdag ben ik met mijn vriendin naar Utrecht [gegaan].|On Saturday I went to Utrecht with my girlfriend.
gedaan (doen)|done (to do)|O, wat hebben jullie daar [gedaan]?|Oh, what did you do there?
de rondvaart|canal boat tour|We hebben door de stad gewandeld en we hebben een [rondvaart] door de grachten gemaakt.|We walked through town and took a boat tour on the canals.
de gracht|canal|We hebben door de stad gewandeld en we hebben een rondvaart door de [grachten] gemaakt.|We walked through town and took a boat tour on the canals.
toen|then (in the past)|[Toen] hebben we in een café appeltaart gegeten.|Then we had apple pie in a café.
gegeten (eten)|eaten (to eat)|Toen hebben we in een café appeltaart [gegeten].|Then we had apple pie in a café.
de hele middag|the whole afternoon|Zondag heb ik uitgeslapen en [de hele middag] op de bank gelegen.|On Sunday I slept in and lay on the sofa all afternoon.
helpen|to help|Ik heb mijn moeder [geholpen] met verhuizen.|I helped my mother move house.
verhuizen|to move (house)|Ik heb mijn moeder geholpen met [verhuizen].|I helped my mother move house.
de doos|box|We hebben de hele dag [dozen] gesjouwd.|We carried boxes all day.
zwaar|heavy, hard|[Zwaar], zeg!|That's hard work!
moe|tired|Ben je nu [moe]?|Are you tired now?
gisteravond|last night (yesterday evening)|Ik ben [gisteravond] om negen uur al naar bed gegaan.|I already went to bed at nine last night.
voor het eerst|for the first time|Vandaag heb ik [voor het eerst] Sinterklaas gevierd!|Today I celebrated Sinterklaas for the first time!
vieren|to celebrate|Vandaag heb ik voor het eerst Sinterklaas [gevierd]!|Today I celebrated Sinterklaas for the first time!
de buren|neighbours|Mijn [buren] Jan en Hanneke hebben mij uitgenodigd.|My neighbours Jan and Hanneke invited me.
bakken|to bake|'s Middags hebben we samen pepernoten [gebakken].|In the afternoon we baked pepernoten together.
het cadeau|present|Iedereen heeft voor één persoon een [cadeau] gekocht en een gedicht geschreven.|Everyone bought a present and wrote a poem for one person.
het gedicht|poem|Iedereen heeft voor één persoon een cadeau gekocht en een [gedicht] geschreven.|Everyone bought a present and wrote a poem for one person.
lachen|to laugh|Het was moeilijk, maar iedereen heeft [gelachen].|It was difficult, but everyone laughed.`,
    write: W('A postcard', 'Je bent een weekend weg geweest. Schrijf een kaartje aan een vriend: waar ben je geweest, wat heb je gedaan, gegeten en gezien? Gebruik de voltooide tijd (heb … gedaan, ben … gegaan).', 'Lieve Sanne,\nDit weekend ben ik met Tom naar Maastricht gegaan. We hebben door de oude stad gewandeld en we hebben veel foto\'s gemaakt. Zaterdagavond hebben we in een klein restaurant gegeten. Ik heb vlaai geprobeerd: heel lekker! Zondag heeft het geregend, dus we zijn naar een museum gegaan.\nTot snel!\nAlex'),
    rp: R('maandag', 'Monday morning chat', 'You are a friendly colleague on Monday morning. Ask the learner about their weekend, react with interest (Wat leuk! Echt?), ask follow-up questions, and tell what you did yourself. Use the perfect tense (heb … gedaan, ben … gegaan). A1 Dutch.', 'Goedemorgen! Hoe was je weekend? Heb je iets leuks gedaan?'),
    transfer: { title: 'Explaining why you missed class', who: 'your Dutch teacher',
      sit: 'You missed your Dutch class on Thursday. Before the next class, your teacher asks what happened.',
      goals: ['Say what happened, in the perfect tense', 'Say sorry and ask about the homework', 'Use time words: donderdag, gisteren, vorige week'],
      open: 'Hé, daar ben je! Ik heb je donderdag gemist. Wat is er gebeurd?',
      twist: 'O, vervelend. Heb je het huiswerk wel gemaakt?',
      m1: 'Sorry! Donderdag was mijn zoon ziek, dus ik ben thuisgebleven. Ik heb de huisarts gebeld en we zijn \'s middags naar de dokter gegaan.',
      m2: 'Nee, nog niet. Welke bladzijden moet ik maken? Ik doe het vanavond.' } });

  /* ---------- Unit 16 · Plannen maken ---------- */
  unit({ id: 'u21', title: 'Plannen maken', en: 'Making plans', gram: ['zullen'],
    goal: 'Invite someone, suggest plans, accept or decline politely, and organise something in a group chat.',
    culture: 'Many Dutch streets have a buurtapp (neighbourhood group chat) to organise street parties, lend tools and warn each other. Invitations are specific: date, time and what to bring.',
    dlg: D('uitnodiging', 'An invitation', ['Jesse', 'Amira'], [
      [0, 'Hé Amira, heb je zaterdag tijd?'],
      [1, 'Zaterdag? Ik denk het wel. Waarom?'],
      [0, 'We gaan barbecueën in het park met een paar vrienden. Ga je mee?'],
      [1, 'Leuk! Hoe laat?'],
      [0, 'Vanaf vier uur. Iedereen neemt iets mee. Kun jij een salade maken?'],
      [1, 'Ja, prima. Zal ik ook iets te drinken meenemen?'],
      [0, 'Graag! Ik zorg voor het vlees en de groenten. Eet jij vlees, of ben je vegetariër?'],
      [1, 'Ik eet geen vlees. Ik neem zelf vegetarische burgers mee.'],
      [0, 'Goed! Zullen we samen naar het park fietsen? Ik kom je om kwart voor vier ophalen.'],
      [1, 'Prima. O, wacht: wat doen we als het regent?'],
      [0, 'Dan gaan we naar mijn huis. Ik heb een grote overkapping in de tuin.'],
      [1, 'Perfect. Tot zaterdag!']],
      [['What is the plan for Saturday?', 'A barbecue in the park|The cinema|Dinner in a restaurant', 0],
       ['From what time?', '16:00|14:00|18:00', 0],
       ['What will Amira make?', 'A salad|A dessert|Bread', 0],
       ['Why does Amira bring her own burgers?', 'She doesn\'t eat meat|She is very hungry|She doesn\'t like barbecues', 0],
       ['What will they do if it rains?', 'Go to Jesse\'s house|Cancel it|Go to the cinema', 0]]),
    text: T('buurtapp', 'De buurtapp', `Groepsapp Buren Kastanjelaan
Petra (19.02): Hoi allemaal! Zullen we dit jaar weer een straatfeest organiseren?
Mehmet (19.10): Goed idee! Wanneer?
Petra (19.12): Wat vinden jullie van zaterdag 6 juli?
Lotte (19.25): Dan zijn wij op vakantie. Kan het ook een week later?
Petra (19.30): 13 juli is ook prima. Wie kan helpen?
Mehmet (19.41): Ik regel de tafels en stoelen. En ik vraag de gemeente of we de straat mogen afsluiten.
Lotte (19.45): Ik ga taarten bakken met de kinderen.
Daan (20.03): Sorry, ik zie het nu pas. Ik kan de muziek regelen! Ik heb een goede box.
Petra (20.05): Super! Dan maak ik een lijst en hang ik een briefje op bij alle deuren.`,
      { groepsapp: 'group chat', buren: 'neighbours', allemaal: 'everyone, all', zullen: 'shall', straatfeest: 'street party', organiseren: 'organise', 'goed idee': 'good idea', 'wat vinden jullie van': 'what do you think of', vakantie: 'holiday', later: 'later', helpen: 'help', regel: 'arrange', tafels: 'tables', stoelen: 'chairs', vraag: 'ask', gemeente: 'municipality', mogen: 'may, are allowed to', afsluiten: 'close off', taarten: 'cakes', bakken: 'bake', 'nu pas': 'only just now', muziek: 'music', box: 'speaker', lijst: 'list', hang: 'hang', briefje: 'note', op: 'up', deuren: 'doors' },
      [['What does Petra suggest?', 'A street party|A meeting|A trip', 0],
       ['Why can\'t the party be on 6 July?', 'Lotte is on holiday|It is a Sunday|It will rain', 0],
       ['What will Mehmet do?', 'Arrange tables and chairs and ask the municipality|Bake cakes|Bring music', 0],
       ['What will Daan do?', 'Arrange the music|Bake cakes|Make a list', 0]]),
    words: `
tijd hebben|to have time|Hé Amira, [heb] je zaterdag [tijd]?|Hey Amira, are you free on Saturday?
ik denk het wel|I think so|Zaterdag? [Ik denk het wel]. Waarom?|Saturday? I think so. Why?
barbecueën|to have a barbecue|We gaan [barbecueën] in het park met een paar vrienden.|We're having a barbecue in the park with a few friends.
een paar|a few|We gaan barbecueën in het park met [een paar] vrienden.|We're having a barbecue in the park with a few friends.
vanaf|from|[Vanaf] vier uur.|From four o'clock.
iedereen|everyone|[Iedereen] neemt iets mee.|Everyone brings something.
zorgen voor|to take care of, provide|Ik [zorg voor] het vlees en de groenten.|I'll take care of the meat and the vegetables.
de vegetariër|vegetarian (person)|Eet jij vlees, of ben je [vegetariër]?|Do you eat meat, or are you a vegetarian?
zelf|(my)self, (your)self|Ik neem [zelf] vegetarische burgers mee.|I'll bring vegetarian burgers myself.
ophalen|to pick up|Ik kom je om kwart voor vier [ophalen].|I'll pick you up at a quarter to four.
wachten|to wait|O, [wacht]: wat doen we als het regent?|Oh, wait: what do we do if it rains?
als|if, when|O, wacht: wat doen we [als] het regent?|Oh, wait: what do we do if it rains?
allemaal|everyone, all|Hoi [allemaal]!|Hi everyone!
organiseren|to organise|Zullen we dit jaar weer een straatfeest [organiseren]?|Shall we organise a street party again this year?
wat vinden jullie van…?|what do you think of…?|[Wat vinden jullie van] zaterdag 6 juli?|What do you think of Saturday 6 July?
de vakantie|holiday|Dan zijn wij op [vakantie].|We're on holiday then.
regelen|to arrange|Ik [regel] de tafels en stoelen.|I'll arrange the tables and chairs.
nu pas|only just (now)|Sorry, ik zie het [nu pas].|Sorry, I've only just seen it.
de lijst|list|Dan maak ik een [lijst] en hang ik een briefje op bij alle deuren.|Then I'll make a list and put a note up at every door.
ophangen|to hang up, put up|Dan maak ik een lijst en [hang] ik een briefje [op] bij alle deuren.|Then I'll make a list and put a note up at every door.`,
    write: W('An invitation', 'Je organiseert een etentje of feestje. Schrijf een uitnodiging in de groepsapp: wat is het, wanneer, waar, en wat moeten mensen meenemen?', 'Hoi allemaal! Ik word dertig en dat wil ik vieren. Zaterdag 14 juni geef ik een feestje bij mij thuis, Lindenlaan 27. Jullie zijn welkom vanaf acht uur. Ik zorg voor eten en drinken. Willen jullie laten weten of je komt? Tot dan!'),
    rp: R('plannen', 'Making weekend plans', 'You are the learner\'s friend. Suggest things to do this weekend (zullen we…?), react when they accept or decline, suggest another time if needed, and agree on a day, time and place. A1 Dutch.', 'Hé! Zullen we dit weekend iets leuks doen?'),
    transfer: { title: 'Saying no, and making a new plan', who: 'your neighbour',
      sit: 'Your neighbour invites you to dinner on Friday, but you already have plans: you are visiting your sister. You would like to come another time.',
      goals: ['Thank them and decline politely', 'Give a reason', 'Suggest another day and agree on a time'],
      open: 'Hoi! Wij geven vrijdag een etentje. Kom je ook? Om zeven uur.',
      twist: 'O, jammer! Maar zondag kunnen wij niet. Wat dacht je van volgende week zaterdag?',
      m1: 'Wat lief, dank je wel! Helaas kan ik vrijdag niet, want ik ga naar mijn zus in Groningen. Kan het ook een andere keer? Zondag misschien?',
      m2: 'Volgende week zaterdag? Ja, dat is goed. Zal ik een toetje meenemen? Hoe laat zal ik komen?' } });

  // Insert after Unit 4 (the last original A1 unit), and add everything else.
  const at = NL.units.findIndex(u => u.id === 'u4') + 1;
  NL.units.splice(at, 0, ...units);
  NL.dialogues.push(...dialogues); NL.texts.push(...texts); NL.writing.push(...writing); NL.roleplays.push(...roleplays);
  Object.assign(NL.transfer = NL.transfer || {}, transfer);
  const g = NL.grammarA1 || [], gat = NL.grammar.map(l => l.level).lastIndexOf('A1') + 1;
  NL.grammar.splice(gat, 0, ...g);
  const adje = NL.grammar.find(l => l.id === 'adje'); if (adje) adje.level = 'A1'; // now taught in an A1 unit
  NL.dictation.A1.push(
    { nl: 'Mijn ouders wonen in Rotterdam.', en: 'My parents live in Rotterdam.' },
    { nl: 'Er zijn twee slaapkamers en een kleine keuken.', en: 'There are two bedrooms and a small kitchen.' },
    { nl: 'Mogen we afrekenen?', en: 'Can we pay?' },
    { nl: 'De afspraak is op vrijdag om half vijf.', en: 'The appointment is on Friday at half past four.' },
    { nl: 'Ga rechtdoor en neem de tweede straat rechts.', en: 'Go straight on and take the second street on the right.' },
    { nl: 'Heeft u deze jas ook in het blauw?', en: 'Do you have this coat in blue too?' },
    { nl: 'Ik voetbal twee keer per week bij een club.', en: 'I play football twice a week at a club.' },
    { nl: 'Ik werk vier dagen per week als kok.', en: 'I work four days a week as a cook.' },
    { nl: 'Mag ik uw paspoort, alstublieft?', en: 'May I have your passport, please?' },
    { nl: 'Ik voel me niet lekker en ik heb hoofdpijn.', en: 'I don\'t feel well and I have a headache.' },
    { nl: 'Zaterdag zijn we naar Utrecht gegaan.', en: 'On Saturday we went to Utrecht.' },
    { nl: 'Zullen we zaterdag samen naar het park fietsen?', en: 'Shall we cycle to the park together on Saturday?' });
})();
