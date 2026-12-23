/* ---------- content ---------- */
const UNITS = ['Passport', 'Havenstraat'];

/* every Dutch word on screen can be tapped */
const GLOSS = Object.fromEntries(`goedemorgen:good morning|goedenavond:good evening|goedenacht:good night|wat:what|is:is|uw:your (formal)|naam:name|ik:I|ben:am|kunt:can (formal)|u:you (formal)|dat:that|spellen:spell|waar:where|komt:come(s)|vandaan:from|kom:come|uit:from, out of|engeland:England|londen:London|en:and|oud:old|jaar:year(s)|vijfendertig:thirty-five|woont:live(s)|woon:live|nu:now|nog:still, yet|hier:here|werk:work, job|verpleegkundige:nurse|vreemd:strange|staat:says, stands|sorry:sorry|zegt:say(s)|zeg:say|in:in|de:the|havenstraat:Harbour Street|nummer:number|twaalf:twelve|al:already, for|twee:two|nee:no|niet:not|het:the, it|kijk:look|dit:this|foto:photo|mijn:my|gezicht:face|maar:but|welkom:welcome|thuis:home|eindelijk:at last|je:you, your|koffer:suitcase|heb:have|hebt:have|geen:no, not a|grappig:funny|telefoon:phone|wie:who|jij:you|jou:you|ken:know (a person)|we:we|gaan:go|ga:go(ing)|naar:to|huis:house|politie:police|kijkt:is looking|kom!:come!|snel:quick(ly)|klein:small|gezellig:cosy, lovely|ons:our|drinkt:drink(s)|koffie:coffee|zonder:without|melk:milk|toch:right?|ja:yes|hoe:how|weet:know (a fact)|bent:are|kat:cat|heet:am called|dan:then|met:with|vertrouw:trust|morgen:tomorrow|negen:nine|half:half|acht:eight|tien:ten|uur:o'clock, hour|om:at|kaas:cheese|boterham:slice of bread|hou:love, hold|houdt:love(s)|van:of, from|lekker:tasty|vind:find, think|vindt:finds, thinks|wil:want|graag:gladly, please|dank:thank|thee:tea|hagelslag:chocolate sprinkles|eet:eat(s)|drink:drink|altijd:always|nooit:never|nieuw:new|buurvrouw:neighbour (woman)|mevrouw:Mrs, madam|zus:sister|broer:brother|familie:family|moeder:mother|vader:father|woonde:lived|was:was|gisteren:yesterday|hier!:here!|had:had|jouw:your|die:that one, who|ook:also, too|mag:may|brood:bread|broodje:bread roll|broodjes:bread rolls|alstublieft:please / here you are|hoeveel:how much|kost:costs|euro:euro|vijf:five|drie:three|alles:everything, all|gewone:usual|bon:receipt|brug:bridge|zonder!:without!|robin:Robin|alex:Alex|metin:you|laat:late|te:too|heen:(to) where|bakker:baker(y)|goed:good|bang:afraid|kijken:look|lief:sweet, dear|moe:tired|slaap:sleep|slapen:to sleep|bed:bed|dood:dead|beter:better|een:a, one|geef:give|sleutel:key|jas:coat|kaartje:ticket|zak:pocket|water:water|boot:boat|aan:on, at|terug:back|alleen:only, alone|koud:cold|wacht:wait|kwart:quarter|over:past, over|voor:before, for|zie:see|mmf:mmf (a grunt)|hmm:hmm|eh:er, um|daar:there|echt:really|vraag:question, ask|hè:eh?|dag:hello, bye|welke:which|iets:something|iemand:someone|natuurlijk:of course|anders:else|verder:further, else|mooi:nice|zo:so|wanneer:when|eten:eat|buiten:outside|denkt:thinks|wit:white (a surname)`.split('|').map(x => x.split(':')));

const listen = (title, lines, ifs) => ({ t: 'listen', title, lines, ...ifs });
const ask = (q, opts, why) => ({ t: 'ask', q, opts, why });
const gap = (before, after, right, others, en) => ({ t: 'gap', before, after, right, others, en });
const tip = (title, rows) => ({ t: 'tip', title, rows });
const scene = (art, kicker, title, text, more) => ({ t: 'scene', art, kicker, title, text, ...more });
const clue = (title, nl, en, ifs) => ({ t: 'clue', title, nl, en, ...ifs });
const choose = (flag, title, them, opts) => ({ t: 'choose', flag, title, them, opts });
const opt = (nl, en, then) => ({ nl, en, then });
const talk = (title, bye, shaky, turns, more) => ({ t: 'talk', title, bye, shaky, turns, ...more });
const turn = (them, goal, model, ways, hint) => ({ them, goal, model, ways, hint: hint || `Start with “${model.split(' ').slice(0, model.split(' ').length > 2 ? 2 : 1).join(' ').replace(/[.,!?]$/, '')} …”` });
const write = (title, task, need, model) => ({ t: 'write', title, task, need, model });
const end = (art, title, text) => ({ t: 'end', art, title, text });

/* accepted ways to say the things that come back again and again */
const NAME = '(?:ik ben|ik heet|mijn naam is) metin|metin';
const FROM = '(?:ik kom|ik ben)(?: oorspronkelijk)? uit engeland|uit engeland|engeland|ik ben engels';
const AGE = 'ik ben (?:35|vijfendertig|vijf en dertig)(?: jaar(?: oud)?)?|(?:35|vijfendertig)(?: jaar)?';
const JOB = 'ik ben (?:een )?(?:verpleegkundige|verpleger|verpleegster)|ik werk als (?:een )?verpleegkundige|ik werk in (?:een|het) ziekenhuis|verpleegkundige';
const NOTALEX = 'ik ben alex niet|ik ben niet alex|ik heet niet alex|dat ben ik niet';

const EPS = [
  /* ================= UNIT 1 · PASSPORT ================= */
  { unit: 0, title: 'Passport control', goal: 'Say your name, age, country and job.', steps: [
    scene('airport', 'Rotterdam · 23:40', 'Nothing to declare', 'Your flight is late. Your suitcase is still in London. The officer at desk four has stamped forty thousand people and liked none of them.<br><br>You are next.', { go: 'Step up' }),
    listen('At desk four', [['Officer', 'Goedenavond. Wat is uw naam?'], ['Metin', 'Ik ben Metin.'], ['Officer', 'Kunt u dat spellen?'], ['Metin', 'M, E, T, I, N.'], ['Officer', 'Hoe oud bent u?'], ['Metin', 'Ik ben vijfendertig jaar.'], ['Officer', 'Waar komt u vandaan?'], ['Metin', 'Ik kom uit Engeland.']]),
    ask('What did the officer want to know after your name?', ['How old you are', 'Where your suitcase is', 'Where you live'], '“Hoe oud bent u?” = How old are you? (You spelled your name first.)'),
    gap('Waar komt u', '?', 'vandaan', ['nu', 'koffie'], 'Where do you come from?'),
    gap('Hoe', 'bent u?', 'oud', ['laat', 'goed'], 'How old are you?'),
    tip('Two words for “you”', ['<b>u</b>: officials and strangers. Wat is <b>uw</b> naam?', '<b>je</b>: friends and family. Wat is <b>je</b> naam?']),
    talk('At the desk', 'Dank u. Een moment…', 'Hm. Een moment… een lang moment.', [
      turn('Goedenavond. Wat is uw naam?', 'Give your name.', 'Ik ben Metin.', NAME),
      turn('Kunt u dat spellen?', 'Spell Metin.', 'M, E, T, I, N.', '(?:dat is )?m e t i n'),
      turn('Hoe oud bent u?', 'You’re thirty-five.', 'Ik ben vijfendertig jaar.', AGE),
      turn('Waar komt u vandaan?', 'You’re from England.', 'Ik kom uit Engeland.', FROM),
      turn('En wat is uw werk?', 'You’re a nurse.', 'Ik ben verpleegkundige.', JOB)]),
    write('Arrival card', 'Fill in your card: your name, and where you’re from.', [[/\b(ik ben|ik heet|mijn naam is) metin\b/, 'your name'], [/\bik (kom uit|ben uit) engeland\b/, 'where you’re from']], 'Ik ben Metin. Ik kom uit Engeland.'),
    end('airport', '“Vreemd…”', 'The officer looks at the screen, then at you, then at the screen. Then puts down the coffee.<br><br>Officials never put down the coffee.')] },

  { unit: 0, title: 'The wrong name', goal: 'Say that something is wrong.', steps: [
    listen('The screen', [['Officer', 'Vreemd. Hier staat: u woont in de Havenstraat, nummer twaalf. Al twee jaar.'], ['Metin', 'Sorry, wat zegt u?'], ['Officer', 'Kijk. Dit is uw foto. Uw naam is Alex de Wit.'], ['Metin', 'Dat is mijn gezicht, maar dat is niet mijn naam!']]),
    ask('What is wrong with the photo?', ['It has your face and another name', 'It is very old', 'It shows another face'], '“Dat is mijn gezicht, maar dat is niet mijn naam.”'),
    scene('airport', 'On the screen', 'Alex de Wit', 'Your nose. Your eyebrows. The small scar you got at seven, falling off a wall in a country Alex may never have seen.<br><br>Born the same day as you. Same height. Better haircut.'),
    clue('Passport: Alex de Wit', 'Naam: Alex de Wit. Havenstraat twaalf. Vijfendertig jaar.', 'Alex is your age, has your face, and lives at Havenstraat 12.'),
    gap('Dat is mijn', ', maar niet mijn naam.', 'gezicht', ['huis', 'koffer'], 'That is my face, but not my name.'),
    ask('“I am not Alex.”', ['Ik ben Alex niet.', 'Ik niet ben Alex.'], 'The verb stays second. “Niet” comes later.'),
    tip('Saying no', ['Ik ben Alex <b>niet</b>.', 'Dat is <b>niet</b> mijn naam.']),
    talk('Convince the officer', 'U kunt gaan. Welkom thuis.', 'Alex… u praat vreemd. U bent moe. Welkom thuis.', [
      turn('U bent Alex de Wit.', 'No! Give your own name.', 'Nee, ik ben Metin.', `(?:nee )?(?:${NAME}|${NOTALEX})`),
      turn('Mmf… Havenstraat… hmm…', 'You didn’t catch that. Ask politely.', 'Sorry, wat zegt u?', 'wat zegt u|kunt u dat (?:nog een keer )?(?:herhalen|zeggen)(?: alstublieft)?|ik (?:begrijp|versta) (?:u|het) niet'),
      turn('U woont in de Havenstraat.', 'No, you live in London (Londen).', 'Nee, ik woon in Londen.', 'ik woon in londen|ik woon niet in de havenstraat|ik woon daar niet|ik woon niet hier'),
      turn('Maar dit is uw foto.', 'Say it is not your name.', 'Dat is niet mijn naam.', `(?:maar )?(?:dat is niet mijn naam|zo heet ik niet|${NOTALEX})`)]),
    write('A statement', 'Write two sentences: you are not Alex, and where you live.', [[/\bik (ben alex niet|ben niet alex|heet niet alex)\b/, 'that you are not Alex'], [/\bik woon in londen\b/, 'where you live']], 'Ik ben Alex niet. Ik woon in Londen.'),
    end('airport', '“Welkom thuis.”', 'The officer hands you Alex’s passport and waves you through, visibly delighted to make you somebody else’s problem.<br><br>Behind the glass doors, someone holds a sign: <b>ALEX</b>.')] },

  { unit: 0, title: 'Robin', goal: 'Say what you have and don’t have.', steps: [
    scene('airport', 'Arrivals', 'The sign', 'The person holding it has wet hair, a red nose and the face of someone who has waited three hours. Or three weeks.<br><br>Then they see you, and their whole face opens.'),
    listen('Robin', [['Robin', 'Alex! Eindelijk! Waar is je koffer?'], ['Metin', 'Ik ben Alex niet. En ik heb geen koffer.'], ['Robin', 'Niet grappig. Heb je je telefoon?'], ['Metin', 'Nee, ik heb geen telefoon. Wie ben jij?'], ['Robin', 'Ik ben Robin! Kom, we gaan naar huis. De politie kijkt.']]),
    ask('Why does Robin want to leave now?', ['The police are watching', 'Robin is tired', 'The last train is going'], '“De politie kijkt.”'),
    gap('Ik heb', 'koffer.', 'geen', ['niet', 'al'], 'I have no suitcase.'),
    gap('We gaan naar', '.', 'huis', ['melk', 'naam'], 'We’re going home.'),
    tip('geen or niet?', ['<b>geen</b> + thing: Ik heb <b>geen</b> telefoon.', '<b>niet</b> for the rest: Dat is <b>niet</b> grappig.']),
    talk('Talk to Robin', 'Stop. Kom mee. Nu.', 'Jij praat vreemd vandaag… Kom. Nu.', [
      turn('Alex! Eindelijk!', 'Say you are not Alex.', 'Ik ben Alex niet.', `(?:nee )?(?:${NOTALEX})`),
      turn('Hoe heet je dan?', 'Give your name.', 'Ik heet Metin.', NAME),
      turn('Waar is je telefoon?', 'You have no phone.', 'Ik heb geen telefoon.', 'ik heb geen telefoon|geen telefoon'),
      turn('Ik ben Robin. Dat weet je toch?', 'You don’t know Robin.', 'Sorry, ik ken je niet.', 'ik ken (?:je|jou|robin) niet|ik weet niet wie (?:je|jij) bent|wie ben (?:je|jij)')]),
    choose('car', 'Two police officers are walking your way.', 'Kom! Snel!', [
      opt('Ja, ik kom.', 'Yes, I’m coming.', 'You take the stranger’s hand. It is warm, and it knows exactly how to hold yours.'),
      opt('Nee, ik ga niet.', 'No, I’m not going.', 'You walk to the police. The taller officer beams. “Alex! Jij ook hier?” You walk back to Robin, very fast.')]),
    write('A note to yourself', 'In the car. Write one thing you have (a passport: een paspoort) and one thing you don’t.', [[/\bik heb (wel )?een [a-z]+/, '“Ik heb een …”'], [/\bgeen [a-z]+/, '“… geen …”']], 'Ik heb een paspoort. Ik heb geen telefoon.'),
    end('car', 'Rain on the ring road', 'Robin drives with one hand. The other rests, without asking, on your knee.<br><br>You should say something. You find you don’t yet know the word for it.')] },

  { unit: 0, title: 'Havenstraat 12', goal: 'Ask questions and find out the truth.', steps: [
    scene('house', '00:55', 'Home, apparently', 'A narrow house with a blue door. On the step sits a black cat called Minister.<br><br>Robin is fooled. The police are fooled. Border control is fooled. Minister takes one look at you and leaves.'),
    scene('car', 'On the doorstep', 'The long silence', 'Robin has not said a word since your little walk to the police. At the door: “Niet meer doen.” Don’t do that again.', { unless: 'car' }),
    scene('house', 'On the doorstep', 'Hands', 'Robin still has your hand, and needs the other one for the key, and solves this by dropping the key.', { if: 'car' }),
    listen('A house you don’t know', [['Robin', 'Dit is ons huis.'], ['Metin', 'Het is klein, maar gezellig.'], ['Robin', 'Jij drinkt koffie zonder melk, toch?'], ['Metin', 'Ja. Hoe weet je dat?'], ['Robin', 'Jij bent Alex. Ik ken je.']]),
    ask('What is frightening about the coffee?', ['Robin knows how you drink it', 'It is cold', 'There is no milk in the house'], '“Hoe weet je dat?”'),
    gap('Jij drinkt koffie', 'melk.', 'zonder', ['met', 'voor'], 'You drink coffee without milk.'),
    ask('Which is a question?', ['Is dit mijn huis?', 'Dit is mijn huis.'], 'In a yes/no question the verb goes first.'),
    tip('Asking', ['<b>Is</b> dit mijn huis?', '<b>Waar</b> is Alex? <b>Wie</b> is dat?']),
    scene('bedroom', '02:10', 'Under the bed', 'You can’t sleep in a stranger’s pyjamas, however well they fit.<br><br>Something under the bed buzzes. One message.'),
    clue('The hidden phone', 'Vertrouw Robin niet. Morgen, negen uur. Alex', 'Don’t trust Robin. Tomorrow, nine o’clock. Alex'),
    ask('What does the message tell you?', ['Don’t trust Robin', 'Call Robin', 'Go back to London'], '“Vertrouw Robin niet.”'),
    scene('bedroom', '02:12', 'Footsteps', 'The stairs creak. The door opens. Robin stands there in a T-shirt that says <i>World’s Okayest Cook</i>, looking at your hands.'),
    choose('lied', 'The phone is still in your hand.', 'Wat heb je daar?', [
      opt('Ik heb niets.', 'I have nothing.', 'The phone goes down the back of your pyjamas. It buzzes once, somewhere unfortunate. You cough over it.'),
      opt('Ik heb een telefoon.', 'I have a phone.', 'Robin looks at it for a long time. “Dat is niet jouw telefoon,” Robin says softly. It isn’t clear who “jouw” means.')]),
    talk('No sleep yet', 'Oké. Slaap lekker… Metin.', 'Hm. Slaap maar. Morgen praten we.', [
      turn('Hoe heet jij echt?', 'Answer Robin.', 'Ik heet Metin.', NAME),
      turn('En hoe oud ben je?', 'Answer Robin.', 'Ik ben vijfendertig.', AGE),
      turn('Waar kom je vandaan?', 'Answer Robin.', 'Ik kom uit Engeland.', FROM),
      turn('Wat is je werk?', 'Answer Robin.', 'Ik ben verpleegkundige.', JOB),
      turn('Je hebt een vraag, hè?', 'Ask where Alex is.', 'Waar is Alex?', 'waar is alex(?: dan)?(?: nu)?|waar is de echte alex|weet (?:je|jij) waar alex is')], { free: true, cover: true }),
    write('Reply to Alex', 'The phone buzzes again. Write back with two questions.', [[/\b(wie|waar|wat|waarom|hoe) \S+|\b(ben|is|heb) (je|jij|dit|dat|alex)\b/, 'a question, such as “Waar ben je?”']], 'Wie ben je? Waar ben je?'),
    end('bedroom', '“Slaap lekker, Metin.”', 'Robin turns out the light. In the dark you realise Robin said your name, your real one, as if trying it on.')] },

  /* ================= UNIT 2 · HAVENSTRAAT ================= */
  { unit: 1, title: 'The cheese test', goal: 'Say what you like and don’t like.', steps: [
    scene('kitchen', '07:30', 'Breakfast is an exam', 'Robin has laid the table: bread, butter, a brick of cheese the size of a paperback, and a jar of chocolate sprinkles.<br><br>Robin is smiling. That’s the worrying part.'),
    scene('kitchen', '07:31', 'About last night', 'Robin has not mentioned the phone. Robin has not mentioned it three times now, while buttering.', { if: 'lied' }),
    scene('kitchen', '07:31', 'About last night', 'The hidden phone lies next to the butter. Robin put it there. You are both being very normal about it.', { unless: 'lied' }),
    listen('At the table', [['Robin', 'Goedemorgen! Wil je koffie?'], ['Metin', 'Ja, graag.'], ['Robin', 'Jij houdt niet van kaas, toch?'], ['Metin', 'Eh… Ik vind hagelslag lekker.'], ['Robin', 'Jij eet altijd hagelslag.'], ['Metin', 'Altijd?']]),
    ask('According to Robin, what about Alex?', ['Alex doesn’t like cheese', 'Alex never eats breakfast', 'Alex drinks only tea'], '“Jij houdt niet van kaas.”'),
    gap('Ik hou niet', 'kaas.', 'van', ['met', 'om'], 'I don’t like cheese.'),
    gap('Ik vind hagelslag', '.', 'lekker', ['laat', 'oud'], 'I think chocolate sprinkles are tasty.'),
    tip('Liking things', ['<b>Ik hou van</b> kaas. Ik hou <b>niet</b> van kaas.', 'Ik <b>vind</b> kaas <b>lekker</b>. <b>Vind</b> je kaas lekker?']),
    ask('Say yes to coffee, politely.', ['Ja, graag.', 'Ja, lekker niet.'], '“Ja, graag.” No thanks is “Nee, dank je.”'),
    choose('cheese', 'You love cheese. Alex doesn’t.', 'Een boterham met kaas?', [
      opt('Ja, graag! Ik hou van kaas.', 'Yes please! I love cheese.', 'Robin’s knife stops. For one second Robin looks happy, and then very frightened of being happy.'),
      opt('Nee, ik hou niet van kaas.', 'No, I don’t like cheese.', 'You eat bread with chocolate sprinkles, a grown adult, while the cheese watches. Robin relaxes. You mourn.')]),
    talk('The breakfast exam', 'Goed. Heel goed… Eet je brood.', 'Jij bent vreemd vandaag. Eet je brood.', [
      turn('Wil je koffie?', 'Yes, please.', 'Ja, graag.', 'ja graag|graag|ja dank je(?: wel)?|lekker|ja lekker'),
      turn('Met melk?', 'Alex’s way, and yours: no milk.', 'Nee, zonder melk.', 'zonder melk|geen melk|nee dank je|ik drink koffie zonder melk|ik hou niet van melk'),
      turn('Wil je thee ook?', 'No, thank you.', 'Nee, dank je.', 'dank je(?: wel)?|ik wil geen thee|liever niet'),
      turn('Vind je hagelslag lekker?', 'Say you find it tasty.', 'Ja, ik vind hagelslag lekker.', '(?:ik vind )?(?:hagelslag |het |dat )?(?:heel )?lekker|ik hou van hagelslag|ik vind hagelslag (?:heel )?lekker')], { cover: true }),
    write('Your real list', 'For the hidden phone: one thing you like and one you don’t.', [[/\bik hou van [a-z]+|\bik vind [a-z]+ (heel )?lekker/, '“Ik hou van …”'], [/\bik hou niet van [a-z]+|\bik vind [a-z]+ niet lekker/, '“Ik hou niet van …”']], 'Ik hou van kaas. Ik hou niet van thee.'),
    end('kitchen', 'Minister votes', 'The cat jumps on the table, takes the cheese and, on the way out, lets you scratch its ear.<br><br>One member of this household has made up its mind.')] },

  { unit: 1, title: 'Mrs Visser', goal: 'Talk about family.', steps: [
    scene('street', '09:40', 'The neighbour', 'Robin goes to work. “Niet naar buiten,” Robin says at the door. Don’t go outside.<br><br>You last four minutes. Next door, a curtain moves, then a whole small woman.'),
    listen('Over the fence', [['Mevrouw Visser', 'Dag Alex! Hoe is het met je broer?'], ['Metin', 'Goed, dank u. Eh… welke broer?'], ['Mevrouw Visser', 'Je hebt geen broer?'], ['Metin', 'Ik heb een broer. In Engeland.'], ['Mevrouw Visser', 'En je zus? Die was hier gisteren. Die had jouw gezicht.']]),
    ask('Who did Mrs Visser see yesterday?', ['Someone with your face', 'Your brother', 'The police'], '“Die had jouw gezicht.” = That one had your face.'),
    gap('Ik', 'een broer.', 'heb', ['ben', 'hou'], 'I have a brother.'),
    gap('Hoe is het', 'je broer?', 'met', ['van', 'zonder'], 'How is your brother?'),
    tip('Family', ['<b>mijn</b> broer, <b>mijn</b> zus, <b>mijn</b> moeder, <b>mijn</b> vader', 'Ik heb <b>een</b> broer. Ik heb <b>geen</b> zus.']),
    ask('Mrs Visser is older. Which fits?', ['Hoe is het met u?', 'Hoe is het met jou?'], 'u for an older neighbour, even if she says je to you.'),
    talk('Mrs Visser wants everything', 'Wat gezellig! Kom eens koffie drinken.', 'Ach, kind. Je bent moe. Ga maar slapen.', [
      turn('Hoe is het met je?', 'Say you’re fine, politely.', 'Goed, dank u. En met u?', '(?:het gaat )?goed(?: dank u(?: wel)?)?(?: en met u)?|prima dank u(?: en met u)?|met mij gaat het goed(?: en met u)?'),
      turn('Heb je een broer?', 'Yes, one brother.', 'Ja, ik heb een broer.', 'ik heb (?:een|1) broer'),
      turn('Waar woont je broer?', 'In England.', 'Mijn broer woont in Engeland.', '(?:mijn broer|die|hij) woont in engeland|in engeland'),
      turn('En heb je een zus?', 'No sister.', 'Nee, ik heb geen zus.', 'ik heb geen zus|geen zus'),
      turn('Vreemd. Vraag maar iets.', 'Ask: where is that person now?', 'Waar is die nu?', 'waar is (?:die|ze|zij|die persoon|die zus|de zus)(?: nu)?')], { cover: true }),
    clue('What Mrs Visser saw', 'Gisteren was hier iemand met het gezicht van Alex.', 'Yesterday someone with Alex’s face was here. Alex has been home.'),
    write('Your family', 'Mrs Visser gives you a biscuit and a form of her own. Write two sentences about your family (real or invented).', [[/\bik heb (een|geen|twee|drie) (broers?|zus(sen)?|kind(eren)?|zoon|dochter)\b/, '“Ik heb een / geen …”'], [/\bmijn (broer|zus|moeder|vader|familie|zoon|dochter|man|vrouw|partner) (woont|is|heet|werkt) [a-z]+/, '“Mijn … woont / is / heet …”']], 'Ik heb een broer. Mijn broer woont in Engeland.'),
    end('street', 'Gisteren', 'Yesterday you were in London, eating toast over the sink.<br><br>So who stood on this pavement, wearing your face, and waved at Mrs Visser?')] },

  { unit: 1, title: 'The usual', goal: 'Order politely and pay.', steps: [
    scene('bakery', '11:15', 'Bakker Joost', 'You need air, bread and one person who has never heard of Alex.<br><br>“Alex!” cries the baker, floured to the elbows.<br><br>Two out of three.'),
    listen('At the counter', [['Joost', 'Goedemorgen! Het gewone?'], ['Metin', 'Eh… Mag ik een brood, alstublieft?'], ['Joost', 'Natuurlijk. Anders nog iets?'], ['Metin', 'Nee, dat is alles. Hoeveel kost het?'], ['Joost', 'Drie euro. En hier is je bon.']]),
    ask('What does it cost?', ['Three euros', 'Five euros', 'Two euros'], '“Drie euro.”'),
    gap('', 'ik een brood, alstublieft?', 'Mag', ['Ben', 'Hou'], 'May I have a loaf, please?'),
    gap('Hoeveel', 'het?', 'kost', ['is', 'heet'], 'How much does it cost?'),
    tip('At a counter', ['<b>Mag ik</b> … , alstublieft? · <b>Ik wil graag</b> …', 'Dat is alles. <b>Hoeveel kost</b> het?']),
    talk('Order your bread', 'Alsjeblieft. En… kijk op de bon.', 'Jij klinkt als een toerist vandaag! Kijk op de bon.', [
      turn('Goedemorgen! Zeg het maar.', 'Ask for a loaf, politely.', 'Mag ik een brood, alstublieft?', 'mag ik (?:een|1|het) brood(?: alstublieft| alsjeblieft)?|ik wil graag (?:een|1) brood|(?:een|1) brood (?:alstublieft|alsjeblieft|graag)'),
      turn('Nog iets?', 'You’d also like two rolls.', 'Ik wil graag twee broodjes.', 'ik wil (?:graag )?(?:ook )?(?:twee|2) broodjes|(?:mag ik )?(?:ook )?(?:twee|2) broodjes(?: alstublieft| graag)?|ja (?:twee|2) broodjes(?: graag)?'),
      turn('En verder?', 'That’s everything.', 'Dat is alles.', 'dat is (?:het|alles)|niets meer|nee dank u(?: wel)?|nee dank je(?: wel)?'),
      turn('Mooi zo.', 'Ask the price.', 'Hoeveel kost het?', 'hoeveel (?:kost (?:het|dat)|is het|is dat)|wat kost (?:het|dat)'),
      turn('Vijf euro.', 'Hand it over and say thanks.', 'Alstublieft. Dank u wel.', 'alsjeblieft|alstublieft|hier(?: is (?:het|vijf euro))?|dank u(?: wel)?|dank je(?: wel)?|hier alstublieft')], { cover: true }),
    clue('The note on the receipt', 'Kom om half negen naar de brug. Zonder Robin. A.', 'Come to the bridge at half negen. Without Robin. A.'),
    ask('What does “zonder Robin” mean?', ['Without Robin', 'With Robin', 'For Robin'], 'Like “koffie zonder melk”.'),
    write('Shopping list', 'Robin must believe you only went for bread. Write an order.', [[/\bmag ik [a-z0-9 ]+|\bik wil graag [a-z0-9 ]+/, '“Mag ik …” or “Ik wil graag …”']], 'Mag ik een brood en twee broodjes, alstublieft?'),
    end('bakery', 'Two appointments', 'The first message said <i>negen uur</i>. The receipt says <i>half negen</i>.<br><br>Someone is giving you two different times. Or two someones are.')] },

  { unit: 1, title: 'Half negen', goal: 'Ask and tell the time.', steps: [
    scene('kitchen', '19:50', 'The clock above the fridge', 'Robin cooks something with a great deal of smoke in it. You watch the clock and try to look like a person who is not watching the clock.'),
    scene('kitchen', '19:55', 'On the menu', 'It is a cheese soufflé. Alex hates cheese. This one is not for Alex, and you both know it.', { if: 'cheese' }),
    scene('kitchen', '19:55', 'On the menu', 'Robin is putting chocolate sprinkles on something that should never have them. “Jouw favoriet,” says Robin, watching you closely.', { unless: 'cheese' }),
    listen('What time is it?', [['Metin', 'Hoe laat is het?'], ['Robin', 'Het is acht uur.'], ['Metin', 'Ik ga om half negen naar de bakker.'], ['Robin', 'De bakker? Om half negen?'], ['Metin', 'Eh… Ik hou van brood.']]),
    tip('The Dutch half', ['<b>half negen</b> = 8:30. Halfway <b>to</b> nine!', 'Not 9:30. <b>om</b> half negen = <b>at</b> 8:30.']),
    ask('When should you be at the bridge?', ['8:30', '9:30', '9:00'], 'Half negen is half an hour before nine. An English guess would miss it by an hour.'),
    gap('Hoe', 'is het?', 'laat', ['oud', 'veel'], 'What time is it?'),
    gap('Ik kom', 'acht uur.', 'om', ['in', 'van'], 'I’m coming at eight.'),
    ask('It is 9:30. Which is right?', ['Het is half tien.', 'Het is half negen.'], 'Half tien: halfway to ten.'),
    choose('truth', 'Robin turns off the gas. The smoke keeps going.', 'Waar ga je echt heen?', [
      opt('Ik ga naar Alex.', 'I’m going to Alex.', 'Robin is quiet for a long time. Then: “Neem een jas. Het is koud.” Take a coat.'),
      opt('Ik ga naar de bakker.', 'I’m going to the baker’s.', '“De bakker is dicht,” says Robin. Shut. Robin hands you a coat anyway, and does not look at you.')]),
    talk('Keep your nerve', 'Tot straks. Kom terug… alsjeblieft.', 'Jij kunt niet liegen. Ga maar.', [
      turn('Hoe laat is het?', 'It’s 8:00.', 'Het is acht uur.', '(?:het is )?(?:acht|8) uur'),
      turn('Wanneer eten we? Om half negen?', 'Say you eat at nine.', 'Nee, om negen uur.', '(?:we eten )?om (?:negen|9) uur|we eten om (?:negen|9)'),
      turn('Hoe laat ga je naar buiten?', 'At 8:15: kwart over acht.', 'Om kwart over acht.', '(?:ik ga )?(?:om )?kwart over (?:acht|8)(?: naar buiten)?'),
      turn('En wanneer ben je terug?', 'Back at 10:00.', 'Ik ben om tien uur terug.', '(?:ik ben (?:er )?)?om (?:tien|10) uur(?: weer)?(?: terug| thuis)?|ik ben om (?:tien|10) uur (?:terug|thuis)')], { cover: true }),
    scene('bridge', '20:30', 'The bridge', 'No one. A lamp, black water, and a coat folded over the rail. Your size, naturally.<br><br>In the pocket: a key, and a card.'),
    clue('The card in the coat', 'Jij bent goed. Te goed. Robin denkt: jij bent ik. Alex', 'You are good. Too good. Robin thinks you are me. Alex'),
    write('Leave an answer', 'Write on the back: the time now, and one question.', [[/\bhet is (half |kwart (over|voor) )?[a-z0-9]+( uur)?/, '“Het is …” + the time'], [/\b(wie|waar|wat|waarom|hoe) \S+|\b(ben|is|kom|heb) (je|jij|dit|dat)\b/, 'a question']], 'Het is half negen. Waar ben je?'),
    scene('bridge', '20:34', 'The coat', 'It is the coat Robin gave you, or its twin. Robin knew where you were going, because you said. And still let you go.', { if: 'truth' }),
    scene('bridge', '20:34', 'Footprints', 'Behind you, someone smelling faintly of smoke ducks behind a lamp post. The baker’s was never going to work.', { unless: 'truth' }),
    end('bridge', 'Across the water', 'A figure steps into a small boat, turns, and raises a paper cup to you. Black coffee, you would bet your life.<br><br>Your phone buzzes. It’s Robin: <b>“Metin? Kom je thuis?”</b><br><br>Not “Alex”.')] }
];
