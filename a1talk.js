/* Speaking and interaction content for the A1 units (round 2).
   Per unit:
   quick:  timed free answers, 20 seconds each: [question, English, model answer]
   twist:  an unexpected turn at the end of the scripted dialogue: { say, en, opts: [[answer, fits?, why]] }
   talk:   a short conversation that reacts to what you say (no AI needed).
           nodes: id → [partner says, English, example answer, ways, default way]
           ways:  [[keywords], partner's reaction, English, next node]. The first way whose keyword is in your answer is taken;
                  if none matches, the default way is used. Keywords of 4+ letters also match longer words (werk → werkt, werken).
           An end node is [partner says, English].
   chunks: useful fixed phrases for this situation: [Dutch, English, what it is for] */
window.NL_TALK = {
  u1: {
    quick: [
      ['Waar kom je vandaan?', 'Where are you from?', 'Ik kom uit Ierland. Nu woon ik in Utrecht.'],
      ['Wat voor werk doe je?', 'What do you do for work?', 'Ik ben programmeur. Ik werk bij een bedrijf in Utrecht.'],
      ['Waarom woon je in Nederland?', 'Why do you live in the Netherlands?', 'Ik woon hier voor mijn werk. En ik vind Nederland mooi.']],
    twist: { say: 'O wacht, zaterdag kan ik toch niet. Kun je ook zondag?', en: "Oh wait, I can't do Saturday after all. Can you do Sunday?", opts: [
      ['Ja, zondag is ook goed. Hoe laat?', true, 'You accept the new day and ask the time.'],
      ['Nee, sorry, zondag kan ik niet. Volgende week misschien?', true, 'You say no politely and suggest something else.'],
      ['Ja, graag. Tot zaterdag!', false, 'Saturday is not possible any more: react to the change.']] },
    talk: { who: 'Els, your new neighbour, at the door', start: 'a', nodes: {
      a: ['Hoi! Ik ben Els, van hiernaast. Woon jij hier nu?', "Hi! I'm Els from next door. Do you live here now?", 'Ja, ik woon hier sinds maandag. Ik ben Tom.',
        [[['nee', 'logeer', 'bezoek', 'vakantie'], 'O, je bent op bezoek. Gezellig!', 'Oh, you are visiting. Nice!', 'b'],
         [['ja', 'sinds', 'pas', 'woon', 'klopt'], 'Wat leuk! Welkom in de straat.', 'How nice! Welcome to the street.', 'b']], 1],
      b: ['Waar kom je vandaan?', 'Where are you from?', 'Ik kom uit Ierland.',
        [[['nederland', 'nederlands'], 'O, dus je bent Nederlands!', 'Oh, so you are Dutch!', 'c'],
         [['kom', 'uit'], 'Wat interessant!', 'How interesting!', 'c']], 1],
      c: ['En wat doe je? Werk je, of studeer je?', 'And what do you do? Do you work or study?', 'Ik werk als programmeur.',
        [[['zoek', 'geen werk'], 'Succes! Ik hoop dat je snel iets vindt.', 'Good luck! I hope you find something soon.', 'd'],
         [['studeer', 'studie', 'student', 'universiteit', 'school', 'cursus'], 'Leuk! Mijn zoon studeert ook.', 'Nice! My son is a student too.', 'd'],
         [['werk', 'ben', 'baan'], 'Goed! Ik werk in het ziekenhuis.', 'Good! I work at the hospital.', 'd']], 2],
      d: ['Kom je een keer koffie drinken? Zaterdag misschien?', 'Will you come for coffee some time? Saturday maybe?', 'Ja, graag! Hoe laat?',
        [[['nee', 'niet', 'helaas', 'jammer', 'geen tijd'], 'Geen probleem. Een andere keer!', 'No problem. Another time!', 'z'],
         [['ja', 'graag', 'goed', 'leuk', 'prima', 'gezellig'], 'Fijn! Dan zie ik je zaterdag om tien uur.', "Great! Then I'll see you on Saturday at ten.", 'z']], 1],
      z: ['Leuk je te ontmoeten. Doei!', 'Nice to meet you. Bye!'] } },
    chunks: [['Leuk je te ontmoeten.', 'Nice to meet you.', 'greeting'], ['Sorry, hoe heet je ook alweer?', 'Sorry, what was your name again?', 'asking again'], ['Hoe spel je dat?', 'How do you spell that?', 'asking for clarity'], ['Ik spreek een beetje Nederlands.', 'I speak a little Dutch.', 'explaining'], ['Mag ik je iets vragen?', 'May I ask you something?', 'starting a conversation']]
  },
  u2: {
    quick: [
      ['Waar doe je meestal boodschappen?', 'Where do you usually do your shopping?', 'Meestal bij de supermarkt om de hoek. Op zaterdag ga ik naar de markt.'],
      ['Wat koop je elke week?', 'What do you buy every week?', 'Ik koop elke week brood, melk, kaas en veel groente.'],
      ['Hoe betaal je meestal: met pin of contant?', 'How do you usually pay: by card or cash?', 'Meestal met pin. Ik heb bijna nooit contant geld bij me.']],
    twist: { say: 'O, wacht even! Wilt u ons nieuwe koekje proeven? Het is gratis.', en: 'Oh, wait a moment! Would you like to taste our new biscuit? It is free.', opts: [
      ['Ja, lekker! Dank u wel.', true, 'You accept and thank the baker.'],
      ['Nee, dank u. Ik heb geen trek.', true, 'You say no politely.'],
      ['Ik wil graag een volkoren brood.', false, 'You already have your bread: answer the question about the biscuit.']] },
    talk: { who: 'a market seller', start: 'a', nodes: {
      a: ['Goedemorgen! Wat mag het zijn?', 'Good morning! What would you like?', 'Ik wil graag een kilo appels.',
        [[['appel', 'appels', 'peer', 'peren', 'banaan', 'bananen', 'tomaat', 'tomaten', 'aardappel', 'aardappels', 'sinaasappel', 'sinaasappels', 'druiven', 'aardbei', 'aardbeien', 'uien', 'wortel', 'wortels', 'fruit', 'groente', 'kilo', 'pond'], 'Mooi. Die zijn vandaag heel lekker.', "Good. They're very tasty today.", 'b'],
         [[], 'Dat heb ik helaas niet. Ik heb wel appels, peren en tomaten.', "Sorry, I don't have that. I do have apples, pears and tomatoes.", 'a2']], 1],
      a2: ['Wat wilt u?', 'What would you like?', 'Dan neem ik peren.',
        [[[], 'Prima.', 'Fine.', 'b']], 0],
      b: ['Hoeveel wilt u?', 'How much would you like?', 'Een kilo, graag.',
        [[[], 'Alstublieft.', 'Here you are.', 'c']], 0],
      c: ['Anders nog iets?', 'Anything else?', 'Nee, dat was het. Hoeveel is het?',
        [[['nee', 'dat was het', 'niks', 'niets'], 'Dat is dan vier euro twintig.', 'That will be four euros twenty.', 'd'],
         [['ja', 'ook', 'graag'], 'Prima, dat pak ik even. Dat is dan samen zes euro.', "Fine, I'll get that. That's six euros altogether.", 'd']], 1],
      d: ['Wilt u pinnen of contant betalen?', 'Do you want to pay by card or cash?', 'Pinnen, graag.',
        [[['contant', 'cash', 'munten', 'briefje'], 'Dank u wel. En hier is uw wisselgeld.', 'Thank you. And here is your change.', 'z'],
         [['pin', 'pinnen', 'kaart', 'pas', 'telefoon'], 'Prima. Houdt u de pas maar tegen het apparaat.', 'Fine. Just hold your card against the machine.', 'z']], 1],
      z: ['Fijne dag nog!', 'Have a nice day!'] } },
    chunks: [['Ik wil graag …', 'I would like …', 'asking for something'], ['Nee, dat was het.', "No, that's all.", 'answering'], ['Kan ik pinnen?', 'Can I pay by card?', 'asking'], ['Sorry, hoeveel zei u?', 'Sorry, how much did you say?', 'asking again'], ['Mag ik een tasje?', 'May I have a bag?', 'asking']]
  },
  u3: {
    quick: [
      ['Hoe laat sta je meestal op?', 'What time do you usually get up?', 'Meestal sta ik om zeven uur op. In het weekend sta ik later op.'],
      ['Wat doe je op een normale dag?', 'What do you do on a normal day?', 'Ik werk tot vijf uur. Daarna kook ik en \'s avonds kijk ik tv.'],
      ['Wat ga je dit weekend doen?', 'What are you going to do this weekend?', 'Zaterdag ga ik naar de markt. Zondag ga ik fietsen.']],
    twist: { say: 'O nee! De film is uitverkocht. Wat doen we nu?', en: 'Oh no! The film is sold out. What shall we do now?', opts: [
      ['Jammer! Zullen we dan alleen samen eten?', true, 'You suggest a new plan.'],
      ['Geen probleem. Dan gaan we zaterdag naar de film.', true, 'You suggest another day.'],
      ['Om half negen. Tot morgen!', false, 'The plan has changed: suggest something new.']] },
    talk: { who: 'Lisa, a friend, on the phone', start: 'a', nodes: {
      a: ['Hé! Wat doe je vanavond?', 'Hey! What are you doing tonight?', 'Vanavond heb ik niks.',
        [[['werk', 'sport', 'sportschool', 'les', 'moet', 'druk', 'afspraak'], 'O, jammer.', 'Oh, too bad.', 'a2'],
         [['niks', 'niets', 'vrij', 'thuis', 'tijd'], 'O, leuk!', 'Oh, nice!', 'b']], 1],
      a2: ['Heb je morgenavond wel tijd?', 'Do you have time tomorrow evening?', 'Ja, morgen heb ik tijd.',
        [[['nee', 'niet', 'helaas', 'geen'], 'Oké, dan een andere keer. Ik bel je volgende week!', "OK, another time then. I'll call you next week!", 'z'],
         [['ja', 'wel', 'tijd', 'kan', 'goed', 'prima'], 'Super!', 'Great!', 'b']], 1],
      b: ['Zullen we iets gaan doen? Naar de film of uit eten?', 'Shall we do something? Go to the cinema or out for dinner?', 'Ik wil graag naar de film.',
        [[['film', 'bioscoop'], 'Goed idee! De film begint om acht uur.', 'Good idea! The film starts at eight.', 'c'],
         [['eten', 'restaurant', 'pizza', 'sushi'], 'Lekker! Ik ken een leuk Italiaans restaurant.', 'Yummy! I know a nice Italian restaurant.', 'c']], 0],
      c: ['Hoe laat zullen we afspreken?', 'What time shall we meet?', 'Om zeven uur bij mij?',
        [[[], 'Prima, dat is goed.', "Fine, that's good.", 'z']], 0],
      z: ['Tot dan! Doei!', 'See you then! Bye!'] } },
    chunks: [['Zullen we …?', 'Shall we …?', 'suggesting'], ['Goed idee!', 'Good idea!', 'agreeing'], ['Dat komt niet zo goed uit.', "That's not very convenient.", 'saying no politely'], ['Wat dacht je van …?', 'How about …?', 'suggesting'], ['Prima, tot dan!', 'Fine, see you then!', 'agreeing']]
  },
  u4: {
    quick: [
      ['Hoe ga je meestal naar je werk of school?', 'How do you usually get to work or school?', 'Meestal ga ik met de fiets. Soms neem ik de bus.'],
      ['Heb je een fiets?', 'Do you have a bike?', 'Ja, ik heb een oude fiets. Ik fiets elke dag.'],
      ['Waar wil je graag een keer naartoe met de trein?', 'Where would you like to go by train some time?', 'Ik wil graag een keer naar Groningen. Dat is een mooie stad.']],
    twist: { say: 'O, nog één vraag. Mag mijn fiets mee in de trein?', en: 'Oh, one more question. Can my bike come on the train?', opts: [
      ['Ja, maar u heeft een kaartje voor de fiets nodig.', true, 'You answer the question: yes, with a bike ticket.'],
      ['Ja, dat mag. Maar niet in de spits.', true, 'You answer the question: yes, but not in the rush hour.'],
      ['Enkele reis of retour?', false, 'The traveller already has a ticket: answer the question about the bike.']] },
    talk: { who: 'an employee at the station desk', start: 'a', nodes: {
      a: ['Goedemiddag. Kan ik u helpen?', 'Good afternoon. Can I help you?', 'Ja, ik wil graag een kaartje naar Utrecht.',
        [[['kaart', 'kaartje', 'ticket', 'enkele', 'retour', 'naar'], 'Natuurlijk.', 'Of course.', 'b'],
         [['hoe laat', 'vertrekt', 'gaat de trein'], 'De volgende trein vertrekt om kwart over drie.', 'The next train leaves at a quarter past three.', 'c']], 0],
      b: ['Enkele reis of retour?', 'Single or return?', 'Retour, alstublieft.',
        [[['retour', 'terug'], 'Dat is dan vierentwintig euro.', 'That will be twenty-four euros.', 'c'],
         [['enkel', 'enkele'], 'Dat is dan twaalf euro.', 'That will be twelve euros.', 'c']], 0],
      c: ['Heeft u nog een vraag?', 'Do you have another question?', 'Ja, van welk spoor vertrekt de trein?',
        [[['spoor', 'perron'], 'Van spoor vier.', 'From platform four.', 'z'],
         [['overstappen', 'overstap', 'direct'], 'Nee, de trein gaat direct. U hoeft niet over te stappen.', "No, the train goes direct. You don't have to change.", 'z'],
         [['nee', 'dat was', 'niets', 'niks', 'dank'], 'Graag gedaan.', "You're welcome.", 'z']], 2],
      z: ['Goede reis!', 'Have a good trip!'] } },
    chunks: [['Pardon, mag ik iets vragen?', 'Excuse me, may I ask something?', 'interrupting politely'], ['Van welk spoor vertrekt de trein?', 'Which platform does the train leave from?', 'asking'], ['Moet ik overstappen?', 'Do I have to change trains?', 'asking'], ['Kunt u dat nog een keer zeggen?', 'Could you say that again?', 'asking again'], ['Dank u wel voor uw hulp.', 'Thank you for your help.', 'thanking']]
  },
  u10: {
    quick: [
      ['Heb je broers of zussen?', 'Do you have brothers or sisters?', 'Ja, ik heb één broer en twee zussen.'],
      ['Waar wonen je ouders?', 'Where do your parents live?', 'Mijn ouders wonen in Ierland. Ik zie ze niet zo vaak.'],
      ['Hoe vier je verjaardagen met je familie?', 'How do you celebrate birthdays with your family?', 'We eten samen en er is taart. Iedereen geeft een cadeautje.']],
    twist: { say: 'Hé, mijn oma is zaterdag jarig. Wil je meekomen?', en: 'Hey, my grandma has her birthday on Saturday. Do you want to come along?', opts: [
      ['Leuk! Moet ik een cadeautje meenemen?', true, 'You say yes and ask a useful question.'],
      ['Wat aardig! Maar zaterdag kan ik helaas niet.', true, 'You say no politely.'],
      ['Ze wonen in Rotterdam.', false, 'That answers a different question.']] },
    talk: { who: 'Mila, a friend, looking at your photos', start: 'a', nodes: {
      a: ['Is dit jouw familie op de foto?', 'Is this your family in the photo?', 'Ja, dat zijn mijn ouders en mijn zus.',
        [[['nee', 'vrienden', 'vriend', 'vriendin', 'collega', 'collega\'s'], 'O, dat zijn vrienden van je. Gezellig!', 'Oh, those are friends of yours. Nice!', 'b'],
         [['ja', 'mijn', 'ouders', 'moeder', 'vader', 'broer', 'zus', 'familie'], 'Wat een leuke foto!', 'What a nice photo!', 'b']], 1],
      b: ['Heb je broers of zussen?', 'Do you have brothers or sisters?', 'Ik heb één broer.',
        [[['geen', 'enig', 'nee'], 'O, net als ik. Ik ben ook enig kind.', "Oh, just like me. I'm an only child too.", 'c'],
         [['broer', 'zus', 'broers', 'zussen', 'ja'], 'Leuk!', 'Nice!', 'c2']], 1],
      c: ['Waar wonen je ouders?', 'Where do your parents live?', 'Ze wonen in Spanje.',
        [[[], 'O, interessant!', 'Oh, interesting!', 'z']], 0],
      c2: ['Zie je ze vaak?', 'Do you see them often?', 'Niet zo vaak. Ze wonen ver weg.',
        [[['niet', 'nooit', 'ver', 'weinig', 'soms'], 'Dat is jammer. Gelukkig kun je ze bellen.', "That's a pity. Luckily you can call them.", 'z'],
         [['ja', 'vaak', 'elke', 'week', 'weekend'], 'Wat fijn!', 'How nice!', 'z']], 0],
      z: ['Leuk om over je familie te horen!', 'Nice to hear about your family!'] } },
    chunks: [['Wat leuk!', 'How nice!', 'reacting'], ['O, wat jammer.', 'Oh, what a pity.', 'reacting'], ['Echt waar?', 'Really?', 'reacting'], ['Dat wist ik niet.', "I didn't know that.", 'reacting'], ['En jij?', 'And you?', 'asking back']]
  },
  u11: {
    quick: [
      ['Woon je in een huis of in een appartement?', 'Do you live in a house or a flat?', 'Ik woon in een klein appartement in het centrum.'],
      ['Hoeveel kamers heeft je huis?', 'How many rooms does your home have?', 'Mijn huis heeft drie kamers: een woonkamer, een slaapkamer en een keuken.'],
      ['Wat is je favoriete plek in huis?', 'What is your favourite spot at home?', 'Mijn favoriete plek is de bank in de woonkamer. Daar lees ik graag.']],
    twist: { say: 'Mag ik even naar de wc? Waar is die?', en: 'May I use the toilet? Where is it?', opts: [
      ['Natuurlijk. De wc is naast de badkamer.', true, 'You answer the question.'],
      ['Ja hoor, de eerste deur links.', true, 'You answer the question.'],
      ['Negenhonderd euro per maand.', false, 'Bas asks where the toilet is.']] },
    talk: { who: 'Bas, a friend, visiting your home', start: 'a', nodes: {
      a: ['Wat een leuk huis! Woon je hier alleen?', 'What a nice home! Do you live here alone?', 'Nee, ik woon hier met mijn partner.',
        [[['nee', 'met', 'samen', 'partner', 'vriend', 'vriendin', 'man', 'vrouw', 'kinderen', 'huisgenoot', 'huisgenoten'], 'O, gezellig!', 'Oh, how nice!', 'b'],
         [['ja', 'alleen'], 'Lekker rustig!', 'Nice and quiet!', 'b']], 1],
      b: ['Hoeveel slaapkamers heb je?', 'How many bedrooms do you have?', 'Twee slaapkamers.',
        [[['twee', 'drie', 'vier', '2', '3', '4'], 'Dan heb je ook een logeerkamer!', 'Then you also have a guest room!', 'c'],
         [['een', 'één', '1'], 'Eén slaapkamer is genoeg!', 'One bedroom is enough!', 'c']], 0],
      c: ['Waar staat je bureau?', 'Where is your desk?', 'Mijn bureau staat in de slaapkamer.',
        [[['geen', 'niet'], 'O, dan werk je zeker aan de keukentafel!', 'Oh, then you probably work at the kitchen table!', 'z'],
         [['in', 'bij', 'naast', 'voor', 'achter', 'slaapkamer', 'woonkamer', 'kamer', 'raam'], 'Handig!', 'Handy!', 'z']], 1],
      z: ['Echt een fijn huis. Bedankt voor de rondleiding!', 'Really a lovely home. Thanks for the tour!'] } },
    chunks: [['Kom binnen!', 'Come in!', 'welcoming'], ['Wil je iets drinken?', 'Would you like something to drink?', 'offering'], ['Voel je thuis.', 'Make yourself at home.', 'welcoming'], ['Wat mooi!', 'How beautiful!', 'complimenting'], ['Waar is de wc?', 'Where is the toilet?', 'asking']]
  },
  u12: {
    quick: [
      ['Wat eet je graag?', 'What do you like to eat?', 'Ik eet graag pasta en vis.'],
      ['Ga je vaak uit eten?', 'Do you often eat out?', 'Niet zo vaak. Eén keer per maand, met vrienden.'],
      ['Wat drink je bij het eten?', 'What do you drink with your meal?', 'Meestal water. In het weekend drink ik soms een glas wijn.']],
    twist: { say: 'Pardon, is deze jas van u? U vergeet hem bijna!', en: 'Excuse me, is this coat yours? You almost forgot it!', opts: [
      ['O ja, dank u wel! Dat is mijn jas.', true, 'You thank the waiter.'],
      ['Nee, die is niet van mij.', true, 'You answer the question.'],
      ['Een spa rood, graag.', false, 'The waiter asks about the coat.']] },
    talk: { who: 'a waiter in a café', start: 'a', nodes: {
      a: ['Goedemiddag! Wat wilt u drinken?', 'Good afternoon! What would you like to drink?', 'Een cappuccino, graag.',
        [[['koffie', 'cappuccino', 'thee', 'water', 'spa', 'cola', 'sap', 'bier', 'wijn', 'melk', 'latte', 'espresso', 'chocolademelk', 'frisdrank'], 'Komt eraan.', 'Coming up.', 'b'],
         [[], 'Sorry, dat hebben we niet. We hebben koffie, thee, sap en frisdrank.', "Sorry, we don't have that. We have coffee, tea, juice and soft drinks.", 'a2']], 1],
      a2: ['Wat wilt u drinken?', 'What would you like to drink?', 'Dan neem ik thee.',
        [[[], 'Komt eraan.', 'Coming up.', 'b']], 0],
      b: ['Wilt u ook iets eten?', 'Would you also like something to eat?', 'Ja, een tosti, graag.',
        [[['nee', 'niet', 'geen', 'alleen'], 'Prima.', 'Fine.', 'c'],
         [['tosti', 'broodje', 'soep', 'salade', 'taart', 'appeltaart', 'ja', 'graag', 'pannenkoek'], 'Lekker, komt eraan.', 'Tasty, coming up.', 'c']], 1],
      c: ['Is alles naar wens?', 'Is everything to your liking?', 'Ja, heel lekker. Mag ik afrekenen?',
        [[['afrekenen', 'rekening', 'betalen'], 'Natuurlijk. Dat is dan elf euro vijftig.', 'Of course. That will be eleven euros fifty.', 'z'],
         [['nee', 'koud', 'niet'], 'O, sorry! Ik breng meteen een nieuwe.', "Oh, sorry! I'll bring a new one right away.", 'z'],
         [['ja', 'lekker', 'goed', 'prima'], 'Fijn! Zeg het maar als u wilt afrekenen.', 'Good! Just say when you want to pay.', 'z']], 2],
      z: ['Dank u wel en nog een fijne dag!', 'Thank you and have a nice day!'] } },
    chunks: [['Mag ik de kaart?', 'May I have the menu?', 'asking'], ['Wat kunt u aanraden?', 'What can you recommend?', 'asking for advice'], ['Ik ben allergisch voor noten.', "I'm allergic to nuts.", 'explaining'], ['Mogen we afrekenen?', 'Can we pay, please?', 'asking'], ['Het was heerlijk, dank u.', 'It was delicious, thank you.', 'thanking']]
  },
  u13: {
    quick: [
      ['Welke dag van de week vind je het leukst?', 'Which day of the week do you like best?', 'Zaterdag. Dan werk ik niet en heb ik veel tijd.'],
      ['Wat doe je morgen om tien uur?', 'What are you doing tomorrow at ten?', 'Morgen om tien uur ben ik op mijn werk.'],
      ['Wanneer ben je jarig?', 'When is your birthday?', 'Ik ben op drie mei jarig.']],
    twist: { say: 'O, wacht even. Vrijdag om half vijf is toch niet vrij. Kan het ook om vijf uur?', en: "Oh, wait a moment. Friday at half past four isn't free after all. Could it be at five?", opts: [
      ['Ja, vijf uur is ook goed.', true, 'You accept the new time.'],
      ['Nee, dan kan ik niet. Kan het maandag?', true, 'You say no and suggest another day.'],
      ['Nul zes, twaalf, vierendertig, achtenvijftig, nul negen.', false, 'She asks about a new time.']] },
    talk: { who: "the assistant at your GP's practice, on the phone", start: 'a', nodes: {
      a: ['Huisartsenpraktijk De Linde, goedemorgen.', 'De Linde GP practice, good morning.', 'Goedemorgen. Ik wil graag een afspraak maken.',
        [[['ziek', 'pijn', 'koorts', 'hoest'], 'Vervelend. Dan maak ik een afspraak voor u.', "That's unpleasant. Then I'll make an appointment for you.", 'b'],
         [['afspraak'], 'Dat kan.', "That's possible.", 'b']], 1],
      b: ['Wat is uw naam en uw geboortedatum?', 'What is your name and your date of birth?', 'Ik heet Tom Byrne. Ik ben geboren op drie mei 1990.',
        [[[], 'Dank u.', 'Thank you.', 'c']], 0],
      c: ['Kunt u morgen om tien uur?', 'Can you make it tomorrow at ten?', 'Ja, dat is goed.',
        [[['nee', 'niet', 'helaas', 'werk'], 'Dan heb ik donderdag om half twee nog een plek.', 'Then I still have a slot on Thursday at half past one.', 'd'],
         [['ja', 'goed', 'prima', 'kan'], 'Prima, dan staat u morgen om tien uur genoteerd.', "Fine, then you're booked for tomorrow at ten.", 'z']], 1],
      d: ['Is donderdag om half twee goed?', 'Is Thursday at half past one OK?', 'Ja, dat is goed.',
        [[['nee', 'niet', 'helaas'], 'Dan bel ik u terug als er iets vrijkomt.', "Then I'll call you back when something comes free.", 'z'],
         [['ja', 'goed', 'prima', 'kan'], 'Prima, dan zie ik u donderdag.', "Fine, then I'll see you on Thursday.", 'z']], 1],
      z: ['Tot ziens!', 'Goodbye!'] } },
    chunks: [['Wanneer komt het u uit?', 'When suits you?', 'asking'], ['Dat komt mij goed uit.', 'That suits me well.', 'agreeing'], ['Kan het ook later?', 'Could it be later?', 'suggesting'], ['Ik moet helaas afzeggen.', 'Unfortunately I have to cancel.', 'apologising'], ['Klopt het dat de afspraak om drie uur is?', 'Is it right that the appointment is at three?', 'checking']]
  },
  u14: {
    quick: [
      ['Welke winkels zijn er bij jou in de buurt?', 'Which shops are there near you?', 'Er is een supermarkt, een bakker en een apotheek.'],
      ['Hoe kom je van je huis naar de supermarkt?', 'How do you get from your house to the supermarket?', 'Ik ga rechtdoor en dan de eerste straat links. Het is vijf minuten lopen.'],
      ['Wat vind je leuk aan jouw stad?', 'What do you like about your town?', 'Ik vind de oude straten en de markt leuk.']],
    twist: { say: 'O, sorry, nog één ding. Is de apotheek op zondag open?', en: 'Oh, sorry, one more thing. Is the pharmacy open on Sundays?', opts: [
      ['Nee, ik denk het niet. Op zondag zijn veel winkels dicht.', true, 'You answer as well as you can.'],
      ['Dat weet ik niet precies. Kijk even op internet.', true, 'Saying you don\'t know is fine, with a tip.'],
      ['Ga hier rechtdoor tot het stoplicht.', false, 'He now asks about the opening times.']] },
    talk: { who: 'a tourist with a map', start: 'a', nodes: {
      a: ['Pardon, mag ik u iets vragen?', 'Excuse me, may I ask you something?', 'Ja hoor, natuurlijk.',
        [[['nee', 'geen tijd', 'haast'], 'O, oké. Sorry dat ik stoor.', 'Oh, OK. Sorry to bother you.', 'z'],
         [['ja', 'natuurlijk', 'zeker', 'graag', 'tuurlijk'], 'Dank u!', 'Thank you!', 'b']], 1],
      b: ['Ik zoek het station. Is dat ver?', "I'm looking for the station. Is it far?", 'Nee, het is tien minuten lopen.',
        [[['weet', 'geen idee'], 'Geen probleem, ik vraag het iemand anders.', "No problem, I'll ask someone else.", 'z'],
         [['niet ver', 'nee', 'dichtbij', 'minuten', 'vlakbij'], 'O, gelukkig.', 'Oh, good.', 'c'],
         [['ver', 'bus', 'tram', 'ja'], 'O, dan neem ik misschien de bus.', "Oh, then maybe I'll take the bus.", 'c']], 1],
      c: ['Hoe loop ik daarheen?', 'How do I walk there?', 'Ga rechtdoor en dan de tweede straat links.',
        [[[], 'Dus eerst rechtdoor… Dank u wel!', 'So first straight on… Thank you!', 'z']], 0],
      z: ['Fijne dag nog!', 'Have a nice day!'] } },
    chunks: [['Pardon, weet u waar … is?', 'Excuse me, do you know where … is?', 'asking'], ['Is het ver lopen?', 'Is it far to walk?', 'asking'], ['Sorry, ik ben hier niet bekend.', "Sorry, I'm not from around here.", 'explaining'], ['Dus eerst rechtdoor en dan links?', 'So first straight on and then left?', 'checking'], ['Hartelijk bedankt!', 'Thank you very much!', 'thanking']]
  },
  u15: {
    quick: [
      ['Wat voor weer is het vandaag?', "What's the weather like today?", 'Het is koud en het regent. Er is veel wind.'],
      ['Wat draag je vandaag?', 'What are you wearing today?', 'Ik draag een spijkerbroek, een blauwe trui en zwarte schoenen.'],
      ['Welk seizoen vind je het mooist?', 'Which season do you like best?', 'Ik vind de lente het mooist. Dan is het niet te koud en niet te warm.']],
    twist: { say: 'Sorry, de kassa doet het even niet. Kun je over tien minuten terugkomen?', en: "Sorry, the till isn't working right now. Can you come back in ten minutes?", opts: [
      ['Ja hoor, dan drink ik eerst een kopje koffie.', true, 'You accept and say what you will do.'],
      ['Mag ik de jas dan even hier laten liggen?', true, 'A useful question: can they keep the coat for you?'],
      ['Meestal maat achtendertig.', false, 'The shop assistant asks you to come back later.']] },
    talk: { who: 'a shop assistant in a clothes shop', start: 'a', nodes: {
      a: ['Hoi! Kan ik je helpen?', 'Hi! Can I help you?', 'Ja, ik zoek een trui.',
        [[['nee', 'kijk', 'kijken', 'rond'], 'Prima, kijk maar rustig rond.', 'Fine, just have a look around.', 'z'],
         [['zoek', 'trui', 'jas', 'broek', 'shirt', 'schoenen', 'jurk', 'rok', 'sjaal', 'ja'], 'Natuurlijk.', 'Of course.', 'b']], 1],
      b: ['Welke maat heb je?', 'What size are you?', 'Maat achtendertig.',
        [[[], 'Even kijken…', 'Let me see…', 'c']], 0],
      c: ['Deze heb ik alleen nog in het zwart. Is dat goed?', 'I only have this one in black now. Is that OK?', 'Ja, zwart is mooi.',
        [[['nee', 'niet', 'liever', 'jammer'], 'Volgende week krijgen we nieuwe kleuren binnen.', "Next week we're getting new colours in.", 'z'],
         [['ja', 'goed', 'mooi', 'prima', 'oké'], 'Wil je hem passen? De paskamer is daar.', 'Do you want to try it on? The fitting room is over there.', 'z']], 1],
      z: ['Laat het maar weten als je hulp nodig hebt!', 'Let me know if you need help!'] } },
    chunks: [['Ik kijk even rond.', "I'm just looking.", 'answering'], ['Mag ik dit passen?', 'May I try this on?', 'asking'], ['Hij is te groot.', "It's too big.", 'explaining'], ['Heeft u dit ook in een andere kleur?', 'Do you have this in another colour?', 'asking'], ['Ik denk er nog even over na.', "I'll think about it.", 'staying vague politely']]
  },
  u16: {
    quick: [
      ['Wat doe je graag in je vrije tijd?', 'What do you like doing in your free time?', 'Ik lees graag en ik wandel veel.'],
      ['Hoe vaak sport je?', 'How often do you exercise?', 'Ik sport twee keer per week. Ik zwem en ik fiets.'],
      ['Welke hobby wil je nog leren?', 'Which hobby would you still like to learn?', 'Ik wil graag gitaar leren spelen.']],
    twist: { say: 'Zeg, ons koor zoekt nog nieuwe leden. Wil je een keer komen zingen?', en: 'Say, our choir is looking for new members. Do you want to come and sing some time?', opts: [
      ['Leuk! Maar ik kan niet zo goed zingen.', true, 'You react honestly.'],
      ['Nee, dank je. Zingen is niet echt iets voor mij.', true, 'You say no politely.'],
      ['Een Nederlandse serie, met Nederlandse ondertiteling.', false, 'Eva asks if you want to join the choir.']] },
    talk: { who: 'Eva, a colleague, at lunch', start: 'a', nodes: {
      a: ['Wat doe jij in het weekend?', 'What do you do at the weekend?', 'Ik sport en ik zie vrienden.',
        [[['sport', 'voetbal', 'tennis', 'zwem', 'fiets', 'hardloop', 'fitness', 'sportschool', 'dans', 'wandel'], 'Sportief!', 'Sporty!', 'b'],
         [['lees', 'boek', 'film', 'serie', 'muziek', 'game', 'gamen', 'kook', 'teken', 'schilder', 'tv'], 'Lekker rustig!', 'Nice and relaxed!', 'c'],
         [['werk', 'niks', 'niets', 'slaap', 'uitslapen'], 'Haha, dat is ook belangrijk!', "Haha, that's important too!", 'c']], 2],
      b: ['Hoe vaak sport je?', 'How often do you exercise?', 'Twee keer per week.',
        [[[], 'Goed bezig!', 'Good for you!', 'z']], 0],
      c: ['Wat vind je het leukst om te doen?', 'What do you like doing most?', 'Ik vind lezen het leukst.',
        [[[], 'Leuk! Dat doe ik ook graag.', 'Nice! I like doing that too.', 'z']], 0],
      z: ['Leuk om te horen. Fijn weekend straks!', 'Nice to hear. Have a nice weekend!'] } },
    chunks: [['Dat lijkt me leuk!', 'That sounds fun!', 'reacting'], ['Ik ook!', 'Me too!', 'agreeing'], ['Ik niet.', "I don't.", 'disagreeing'], ['Niet echt.', 'Not really.', 'staying vague politely'], ['Zin om mee te gaan?', 'Feel like coming along?', 'inviting']]
  },
  u17: {
    quick: [
      ['Wat doe je voor werk, of wat studeer je?', 'What do you do for work, or what do you study?', 'Ik ben programmeur. Ik werk bij een groot bedrijf.'],
      ['Hoeveel dagen per week werk je?', 'How many days a week do you work?', 'Ik werk vier dagen per week. Op vrijdag ben ik vrij.'],
      ['Wat vind je moeilijk aan je werk?', 'What do you find difficult about your work?', 'Ik vind de vergaderingen in het Nederlands moeilijk.']],
    twist: { say: 'Zeg, mijn collega zoekt een kok voor een feest. Heb je zin om te helpen?', en: 'Say, my colleague is looking for a cook for a party. Do you feel like helping?', opts: [
      ['Misschien! Wanneer is het feest?', true, 'You ask for more information first.'],
      ['Nee, sorry, ik heb echt geen tijd.', true, 'You say no politely.'],
      ['Ik werk als kok in een restaurant.', false, 'Peter asks if you want to help.']] },
    talk: { who: 'Peter, a new neighbour', start: 'a', nodes: {
      a: ['Werk je, of studeer je?', 'Do you work or study?', 'Ik werk.',
        [[['zoek', 'geen werk', 'werkloos'], 'Ik hoop dat je snel iets vindt!', 'I hope you find something soon!', 'z'],
         [['studeer', 'student', 'studie', 'universiteit', 'school', 'cursus', 'opleiding'], 'O, leuk!', 'Oh, nice!', 's'],
         [['werk', 'baan', 'ben'], 'O ja?', 'Oh yes?', 'w']], 2],
      s: ['Wat studeer je?', 'What are you studying?', 'Ik studeer economie.',
        [[[], 'Interessant!', 'Interesting!', 'z']], 0],
      w: ['Wat voor werk doe je?', 'What kind of work do you do?', 'Ik ben kok in een restaurant.',
        [[[], 'Interessant!', 'Interesting!', 'w2']], 0],
      w2: ['Vind je je werk leuk?', 'Do you like your job?', 'Ja, heel leuk. Mijn collega\'s zijn aardig.',
        [[['niet', 'nee', 'saai', 'moeilijk', 'zwaar'], 'Hm, dat is jammer.', "Hm, that's a pity.", 'z'],
         [['ja', 'leuk', 'fijn', 'goed', 'aardig'], 'Wat fijn!', 'How nice!', 'z']], 1],
      z: ['Leuk je te spreken! Tot ziens.', 'Nice talking to you! See you.'] } },
    chunks: [['Wat doe jij voor werk?', 'What do you do for work?', 'asking'], ['Ik ben op zoek naar werk.', "I'm looking for work.", 'explaining'], ['Dat valt wel mee.', "It's not that bad.", 'staying vague politely'], ['Ik weet het nog niet precies.', "I don't know exactly yet.", 'staying vague politely'], ['Mag ik even iets zeggen?', 'May I just say something?', 'interrupting politely']]
  },
  u18: {
    quick: [
      ['Wat is uw adres?', 'What is your address?', 'Mijn adres is Lindenlaan 27 in Utrecht.'],
      ['Wat is uw geboortedatum?', 'What is your date of birth?', 'Ik ben geboren op 12 april 1994.'],
      ['Kunt u uw achternaam spellen?', 'Can you spell your surname?', 'Ja: P, O, P, E, S, C, U.']],
    twist: { say: 'O, sorry, de printer doet het niet. Mag ik u het formulier per e-mail sturen?', en: "Oh, sorry, the printer isn't working. May I send you the form by email?", opts: [
      ['Ja, dat is goed. Moet ik het dan thuis invullen?', true, 'You agree and check what to do.'],
      ['Liever niet. Kan ik even wachten?', true, 'You say no politely and suggest something.'],
      ['Lindenlaan 27, in Oosterveld.', false, 'The employee asks about sending the form.']] },
    talk: { who: 'an employee at the town hall desk', start: 'a', nodes: {
      a: ['Goedemorgen. Waarmee kan ik u helpen?', 'Good morning. How can I help you?', 'Ik wil me inschrijven op mijn nieuwe adres.',
        [[['paspoort', 'identiteitskaart', 'id-kaart'], 'Een nieuw paspoort? Daarvoor heeft u een afspraak nodig.', 'A new passport? You need an appointment for that.', 'z'],
         [['inschrijven', 'adres', 'verhuisd', 'verhuizen', 'nieuw'], 'Dat kan hier.', 'You can do that here.', 'b'],
         [['afspraak'], 'Prima, dan bent u hier goed.', "Fine, then you're in the right place.", 'b']], 1],
      b: ['Wat is uw naam?', 'What is your name?', 'Mijn naam is Elena Popescu.',
        [[[], 'Dank u.', 'Thank you.', 'c']], 0],
      c: ['Kunt u uw achternaam spellen?', 'Can you spell your surname?', 'P, O, P, E, S, C, U.',
        [[[], 'Dank u.', 'Thank you.', 'd']], 0],
      d: ['En wat is uw nieuwe adres?', 'And what is your new address?', 'Lindenlaan 27 in Oosterveld.',
        [[[], 'Dank u wel. U krijgt binnen een week een brief.', 'Thank you. You will get a letter within a week.', 'z']], 0],
      z: ['Nog een fijne dag!', 'Have a nice day!'] } },
    chunks: [['Ik heb een afspraak om tien uur.', 'I have an appointment at ten.', 'explaining'], ['Kunt u dat spellen?', 'Could you spell that?', 'asking for clarity'], ['Wat moet ik hier invullen?', 'What do I need to fill in here?', 'asking'], ['Ik begrijp deze brief niet helemaal.', "I don't fully understand this letter.", 'asking for help'], ['Kunt u dat langzamer zeggen?', 'Could you say that more slowly?', 'asking again']]
  },
  u19: {
    quick: [
      ['Wat doe je als je ziek bent?', 'What do you do when you are ill?', 'Ik blijf thuis, ik drink veel water en ik slaap veel.'],
      ['Wanneer ga je naar de huisarts?', 'When do you go to the GP?', 'Ik ga naar de huisarts als ik heel ziek ben.'],
      ['Wat koop je bij de drogist?', "What do you buy at the chemist's?", 'Ik koop daar paracetamol, tandpasta en shampoo.']],
    twist: { say: 'O, wacht! Sander is vandaag ook ziek. Kun je de klant zelf even bellen?', en: 'Oh, wait! Sander is ill today too. Can you call the client yourself?', opts: [
      ['Ja, dat doe ik. Ik bel hem straks.', true, 'You say yes and when you will do it.'],
      ['Ik voel me echt te ziek. Kun jij hem bellen?', true, 'You explain and ask for help.'],
      ['Ik heb hoofdpijn en koorts.', false, 'She asks you to call the client.']] },
    talk: { who: "the assistant at the GP's practice, on the phone", start: 'a', nodes: {
      a: ['Huisartsenpraktijk, goedemorgen. Wat kan ik voor u doen?', 'GP practice, good morning. What can I do for you?', 'Ik ben ziek. Ik heb koorts en hoofdpijn.',
        [[['recept', 'medicijn', 'medicijnen'], 'Voor een herhaalrecept kunt u de receptenlijn bellen.', 'For a repeat prescription you can call the prescription line.', 'z'],
         [['koorts', 'hoofdpijn', 'buikpijn', 'keelpijn', 'ziek', 'pijn', 'hoest', 'verkouden', 'misselijk', 'griep'], 'Vervelend voor u.', "That's unpleasant for you.", 'b'],
         [['afspraak'], 'Dat kan.', "That's possible.", 'b']], 1],
      b: ['Hoe lang heeft u dat al?', 'How long have you had that?', 'Sinds gisteren.',
        [[['week', 'weken', 'lang'], 'Dan wil de dokter u vandaag zien.', 'Then the doctor wants to see you today.', 'c'],
         [['gisteren', 'vandaag', 'vannacht', 'sinds', 'dag', 'dagen'], 'Dan is het misschien griep. Rust goed uit en drink veel.', 'Then it may be the flu. Rest well and drink a lot.', 'c']], 1],
      c: ['Wilt u vandaag langskomen?', 'Do you want to come by today?', 'Ja, graag. Hoe laat?',
        [[['nee', 'niet', 'morgen'], 'Prima. Bel ons morgen als het niet beter gaat.', "Fine. Call us tomorrow if it isn't getting better.", 'z'],
         [['ja', 'graag', 'goed', 'kan', 'hoe laat'], 'U kunt om half twaalf komen.', 'You can come at half past eleven.', 'z']], 1],
      z: ['Beterschap!', 'Get well soon!'] } },
    chunks: [['Ik voel me niet lekker.', "I don't feel well.", 'explaining'], ['Ik heb hier pijn.', 'It hurts here.', 'explaining'], ['Het spijt me, ik kan vandaag niet komen.', "I'm sorry, I can't come today.", 'apologising'], ['Beterschap!', 'Get well soon!', 'wishing well'], ['Hoe vaak moet ik dit innemen?', 'How often do I have to take this?', 'asking']]
  },
  u20: {
    quick: [
      ['Wat heb je vorig weekend gedaan?', 'What did you do last weekend?', 'Ik heb uitgeslapen en ik heb met vrienden gegeten.'],
      ['Wat heb je gisteren gegeten?', 'What did you eat yesterday?', 'Gisteren heb ik pasta met groente gegeten.'],
      ['Waar ben je op vakantie geweest?', 'Where have you been on holiday?', 'Vorig jaar ben ik naar Spanje gegaan. Het was heel mooi.']],
    twist: { say: 'Zeg, heb je zondag nog naar de voetbalwedstrijd gekeken?', en: 'Say, did you watch the football match on Sunday?', opts: [
      ['Nee, die heb ik gemist. Wie heeft er gewonnen?', true, 'You answer and ask back.'],
      ['Ja! Het was een mooie wedstrijd.', true, 'You answer the question.'],
      ['Zaterdag ben ik naar Utrecht gegaan.', false, 'Fleur asks about the match on Sunday.']] },
    talk: { who: 'Fleur, a colleague, on Monday morning', start: 'a', nodes: {
      a: ['Goedemorgen! Hoe was je weekend?', 'Good morning! How was your weekend?', 'Leuk! Ik heb veel gedaan.',
        [[['niet', 'saai', 'slecht', 'ziek', 'moe'], 'O, wat jammer.', 'Oh, what a pity.', 'b2'],
         [['leuk', 'goed', 'fijn', 'gezellig', 'prima', 'lekker', 'mooi', 'druk'], 'Fijn!', 'Great!', 'b']], 1],
      b: ['Wat heb je gedaan?', 'What did you do?', 'Ik heb gefietst en ik ben naar een feest gegaan.',
        [[[], 'Leuk!', 'Nice!', 'c']], 0],
      b2: ['Wat is er gebeurd?', 'What happened?', 'Ik was ziek.',
        [[[], 'O, vervelend! Rustig aan vandaag, hè.', 'Oh, how unpleasant! Take it easy today.', 'c']], 0],
      c: ['En zondag? Wat heb je zondag gedaan?', 'And Sunday? What did you do on Sunday?', 'Zondag heb ik uitgeslapen.',
        [[['niks', 'niets', 'thuis', 'bank', 'uitgeslapen', 'geslapen', 'rust'], 'Heerlijk, zo\'n rustige zondag!', 'Lovely, a quiet Sunday like that!', 'z'],
         [['heb', 'ben'], 'Wat een druk weekend!', 'What a busy weekend!', 'z']], 1],
      z: ['Nou, fijne week!', 'Well, have a nice week!'] } },
    chunks: [['Hoe was je weekend?', 'How was your weekend?', 'asking'], ['Het was heel gezellig.', 'It was really nice.', 'reacting'], ['Niet zo bijzonder.', 'Nothing special.', 'staying vague politely'], ['Vertel!', 'Tell me!', 'encouraging'], ['Wat leuk om te horen!', 'How nice to hear!', 'reacting']]
  },
  u21: {
    quick: [
      ['Wat ga je volgend weekend doen?', 'What are you going to do next weekend?', 'Ik ga met vrienden naar het strand. Zondag ga ik naar mijn ouders.'],
      ['Zullen we een keer koffie drinken? Wanneer kun jij?', 'Shall we have coffee some time? When can you?', 'Leuk! Ik kan woensdagmiddag of zaterdagochtend.'],
      ['Wat neem je mee naar een verjaardag?', 'What do you bring to a birthday party?', 'Ik neem een cadeautje of bloemen mee.']],
    twist: { say: 'O, nog iets: mijn broer komt ook, met zijn hond. Is dat goed?', en: 'Oh, one more thing: my brother is coming too, with his dog. Is that OK?', opts: [
      ['Ja hoor, gezellig!', true, 'You say yes.'],
      ['Ja, maar ik ben een beetje bang voor honden.', true, 'You say yes and explain your worry.'],
      ['Ik eet geen vlees.', false, 'Jesse asks about his brother and the dog.']] },
    talk: { who: 'Jesse, a friend, on the phone', start: 'a', nodes: {
      a: ['Hé! Zullen we zaterdag naar de markt gaan?', 'Hey! Shall we go to the market on Saturday?', 'Ja, leuk!',
        [[['nee', 'niet', 'helaas', 'jammer', 'druk'], 'O, jammer.', 'Oh, too bad.', 'a2'],
         [['ja', 'leuk', 'goed', 'prima', 'graag', 'gezellig', 'zeker'], 'Top!', 'Great!', 'b']], 1],
      a2: ['Kun je zondag wel?', 'Can you do Sunday?', 'Ja, zondag kan ik wel.',
        [[['nee', 'niet', 'helaas'], 'Oké, dan een andere keer!', 'OK, another time then!', 'z'],
         [['ja', 'wel', 'kan', 'goed', 'prima'], 'Top!', 'Great!', 'b']], 1],
      b: ['Hoe laat zullen we afspreken?', 'What time shall we meet?', 'Om tien uur?',
        [[[], 'Goed, dat is prima.', "Good, that's fine.", 'c']], 0],
      c: ['Zal ik je ophalen, of zien we elkaar bij de markt?', 'Shall I pick you up, or shall we meet at the market?', 'Haal me maar op!',
        [[['ophalen', 'haal', 'bij mij'], 'Oké, ik kom je ophalen.', "OK, I'll come and pick you up.", 'z'],
         [['markt', 'daar', 'elkaar'], 'Oké, dan zie ik je bij de markt.', "OK, then I'll see you at the market.", 'z']], 0],
      z: ['Leuk! Tot dan!', 'Nice! See you then!'] } },
    chunks: [['Heb je zin om …?', 'Do you feel like …?', 'inviting'], ['Dat klinkt goed!', 'That sounds good!', 'agreeing'], ['Helaas kan ik dan niet.', "Unfortunately I can't then.", 'saying no politely'], ['Misschien een andere keer?', 'Maybe another time?', 'suggesting'], ['Ik laat het je nog weten.', "I'll let you know.", 'staying vague politely']]
  }
};

/* Can-do task at the end of each A1 unit test: one real-life task, scored with a short rubric.
   kind: 'speak' = leave a voicemail (30–60 seconds), 'write' = write a short message.
   [kind, can-do statement, situation, the 3 points to cover, a model answer] */
window.NL_TASKS = {
  u1: ['write', 'I can introduce myself in a short message.', 'Your Dutch course has a class group chat. Write a short message to introduce yourself.', ['Your name and where you are from', 'Where you live and since when', 'Your work or study'], 'Hallo allemaal! Ik heet Tom en ik kom uit Ierland. Ik woon sinds twee weken in Utrecht. Ik ben programmeur en ik leer elke dag Nederlands. Tot volgende week!'],
  u2: ['speak', 'I can leave a short phone message about shopping.', "You are at the supermarket. You call your housemate, but they don't answer. Leave a voicemail.", ['Say who you are and where you are', 'Say what you are buying', 'Ask if they need something'], 'Hoi Sanne, met Alex. Ik ben nu in de supermarkt. Ik koop brood, melk en kaas. Heb jij nog iets nodig? Bel me even terug. Doei!'],
  u3: ['write', 'I can make a plan with a friend in a message.', 'Write a message to a friend to go out together this week.', ['Ask if they have time (which day)', 'Suggest something to do', 'Suggest a time and a place to meet'], 'Hoi Lisa! Heb je vrijdagavond tijd? Zullen we naar de film gaan? De film begint om acht uur. Zullen we om half acht afspreken bij het station? Groetjes, Daan'],
  u4: ['speak', 'I can say on the phone that I am late and when I will arrive.', "Your train is late. You call your friend who is waiting for you, but they don't answer. Leave a voicemail.", ['Say who you are and that your train is late', 'Say what time you will arrive', 'Say where you will meet'], 'Hoi Mila, met Tom. Mijn trein heeft vertraging. Ik ben om half acht in Utrecht, niet om zeven uur. Ik zie je op het station, bij spoor vijf. Tot straks!'],
  u10: ['write', 'I can write a few sentences about my family.', 'Your class group chat asks everybody to tell something about their family. Write a short message.', ['Who is in your family', 'Where they live', 'When or how often you see them'], 'Hallo! Ik heb een kleine familie. Mijn ouders wonen in Ierland. Ik heb één broer. Hij woont in Londen. Ik zie mijn familie twee keer per jaar: met Kerst en in de zomer.'],
  u11: ['speak', 'I can report a problem in my home by phone.', 'The heating in your flat is broken. You call your landlord and get the voicemail. Leave a message.', ['Say who you are and your address', 'Say what is broken', 'Ask when someone can come'], 'Goedemiddag, met Tom Byrne van de Lindenlaan 12. De verwarming in de woonkamer doet het niet. Kan er deze week iemand komen? Mijn nummer is 06 12 34 56 78. Dank u wel.'],
  u12: ['write', 'I can book a table in a short email.', 'Write a short email to a restaurant to book a table.', ['The day and the time', 'How many people', 'One wish (for example vegetarian, or a table by the window)'], 'Beste meneer, mevrouw, ik wil graag een tafel reserveren voor zaterdag om zeven uur, voor vier personen. Eén persoon is vegetarisch. Met vriendelijke groet, Linda de Vries'],
  u13: ['speak', 'I can change an appointment by phone.', 'You have an appointment at the hairdresser on Friday, but you cannot come. You call and get the voicemail. Leave a message.', ['Say your name and when your appointment is', "Say that you can't come", 'Ask for another day or time'], 'Goedemiddag, met Yusuf Demir. Ik heb een afspraak op vrijdag om half vijf. Helaas kan ik dan niet. Kan het ook maandag of dinsdag? Mijn nummer is 06 12 34 56 78. Dank u wel.'],
  u14: ['write', 'I can explain the way in a short message.', 'A friend is coming to visit you by train. Write a message: how do they get from the station to your house?', ['Where to go first from the station', 'Which streets or turns (left, right, straight on)', 'How long it takes, or a landmark near your house'], 'Hoi Bas! Ga bij het station rechtdoor tot het stoplicht. Dan neem je de tweede straat links. Mijn huis is nummer 8, naast de bakker. Het is tien minuten lopen. Tot zo!'],
  u15: ['speak', 'I can talk about the weather and what to wear.', "Tomorrow you go on a day trip with a friend. You call them, but they don't answer. Leave a voicemail.", ['Say what the weather will be tomorrow', 'Say what you will wear', 'Tell your friend what to bring'], 'Hoi Sophie, met Anna. Morgen wordt het koud en het gaat regenen. Ik draag mijn warme jas en mijn laarzen. Neem een paraplu mee! Tot morgen.'],
  u16: ['write', 'I can write about my free time and ask about a club.', 'A sports club in your town is looking for new members. Write a short message to the club.', ['What you like to do in your free time', 'How often you exercise or do your hobby', 'Ask one question (the price, the day, the time)'], 'Hallo, ik zwem graag en ik speel tennis. Ik sport twee keer per week. Ik wil graag lid worden. Hoeveel kost het per maand? Groeten, Tariq'],
  u17: ['speak', 'I can say what I do and what I want, by phone.', 'You call a language school about a Dutch course and get the voicemail. Leave a message.', ['Say who you are', 'Say what you do (work or study)', 'Say what you want and which days you can'], 'Goedemorgen, met Ling Chen. Ik werk vier dagen per week als kok. Ik wil graag een cursus Nederlands doen. Ik kan op maandag en vrijdag. Kunt u mij terugbellen? Dank u wel.'],
  u18: ['write', 'I can write a short formal email to an office.', 'You have moved. Write a short email to the town hall (gemeente).', ['Your name and your new address', 'Why you write (you want to register)', 'Ask for an appointment (which days you can)'], 'Geachte heer, mevrouw, mijn naam is Elena Popescu. Ik woon sinds 1 mei op de Lindenlaan 27 in Oosterveld. Ik wil me graag inschrijven. Kan ik een afspraak maken op dinsdag of woensdag? Met vriendelijke groet, Elena Popescu'],
  u19: ['speak', 'I can call in sick at work.', "You are ill. You call your manager before work, but they don't answer. Leave a voicemail.", ['Say who you are and that you are ill', 'Say what is wrong', 'Say when you think you are back, or what about your appointments'], 'Goedemorgen Marieke, met Joost. Ik ben ziek. Ik heb koorts en hoofdpijn. Ik kom vandaag niet werken. Mijn afspraak van twee uur moet helaas naar volgende week. Ik bel morgen weer.'],
  u20: ['write', 'I can write what I did last weekend.', 'A friend asks: "Hoe was je weekend?" Write a short message back.', ['What you did on Saturday', 'What you did on Sunday', 'How it was'], 'Hoi Ravi! Zaterdag ben ik naar Amsterdam gegaan. We hebben langs de grachten gewandeld. Zondag heb ik uitgeslapen en appeltaart gegeten. Het was een heel leuk weekend!'],
  u21: ['speak', 'I can invite someone and make plans by phone.', "You are planning a barbecue. You call a friend to invite them, but they don't answer. Leave a voicemail.", ['Say what it is and when', 'Say where it is', 'Ask them to bring something or to let you know'], 'Hoi Jesse, met Amira. Zaterdag geef ik een barbecue, om vijf uur. Het is bij mij thuis, in de tuin. Kun jij salade meenemen? Laat je even weten of je komt?']
};
