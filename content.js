// Course content: vocabulary, grammar, listening, speaking, reading, writing, resources.
window.NL = (() => {
// Find where a word sits in its context sentence. A [bracketed] span in the sentence marks it explicitly.
const nrm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function locate(nl, ex) {
  const L = nrm(ex), esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const alt of nl.split(' / ')) {
    const a = nrm(alt).replace(/[?!.]$/, '').trim(); if (!a) continue;
    const m = new RegExp('(^|[^\\p{L}])(' + esc(a) + ')(?![\\p{L}])', 'u').exec(L);
    if (m) return { s: m.index + m[1].length, e: m.index + m[1].length + a.length };
  }
  const am = /^(de|het) (.+)$/.exec(nl), b = nrm((am ? am[2] : nl.split(' / ')[0]).split(' ')[0]);
  let best = null, bs = 0;
  for (const t of ex.matchAll(/[\p{L}'’]+/gu)) {
    const x = nrm(t[0]); let cp = 0; while (cp < x.length && cp < b.length && x[cp] === b[cp]) cp++;
    const ok = x === b || (cp >= 3 && cp >= Math.min(x.length, b.length) - 1) || (x.length >= 3 && b.startsWith(x));
    if (ok && cp > bs) { bs = cp; best = t; }
  }
  if (!best) return null;
  let st = best.index; const pre = /(^|\s)(de|het) $/i.exec(ex.slice(0, st));
  if (am && pre && pre[2].toLowerCase() === am[1]) st -= pre[2].length + 1;
  return { s: st, e: best.index + best[0].length };
}
function word(l, extra) {
  const [nl, en, raw = '', exEn = ''] = l.split('|');
  let ex = raw, cz = null, cz2 = null; const b = raw.indexOf('[');
  if (b >= 0) {
    const e = raw.indexOf(']', b); ex = raw.slice(0, b) + raw.slice(b + 1, e) + raw.slice(e + 1); cz = { s: b, e: e - 1 };
    const b2 = ex.indexOf('['); // optional second part, e.g. a separable verb: Wanneer [kom] je [terug]?
    if (b2 >= 0) { const e2 = ex.indexOf(']', b2); ex = ex.slice(0, b2) + ex.slice(b2 + 1, e2) + ex.slice(e2 + 1); cz2 = { s: b2, e: e2 - 1 }; }
  }
  else if (raw) cz = locate(nl.trim(), raw);
  return { nl: nl.trim(), en, ex, exEn, cz, ...(cz2 ? { cz2 } : {}), ...extra };
}
const deck = (id, name, level, src) => ({ id, name, level, core: true, words: src.trim().split('\n').map(l => word(l)) });

const decks = [
deck('basics', 'Greetings & politeness', 'A1', `
hallo|hello|Hallo, ik ben Sam.|Hello, I am Sam.
dag|hi / bye|Dag! Tot morgen.|Bye! See you tomorrow.
goedemorgen|good morning|Goedemorgen, hoe gaat het?|Good morning, how are you?
goedemiddag|good afternoon|Goedemiddag, mevrouw.|Good afternoon, madam.
goedenavond|good evening|Goedenavond allemaal.|Good evening, everyone.
welterusten|good night (sleep well)|Welterusten, slaap lekker.|Good night, sleep well.
dank je wel|thank you (informal)|Dank je wel voor je hulp.|Thank you for your help.
dank u wel|thank you (formal)|Dank u wel, meneer.|Thank you, sir.
alsjeblieft|please / here you go (informal)|Een koffie, alsjeblieft.|A coffee, please.
alstublieft|please / here you go (formal)|Alstublieft, uw bonnetje.|Here you go, your receipt.
sorry|sorry|Sorry, ik ben te laat.|Sorry, I am late.
ja|yes|Ja, dat klopt.|Yes, that's right.
nee|no|Nee, dank je.|No, thank you.
misschien|maybe|Misschien kom ik morgen.|Maybe I'll come tomorrow.
tot ziens|goodbye|Tot ziens en een fijne dag!|Goodbye and have a nice day!
tot straks|see you later (today)|Ik ga even boodschappen doen. Tot straks!|I'm popping out for groceries. See you later!
hoe gaat het?|how are you?|Hoi Lisa, hoe gaat het?|Hi Lisa, how are you?
het gaat goed|I'm fine|Het gaat goed, en met jou?|I'm fine, and you?
graag|gladly / I'd like|Ik wil graag een thee.|I would like a tea.
natuurlijk|of course|Natuurlijk kun je meekomen.|Of course you can come along.
pardon|excuse me|Pardon, waar is het station?|Excuse me, where is the station?
welkom|welcome|Welkom in Nederland!|Welcome to the Netherlands!
meneer|sir / Mr|Meneer De Vries is er niet.|Mr De Vries is not here.
mevrouw|madam / Mrs|Mevrouw, u kunt hier wachten.|Madam, you can wait here.
ik heet|my name is|Ik heet Anna.|My name is Anna.`),
deck('people', 'People & family', 'A1', `
de man|man / husband|De man leest de krant.|The man is reading the newspaper.
de vrouw|woman / wife|Zijn vrouw werkt in Leiden.|His wife works in Leiden.
het kind|child|Het kind speelt buiten.|The child is playing outside.
de kinderen|children|De kinderen gaan naar school.|The children go to school.
de vriend|friend (m) / boyfriend|Mijn vriend woont in Gent.|My friend lives in Ghent.
de vriendin|friend (f) / girlfriend|Ik bel mijn vriendin.|I'm calling my girlfriend.
de moeder|mother|Mijn moeder kookt vanavond.|My mother is cooking tonight.
de vader|father|Mijn vader is zestig.|My father is sixty.
de ouders|parents|Mijn ouders wonen in Utrecht.|My parents live in Utrecht.
de broer|brother|Heb je een broer?|Do you have a brother?
de zus|sister|Mijn zus heet Eva.|My sister is called Eva.
de zoon|son|Onze zoon is drie jaar.|Our son is three years old.
de dochter|daughter|Hun dochter studeert in Delft.|Their daughter studies in Delft.
het meisje|girl|Het meisje heeft een rode fiets.|The girl has a red bike.
de jongen|boy|De jongen is erg lang.|The boy is very tall.
de buurman|neighbour (m)|De buurman heeft een hond.|The neighbour has a dog.
de buurvrouw|neighbour (f)|De buurvrouw is heel aardig.|The neighbour is very kind.
de collega|colleague|Mijn collega komt uit Spanje.|My colleague is from Spain.
de familie|relatives / family|Mijn familie woont in het buitenland.|My family lives abroad.
het gezin|household (parents + kids)|Wij zijn een gezin met twee kinderen.|We are a family with two children.
de mensen|people|Er zijn veel mensen op straat.|There are a lot of people on the street.
de oma|grandma|Oma komt zondag op bezoek.|Grandma is visiting on Sunday.
de opa|grandpa|Opa fietst nog elke dag.|Grandpa still cycles every day.
de naam|name|Wat is uw naam?|What is your name?
het land|country|Uit welk land kom je?|Which country are you from?`),
deck('verbs', 'Core verbs', 'A1', `
zijn|to be|Ik [ben] moe.|I am tired.
hebben|to have|Wij hebben een kat.|We have a cat.
gaan|to go|Ik [ga] naar huis.|I'm going home.
komen|to come|Kom je ook?|Are you coming too?
doen|to do|Wat doe je vandaag?|What are you doing today?
maken|to make|Hij [maakt] een fout.|He makes a mistake.
zeggen|to say|Wat zeg je?|What are you saying?
zien|to see|Ik zie je morgen.|I'll see you tomorrow.
weten|to know (a fact)|Ik [weet] het niet.|I don't know.
kennen|to know (a person, place)|Ken je Pieter?|Do you know Pieter?
kunnen|can / to be able to|Kun je me helpen?|Can you help me?
willen|to want|Ik wil koffie.|I want coffee.
moeten|must / to have to|Ik moet werken.|I have to work.
mogen|may / to be allowed to|[Mag] ik binnenkomen?|May I come in?
krijgen|to get / receive|Je krijgt een cadeau.|You're getting a present.
geven|to give|[Geef] me de pen.|Give me the pen.
nemen|to take|Ik [neem] de trein.|I take the train.
staan|to stand|De fiets staat buiten.|The bike is (standing) outside.
zitten|to sit|We zitten in de tuin.|We are sitting in the garden.
liggen|to lie (be lying)|Het boek ligt op tafel.|The book is (lying) on the table.
wonen|to live (reside)|Waar [woon] je?|Where do you live?
werken|to work|Ik werk in een ziekenhuis.|I work in a hospital.
spreken|to speak|[Spreekt] u Engels?|Do you speak English?
praten|to talk|We praten over het weer.|We are talking about the weather.
begrijpen|to understand|Ik begrijp het niet.|I don't understand.
denken|to think|Ik denk het wel.|I think so.
vinden|to find / to think (opinion)|Ik vind het leuk.|I like it.
eten|to eat|We eten om zes uur.|We eat at six o'clock.
drinken|to drink|Wat wil je drinken?|What do you want to drink?
slapen|to sleep|De baby [slaapt].|The baby is sleeping.
lezen|to read|Ik [lees] een boek.|I'm reading a book.
schrijven|to write|Ze [schrijft] een brief.|She is writing a letter.
kopen|to buy|Ik [koop] brood.|I'm buying bread.
betalen|to pay|Ik wil graag betalen.|I'd like to pay.
helpen|to help|Kan ik u helpen?|Can I help you?
vragen|to ask|Mag ik iets vragen?|May I ask something?
leren|to learn / to teach|Ik [leer] Nederlands.|I'm learning Dutch.
beginnen|to begin|De les begint om negen uur.|The lesson starts at nine.
wachten|to wait|Ik wacht op de bus.|I'm waiting for the bus.
houden van|to love / to like a lot|Ik [hou van] kaas.|I love cheese.
fietsen|to cycle|Ik fiets naar mijn werk.|I cycle to work.
pinnen|to pay by debit card|Kan ik hier pinnen?|Can I pay by card here?`),
deck('function', 'Little words that do a lot', 'A1', `
ik|I|Ik ben Tom.|I am Tom.
jij / je|you (informal)|Jij bent mijn beste vriend.|You are my best friend.
u|you (formal)|Hoe heet u?|What is your name?
hij|he|Hij woont in Amsterdam.|He lives in Amsterdam.
zij / ze|she / they|Ze is lerares.|She is a teacher.
wij / we|we|We gaan naar het strand.|We're going to the beach.
jullie|you (plural)|Komen jullie ook?|Are you (all) coming too?
niet|not|Ik ben niet moe.|I am not tired.
geen|no / not a / not any|Ik heb geen auto.|I don't have a car.
ook|also / too|Ik ook!|Me too!
nog|still / more / yet|Wil je nog koffie?|Would you like more coffee?
al|already|Ik ben al klaar.|I'm already done.
maar|but|Het is koud, maar zonnig.|It's cold but sunny.
en|and|Brood en kaas.|Bread and cheese.
of|or / whether|Koffie of thee?|Coffee or tea?
want|because (normal word order)|Ik blijf thuis, want ik ben ziek.|I'm staying home because I'm ill.
omdat|because (verb to the end)|Ik blijf thuis omdat ik ziek ben.|I'm staying home because I'm ill.
dat|that|Ik denk dat het regent.|I think that it's raining.
als|if / when|Als het regent, neem ik de bus.|If it rains, I take the bus.
wie|who|Wie is dat?|Who is that?
wat|what|Wat is dit?|What is this?
waar|where|Waar is de wc?|Where is the toilet?
wanneer|when (question)|Wanneer begint de film?|When does the film start?
waarom|why|Waarom lach je?|Why are you laughing?
hoe|how|Hoe laat is het?|What time is it?
hoeveel|how much / how many|Hoeveel kost dit?|How much does this cost?
hier|here|Ik woon hier.|I live here.
daar|there|Daar is de bushalte.|There's the bus stop.
nu|now|Ik heb nu geen tijd.|I don't have time now.
dan|then / than|Eerst eten, dan werken.|First eat, then work.
altijd|always|Hij is altijd op tijd.|He is always on time.
nooit|never|Ik drink nooit koffie.|I never drink coffee.
vaak|often|We fietsen vaak.|We often cycle.
soms|sometimes|Soms regent het de hele dag.|Sometimes it rains all day.
heel|very / whole|Het is heel mooi.|It's very beautiful.
erg|very / bad|Het is erg druk.|It's very busy.
veel|much / many / a lot|Veel succes!|Good luck!
een beetje|a little|Ik spreek een beetje Nederlands.|I speak a little Dutch.
alleen|only / alone|Ik woon alleen.|I live alone.
samen|together|We eten samen.|We eat together.`),
deck('food', 'Food & shopping', 'A1', `
het brood|bread|Het brood is vers.|The bread is fresh.
de kaas|cheese|Goudse kaas is beroemd.|Gouda cheese is famous.
de melk|milk|Er is geen melk meer.|There's no more milk.
het water|water|Mag ik een glas water?|May I have a glass of water?
de koffie|coffee|Eén koffie, alsjeblieft.|One coffee, please.
de thee|tea|Wil je thee?|Do you want tea?
het bier|beer|Nog een [bier], graag.|Another beer, please.
de appel|apple|Ik eet elke dag een appel.|I eat an apple every day.
het ei|egg|Ik wil een gekookt ei.|I'd like a boiled egg.
de boter|butter|Brood met boter en kaas.|Bread with butter and cheese.
het vlees|meat|Ik eet geen vlees.|I don't eat meat.
de vis|fish|Vis op vrijdag.|Fish on Friday.
de groente|vegetable(s)|Eet je groente!|Eat your vegetables!
de aardappel|potato|Aardappels met jus.|Potatoes with gravy.
de boterham|slice of bread (sandwich)|Ik neem twee boterhammen mee.|I'm bringing two sandwiches.
het ontbijt|breakfast|Het ontbijt is om acht uur.|Breakfast is at eight.
de lunch|lunch|[De lunch] is om twaalf uur.|Lunch is at twelve.
het avondeten|dinner|Wat eten we als avondeten?|What are we having for dinner?
de winkel|shop|De winkel is dicht.|The shop is closed.
de supermarkt|supermarket|Ik ga naar de supermarkt.|I'm going to the supermarket.
de markt|market|Op zaterdag is er markt.|There's a market on Saturday.
de prijs|price|De prijs is te hoog.|The price is too high.
de rekening|bill|Mag ik de rekening?|May I have the bill?
duur|expensive|Amsterdam is duur.|Amsterdam is expensive.
goedkoop|cheap|Deze fiets is goedkoop.|This bike is cheap.
lekker|tasty / nice|Dit is heel lekker!|This is very tasty!
de tas|bag|Heb je een tas nodig?|Do you need a bag?
het bonnetje|receipt|Wilt u het bonnetje?|Would you like the receipt?`),
deck('time', 'Numbers & time', 'A1', `
één|one|Ik heb één broer.|I have one brother.
twee|two|Twee koffie, graag.|Two coffees, please.
drie|three|Drie dagen.|Three days.
vier|four|Om vier uur.|At four o'clock.
vijf|five|Dat is vijf euro.|That's five euros.
zes|six|Zes appels, alstublieft.|Six apples, please.
zeven|seven|Zeven dagen in een week.|Seven days in a week.
acht|eight|De winkel gaat om acht uur open.|The shop opens at eight.
negen|nine|Nog negen minuten.|Nine more minutes.
tien|ten|Tien euro, alstublieft.|Ten euros, please.
twintig|twenty|Ik ben twintig jaar.|I am twenty years old.
honderd|hundred|Honderd procent.|One hundred percent.
de dag|day|Fijne dag!|Have a nice day!
de week|week|Volgende week ben ik vrij.|Next week I'm off.
de maand|month|Ik woon hier al een maand.|I've lived here for a month.
het jaar|year|[Het jaar] is snel voorbij.|The year goes by quickly.
vandaag|today|Vandaag is het mooi weer.|The weather is nice today.
morgen|tomorrow / morning|Tot morgen!|See you tomorrow!
gisteren|yesterday|Gisteren was ik ziek.|Yesterday I was ill.
het uur|hour / o'clock|Het is drie uur.|It's three o'clock.
half|half (to the next hour)|Het is half vier.|It's half past three (3:30).
kwart|quarter|Het is kwart over twee.|It's quarter past two.
de ochtend|morning|In de ochtend drink ik koffie.|In the morning I drink coffee.
de middag|afternoon|Ik heb [de middag] vrij.|I have the afternoon off.
de avond|evening|Fijne [avond]!|Have a nice evening!
de nacht|night|De nacht was kort.|The night was short.
maandag|Monday|Op maandag werk ik.|On Mondays I work.
dinsdag|Tuesday|Dinsdag heb ik les.|On Tuesday I have a lesson.
woensdag|Wednesday|Op [woensdag] heb ik geen les.|On Wednesday I have no class.
donderdag|Thursday|Donderdag is de winkel langer open.|On Thursday the shop is open later.
vrijdag|Friday|Vrijdag gaan we uit eten.|On Friday we're eating out.
zaterdag|Saturday|Zaterdag is er markt.|On Saturday there's a market.
zondag|Sunday|Op zondag slaap ik uit.|On Sundays I sleep in.
het weekend|weekend|Fijn weekend!|Have a nice weekend!
de tijd|time|Heb je even tijd?|Do you have a moment?`),
deck('city', 'Home & getting around', 'A1', `
het huis|house|Ons huis is klein.|Our house is small.
de kamer|room|Mijn kamer is boven.|My room is upstairs.
de keuken|kitchen|We eten in de keuken.|We eat in the kitchen.
de badkamer|bathroom|De badkamer is naast de slaapkamer.|The bathroom is next to the bedroom.
de deur|door|Doe de deur dicht.|Close the door.
het raam|window|Mag het raam open?|Can we open the window?
de tafel|table|Het eten staat op tafel.|Dinner is on the table.
de stoel|chair|Pak een stoel.|Grab a chair.
het bed|bed|Ik ga naar bed.|I'm going to bed.
de straat|street|Ik woon in deze straat.|I live on this street.
de stad|city / town|Utrecht is een gezellige stad.|Utrecht is a lovely, lively city.
het dorp|village|Het dorp heeft één winkel.|The village has one shop.
de fiets|bicycle|Mijn fiets is gestolen.|My bike has been stolen.
de auto|car|We gaan met de auto.|We're going by car.
de trein|train|De trein heeft vertraging.|The train is delayed.
het station|station|Het station is dichtbij.|The station is nearby.
de bus|bus|De bus komt om tien over negen.|The bus comes at ten past nine.
de halte|stop (bus/tram)|Bij welke halte moet ik uitstappen?|At which stop do I get off?
het werk|work|Ik ga naar mijn werk.|I'm going to work.
de school|school|De school begint om half negen.|School starts at 8:30.
het ziekenhuis|hospital|Hij ligt in het ziekenhuis.|He's in hospital.
de gracht|canal (in a city)|Een huis aan de gracht.|A house on the canal.
links|left|Ga hier links.|Turn left here.
rechts|right|De bakker is rechts.|The bakery is on the right.
rechtdoor|straight on|Ga rechtdoor tot het plein.|Go straight on to the square.
dichtbij|nearby|Is het dichtbij?|Is it nearby?
ver|far|Het is niet ver.|It isn't far.
buiten|outside|Het is koud buiten.|It's cold outside.
binnen|inside|Kom binnen!|Come in!`),
deck('adj', 'Describing things', 'A1', `
groot|big|Een groot huis.|A big house.
klein|small|Een klein dorp.|A small village.
goed|good|Goed gedaan!|Well done!
slecht|bad|Slecht weer vandaag.|Bad weather today.
nieuw|new|Ik heb een nieuwe fiets.|I have a new bike.
oud|old|Het huis is heel oud.|The house is very old.
jong|young|Ze is nog jong.|She's still young.
mooi|beautiful / nice|Wat een mooie dag!|What a beautiful day!
lelijk|ugly|Dat gebouw is lelijk.|That building is ugly.
makkelijk|easy|Nederlands is niet altijd makkelijk.|Dutch isn't always easy.
moeilijk|difficult|Dit woord is moeilijk.|This word is difficult.
snel|fast|De trein is snel.|The train is fast.
langzaam|slow / slowly|Kunt u langzaam praten?|Could you speak slowly?
warm|warm|Het is warm vandaag.|It's warm today.
koud|cold|Het water is koud.|The water is cold.
blij|happy / glad|Ik ben blij dat je er bent.|I'm glad you're here.
verdrietig|sad|Waarom ben je verdrietig?|Why are you sad?
moe|tired|Ik ben zo moe.|I'm so tired.
ziek|ill / sick|Ik ben ziek vandaag.|I'm ill today.
druk|busy|Het is druk op het werk.|It's busy at work.
rustig|calm / quiet|Het is hier lekker rustig.|It's nice and quiet here.
leuk|fun / nice|Leuk je te ontmoeten!|Nice to meet you!
saai|boring|De film was saai.|The film was boring.
belangrijk|important|Dit is belangrijk.|This is important.
aardig|kind / friendly|Ze is heel aardig.|She's very kind.
open|open|Is de winkel open?|Is the shop open?
dicht|closed|De bank is dicht.|The bank is closed.
klaar|ready / done|Ben je klaar?|Are you ready?`),
deck('life', 'Work & daily life', 'A2', `
de baan|job|Ik heb een nieuwe baan.|I have a new job.
de afspraak|appointment|Ik heb een afspraak bij de tandarts.|I have a dentist appointment.
het gesprek|conversation / interview|Het gesprek ging goed.|The conversation went well.
de vergadering|meeting|De vergadering duurt een uur.|The meeting lasts an hour.
het salaris|salary|Het salaris is goed.|The salary is good.
solliciteren|to apply (for a job)|Ik [solliciteer] bij een bank.|I'm applying at a bank.
verdienen|to earn / deserve|Je verdient een pauze.|You deserve a break.
de huur|rent|De huur is hoog.|The rent is high.
verhuizen|to move house|We verhuizen naar Rotterdam.|We're moving to Rotterdam.
de gemeente|municipality / town hall|Je moet je inschrijven bij de gemeente.|You have to register with the municipality.
de huisarts|GP (family doctor)|Ik bel de huisarts.|I'm calling the GP.
de apotheek|pharmacy|De apotheek is tot zes uur open.|The pharmacy is open until six.
de verzekering|insurance|Is [de verzekering] duur?|Is the insurance expensive?
het formulier|form|Vul dit formulier in.|Fill in this form.
invullen|to fill in|Kunt u dit invullen?|Could you fill this in?
opbellen|to phone|Kun je me morgen [opbellen]?|Can you call me tomorrow?
meenemen|to bring along|Wil je een jas [meenemen]?|Do you want to bring a coat?
afspreken|to arrange (to meet)|Zullen we iets afspreken?|Shall we arrange to meet?
uitnodigen|to invite|Ik wil je [uitnodigen] voor mijn verjaardag.|I want to invite you to my birthday.
de verjaardag|birthday|Gefeliciteerd met je verjaardag!|Happy birthday!
het weer|weather|Wat voor weer is het?|What's the weather like?
regenen|to rain|Het regent alweer.|It's raining again.
de zon|sun|De zon schijnt.|The sun is shining.
de wind|wind|Er staat veel wind.|It's very windy.
de vakantie|holiday|Waar ga je op vakantie?|Where are you going on holiday?
de ervaring|experience|Ik heb veel ervaring.|I have a lot of experience.
het probleem|problem|Geen probleem!|No problem!
de vraag|question|Ik heb een vraag.|I have a question.
het antwoord|answer|Wat is het antwoord?|What's the answer?
de mening|opinion|Wat is jouw mening?|What's your opinion?`),
deck('expr', 'Very Dutch expressions', 'A2', `
gezellig|cosy, convivial, fun together|Het was heel gezellig gisteren.|It was really nice (together) yesterday.
het valt mee|it's not as bad as expected|Het examen? [Het valt mee].|The exam? It's not as bad as I expected.
dat maakt niet uit|it doesn't matter|Koffie of thee? Dat maakt niet uit.|Coffee or tea? Doesn't matter.
geen idee|no idea|Geen idee waar hij is.|No idea where he is.
even|just / for a moment (softener)|Mag ik even langs?|Could I just get past?
toch|right? / anyway / still|Je komt toch ook?|You're coming too, right?
hoor|(reassuring tag)|Het is goed, hoor.|It's fine, really.
nou|well|Nou, ik weet het niet.|Well, I don't know.
eigenlijk|actually|Eigenlijk heb ik geen zin.|Actually, I don't feel like it.
gewoon|just / simply / normal|Doe maar gewoon.|Just act normal.
inderdaad|indeed|Ja, inderdaad.|Yes, indeed.
zeker|certainly / sure|Weet je het zeker?|Are you sure?
volgens mij|I think / in my view|Volgens mij is hij ziek.|I think he's ill.
dat klopt|that's right|Dat klopt helemaal.|That's completely right.
zin hebben in|to look forward to / feel like|Ik [heb zin in] het weekend.|I'm looking forward to the weekend.
eet smakelijk|enjoy your meal|Eet smakelijk!|Enjoy your meal!
proost|cheers|Proost op je nieuwe baan!|Cheers to your new job!
succes|good luck|Succes met je examen!|Good luck with your exam!
beterschap|get well soon|Ben je ziek? Beterschap!|Are you ill? Get well soon!
gefeliciteerd|congratulations|Gefeliciteerd met je diploma!|Congratulations on your diploma!
het spijt me|I'm sorry|Het spijt me heel erg.|I'm very sorry.
graag gedaan|you're welcome|Bedankt! — Graag gedaan.|Thanks! — You're welcome.
wat jammer|what a pity|Wat jammer dat je niet kunt komen.|What a pity you can't come.
ik snap het|I get it|O, nu [snap ik het].|Oh, now I get it.`)
];
// Frequency path: the original core decks merged with the frequency decks (freq.js), ordered A1 → A2.
for (const [id, name, level, src] of (window.NL_FREQ || [])) decks.push(deck(id, name, level, src));
const PATH = ['basics', 'f-a1-small', 'people', 'f-a1-q', 'verbs', 'f-a1-verbs1', 'function', 'f-a1-adv', 'food', 'f-a1-food', 'time', 'f-a1-time', 'city', 'f-a1-home', 'f-a1-town', 'adj', 'f-a1-adj', 'f-a1-talk', 'f-a1-verbs2', 'f-a1-body', 'f-a1-work', 'f-a1-free',
  'f-a2-freq', 'f-a2-verbs1', 'life', 'f-a2-nouns', 'f-a2-link', 'expr', 'f-a2-feel', 'f-a2-verbs2', 'f-a2-home', 'f-a2-health', 'f-a2-shop', 'f-a2-travel', 'f-a2-work', 'f-a2-society', 'f-a2-nature'];
decks.sort((a, b) => (PATH.indexOf(a.id) + 1 || 999) - (PATH.indexOf(b.id) + 1 || 999));


// Exercises: ['f', question with ___, answers a|b, why]  ['m', question, opts a|b|c, correctIndex, why]
//            ['o', tiles a|b|c, answers (alternatives separated by ||), why]  ['t', English, answers a|b, why]
const L = (id, level, title, goal, body, ex) => ({ id, level, title, goal, body, ex });
const grammar = [
L('spell', 'A1', 'Spelling: one vowel or two?', 'Predict how Dutch words change spelling in plurals and verb forms.', `
<p>Dutch has <b>short vowels</b> (a, e, i, o, u) and <b>long vowels</b> (aa, ee, oo, uu). The other vowel sounds (<b>ie, oe, eu, ui, ei/ij, ou/au</b>) are always written the same way, so the rules below don't touch them.</p>
<p>First split the word into syllables. A syllable is <b>open</b> when it ends in a vowel (<i>ma·nen</i>) and <b>closed</b> when it ends in a consonant (<i>man</i>).</p>
<ul><li><b>Long vowel</b>: two letters in a closed syllable, one letter in an open syllable. maan → ma·nen, boom → bo·men. One letter is enough there, because a vowel at the end of a syllable always sounds long.</li>
<li><b>Short vowel</b>: always one letter, and it can only stand in a closed syllable. So when an ending starting with a vowel is added (-en, -e), <b>double the next consonant</b>; the syllable then stays closed: man → man·nen, bus → bus·sen. Without the double n, <i>manen</i> would be read ma·nen (moons).</li>
<li>A word never ends in a double consonant: zitten → ik zit.</li>
<li>Between vowels you often find <b>v</b> and <b>z</b>; at the end of a word they become <b>f</b> and <b>s</b>: brieven → brief, huizen → huis, leven → ik leef. Learn which words do this: it is common, not automatic (de fles → flessen, de kaas → kazen).</li></ul>
<p>Why care? The same rule builds verb stems: maken → <i>ik maak</i>, zitten → <i>ik zit</i>, lopen → <i>ik loop</i>, leven → <i>ik leef</i>.</p>
<table><tr><th>Singular</th><th>Plural</th><th>Why</th></tr>
<tr><td>de maan</td><td>de manen</td><td>long aa in open syllable → single a</td></tr>
<tr><td>de man</td><td>de mannen</td><td>short a → double n</td></tr>
<tr><td>de boom</td><td>de bomen</td><td>long oo → single o</td></tr>
<tr><td>het boek</td><td>de boeken</td><td>oe never changes</td></tr>
<tr><td>het huis</td><td>de huizen</td><td>s → z</td></tr></table>`, [
['m', 'Plural of <i>de boom</i>?', 'bomen|boomen|bommen', 0, 'Long oo in an open syllable is written with one o: bo-men.'],
['m', 'Plural of <i>de kat</i>?', 'katen|katten|kaaten', 1, 'Short a: double the t to keep the syllable closed: kat-ten.'],
['f', 'zitten → ik ___', 'zit', 'Infinitive minus -en = zitt; a word never ends in a double consonant, so: zit.'],
['f', 'lopen → ik ___', 'loop', 'lo-pen has a long o in an open syllable. Close it and you need oo: loop.'],
['f', 'het huis → twee ___', 'huizen', 's becomes z between vowels: huizen.'],
['f', 'de brief → twee ___', 'brieven', 'f becomes v between vowels: brieven.'],
['m', 'What is the stem (ik-form) of <i>spelen</i>?', 'speel|spel|spell', 0, 'spe-len: long e in open syllable. Closed: speel.'],
['f', 'leven → ik ___', 'leef', 'Long e → ee in a closed syllable, and v → f at the end: leef.']]),

L('zijn', 'A1', 'I am, you have: pronouns, zijn & hebben', 'Use subject pronouns with the two most common verbs.', `
<p>Dutch has formal <b>u</b> (strangers, officials, older people) and informal <b>jij/je</b>. The unstressed forms <i>je, ze, we</i> are what you hear most.</p>
<table><tr><th>Pronoun</th><th>zijn (to be)</th><th>hebben (to have)</th></tr>
<tr><td>ik</td><td>ben</td><td>heb</td></tr>
<tr><td>jij / je</td><td>bent</td><td>hebt</td></tr>
<tr><td>u</td><td>bent</td><td>hebt / heeft</td></tr>
<tr><td>hij / zij / het</td><td>is</td><td>heeft</td></tr>
<tr><td>wij / jullie / zij</td><td>zijn</td><td>hebben</td></tr></table>
<p>When <i>jij</i> comes <b>after</b> the verb, drop the -t: <i>Jij hebt</i> → <i>Heb jij?</i>, <i>Jij bent</i> → <i>Ben jij?</i></p>`, [
['f', 'Jij ___ te laat. (zijn)', 'bent', 'jij → bent.'],
['f', 'Wij ___ een hond. (hebben)', 'hebben', 'Plural forms equal the infinitive.'],
['f', 'Hij ___ twee broers. (hebben)', 'heeft', 'hij/zij/het → heeft (irregular).'],
['f', '___ jij een fiets? (hebben)', 'heb', 'jij after the verb: no -t.'],
['f', 'Ik ___ student. (zijn)', 'ben', 'ik ben.'],
['f', 'Jullie ___ welkom! (zijn)', 'zijn', 'jullie takes the plural form.'],
['t', 'She has a cat.', 'ze heeft een kat|zij heeft een kat|ze heeft een poes|zij heeft een poes', 'zij/ze → heeft.'],
['m', 'You meet the mayor. Which is right?', 'Hoe heet jij?|Hoe heet u?', 1, 'Use u for formal situations.']]),

L('present', 'A1', 'Present tense', 'Conjugate any regular verb in the present.', `
<p><b>Stem</b> = infinitive minus <b>-en</b>, then apply the spelling rules: werken → werk, wonen → woon, zitten → zit.</p>
<table><tr><th></th><th>werken</th><th>wonen</th></tr>
<tr><td>ik</td><td>werk</td><td>woon</td></tr>
<tr><td>jij / u / hij / zij</td><td>werkt</td><td>woont</td></tr>
<tr><td>wij / jullie / zij</td><td>werken</td><td>wonen</td></tr></table>
<ul><li>Stem ends in <b>-t</b>? No extra t: <i>hij zit, hij eet</i>.</li>
<li>Stem ends in <b>-d</b>? Still add t in writing: <i>hij vindt</i> (sounds like t).</li>
<li>Inversion: <i>Werk jij morgen?</i> (no -t after verb with jij).</li>
<li>Irregular: gaan (ik ga, hij gaat), staan (ik sta, hij staat), slaan (ik sla, hij slaat), willen (ik wil, hij wil), kunnen (ik kan, jij kunt/kan, hij kan), and of course zijn and hebben.</li></ul>
<p>The Dutch present also covers English "I am working" and often the future: <i>Morgen werk ik thuis.</i></p>`, [
['f', 'Hij ___ in een café. (werken)', 'werkt', 'stem werk + t.'],
['f', '___ jij morgen? (werken)', 'werk', 'Verb before jij: no -t.'],
['f', 'Zij (she) ___ in Gent. (wonen)', 'woont', 'wo-nen → woon + t.'],
['f', 'Ik ___ het leuk. (vinden)', 'vind', 'stem: vind.'],
['f', 'Hij ___ het leuk. (vinden)', 'vindt', 'Stem ending in d still gets t: vindt.'],
['f', 'Jij ___ op mijn plek. (zitten)', 'zit', 'Stem already ends in t: no extra t.'],
['f', 'Ik ___ naar huis. (gaan)', 'ga', 'gaan is irregular: ik ga, hij gaat.'],
['f', 'Wij ___ de krant. (lezen)', 'lezen', 'Plural = infinitive.'],
['t', 'He is eating an apple.', 'hij eet een appel|hij is een appel aan het eten', 'Present simple covers "is eating"; eet already ends in t.']]),

L('dehet', 'A1', 'De or het?', 'Choose the right article and learn nouns the smart way.', `
<p>Dutch has two words for "the": <b class="de">de</b> (about two-thirds of nouns) and <b class="het">het</b>. "A/an" is always <b>een</b>. Plurals always take <b>de</b>.</p>
<p><b>Always het</b>: diminutives (<i>het huisje</i>), verbs used as nouns (<i>het eten</i>), languages (<i>het Nederlands</i>).<br><b>Usually het</b>: words in <i>-ment, -um, -isme</i> (<i>het moment, het museum</i>), nouns starting with <i>ge-</i> (<i>het gesprek, het gebouw</i>), and short nouns made straight from a verb with <i>be-, ver-, ont-</i> (<i>het begin, het verhaal, het ontbijt</i>). Careful: with a suffix they are de again (<i>de vergadering, de verjaardag</i>).</p>
<p><b>Always de</b>: plurals, words in <i>-ing, -heid, -tie, -teit, -ij, -ster</i> (<i>de vergadering, de vrijheid, de informatie</i>).<br><b>Usually de</b>: people and professions (<i>de leraar, de buurman</i>).</p>
<p><b>Best strategy:</b> never learn a bare noun. Learn <i>de fiets</i>, <i>het huis</i> as one chunk. In this app <b class="de">de</b> is blue and <b class="het">het</b> is orange to help colour-memory.</p>`, [
['m', '___ meisje', 'de|het', 1, 'Ends in -je (diminutive): always het.'],
['m', '___ krant', 'de|het', 0, 'Most nouns are de. Just learn it: de krant.'],
['m', '___ vergadering', 'de|het', 0, '-ing words are de.'],
['m', '___ boeken', 'de|het', 0, 'All plurals are de.'],
['m', '___ gesprek', 'de|het', 1, 'ge- words are usually het.'],
['m', '___ vrijheid', 'de|het', 0, '-heid words are de.'],
['m', '___ moment', 'de|het', 1, '-ment words are usually het.'],
['m', '___ Nederlands', 'de|het', 1, 'Languages are het.'],
['m', '___ informatie', 'de|het', 0, '-tie words are de.'],
['m', '___ eten (the food)', 'de|het', 1, 'A verb used as a noun is het.']]),

L('plural', 'A1', 'Plurals', 'Form plurals with -en, -s and -\'s.', `
<ul><li>Most nouns: <b>-en</b> (with spelling rules): het boek → boeken, de les → lessen, de stad → steden (irregular).</li>
<li><b>-s</b> after unstressed <i>-el, -em, -en, -er, -je</i>: de tafel → tafels, de kamer → kamers, het meisje → meisjes, de jongen → jongens.</li>
<li><b>-'s</b> after a, i, o, u, y: de auto → auto's, de foto → foto's, de baby → baby's.</li>
<li>Irregular: het kind → kinderen, het ei → eieren, het schip → schepen.</li></ul>`, [
['f', 'de tafel → twee ___', 'tafels', 'Unstressed -el: add -s.'],
['f', 'het boek → twee ___', 'boeken', 'Regular -en.'],
['f', 'de auto → twee ___', "auto's", 'Ends in o: add -\'s.'],
['f', 'het kind → twee ___', 'kinderen', 'Irregular: kinderen.'],
['f', 'de fiets → twee ___', 'fietsen', 'Regular -en.'],
['f', 'het meisje → twee ___', 'meisjes', '-je words take -s.'],
['f', 'de les → twee ___', 'lessen', 'Short e: double s.'],
['m', 'de stad → twee ...', 'stadden|steden|stads', 1, 'Irregular: steden.']]),

L('v2', 'A1', 'Word order: the verb is always second', 'Build main clauses with the verb in second place.', `
<p>In a Dutch main clause the conjugated verb is <b>always the second element</b>. Not the second word: the second <i>building block</i>.</p>
<p><i>Ik</i> <b>ga</b> <i>morgen naar Amsterdam.</i><br><i>Morgen</i> <b>ga</b> <i>ik naar Amsterdam.</i><br><i>Naar Amsterdam</i> <b>ga</b> <i>ik morgen.</i></p>
<p>If you start with something other than the subject, the subject moves <b>behind</b> the verb (inversion). English speakers often say "Morgen ik ga", which sounds instantly foreign.</p>
<p>Middle field order: <b>Time – Manner – Place</b>: <i>Ik ga <u>morgen</u> <u>met de trein</u> <u>naar Utrecht</u>.</i></p>`, [
['o', 'morgen|ik|werk|thuis', 'Morgen werk ik thuis||Ik werk morgen thuis', 'Verb in second place; if morgen starts, ik follows the verb.'],
['o', 'in de zomer|fietsen|we|veel', 'In de zomer fietsen we veel||We fietsen in de zomer veel', 'Time phrase first → verb, then subject.'],
['m', 'Which is correct?', 'Vandaag ik heb geen tijd.|Vandaag heb ik geen tijd.|Vandaag heb geen tijd ik.', 1, 'Verb second, subject right after.'],
['o', 'hij|gaat|morgen|met de trein|naar Utrecht', 'Hij gaat morgen met de trein naar Utrecht', 'Time – manner – place.'],
['t', 'Tomorrow I am going to Amsterdam.', 'morgen ga ik naar amsterdam|ik ga morgen naar amsterdam', 'Both are right. If you start with morgen, the verb comes next and then the subject: Morgen ga ik…'],
['o', 'om acht uur|ik|eet|ontbijt', 'Om acht uur eet ik ontbijt||Ik eet om acht uur ontbijt', 'Either order works, as long as the verb is second.']]),

L('neg', 'A1', 'Questions, niet and geen', 'Ask questions and say no correctly.', `
<p><b>Yes/no questions:</b> verb first. <i>Spreek jij Nederlands?</i><br><b>Question words</b> (wie, wat, waar, wanneer, waarom, hoe): question word + verb + subject. <i>Waar woon je?</i></p>
<p><b>geen</b> negates a noun with <i>een</i> or no article: <i>Ik heb een auto → Ik heb <b>geen</b> auto. Ik drink koffie → Ik drink <b>geen</b> koffie.</i></p>
<p><b>niet</b> negates everything else. Its default spot is the end of the clause (<i>Ik werk vandaag niet</i>), but it comes <b>before</b> adjectives (<i>niet moe</i>), prepositional phrases (<i>niet naar huis</i>), separable prefixes and infinitives/participles at the end.</p>`, [
['m', 'Ik heb ___ tijd.', 'niet|geen', 1, 'tijd has no article → geen.'],
['m', 'Ik ben ___ moe.', 'niet|geen', 0, 'Adjective → niet before it.'],
['m', 'Hij heeft ___ broer.', 'niet|geen', 1, 'een broer → geen broer.'],
['m', 'We gaan ___ naar huis.', 'niet|geen', 0, 'Before a prepositional phrase: niet.'],
['f', 'Ik ken die man ___.', 'niet', 'Definite noun (die man): niet at the end.'],
['o', 'woon|je|waar', 'Waar woon je', 'Question word + verb + subject.'],
['o', 'jij|spreek|Nederlands', 'Spreek jij Nederlands', 'Yes/no question: verb first, no -t with jij.'],
['t', "I don't drink coffee.", 'ik drink geen koffie', 'koffie without article → geen.']]),

L('modal', 'A1', 'Modal verbs: can, want, must, may', 'Use modals with an infinitive at the end.', `
<table><tr><th></th><th>kunnen</th><th>willen</th><th>moeten</th><th>mogen</th><th>zullen</th></tr>
<tr><td>ik</td><td>kan</td><td>wil</td><td>moet</td><td>mag</td><td>zal</td></tr>
<tr><td>jij</td><td>kunt / kan</td><td>wilt / wil</td><td>moet</td><td>mag</td><td>zult / zal</td></tr>
<tr><td>hij</td><td>kan</td><td>wil</td><td>moet</td><td>mag</td><td>zal</td></tr>
<tr><td>wij</td><td>kunnen</td><td>willen</td><td>moeten</td><td>mogen</td><td>zullen</td></tr></table>
<p>The modal is in 2nd place; the <b>infinitive goes to the very end</b> — Dutch "brackets" the sentence: <i>Ik <b>wil</b> morgen met de trein naar Amsterdam <b>gaan</b>.</i></p>
<p>Negative of moeten is usually <b>niet hoeven te</b>: <i>Je hoeft niet te komen</i> (you don't have to come). <i>Je moet niet komen</i> means "you must not come".</p>`, [
['o', 'ik|wil|een koffie|bestellen', 'Ik wil een koffie bestellen', 'Infinitive at the end.'],
['o', 'kun|jij|me|helpen', 'Kun jij me helpen', 'Question: modal first, infinitive last.'],
['f', 'Hij ___ vandaag werken. (moeten)', 'moet', 'hij moet.'],
['f', '___ ik hier fietsen? (mogen)', 'mag', 'ik mag.'],
['t', 'We want to learn Dutch.', 'we willen nederlands leren|wij willen nederlands leren', 'Infinitive leren at the end.'],
['m', 'Ik kan morgen niet ___.', 'komen|kom|komt', 0, 'After a modal: infinitive.'],
['o', 'morgen|moet|ik|vroeg|opstaan', 'Morgen moet ik vroeg opstaan||Ik moet morgen vroeg opstaan', 'Verb second, infinitive last.']]),

L('adje', 'A2', 'Adjectives: when do you add -e?', 'Get adjective endings right before nouns.', `
<p>After the verb (<i>Het huis is groot</i>) adjectives never change. Before a noun they get <b>-e</b>…</p>
<p><i>de oude man · het oude huis · de oude huizen · een oude man · mijn oude huis</i></p>
<p>…<b>except</b> in one situation: <b>het-word, singular, with <i>een</i>, <i>geen</i>, <i>elk</i>, <i>veel</i> or no article</b>: <i>een oud huis, geen goed idee, koud water</i>.</p>
<p>Spelling rules apply: groot → grote, wit → witte, lief → lieve, grijs → grijze.</p>`, [
['f', 'de ___ man (oud)', 'oude', 'de-word: always -e.'],
['f', 'een ___ huis (groot)', 'groot', 'het-word + een: no -e.'],
['f', 'het ___ huis (groot)', 'grote', 'het + noun: -e (and spelling: grote).'],
['f', 'een ___ fiets (nieuw)', 'nieuwe', 'fiets is a de-word: -e.'],
['f', '___ water (koud)', 'koud', 'het-word, no article: no -e.'],
['f', 'twee ___ boeken (oud)', 'oude', 'Plural: -e.'],
['f', 'Het boek is ___. (dik)', 'dik', 'After the verb: no ending.'],
['f', 'mijn ___ huis (nieuw)', 'nieuwe', 'mijn behaves like de/het: -e.'],
['f', 'een ___ stad (mooi)', 'mooie', 'de stad: -e.']]),

L('sep', 'A2', 'Separable verbs', 'Split verbs like opbellen and meenemen correctly.', `
<p>Many verbs have a stressed prefix that <b>separates</b> in a main clause and goes to the end: <i>opbellen → Ik <b>bel</b> je morgen <b>op</b>. meenemen → <b>Neem</b> een jas <b>mee</b>.</i></p>
<p>They stay together when the verb itself is at the end: <i>Ik wil je <b>opbellen</b>. … omdat ik je <b>opbel</b>.</i></p>
<p>Past participle: ge goes in the middle: <i>op<b>ge</b>beld, mee<b>ge</b>nomen</i>. With te: <i>op <b>te</b> bellen</i>.</p>
<p>Never separable (unstressed): <b>be-, ge-, ver-, ont-, her-, er-</b>: <i>Ik begrijp het. Ik vertel het.</i></p>
<p>Common ones: opstaan (get up), aankomen (arrive), uitgaan (go out), meenemen, opbellen, afspreken, uitnodigen, invullen, ophalen (pick up), terugkomen.</p>`, [
['o', 'ik|sta|om zeven uur|op', 'Ik sta om zeven uur op', 'Prefix op goes to the end.'],
['o', 'we|gaan|vanavond|uit', 'We gaan vanavond uit||Vanavond gaan we uit', 'uitgaan splits: gaan … uit.'],
['t', 'The train arrives at ten o\'clock.', 'de trein komt om tien uur aan|om tien uur komt de trein aan', 'aankomen: komt … aan.'],
['f', 'Ik wil morgen vroeg ___. (opstaan)', 'opstaan', 'With a modal the infinitive stays whole at the end.'],
['m', 'Which verb is NOT separable?', 'opbellen|begrijpen|meenemen|aankomen', 1, 'be- is an inseparable prefix.'],
['f', 'Ik heb hem gisteren ___. (opbellen)', 'opgebeld', 'ge goes between prefix and verb.'],
['o', 'neem|je|paraplu|mee', 'Neem je paraplu mee', 'Imperative: verb first, prefix last.']]),

L('perf', 'A2', 'Talking about the past: the perfect', 'Use hebben/zijn + past participle.', `
<p>Spoken Dutch mostly uses the <b>perfect</b> for the past: <i>Ik <b>heb</b> gisteren hard <b>gewerkt</b>.</i> The participle goes to the end.</p>
<p><b>Regular participle</b> = ge + stem + <b>t</b> or <b>d</b>. Use <b>t</b> if the stem ends in a consonant from <b>'t kofschip</b> (t, k, f, s, ch, p); otherwise <b>d</b>: werken → gewerkt, fietsen → gefietst, wonen → gewoond, leren → geleerd. Look at the infinitive for v/z: verhuizen → verhuisd, leven → geleefd.</p>
<p>No ge- with be-, ge-, ver-, ont-, her-, er-: betalen → <b>betaald</b>, vertellen → verteld.</p>
<p><b>Irregular</b> (learn as chunks): gegeten, gedronken, geslapen, gelezen, geschreven, gezien, gedaan, gegaan, gekomen, gehad, geweest, gekocht, gedacht, gevonden.</p>
<p><b>zijn</b> instead of hebben: change of place or state (gaan, komen, blijven, worden, beginnen, vertrekken, verhuizen) and motion verbs with a destination: <i>Ik <b>ben</b> naar huis gefietst</i> but <i>Ik <b>heb</b> veel gefietst</i>.</p>`, [
['f', 'Ik heb gisteren hard ___. (werken)', 'gewerkt', 'k is in \'t kofschip → t.'],
['f', 'Wij hebben in Gent ___. (wonen)', 'gewoond', 'n is not in \'t kofschip → d.'],
['f', 'Hij heeft de rekening ___. (betalen)', 'betaald', 'be- verbs get no ge-.'],
['m', 'Ik ___ naar Utrecht gegaan.', 'heb|ben', 1, 'gaan = change of place → zijn.'],
['f', 'Ik heb een boek ___. (lezen)', 'gelezen', 'Irregular: gelezen.'],
['f', 'Wat heb je ___? (eten)', 'gegeten', 'Irregular: gegeten.'],
['m', 'Ze ___ vandaag veel gefietst.', 'heeft|is', 0, 'No destination → hebben.'],
['t', 'I have bought a bike.', 'ik heb een fiets gekocht', 'kopen → gekocht (irregular).'],
['f', 'Het heeft de hele dag ___. (regenen)', 'geregend', 'n → d.']]),

L('sub', 'A2', 'Because, that, if: verb to the end', 'Build subordinate clauses with omdat, dat, als.', `
<p>After <b>omdat, dat, als, wanneer, toen, terwijl, voordat, nadat, hoewel, of</b> (whether), <b>all verbs go to the end</b> of that clause:</p>
<p><i>Ik blijf thuis <b>omdat</b> ik ziek <b>ben</b>. Ik denk <b>dat</b> hij morgen <b>komt</b>.</i></p>
<p><b>want, maar, en, of</b> (or) keep normal order: <i>Ik blijf thuis, <b>want</b> ik <b>ben</b> ziek.</i></p>
<p>When the subordinate clause comes <b>first</b>, it counts as position 1, so the main clause starts with its verb: <i>Als het regent, <b>neem</b> ik de bus.</i> (verb, comma, verb)</p>`, [
['o', 'Ik blijf thuis|omdat|ik|ziek|ben', 'Ik blijf thuis omdat ik ziek ben', 'omdat sends the verb to the end.'],
['o', 'Ik weet|dat|hij|in Rotterdam|woont', 'Ik weet dat hij in Rotterdam woont', 'dat sends woont to the end.'],
['m', 'Which is correct?', 'Ik ga niet want ik moe ben.|Ik ga niet omdat ik ben moe.|Ik ga niet omdat ik moe ben.', 2, 'omdat → verb last; want → normal order.'],
['o', 'als|het|mooi weer|is|ga|ik|fietsen', 'Als het mooi weer is ga ik fietsen', 'Sub-clause first, then verb, then subject.'],
['t', 'I think that it is going to rain.', 'ik denk dat het gaat regenen|ik denk dat het zal regenen', 'dat → verbs at the end.'],
['m', 'Weet je ___ de winkel open is?', 'of|dat|als', 0, '"whether" = of.']]),

L('dim', 'A2', 'Diminutives: -je, -tje, -pje, -etje', 'Make and use the very Dutch "little" forms.', `
<p>Dutch adds <b>-je</b> to make things small, friendly or casual. Diminutives are <b>always het</b>.</p>
<ul><li><b>-je</b>: most words: huis → huisje, boek → boekje.</li>
<li><b>-tje</b>: after a vowel, after a long vowel + l/n/r, after -w, and after unstressed -el/-en/-er: stoel → stoeltje, ei → eitje, tafel → tafeltje, keuken → keukentje, auto → autootje (final a, o, u are doubled).</li>
<li><b>-pje</b>: after a long vowel + m, and after unstressed -em/-um: boom → boompje, bezem → bezempje.</li>
<li><b>-etje</b>: after a short vowel + l, m, n, ng, r: bal → balletje, kam → kammetje, ring → ringetje.</li></ul>
<p>Social use matters more than size: <i>een biertje, een kopje koffie, even een momentje</i> sound relaxed and friendly.</p>`, [
['m', 'huis →', 'huisje|huistje|huizetje', 0, 'Default -je.'],
['m', 'boom →', 'boomje|boompje|boometje', 1, 'Long vowel + m → -pje.'],
['m', 'bal →', 'balletje|baltje|balje', 0, 'Short vowel + l → -etje (double l).'],
['m', 'stoel →', 'stoelje|stoeltje|stoeletje', 1, 'Long vowel + l → -tje.'],
['m', 'auto →', 'autootje|autoje|autotje', 0, 'Ends in o: double it + tje.'],
['m', '___ kopje', 'de|het', 1, 'Diminutives are always het.'],
['f', 'Zullen we een ___ drinken? (bier, small)', 'biertje', 'Long vowel + r → -tje.']]),

L('comp', 'A2', 'Bigger, best: comparing', 'Compare with -er, -st and dan.', `
<p><b>-er</b> for comparative, <b>-st</b> for superlative: groot → groter → grootst; mooi → mooier → mooist.</p>
<p>Ends in <b>-r</b>? Add <b>-der</b>: duur → duurder, lekker → lekkerder.</p>
<p>Irregular: goed → beter → best · veel → meer → meest · weinig → minder → minst · graag → liever → liefst.</p>
<p>"than" = <b>dan</b>: <i>groter dan</i>. "as … as" = <b>even … als</b> or <b>zo … als</b>: <i>even groot als</i>, <i>zo groot als</i>. After <i>niet</i>, <b>zo … als</b> is the usual choice: <i>Utrecht is niet zo groot als Amsterdam.</i> Superlative before a noun gets -e: <i>de mooiste stad</i>.</p>`, [
['f', 'Amsterdam is ___ dan Utrecht. (groot)', 'groter', 'Comparative -er (spelling: grote-r).'],
['f', 'Mijn fiets is ___ dan jouw fiets. (duur)', 'duurder', 'Ends in r → -der.'],
['f', 'Dit is de ___ stad van het land. (mooi)', 'mooiste', 'Superlative + noun → -ste.'],
['f', 'Ik drink ___ thee dan koffie. (graag)', 'liever', 'graag → liever.'],
['f', 'Jouw Nederlands is ___ dan vorig jaar. (goed)', 'beter', 'goed → beter.'],
['m', 'Hij is even oud ___ ik.', 'als|dan', 0, 'even … als.'],
['f', 'Rotterdam is niet zo oud ___ Utrecht.', 'als', 'zo … als: as … as.'],
['f', 'Wie heeft het ___ geld? (veel → most)', 'meeste', 'veel → meer → meest(e).']]),

L('pron', 'A2', 'Me, him, our: object & reflexive pronouns', 'Use object, reflexive and possessive pronouns.', `
<table><tr><th>Subject</th><th>Object</th><th>Reflexive</th><th>Possessive</th></tr>
<tr><td>ik</td><td>mij / me</td><td>me</td><td>mijn</td></tr>
<tr><td>jij</td><td>jou / je</td><td>je</td><td>jouw / je</td></tr>
<tr><td>u</td><td>u</td><td>u / zich</td><td>uw</td></tr>
<tr><td>hij</td><td>hem</td><td>zich</td><td>zijn</td></tr>
<tr><td>zij</td><td>haar</td><td>zich</td><td>haar</td></tr>
<tr><td>wij</td><td>ons</td><td>ons</td><td>ons / onze</td></tr>
<tr><td>jullie</td><td>jullie</td><td>je</td><td>jullie</td></tr>
<tr><td>zij (pl.)</td><td>hen / hun / ze</td><td>zich</td><td>hun</td></tr></table>
<p>Reflexive verbs: zich voelen, zich vergissen (be mistaken), zich haasten, zich vervelen (be bored), zich herinneren. <i>Ik voel <b>me</b> goed.</i></p>
<p><b>hen / hun / ze:</b> in writing, <i>hen</i> is the object (<i>Ik zie hen</i>) and <i>hun</i> means "(to) them" without a preposition (<i>Ik geef hun een cadeau</i>). In speech almost everyone just says <b>ze</b>: <i>Ik zie ze. Ik geef ze een cadeau.</i> Use <i>ze</i> when you talk; for things (plural) <i>ze</i> is the only option.</p>
<p><b>ons</b> only with singular het-words: <i>ons huis</i>; otherwise <b>onze</b>: <i>onze fiets, onze kinderen</i>.</p>`, [
['f', 'Ik voel ___ niet goed.', 'me|mij', 'Reflexive for ik: me.'],
['f', 'Hij vergist ___.', 'zich', 'hij → zich.'],
['m', '___ huis is groot. (our)', 'Ons|Onze', 0, 'het huis → ons.'],
['m', '___ fiets is nieuw. (our)', 'Ons|Onze', 1, 'de fiets → onze.'],
['f', 'Ik zie ___ morgen. (him)', 'hem', 'Object of hij: hem.'],
['f', 'Wij haasten ___.', 'ons', 'wij → ons.'],
['m', 'Bel ___ morgen! (me)', 'mij|ik|mijn', 0, 'Object: mij/me.']]),

L('fut', 'A2', 'The future', 'Talk about plans, predictions and promises.', `
<p>Dutch usually uses the <b>present + a time word</b>: <i>Morgen werk ik thuis.</i></p>
<p><b>gaan + infinitive</b> for plans and things about to happen: <i>Ik ga volgend jaar verhuizen. Het gaat regenen.</i></p>
<p><b>zullen</b> for promises, formal predictions and suggestions: <i>Ik zal je helpen. Zullen we gaan?</i></p>`, [
['t', 'Tomorrow I will work from home.', 'morgen werk ik thuis|ik werk morgen thuis|morgen ga ik thuis werken|ik ga morgen thuis werken', 'Present + time word is most natural.'],
['m', '___ we een film kijken? (suggestion)', 'Zullen|Gaan|Worden', 0, 'Suggestion: Zullen we…?'],
['o', 'ik|ga|volgend jaar|verhuizen', 'Ik ga volgend jaar verhuizen||Volgend jaar ga ik verhuizen', 'gaan + infinitive at the end.'],
['f', 'Ik ___ je morgen bellen, beloofd! (promise)', 'zal', 'Promise → zal.'],
['m', 'Kijk naar de lucht! Het ___ regenen.', 'gaat|gaan|ga', 0, 'het gaat + infinitive.']]),

L('imperf', 'B1', 'Telling stories: the simple past', 'Use the imperfect for stories and past situations.', `
<p>The <b>imperfect</b> is used for stories, descriptions and habits in the past: <i>Vroeger <b>woonde</b> ik in Gent.</i></p>
<p><b>Regular:</b> stem + <b>-te/-ten</b> ('t kofschip) or <b>-de/-den</b>: werken → werkte/werkten, wonen → woonde/woonden.</p>
<p><b>Key irregulars:</b> zijn → was/waren · hebben → had/hadden · gaan → ging · komen → kwam/kwamen · eten → at · drinken → dronk · zien → zag · doen → deed · zeggen → zei · vinden → vond · kopen → kocht · denken → dacht · lezen → las · schrijven → schreef · slapen → sliep · kunnen → kon · moeten → moest · mogen → mocht · willen → wilde/wou.</p>
<p>Perfect vs imperfect: perfect for single completed events in conversation (<i>Ik heb een fiets gekocht</i>); imperfect for the background and the flow of a story (<i>Het regende en ik had geen jas.</i>).</p>`, [
['f', 'Gisteren ___ ik ziek. (zijn)', 'was', 'zijn → was.'],
['f', 'Wij ___ toen in Leiden. (wonen)', 'woonden', 'n → -den; plural.'],
['f', 'Hij ___ de hele dag. (werken)', 'werkte', 'k → -te.'],
['f', 'Ze ___ geen tijd. (hebben)', 'had|hadden', 'ze = she → had; ze = they → hadden.'],
['f', 'Toen ik jong was, ___ ik veel. (lezen)', 'las', 'lezen → las.'],
['f', 'Ik ___ naar de markt. (gaan)', 'ging', 'gaan → ging.'],
['f', 'Mijn ouders ___ te laat. (komen)', 'kwamen', 'komen → kwamen.'],
['f', 'Hij ___ dat het goed was. (zeggen)', 'zei', 'zeggen → zei.']]),

L('er', 'B1', 'The many jobs of "er"', 'Recognise and use er for place, "there is", quantity and with prepositions.', `
<ol><li><b>Unstressed "there"</b> (place): <i>Ken je Gent? Ik woon <b>er</b> al jaren.</i></li>
<li><b>"There is/are"</b>: <i><b>Er</b> is een probleem. <b>Er</b> staat een man voor de deur.</i></li>
<li><b>With numbers/quantities</b>: <i>Hoeveel kinderen heb je? Ik heb <b>er</b> twee.</i></li>
<li><b>er + preposition</b> replaces <i>het</i> + preposition for things: <i>Ik wacht op de bus → Ik wacht <b>erop</b>. Ik ben <b>er</b> blij <b>mee</b>.</i> (met → mee)</li>
<li><b>Impersonal passive</b>: <i><b>Er</b> wordt veel gefietst.</i></li></ol>`, [
['m', 'Hoeveel broers heb je? Ik heb ___ twee.', 'er|het|ze', 0, 'Quantity → er.'],
['f', '___ is een probleem met de trein.', 'er', '"There is" → er is.'],
['m', 'Ik wacht op de bus. Ik wacht ___.', 'op het|erop|er op het', 1, 'er + op → erop.'],
['m', 'Ken je Gent? Ja, ik woon ___ al jaren.', 'er|het|hem', 0, 'Place → er.'],
['t', 'There is no milk.', 'er is geen melk|er is geen melk meer', 'Er is + geen.'],
['m', 'Ben je blij met je nieuwe baan? Ja, ik ben ___ heel blij mee.', 'er|het|hem', 0, 'er … mee replaces met + het.']]),

L('omte', 'B1', 'Om … te: in order to', 'Use te + infinitive and om … te constructions.', `
<p><b>om … te + infinitive</b> = "in order to": <i>Ik leer Nederlands <b>om</b> in Nederland <b>te</b> werken.</i></p>
<p>Many verbs take <b>te</b>: proberen, beginnen, vergeten, durven, hoeven (niet): <i>Ik probeer elke dag <b>te</b> lezen. Je hoeft niet <b>te</b> komen.</i></p>
<p><b>No te</b> after modals and after gaan, komen, blijven, laten, zien, horen: <i>Ik ga zwemmen. Ik wil leren.</i></p>
<p>Separable verbs: te in the middle: <i>op <b>te</b> bellen</i>.</p>`, [
['o', 'Ik spaar geld|om|een auto|te|kopen', 'Ik spaar geld om een auto te kopen', 'om … te + infinitive at the end.'],
['f', 'Ik probeer elke dag Nederlands ___ spreken.', 'te', 'proberen + te.'],
['m', 'Ik wil Nederlands ___.', 'te leren|leren', 1, 'After a modal: no te.'],
['f', 'Vergeet niet je moeder op ___ bellen.', 'te', 'Separable: op te bellen.'],
['t', "You don't have to come.", 'je hoeft niet te komen|jij hoeft niet te komen|u hoeft niet te komen', 'niet hoeven te = not have to.'],
['m', 'Ik ga morgen ___.', 'te zwemmen|zwemmen', 1, 'gaan + bare infinitive.']]),

L('rel', 'B1', 'Who, which, that: die and dat', 'Join sentences with relative clauses.', `
<p>Use <b>die</b> for de-words and all plurals, <b>dat</b> for singular het-words. The verb goes to the end:</p>
<p><i>De man <b>die</b> daar staat, is mijn buurman. Het huis <b>dat</b> ik koop, is oud. De boeken <b>die</b> ik lees…</i></p>
<p><b>wat</b> after alles, iets, niets and superlatives: <i>Alles <b>wat</b> hij zegt, klopt.</i></p>
<p>With a preposition: people → <i>met wie</i>; things → <i>waarmee, waarop, waarover</i>: <i>De pen waarmee ik schrijf.</i></p>`, [
['m', 'De vrouw ___ naast mij woont, is lerares.', 'die|dat', 0, 'de vrouw → die.'],
['m', 'Het boek ___ ik lees, is spannend.', 'die|dat', 1, 'het boek → dat.'],
['m', 'De boeken ___ ik lees, zijn spannend.', 'die|dat', 0, 'Plural → die.'],
['m', 'Het meisje ___ daar zit, is mijn dochter.', 'die|dat', 1, 'het meisje → dat (even though it\'s a girl!).'],
['m', 'Dat is alles ___ ik weet.', 'wat|dat|die', 0, 'After alles → wat.'],
['o', 'de trein|die|ik|neem|is|altijd|laat', 'De trein die ik neem is altijd laat', 'die + verb to the end, then main verb.']])
];

const dictation = {
A1: `Ik woon in een klein huis.|I live in a small house.
Mijn broer heet Daan.|My brother is called Daan.
Hoeveel kost een kilo appels?|How much does a kilo of apples cost?
We eten om zes uur.|We eat at six o'clock.
De trein vertrekt om half negen.|The train leaves at half past eight.
Ik drink geen koffie.|I don't drink coffee.
Waar is het station?|Where is the station?
Het regent vandaag.|It's raining today.
Kunt u dat herhalen?|Could you repeat that?
Ik spreek een beetje Nederlands.|I speak a little Dutch.
Mijn fiets is kapot.|My bike is broken.
Wat doe je in het weekend?|What do you do at the weekend?
Ze werkt in een ziekenhuis.|She works in a hospital.
Mag ik de rekening?|May I have the bill?
Hij heeft twee kinderen.|He has two children.`,
A2: `Gisteren ben ik naar de markt gegaan.|Yesterday I went to the market.
Ik moet morgen vroeg opstaan.|I have to get up early tomorrow.
Zullen we vanavond samen eten?|Shall we eat together tonight?
De bus had twintig minuten vertraging.|The bus was twenty minutes late.
Ik heb een afspraak bij de huisarts.|I have an appointment with the GP.
Hij blijft thuis omdat hij ziek is.|He's staying home because he's ill.
Wil je je jas meenemen?|Do you want to bring your coat?
Het was gisteren heel gezellig.|It was really nice yesterday.
We zijn vorig jaar naar Utrecht verhuisd.|We moved to Utrecht last year.
Ik denk dat het morgen gaat regenen.|I think it's going to rain tomorrow.
Kun je me om acht uur opbellen?|Can you call me at eight?
Mijn zus woont al drie jaar in Gent.|My sister has lived in Ghent for three years.
Wat voor werk doe je?|What kind of work do you do?
De winkel is op zondag dicht.|The shop is closed on Sundays.
Ik ben mijn sleutels vergeten.|I've forgotten my keys.`,
B1: `Als ik meer tijd had, zou ik vaker sporten.|If I had more time, I would exercise more often.
Het huis dat we gekocht hebben, is honderd jaar oud.|The house we bought is a hundred years old.
Ik probeer elke dag een half uur Nederlands te lezen.|I try to read Dutch for half an hour every day.
Hoewel het regende, zijn we toch gaan wandelen.|Although it was raining, we still went for a walk.
Toen ik klein was, woonden we op het platteland.|When I was little, we lived in the countryside.
Er wordt veel gefietst in Nederland.|People cycle a lot in the Netherlands.
Ik ben het helemaal met je eens.|I completely agree with you.
Hij vroeg of ik zin had om mee te gaan.|He asked whether I felt like coming along.
De vergadering is uitgesteld tot volgende week.|The meeting has been postponed until next week.
Je hoeft je nergens zorgen over te maken.|You don't need to worry about anything.`
};
for (const k in dictation) dictation[k] = dictation[k].split('\n').map(l => { const [nl, en] = l.split('|'); return { nl, en }; });

const dialogues = [
{ id: 'bakker', level: 'A1', title: 'At the bakery', who: ['Bakker', 'Klant'], lines: [
[0, 'Goedemorgen! Wat mag het zijn?'], [1, 'Goedemorgen. Ik wil graag een volkoren brood.'], [0, 'Gesneden?'],
[1, 'Ja, graag. En ook vier krentenbollen.'], [0, 'Anders nog iets?'], [1, 'Nee, dat was het. Hoeveel is het?'],
[0, 'Dat is dan zes euro vijftig.'], [1, 'Kan ik pinnen?'], [0, 'Natuurlijk. Alstublieft, uw bonnetje.']],
qs: [['What kind of bread does the customer buy?', 'White bread|Wholemeal bread|Rye bread', 1], ['How many currant buns?', 'Two|Four|Six', 1],
['How much is it in total?', '€5.60|€6.15|€6.50', 2], ['How does the customer pay?', 'Cash|By card|With an app', 1]] },
{ id: 'station', level: 'A1', title: 'At the station', who: ['Reiziger', 'Medewerker'], lines: [
[0, 'Goedemiddag, ik wil graag een kaartje naar Groningen.'], [1, 'Enkele reis of retour?'], [0, 'Retour, alstublieft.'],
[1, 'Dat is achtenvijftig euro. De trein vertrekt van spoor vijf.'], [0, 'Hoe laat gaat de trein?'],
[1, 'Om tien over twee. U moet overstappen in Zwolle.'], [0, 'Dank u wel.']],
qs: [['Where is the traveller going?', 'Groningen|Zwolle|Gouda', 0], ['What ticket?', 'Single|Return|Day pass', 1],
['Which platform?', '5|9|15', 0], ['When does the train leave?', '14:10|13:50|10:02', 0], ['Where to change trains?', 'Utrecht|Zwolle|Amersfoort', 1]] },
{ id: 'huisarts', level: 'A2', title: 'Calling the GP', who: ['Assistente', 'Sara'], lines: [
[0, 'Huisartsenpraktijk De Linde, goedemorgen.'], [1, 'Goedemorgen, u spreekt met Sara Jansen. Ik wil graag een afspraak maken.'],
[0, 'Wat zijn de klachten?'], [1, 'Ik heb al vijf dagen keelpijn en ik heb een beetje koorts.'],
[0, 'Kunt u vanmiddag om kwart over drie komen?'], [1, 'Nee, dan moet ik werken. Kan het ook morgen?'],
[0, 'Morgenochtend om tien uur is er nog plek.'], [1, 'Prima, dat is goed.'], [0, 'Wilt u uw verzekeringspas meenemen?']],
qs: [['How long has Sara had a sore throat?', 'Two days|Five days|A week', 1], ['Why can\'t she come this afternoon?', 'She has to work|She has no car|The practice is closed', 0],
['When is the appointment?', 'Today 15:15|Tomorrow 10:00|Tomorrow 15:15', 1], ['What should she bring?', 'Her passport|Her insurance card|A urine sample', 1]] },
{ id: 'weekend', level: 'A2', title: 'Weekend plans', who: ['Tim', 'Noor'], lines: [
[0, 'Hé Noor, heb je zin om zaterdag mee te gaan naar het strand?'], [1, 'Leuk! Maar volgens het weerbericht gaat het regenen.'],
[0, 'O ja? Zullen we dan naar het museum gaan?'], [1, 'Goed idee. Het Rijksmuseum? Daar ben ik nog nooit geweest.'],
[0, 'Echt niet? Dan gaan we daarheen. Zullen we om tien uur afspreken bij het station?'],
[1, 'Liever om half elf, ik wil een beetje uitslapen.'], [0, 'Prima, half elf dan.']],
qs: [['What was the original plan?', 'The beach|A museum|A football match', 0], ['Why do they change plans?', 'It\'s too expensive|Rain is forecast|Noor is ill', 1],
['What time do they meet?', '10:00|10:30|11:30', 1], ['Why that time?', 'The museum opens then|Noor wants to sleep in|The train is late', 1]] },
{ id: 'werk', level: 'B1', title: 'Talking about work', who: ['Mark', 'Julia'], lines: [
[0, 'En, hoe bevalt je nieuwe baan?'], [1, 'Eigenlijk heel goed. Mijn collega\'s zijn aardig en ik leer veel.'],
[0, 'En het reizen? Je woont toch in Haarlem?'], [1, 'Ja, ik ben elke dag een uur onderweg, maar ik kan in de trein lezen, dus dat valt mee.'],
[0, 'Werk je ook thuis?'], [1, 'Twee dagen per week. Dat is fijn, want dan heb ik meer tijd voor mijn kinderen.'],
[0, 'Klinkt goed. Ik zoek zelf eigenlijk ook iets anders, want ik verveel me op mijn werk.']],
qs: [['How does Julia like her job?', 'Not much|Quite well|She hasn\'t started', 1], ['How long is her commute?', 'Half an hour|An hour|Two hours', 1],
['Why is the commute OK?', 'She can read on the train|She cycles|It\'s free', 0], ['Days working from home?', 'One|Two|Three', 1],
['Why is Mark looking for another job?', 'Low salary|He\'s bored|He\'s moving', 1]] }
,
{ id: 'kennis', level: 'A1', title: 'Meeting the neighbour', who: ['Els', 'Tom'], lines: [
[0, 'Hallo! Ik ben Els. Ik woon hiernaast.'], [1, 'Hoi Els, ik ben Tom. Leuk je te ontmoeten!'], [0, 'Insgelijks. Woon je hier al lang?'],
[1, 'Nee, ik woon hier pas twee weken. Ik kom uit Ierland.'], [0, 'O, leuk! Wat doe je in Nederland?'],
[1, 'Ik werk bij een bedrijf in Utrecht. Ik ben programmeur.'], [0, 'En spreek je al een beetje Nederlands?'],
[1, 'Een beetje. Ik leer elke dag.'], [0, 'Goed zo! Kom je zaterdag koffie drinken?'], [1, 'Ja, graag. Tot zaterdag!']],
qs: [['Where does Els live?', 'Next door to Tom|In Ireland|Above a café', 0], ['How long has Tom lived there?', 'Two days|Two weeks|Two months', 1],
['Where is Tom from?', 'England|Ireland|Iceland', 1], ['What is Tom\'s job?', 'Teacher|Programmer|Nurse', 1], ['What does Els invite Tom to?', 'Dinner on Friday|Coffee on Saturday|A walk on Sunday', 1]] },
{ id: 'morgen', level: 'A1', title: 'Plans for tomorrow', who: ['Lisa', 'Daan'], lines: [
[0, 'Hé Daan, wat doe je morgen?'], [1, 'Morgen werk ik tot vier uur. Daarna ga ik naar de sportschool.'], [0, 'En \'s avonds?'],
[1, '\'s Avonds heb ik nog niks. Waarom?'], [0, 'Ik ga naar de film. Ga je mee?'], [1, 'Leuk! Hoe laat begint de film?'],
[0, 'Om half negen. Zullen we eerst samen eten?'], [1, 'Goed idee. Om zeven uur bij mij?'], [0, 'Prima. Tot morgen!']],
qs: [['Until when does Daan work tomorrow?', '2 o\'clock|4 o\'clock|6 o\'clock', 1], ['What does he do after work?', 'Goes to the gym|Goes shopping|Cooks', 0],
['What does Lisa invite him to?', 'A party|The cinema|A concert', 1], ['What time does the film start?', '19:00|20:30|21:30', 1], ['What will they do first?', 'Eat together at seven|Have a drink at the bar|Go for a walk', 0]] },
{ id: 'kamer', level: 'A2', title: 'Calling about a room', who: ['Pieter', 'Amira'], lines: [
[0, 'Met Pieter.'], [1, 'Hallo, u spreekt met Amira. Ik bel over de kamer in de advertentie. Is hij nog vrij?'],
[0, 'Ja, de kamer is nog vrij. Hij is vijftien vierkante meter en ligt op de tweede verdieping.'], [1, 'Wat kost de kamer per maand?'],
[0, 'Vierhonderdvijftig euro, inclusief gas, water en licht.'], [1, 'Is de keuken gedeeld?'],
[0, 'Ja, je deelt de keuken en de badkamer met twee studenten.'], [1, 'Mag ik de kamer komen bekijken?'],
[0, 'Natuurlijk. Kun je donderdag om zes uur?'], [1, 'Ja, dat is goed. Tot donderdag!']],
qs: [['How big is the room?', '12 m²|15 m²|50 m²', 1], ['Which floor is it on?', 'Ground floor|First floor|Second floor', 2],
['What does it cost per month?', '€450 including utilities|€450 plus utilities|€540 including utilities', 0], ['Who shares the kitchen?', 'Nobody|Two students|The landlord', 1], ['When is the viewing?', 'Thursday 18:00|Tuesday 16:00|Thursday 16:00', 0]] },
{ id: 'verjaardag', level: 'B1', title: 'At a birthday party', who: ['Ahmed', 'Ingrid'], lines: [
[0, 'Hoi Ingrid! Fijn dat je er bent. Kom binnen!'], [1, 'Hoi Ahmed! Gefeliciteerd met Marleen! Ze is veertig geworden, toch?'],
[0, 'Ja, klopt. Dank je! Wil je koffie? Er is ook taart.'], [1, 'Graag. Wat een mooie taart! Heb je die zelf gemaakt?'],
[0, 'Nee hoor, die heb ik bij de bakker gekocht. Ik kan helemaal niet bakken.'], [1, 'Haha, ik ook niet. Hoe gaat het eigenlijk met je nieuwe baan?'],
[0, 'Goed! In het begin was het wennen, maar nu heb ik het erg naar mijn zin.'], [1, 'Wat fijn. Ik heb trouwens gehoord dat jullie gaan verhuizen?'],
[0, 'Klopt, we hebben een huis gevonden in Amersfoort. We verhuizen in maart.']],
qs: [['Whose birthday is it?', 'Ahmed\'s|Ingrid\'s|Marleen\'s (Ahmed\'s partner)', 2], ['Why does Ingrid congratulate Ahmed?', 'In the Netherlands you congratulate the family too|It\'s his birthday as well|He got a new job', 0],
['Where did the cake come from?', 'Ahmed baked it|The bakery|Ingrid brought it', 1], ['How is Ahmed\'s new job?', 'Hard at first, now he enjoys it|Boring|He already quit', 0], ['Where are they moving?', 'Amsterdam in May|Amersfoort in March|Arnhem in March', 1]] }
];

const pairs = [
['man', 'maan', 'short a vs long aa'], ['zon', 'zoon', 'short o vs long oo'], ['weg', 'weeg', 'short e vs long ee'], ['zit', 'ziet', 'short i vs ie'],
['ei', 'ui', 'ei/ij vs ui'], ['reis', 'ruis', 'ei vs ui'], ['deur', 'duur', 'eu vs uu'], ['vuur', 'voer', 'uu vs oe'],
['lucht', 'licht', 'u vs i'], ['dun', 'doen', 'u vs oe'], ['wat', 'vat', 'w vs v'], ['hut', 'hoed', 'u vs oe'], ['reus', 'roes', 'eu vs oe'], ['bot', 'boot', 'short o vs long oo']
];

const sounds = [
{ s: 'g / ch', tip: 'A rough, breathy sound at the back of the throat, like Scottish "loch". In the south and Belgium it is softer. g and ch sound the same.', w: 'goed|gracht|lachen|acht|graag|Groningen' },
{ s: 'sch', tip: 's followed straight away by the ch sound. Never "sh". At the end of a word (-isch) it is just "s".', w: 'school|schrijven|Scheveningen|schoen|logisch' },
{ s: 'ui', tip: 'No English equivalent. Start with an open, rounded "uh" (like the u in "hurt") and glide towards a rounded "ü". Keep lips rounded.', w: 'huis|uit|buiten|ui|duizend|tuin' },
{ s: 'ij / ei', tip: 'Same sound, two spellings. Between English "day" and "eye", with a relaxed jaw.', w: 'mijn|tijd|ei|klein|wijn|reis' },
{ s: 'eu', tip: 'Say "ay" with lips rounded tightly, like French "peu". One steady sound, no glide.', w: 'neus|leuk|deur|keuken|kleur' },
{ s: 'oe', tip: 'Like "oo" in "food", but shorter and with tight round lips.', w: 'goed|boek|moeder|zoek|hoe' },
{ s: 'uu / u', tip: 'Round your lips as for "oo", then say "ee" without moving them. Long uu and open-syllable u are the same sound.', w: 'duur|minuut|u|muur|zuur|vuur' },
{ s: 'u (short)', tip: 'Short and relaxed, close to the vowel in English "hurt" but shorter.', w: 'bus|dus|lucht|kunnen|brug' },
{ s: 'ie', tip: 'Like "ee" in "see", but short (longer only before r).', w: 'niet|ziek|fiets|bier|hier' },
{ s: 'aa vs a', tip: 'aa is a long, open "ah". Short a is further back in the mouth and quick, like the a in "father" said briefly.', w: 'maan|man|straat|stad|jaar|dag' },
{ s: 'au / ou', tip: 'Like "ow" in "how", starting from a rounded vowel.', w: 'oud|blauw|vrouw|koud|nauw' },
{ s: 'w', tip: 'Between English v and w: lower lip lightly touches the upper teeth. In Belgium it is closer to English w.', w: 'wat|water|wonen|werk|twee' },
{ s: 'r', tip: 'Rolled or throaty at the start of words. At the end of a syllable many speakers in the Netherlands soften it a lot.', w: 'rood|raam|beter|maar|rijden' },
{ s: '-en', tip: 'In everyday speech the final n of -en is usually dropped: lopen sounds like "lope". Do it too; it sounds natural.', w: 'lopen|maken|kinderen|eten|open' }
];

// Reading texts. Gloss: word:meaning; separated by ;
const T = (id, level, title, text, gloss, qs) => ({ id, level, title, text, gloss: Object.fromEntries(gloss.split(';').map(p => p.split(':').map(s => s.trim())).filter(p => p[0])), qs });
const texts = [
T('dag', 'A1', 'Mijn dag', `Ik heet Sam en ik woon in Utrecht. Ik sta elke dag om zeven uur op. Eerst drink ik een kop koffie en eet ik een boterham met kaas. Om half negen fiets ik naar mijn werk. Ik werk in een boekwinkel in het centrum. Het werk is leuk, want ik hou van boeken.
Om twaalf uur eet ik mijn lunch in het park, als het mooi weer is. Om vijf uur ben ik klaar. 's Avonds kook ik, en daarna kijk ik tv of lees ik een boek. Om elf uur ga ik naar bed.`,
`heet:am called;sta:stand (opstaan = get up);op:up;elke:every;eerst:first;kop:cup;boterham:slice of bread;fiets:cycle;boekwinkel:bookshop;centrum:city centre;leuk:fun, nice;hou:love (houden van);park:park;mooi:nice, beautiful;weer:weather;klaar:done;'s:in the ('s avonds = in the evening);avonds:evening;kook:cook;daarna:after that;kijk:watch;of:or;bed:bed`,
[['What time does Sam get up?', '6:00|7:00|8:30', 1], ['How does Sam get to work?', 'By bus|By bike|On foot', 1], ['Where does Sam work?', 'In a library|In a bookshop|In a school', 1], ['Where does Sam eat lunch when the weather is nice?', 'At home|In the park|In a café', 1]]),
T('buurvrouw', 'A1', 'Een nieuwe buurvrouw', `Naast mij woont een nieuwe buurvrouw. Ze heet Fatima en ze komt uit Marokko. Ze woont hier sinds maart. Fatima heeft twee kinderen: een zoon van zes en een dochter van negen. Ze werkt als verpleegkundige in het ziekenhuis.
Gisteren heeft ze mij uitgenodigd voor thee. Haar huis is klein, maar heel gezellig. We hebben veel gepraat, in het Nederlands! Fatima zegt: "Ik leer elke dag tien nieuwe woorden." Volgende week kom ik bij haar eten.`,
`naast:next to;mij:me;buurvrouw:neighbour (f);komt:comes;uit:from;sinds:since;maart:March;zoon:son;dochter:daughter;als:as;verpleegkundige:nurse;ziekenhuis:hospital;gisteren:yesterday;uitgenodigd:invited;haar:her;gezellig:cosy, welcoming;gepraat:talked;zegt:says;woorden:words;volgende:next;bij haar:at her place;eten:to eat`,
[['Since when has Fatima lived here?', 'January|March|May', 1], ['What is her job?', 'Teacher|Doctor|Nurse', 2], ['How many children does she have?', 'One|Two|Three', 1], ['What is Fatima\'s learning habit?', 'Watching TV|Ten new words a day|A class every evening', 1]]),
T('fietsen', 'A2', 'Fietsen in Nederland', `In Nederland zijn er meer fietsen dan mensen. Er wonen ongeveer achttien miljoen mensen, maar er zijn ongeveer drieëntwintig miljoen fietsen. Veel Nederlanders fietsen elke dag: naar school, naar hun werk of naar de supermarkt.
Waarom fietsen Nederlanders zo veel? Het land is plat, de afstanden zijn kort en er zijn overal fietspaden. Fietsen is ook goedkoop en gezond. Kinderen leren al heel jong fietsen. Vanaf hun twaalfde fietsen veel kinderen alleen naar de middelbare school, soms wel tien kilometer.
Maar er is ook een probleem: fietsendiefstal. Elk jaar worden er honderdduizenden fietsen gestolen. Daarom hebben veel mensen twee sloten op hun fiets, en een oude fiets voor in de stad.`,
`meer:more;dan:than;ongeveer:about;miljoen:million;drieëntwintig:twenty-three;hun:their;waarom:why;zo:so;plat:flat;afstanden:distances;kort:short;overal:everywhere;fietspaden:cycle paths;goedkoop:cheap;gezond:healthy;al:already;jong:young;vanaf:from;twaalfde:twelfth (year);alleen:alone;middelbare school:secondary school;middelbare:secondary;soms:sometimes;wel:as much as;probleem:problem;fietsendiefstal:bike theft;worden:are (passive);honderdduizenden:hundreds of thousands;gestolen:stolen;daarom:that's why;sloten:locks;oude:old`,
[['Are there more bikes or people in the Netherlands?', 'More people|More bikes|About the same', 1], ['Which is NOT given as a reason for cycling?', 'The country is flat|Petrol is banned|There are cycle paths everywhere', 1], ['What problem is mentioned?', 'Bike theft|Accidents|Traffic jams', 0], ['Why do people use an old bike in town?', 'It\'s faster|It\'s less likely to be worth stealing|It\'s the law', 1]]),
T('koningsdag', 'A2', 'Koningsdag', `Op 27 april is het Koningsdag in Nederland. Dan viert het land de verjaardag van koning Willem-Alexander. Valt 27 april op een zondag, dan is Koningsdag een dag eerder.
Op Koningsdag dragen veel mensen oranje kleren. Oranje is de kleur van de koninklijke familie, het Huis van Oranje. In veel steden is er een vrijmarkt: iedereen mag dan op straat spullen verkopen. Kinderen verkopen oud speelgoed of maken muziek voor geld.
's Avonds zijn er concerten en feesten. Het is overal druk en gezellig. De koning en zijn familie bezoeken elk jaar een andere stad.`,
`april:April;koningsdag:King's Day;viert:celebrates;verjaardag:birthday;koning:king;valt:falls;eerder:earlier;dragen:wear;oranje:orange;kleren:clothes;kleur:colour;koninklijke:royal;familie:family;steden:cities;vrijmarkt:free market (street sale);iedereen:everyone;mag:is allowed to;straat:street;spullen:stuff, things;verkopen:sell;speelgoed:toys;muziek:music;geld:money;concerten:concerts;feesten:parties;overal:everywhere;druk:busy;bezoeken:visit;andere:other, different`,
[['What does King\'s Day celebrate?', 'Independence|The king\'s birthday|The end of winter', 1], ['What colour do people wear?', 'Red|Blue|Orange', 2], ['What is a vrijmarkt?', 'A street sale where anyone can sell|A free concert|A food festival', 0], ['If 27 April is a Sunday, King\'s Day is…', 'On Monday|On Saturday|Cancelled', 1]]),
T('markt', 'A1', 'Op de markt', `Op zaterdag ga ik naar de markt. De markt is op het plein in het centrum. Er zijn veel kramen met groente, fruit, kaas en vis. Alles is vers en niet duur.
Eerst koop ik appels en een kilo aardappels. Dan ga ik naar de kaasboer. Ik neem een stuk jonge kaas. "Wilt u even proeven?" vraagt de kaasboer. "Ja, graag!" Mmm, lekker.
Daarna drink ik koffie op een terras. Ik kijk naar de mensen. Het is druk en gezellig. Om twaalf uur fiets ik met mijn tas vol boodschappen naar huis.`,
`plein:square;centrum:city centre;kramen:market stalls;groente:vegetables;fruit:fruit;alles:everything;vers:fresh;duur:expensive;eerst:first;kilo:kilo;aardappels:potatoes;dan:then;kaasboer:cheese seller;neem:take;stuk:piece;jonge:young (mild, of cheese);proeven:taste;vraagt:asks;lekker:tasty;daarna:after that;terras:café terrace;kijk:look;druk:busy;gezellig:lively, cosy;tas:bag;vol:full of;boodschappen:groceries`,
[['When does the writer go to the market?', 'Friday|Saturday|Sunday', 1], ['What does the writer buy first?', 'Cheese|Apples and potatoes|Fish', 1], ['What does the cheese seller offer?', 'A discount|A taste|A bag', 1], ['What does the writer do after shopping?', 'Has coffee on a terrace|Goes to work|Cooks lunch', 0]]),
T('huisarts', 'A2', 'Naar de huisarts', `In Nederland ga je bij een medisch probleem eerst naar de huisarts. Je kunt niet zomaar naar een specialist of het ziekenhuis gaan. De huisarts bepaalt of dat nodig is.
Voor een afspraak bel je 's ochtends de praktijk. De assistente vraagt wat je klachten zijn. Soms krijg je een afspraak op dezelfde dag, soms moet je een paar dagen wachten. Bij kleine klachten zegt de assistente vaak: "Neem een paracetamol en drink veel water."
Veel buitenlanders vinden dat vreemd. Toch werkt het systeem goed: de huisarts kent je en weet wat je nodig hebt. Is het 's avonds of in het weekend? Bel dan de huisartsenpost. Bij een noodgeval bel je 112.`,
`medisch:medical;eerst:first;huisarts:GP, family doctor;zomaar:just like that;specialist:specialist;ziekenhuis:hospital;bepaalt:decides;nodig:necessary;afspraak:appointment;'s:in the ('s ochtends = in the morning);ochtends:morning;praktijk:practice;assistente:(doctor's) assistant;klachten:complaints, symptoms;dezelfde:the same;paar:couple, few;wachten:wait;kleine:small;buitenlanders:foreigners;vreemd:strange;toch:still, nevertheless;systeem:system;kent:knows;huisartsenpost:out-of-hours GP service;noodgeval:emergency`,
[['Where do you go first with a medical problem?', 'The hospital|The GP|A specialist', 1], ['Who decides whether you need a specialist?', 'You|The GP|The insurance company', 1], ['What advice is common for small complaints?', 'Paracetamol and lots of water|Antibiotics|Stay in bed for a week', 0], ['What do you call in the evening or at the weekend?', '112|The huisartsenpost|The hospital', 1]]),
T('wonen', 'A2', 'Een huis zoeken', `Een huis vinden in Nederland is niet makkelijk. Vooral in grote steden zoals Amsterdam en Utrecht zijn er te weinig woningen. De huren zijn hoog en voor een goedkoop appartement staan honderden mensen op de wachtlijst.
Veel jonge mensen wonen daarom langer bij hun ouders of delen een huis met anderen. Een kamer in een studentenhuis is kleiner dan een appartement, maar ook goedkoper. En het is vaak gezellig!
Wie een huis zoekt, moet snel zijn. Kijk elke dag op websites, reageer meteen en neem je documenten mee naar de bezichtiging. En heb geduld: soms duurt het maanden.`,
`vinden:to find;makkelijk:easy;vooral:especially;steden:cities;zoals:such as;weinig:few;woningen:homes;huren:rents;hoog:high;goedkoop:cheap;appartement:apartment;honderden:hundreds;wachtlijst:waiting list;jonge:young;daarom:that's why;langer:longer;ouders:parents;delen:share;anderen:others;studentenhuis:student house;kleiner:smaller;goedkoper:cheaper;zoekt:looks for;snel:fast;reageer:respond;meteen:immediately;documenten:documents;bezichtiging:viewing;geduld:patience;duurt:takes (time);maanden:months`,
[['Why is finding a home hard?', 'There are too few homes|Foreigners may not rent|Houses are too big', 0], ['What do many young people do?', 'Buy a house early|Live with their parents longer or share|Move abroad', 1], ['A room in a student house is…', 'Bigger and more expensive|Smaller but cheaper|Only for students over 25', 1], ['What is the advice?', 'Wait for the municipality to call|Be quick and respond immediately|Only look once a month', 1]]),
T('gezellig', 'B1', 'Gezelligheid', `Als je Nederlanders vraagt welk woord typisch Nederlands is, noemen veel mensen "gezellig". Het woord is moeilijk te vertalen. Een avond met vrienden kan gezellig zijn, maar ook een café, een kamer met kaarsen of zelfs een persoon. "Cosy" of "convivial" komen in de buurt, maar ze zeggen niet alles.
Gezelligheid gaat over een gevoel van samen zijn, ontspannen en je welkom voelen. Het heeft minder te maken met de plek dan met de sfeer. Een klein, warm café waar mensen met elkaar praten, is gezelliger dan een groot, duur restaurant waar iedereen stil zit.
Het tegenovergestelde is "ongezellig". Wie op een verjaardag in een hoek op zijn telefoon zit, is ongezellig. Daarom zeggen Nederlanders aan het eind van een avond vaak: "Bedankt, het was heel gezellig!"`,
`vraagt:ask;welk:which;typisch:typically;noemen:name, mention;vertalen:translate;kaarsen:candles;zelfs:even;persoon:person;komen in de buurt:come close;buurt:neighbourhood, vicinity;gevoel:feeling;ontspannen:relaxed;voelen:feel;minder:less;te maken met:to do with;plek:place;sfeer:atmosphere;elkaar:each other;duur:expensive;stil:quietly;tegenovergestelde:opposite;wie:whoever;hoek:corner;telefoon:phone;daarom:that's why;eind:end;bedankt:thanks`,
[['What makes "gezellig" special?', 'It\'s very old|It\'s hard to translate|It\'s only used for food', 1], ['Gezelligheid depends most on…', 'The atmosphere|The price|The place', 0], ['What is "ongezellig" in the text?', 'Being on your phone in a corner at a party|Arriving late|Bringing no present', 0], ['What do Dutch people often say at the end of an evening?', 'Tot morgen!|Het was heel gezellig!|Eet smakelijk!', 1]]),
T('direct', 'B1', 'Nederlandse directheid', `Veel buitenlanders die in Nederland gaan werken, zijn verbaasd over de directheid van hun collega's. Nederlanders zeggen vaak precies wat ze denken, ook tegen hun baas. In een vergadering kan een jonge medewerker gewoon zeggen: "Ik vind dat plan niet goed."
Voor Nederlanders is dat niet onbeleefd, maar eerlijk. Ze vinden het juist respectvol om duidelijk te zijn, omdat de ander dan weet waar hij aan toe is. Wie veel om de zaak heen praat, kan onduidelijk of zelfs onbetrouwbaar overkomen.
Toch is er een grens. Directheid werkt het best als je kritiek geeft op een idee en niet op een persoon. En ook Nederlanders waarderen een compliment, al geven ze er zelf misschien niet zo veel.`,
`buitenlanders:foreigners;verbaasd:surprised;directheid:directness;precies:exactly;tegen:to, against;baas:boss;vergadering:meeting;medewerker:employee;gewoon:simply;plan:plan;onbeleefd:rude;eerlijk:honest;juist:actually, precisely;respectvol:respectful;duidelijk:clear;ander:other person;waar hij aan toe is:where he stands;om de zaak heen praat:beats around the bush;onduidelijk:unclear;onbetrouwbaar:unreliable;overkomen:come across;toch:still, yet;grens:limit;werkt:works;kritiek:criticism;waarderen:appreciate;compliment:compliment;al:even though;zelf:themselves`,
[['How do many foreigners react to Dutch directness?', 'They are surprised|They find it boring|They don\'t notice it', 0], ['How do Dutch people see directness?', 'As rude|As honest and respectful|As a joke', 1], ['What can make you seem unreliable?', 'Being too direct|Beating around the bush|Giving compliments', 1], ['When does directness work best?', 'When it criticises the idea, not the person|When the boss does it|In writing', 0]])
];

const writing = [
{ level: 'A1', title: 'Introduce yourself', prompt: 'Schrijf 5–6 zinnen over jezelf: naam, land, waar je woont, werk of studie, hobby\'s.', model: 'Hallo! Ik heet Alex en ik kom uit Canada. Ik woon nu in Den Haag. Ik werk als programmeur bij een klein bedrijf. In mijn vrije tijd fiets ik graag en ik kook veel. Ik leer Nederlands omdat ik hier wil blijven wonen.' },
{ level: 'A1', title: 'A message to a friend', prompt: 'Je kunt zaterdag niet naar het feest van je vriend. Schrijf een kort berichtje: zeg sorry, geef een reden, en stel iets anders voor.', model: 'Hoi Mila! Sorry, ik kan zaterdag niet naar je feest komen. Mijn moeder is jarig en we gaan bij haar eten. Zullen we volgende week samen koffie drinken? Veel plezier zaterdag! Groetjes, Alex' },
{ level: 'A2', title: 'Your last weekend', prompt: 'Wat heb je vorig weekend gedaan? Schrijf 6–8 zinnen in de voltooide tijd (perfectum).', model: 'Vorig weekend heb ik veel gedaan. Op zaterdag ben ik naar de markt gegaan en heb ik groente en kaas gekocht. \'s Middags heb ik met een vriendin gefietst. Het was mooi weer, dus we zijn naar het strand gefietst. Op zondag heb ik uitgeslapen. Daarna heb ik mijn kamer opgeruimd en een boek gelezen. Het was een rustig maar gezellig weekend.' },
{ level: 'A2', title: 'Email to your landlord', prompt: 'De verwarming in je huis is kapot. Schrijf een e-mail aan je verhuurder. Leg het probleem uit en vraag wanneer iemand kan komen.', model: 'Beste meneer Bakker,\n\nDe verwarming in mijn appartement doet het sinds maandag niet meer. Het is erg koud in huis, vooral \'s avonds. Kunt u iemand sturen om de verwarming te repareren? Ik ben elke dag na vijf uur thuis, en op vrijdag de hele dag.\n\nAlvast bedankt.\n\nMet vriendelijke groet,\nAlex Smith' },
{ level: 'A1', title: 'A note for your housemate', prompt: 'Je gaat naar de markt. Schrijf een briefje aan je huisgenoot: wat koop je, wat kost het ongeveer, en vraag of hij of zij nog iets nodig heeft.', model: 'Hoi Sanne,\nIk ga zo naar de markt. Ik koop appels, aardappels en een stuk kaas. Dat kost ongeveer tien euro. Heb jij nog iets nodig? Stuur maar een berichtje!\nGroetjes, Alex' },
{ level: 'A1', title: 'Asking for travel information', prompt: 'Je wilt met de trein naar Groningen. Schrijf een kort berichtje aan een vriend: vraag hoe laat de trein gaat, waar je moet overstappen en wat een kaartje kost.', model: 'Hoi Bram! Ik wil zaterdag naar Groningen. Weet jij hoe laat de trein gaat? Moet ik overstappen? En wat kost een retourtje ongeveer? Bedankt! Groetjes, Alex' },
{ level: 'A2', title: 'Calling in sick', prompt: 'Je bent ziek. Schrijf een berichtje aan je leidinggevende: wat je klachten zijn, dat je naar de huisarts gaat en wanneer je verwacht terug te komen.', model: 'Goedemorgen Marieke,\nHelaas ben ik vandaag ziek. Ik heb keelpijn en een beetje koorts. Ik heb vanmiddag een afspraak bij de huisarts. Ik hoop dat ik woensdag weer kan werken. Ik houd je op de hoogte.\nGroeten, Alex' },
{ level: 'B1', title: 'Your opinion', prompt: 'Moeten winkels op zondag open zijn? Geef je mening in 8–10 zinnen met argumenten. Gebruik woorden als omdat, maar, daarom, aan de ene kant / aan de andere kant.', model: 'Ik vind dat winkels op zondag open mogen zijn, maar niet de hele dag. Aan de ene kant is het handig, omdat veel mensen doordeweeks lang werken en weinig tijd hebben om boodschappen te doen. Aan de andere kant moeten winkelmedewerkers ook een vrije dag hebben. Daarom denk ik dat winkels op zondag alleen \'s middags open moeten zijn. Bovendien is het goed als er één rustige dag in de week is.' },
{ level: 'B1', title: 'A past experience', prompt: 'Vertel over een moment waarop je iets moeilijks hebt gedaan. Wat gebeurde er, hoe voelde je je, en wat heb je geleerd? Gebruik het imperfectum voor de achtergrond.', model: 'Twee jaar geleden verhuisde ik alleen naar Nederland. Ik kende niemand en ik sprak geen woord Nederlands. De eerste weken waren moeilijk: het regende vaak en ik voelde me eenzaam. Toen besloot ik naar een taalcafé te gaan. Daar ontmoette ik mensen die ook nieuw waren. Ik heb geleerd dat je soms de eerste stap moet zetten.' }
];

const roleplays = [
{ id: 'kennis', level: 'A1', title: 'Meeting a new neighbour', role: 'You are Els, a friendly new neighbour in an apartment building in Utrecht. You meet the learner in the stairwell and want to get to know them.', start: 'Hallo! Ik ben Els, ik woon sinds vorige week hiernaast. Hoe heet jij?' },
{ id: 'cafe', level: 'A1', title: 'Ordering in a café', role: 'You are a waiter in a busy café in Amsterdam. Take the learner\'s order, suggest something (appeltaart), and handle paying.', start: 'Goedemiddag! Wat wil je drinken?' },
{ id: 'weg', level: 'A1', title: 'Asking the way', role: 'You are a passer-by in Delft. The learner is lost. Give simple directions using links, rechts, rechtdoor, de eerste straat.', start: 'Hoi, kan ik je helpen? Je kijkt een beetje verdwaald.' },
{ id: 'arts', level: 'A2', title: 'At the GP', role: 'You are a Dutch GP (huisarts). Ask about symptoms, how long, give simple advice. Use u.', start: 'Goedemorgen, gaat u zitten. Wat kan ik voor u doen?' },
{ id: 'kamer', level: 'A2', title: 'Renting a room', role: 'You are renting out a room in your house in Groningen. The learner calls about it. Answer questions about price, size, when it\'s free, and ask about them.', start: 'Met Pieter. Bel je over de kamer?' },
{ id: 'sollicitatie', level: 'B1', title: 'Job interview', role: 'You are a hiring manager at a Dutch company doing a job interview. Ask about experience, strengths, why this job, and situations. Use u, be professional but friendly.', start: 'Welkom! Fijn dat u er bent. Kunt u eerst iets over uzelf vertellen?' },
{ id: 'vrij', level: 'all', title: 'Free conversation', role: 'You are a friendly Dutch conversation partner. Talk about the learner\'s day, interests and plans, and share small things about yourself.', start: 'Hoi! Vertel eens, wat heb je vandaag gedaan?' }
];

const resources = [
{ g: 'Grammar reference', items: [
['Dutch Grammar (dutchgrammar.com)', 'https://www.dutchgrammar.com/', 'The clearest free English-language grammar reference, with exercises. Use it to go deeper on any lesson here.'],
['ANS – Algemene Nederlandse Spraakkunst', 'https://e-ans.ivdnt.org/', 'The authoritative descriptive grammar, in Dutch. For B1+ when you want the full story.'],
['Woordenlijst (het Groene Boekje)', 'https://woordenlijst.org/', 'Official spelling, articles (de/het) and plurals. Settle any de/het doubt here.']]},
{ g: 'Dictionaries & pronunciation', items: [
['Van Dale', 'https://www.vandale.nl/', 'The standard Dutch dictionary.'],
['Forvo – Dutch', 'https://forvo.com/languages/nl/', 'Native speakers pronouncing individual words.'],
['Wiktionary', 'https://en.wiktionary.org/wiki/Category:Dutch_language', 'Free, with conjugation tables, plurals and IPA.']]},
{ g: 'Listening & watching', items: [
['NOS Jeugdjournaal', 'https://jeugdjournaal.nl/', 'Daily news for children: clear speech, short items, real current events. Ideal from late A2.'],
['Het Klokhuis', 'https://hetklokhuis.nl/', 'Kids\' educational TV, great for A2–B1 listening with visual support.'],
['Easy Dutch (YouTube)', 'https://www.youtube.com/@EasyDutch', 'Street interviews with subtitles in Dutch and English.'],
['Learn Dutch with Bart de Pau', 'https://www.learndutch.org/', 'Structured video lessons on grammar and pronunciation.'],
['NPO Start', 'https://npo.nl/start', 'Dutch public TV on demand; switch on Dutch subtitles for B1+.']]},
{ g: 'Reading', items: [
['Wablieft', 'https://www.wablieft.be/', 'Flemish newspaper written in clear, easy language.'],
['Makkelijk Lezen Plein', 'https://www.makkelijklezenplein.nl/', 'Graded books and reading tips for adults learning to read Dutch.']]},
{ g: 'Courses & books', items: [
['Delftse Methode – Nederlands voor buitenlanders', '', 'Fast, text-heavy classic for highly educated learners (A0 to B1 quickly).'],
['Nederlandse grammatica voor anderstaligen (Fontein & Pescher-ter Meer)', '', 'Thorough grammar book with exercises, used in NT2 courses.']]},
{ g: 'Exams & integration', items: [
['Inburgeren.nl', 'https://www.inburgeren.nl/', 'Official information and practice exams for the civic integration exam (A2/B1).'],
['Staatsexamens NT2', 'https://www.staatsexamensnt2.nl/', 'State exam Dutch as a second language (B1 / B2) with practice material.'],
['CNaVT', 'https://cnavt.org/', 'International certificate of Dutch, taken outside the Netherlands and Belgium.']]},
{ g: 'Speaking practice', items: [
['Your local library (Taalhuis / Taalcafé)', 'https://www.bibliotheek.nl/', 'Most Dutch libraries run free conversation groups. Nothing beats regular real conversation.'],
['italki', 'https://www.italki.com/', 'Paid one-to-one tutors and cheaper community tutors.'],
['Anki', 'https://apps.ankiweb.net/', 'If you outgrow this app\'s decks, build your own SRS decks from what you read.']]}
];


// The course spine: each unit = one dialogue + one text; its words come from them, in the sentences where they appear.
const U = (id, level, title, en, goal, dlg, text, gram, rp, write, culture, src) => ({ id, level, title, en, goal, dlg, text, gram, rp, write, culture,
  words: src.trim().split('\n').map(l => word(l, { deck: id })) });
const units = [
U('u1', 'A1', 'Kennismaken', 'Meeting people', 'Introduce yourself, say where you live and work, and ask others the same.', 'kennis', 'buurvrouw', ['spell', 'zijn', 'present'], 'kennis', 0,
'Dutch people shake hands and say their first name when they meet. Friends and family may give three kisses on the cheek, but many people now just say hoi or hug. When in doubt, shake hands.', `
hiernaast|next door|Ik woon [hiernaast].|I live next door.
leuk je te ontmoeten|nice to meet you|Hoi Els, ik ben Tom. [Leuk je te ontmoeten]!|Hi Els, I'm Tom. Nice to meet you!
wonen|to live (somewhere)|[Woon] je hier al lang?|Have you lived here long?
pas|only (so far), just|Nee, ik woon hier [pas] twee weken.|No, I've only lived here for two weeks.
komen uit|to come from|Ik [kom uit] Ierland.|I'm from Ireland.
het bedrijf|company|Ik werk bij een [bedrijf] in Utrecht.|I work for a company in Utrecht.
spreken|to speak|En [spreek] je al een beetje Nederlands?|And do you already speak a little Dutch?
een beetje|a little|[Een beetje]. Ik leer elke dag.|A little. I learn every day.
de buurvrouw|neighbour (f)|Naast mij woont een nieuwe [buurvrouw].|A new neighbour lives next to me.
sinds|since|Ze woont hier [sinds] maart.|She has lived here since March.
de kinderen|children|Fatima heeft twee [kinderen]: een zoon van zes en een dochter van negen.|Fatima has two children: a son of six and a daughter of nine.
de verpleegkundige|nurse|Ze werkt als [verpleegkundige] in het ziekenhuis.|She works as a nurse at the hospital.
uitnodigen|to invite|Gisteren heeft ze mij [uitgenodigd] voor thee.|Yesterday she invited me for tea.
gezellig|cosy, welcoming|Haar huis is klein, maar heel [gezellig].|Her house is small but very cosy.
het woord|word|Ik leer elke dag tien nieuwe [woorden].|I learn ten new words every day.
volgende week|next week|[Volgende week] kom ik bij haar eten.|Next week I'm going to her place for dinner.`),
U('u2', 'A1', 'Boodschappen', 'Shopping', 'Buy things in a shop or at the market, ask the price and pay.', 'bakker', 'markt', ['dehet', 'plural', 'dim'], 'cafe', 4,
'Most shops prefer pinnen (debit card). At the market, stallholders often let you proeven (taste) before you buy.', `
wat mag het zijn|what would you like? (in a shop)|Goedemorgen! [Wat mag het zijn]?|Good morning! What would you like?
het brood|bread|Ik wil graag een volkoren [brood].|I'd like a wholemeal loaf.
graag|please (accepting) / gladly|Ja, [graag]. En ook vier krentenbollen.|Yes, please. And four currant buns too.
gesneden|sliced|[Gesneden]?|Sliced?
anders nog iets|anything else?|[Anders nog iets]?|Anything else?
dat was het|that's all|Nee, [dat was het]. Hoeveel is het?|No, that's all. How much is it?
pinnen|to pay by card|Kan ik [pinnen]?|Can I pay by card?
het bonnetje|receipt|Natuurlijk. Alstublieft, uw [bonnetje].|Of course. Here's your receipt.
de markt|market|Op zaterdag ga ik naar de [markt].|On Saturday I go to the market.
vers|fresh|Alles is [vers] en niet duur.|Everything is fresh and not expensive.
eerst|first|[Eerst] koop ik appels en een kilo aardappels.|First I buy apples and a kilo of potatoes.
proeven|to taste|Wilt u even [proeven]?|Would you like a taste?
daarna|after that|[Daarna] drink ik koffie op een terras.|After that I have a coffee on a terrace.
druk|busy|Het is [druk] en gezellig.|It's busy and lively.
de boodschappen|groceries|Om twaalf uur fiets ik met mijn tas vol [boodschappen] naar huis.|At twelve I cycle home with my bag full of groceries.`),
U('u3', 'A1', 'Mijn dag', 'Daily routine & plans', 'Describe your day, tell the time and make a plan with a friend.', 'morgen', 'dag', ['v2', 'neg'], 'vrij', 1,
'Dutch people plan ahead: friends often fix dates in their agenda weeks in advance. A spontaneous plan still works for the cinema, though.', `
morgen|tomorrow|Hé Daan, wat doe je [morgen]?|Hey Daan, what are you doing tomorrow?
tot|until|Morgen werk ik [tot] vier uur.|Tomorrow I work until four.
de sportschool|gym|Daarna ga ik naar de [sportschool].|After that I go to the gym.
's avonds|in the evening|['s Avonds] heb ik nog niks.|In the evening I've got nothing planned yet.
meegaan|to come along|Ga je [mee]?|Are you coming along?
hoe laat|(at) what time|[Hoe laat] begint de film?|What time does the film start?
half negen|half past eight (8:30)|Om [half negen].|At half past eight.
zullen we|shall we|[Zullen we] eerst samen eten?|Shall we eat together first?
opstaan|to get up|Ik sta elke dag om zeven uur [op].|I get up at seven every day.
de boterham|slice of bread|Eerst drink ik een kop koffie en eet ik een [boterham] met kaas.|First I drink a cup of coffee and eat a slice of bread with cheese.
fietsen|to cycle|Om half negen [fiets] ik naar mijn werk.|At half past eight I cycle to work.
klaar|done, finished|Om vijf uur ben ik [klaar].|At five I'm done.
koken|to cook|'s Avonds [kook] ik, en daarna kijk ik tv of lees ik een boek.|In the evening I cook, and then I watch TV or read a book.`),
U('u4', 'A1', 'Onderweg', 'Getting around', 'Buy a ticket, understand travel information and talk about cycling.', 'station', 'fietsen', ['modal'], 'weg', 5,
'You check in and out with a bank card or OV-chipkaart on Dutch trains. And watch out: cycle paths are for bikes, not pedestrians.', `
het kaartje|ticket|Goedemiddag, ik wil graag een [kaartje] naar Groningen.|Good afternoon, I'd like a ticket to Groningen.
enkele reis|single (one-way)|[Enkele reis] of retour?|Single or return?
retour|return (ticket)|[Retour], alstublieft.|Return, please.
het spoor|platform (track)|De trein vertrekt van [spoor] vijf.|The train leaves from platform five.
vertrekken|to leave, depart|De trein [vertrekt] van spoor vijf.|The train leaves from platform five.
overstappen|to change (trains)|U moet [overstappen] in Zwolle.|You have to change in Zwolle.
ongeveer|about, approximately|Er wonen [ongeveer] achttien miljoen mensen, maar er zijn ongeveer drieëntwintig miljoen fietsen.|About eighteen million people live there, but there are about twenty-three million bikes.
plat|flat|Het land is [plat], de afstanden zijn kort en er zijn overal fietspaden.|The country is flat, distances are short and there are cycle paths everywhere.
het fietspad|cycle path|Het land is plat, de afstanden zijn kort en er zijn overal [fietspaden].|The country is flat, distances are short and there are cycle paths everywhere.
gezond|healthy|Fietsen is ook goedkoop en [gezond].|Cycling is also cheap and healthy.
alleen|alone|Vanaf hun twaalfde fietsen veel kinderen [alleen] naar de middelbare school, soms wel tien kilometer.|From age twelve many children cycle to secondary school alone, sometimes as far as ten kilometres.
stelen|to steal|Elk jaar worden er honderdduizenden fietsen [gestolen].|Every year hundreds of thousands of bikes are stolen.
daarom|that's why|[Daarom] hebben veel mensen twee sloten op hun fiets, en een oude fiets voor in de stad.|That's why many people have two locks on their bike, and an old bike for town.`),
U('u5', 'A2', 'Gezondheid', 'Health', 'Make a doctor\'s appointment, describe symptoms and understand how Dutch healthcare works.', 'huisarts', 'huisarts', ['sep', 'pron'], 'arts', 6,
'The huisarts (GP) is the gatekeeper to all other care. Expect practical advice rather than quick prescriptions.', `
de afspraak|appointment|Ik wil graag een [afspraak] maken.|I'd like to make an appointment.
de klacht|complaint, symptom|Wat zijn de [klachten]?|What are the symptoms?
de keelpijn|sore throat|Ik heb al vijf dagen [keelpijn] en ik heb een beetje koorts.|I've had a sore throat for five days and I have a slight fever.
de koorts|fever|Ik heb al vijf dagen keelpijn en ik heb een beetje [koorts].|I've had a sore throat for five days and I have a slight fever.
vanmiddag|this afternoon|Kunt u [vanmiddag] om kwart over drie komen?|Can you come this afternoon at quarter past three?
morgenochtend|tomorrow morning|[Morgenochtend] om tien uur is er nog plek.|Tomorrow morning at ten there's still a slot.
meenemen|to bring (along)|Wilt u uw verzekeringspas [meenemen]?|Would you bring your insurance card?
de huisarts|GP, family doctor|In Nederland ga je bij een medisch probleem eerst naar de [huisarts].|In the Netherlands you first go to the GP with a medical problem.
nodig|necessary, needed|De huisarts bepaalt of dat [nodig] is.|The GP decides whether that's necessary.
bepalen|to decide|De huisarts [bepaalt] of dat nodig is.|The GP decides whether that's necessary.
wachten|to wait|Soms krijg je een afspraak op dezelfde dag, soms moet je een paar dagen [wachten].|Sometimes you get an appointment the same day, sometimes you have to wait a few days.
vreemd|strange|Veel buitenlanders vinden dat [vreemd].|Many foreigners find that strange.
het noodgeval|emergency|Bij een [noodgeval] bel je 112.|In an emergency you call 112.`),
U('u6', 'A2', 'Vrije tijd', 'Free time & celebrations', 'Make and change plans, talk about the past weekend and Dutch holidays.', 'weekend', 'koningsdag', ['perf', 'fut'], 'vrij', 2,
'On Koningsdag the whole country turns orange, and the vrijmarkt is the one day you can sell your old stuff on the street.', `
zin hebben|to feel like, look forward to|Hé Noor, heb je [zin] om zaterdag mee te gaan naar het strand?|Hey Noor, do you feel like coming to the beach on Saturday?
het weerbericht|weather forecast|Maar volgens het [weerbericht] gaat het regenen.|But according to the forecast it's going to rain.
volgens|according to|Maar [volgens] het weerbericht gaat het regenen.|But according to the forecast it's going to rain.
nog nooit|never (before)|Daar ben ik [nog nooit] geweest.|I've never been there.
afspreken|to arrange (to meet)|Zullen we om tien uur [afspreken] bij het station?|Shall we meet at ten at the station?
liever|rather|[Liever] om half elf, ik wil een beetje uitslapen.|Rather at half past ten, I want to sleep in a bit.
uitslapen|to sleep in|Liever om half elf, ik wil een beetje [uitslapen].|Rather at half past ten, I want to sleep in a bit.
vieren|to celebrate|Dan [viert] het land de verjaardag van koning Willem-Alexander.|Then the country celebrates King Willem-Alexander's birthday.
dragen|to wear|Op Koningsdag [dragen] veel mensen oranje kleren.|On King's Day many people wear orange clothes.
iedereen|everyone|In veel steden is er een vrijmarkt: [iedereen] mag dan op straat spullen verkopen.|In many cities there's a free market: everyone may sell things on the street.
de spullen|stuff, things|In veel steden is er een vrijmarkt: iedereen mag dan op straat [spullen] verkopen.|In many cities there's a free market: everyone may sell things on the street.
het feest|party|'s Avonds zijn er concerten en [feesten].|In the evening there are concerts and parties.`),
U('u7', 'A2', 'Wonen', 'Housing', 'Ask about a room or flat, compare options and understand the housing market.', 'kamer', 'wonen', ['adje', 'comp'], 'kamer', 3,
'Housing is scarce in Dutch cities. Viewings are competitive, so respond fast and bring ID, a payslip and a short introduction.', `
vrij|available, free|Is hij nog [vrij]?|Is it still available?
de verdieping|floor (storey)|Hij is vijftien vierkante meter en ligt op de tweede [verdieping].|It's fifteen square metres and on the second floor.
kosten|to cost|Wat [kost] de kamer per maand?|What does the room cost per month?
inclusief|including|Vierhonderdvijftig euro, [inclusief] gas, water en licht.|Four hundred and fifty euros, including gas, water and electricity.
delen|to share|Ja, je [deelt] de keuken en de badkamer met twee studenten.|Yes, you share the kitchen and the bathroom with two students.
bekijken|to view, look at|Mag ik de kamer komen [bekijken]?|May I come and see the room?
weinig|few, little|Vooral in grote steden zoals Amsterdam en Utrecht zijn er te [weinig] woningen.|Especially in big cities like Amsterdam and Utrecht there are too few homes.
de woning|home, dwelling|Vooral in grote steden zoals Amsterdam en Utrecht zijn er te weinig [woningen].|Especially in big cities like Amsterdam and Utrecht there are too few homes.
de huur|rent|De [huren] zijn hoog en voor een goedkoop appartement staan honderden mensen op de wachtlijst.|Rents are high and hundreds of people are on the waiting list for a cheap apartment.
kleiner|smaller|Een kamer in een studentenhuis is [kleiner] dan een appartement, maar ook goedkoper.|A room in a student house is smaller than an apartment, but also cheaper.
reageren|to respond|Kijk elke dag op websites, [reageer] meteen en neem je documenten mee naar de bezichtiging.|Check websites every day, respond immediately and bring your documents to the viewing.
de bezichtiging|viewing|Kijk elke dag op websites, reageer meteen en neem je documenten mee naar de [bezichtiging].|Check websites every day, respond immediately and bring your documents to the viewing.
het geduld|patience|En heb [geduld]: soms duurt het maanden.|And be patient: sometimes it takes months.`),
U('u8', 'B1', 'Werk', 'Work', 'Talk about your job and commute, and understand Dutch workplace culture.', 'werk', 'direct', ['sub', 'omte'], 'sollicitatie', 7,
'Dutch directness is about the idea, not the person. Saying "Ik ben het er niet mee eens" (I don\'t agree) to your boss is normal.', `
bevallen|to please (how do you like…)|En, hoe [bevalt] je nieuwe baan?|So, how do you like your new job?
eigenlijk|actually|[Eigenlijk] heel goed.|Actually, very good.
de collega|colleague|Mijn [collega's] zijn aardig en ik leer veel.|My colleagues are nice and I'm learning a lot.
onderweg|on the way, travelling|Ja, ik ben elke dag een uur [onderweg], maar ik kan in de trein lezen, dus dat valt mee.|Yes, I spend an hour travelling every day, but I can read on the train, so it's not too bad.
thuis|at home|Werk je ook [thuis]?|Do you also work from home?
zich vervelen|to be bored|Ik zoek zelf eigenlijk ook iets anders, want ik [verveel me] op mijn werk.|I'm actually looking for something else myself, because I'm bored at work.
verbaasd|surprised|Veel buitenlanders die in Nederland gaan werken, zijn [verbaasd] over de directheid van hun collega's.|Many foreigners who start working in the Netherlands are surprised by their colleagues' directness.
precies|exactly|Nederlanders zeggen vaak [precies] wat ze denken, ook tegen hun baas.|Dutch people often say exactly what they think, even to their boss.
de vergadering|meeting|In een [vergadering] kan een jonge medewerker gewoon zeggen: "Ik vind dat plan niet goed."|In a meeting a young employee can simply say: "I don't think that plan is good."
onbeleefd|rude|Voor Nederlanders is dat niet [onbeleefd], maar eerlijk.|For Dutch people that isn't rude but honest.
eerlijk|honest|Voor Nederlanders is dat niet onbeleefd, maar [eerlijk].|For Dutch people that isn't rude but honest.
duidelijk|clear|Ze vinden het juist respectvol om [duidelijk] te zijn, omdat de ander dan weet waar hij aan toe is.|They actually find it respectful to be clear, because then the other person knows where they stand.
de kritiek|criticism|Directheid werkt het best als je [kritiek] geeft op een idee en niet op een persoon.|Directness works best when you criticise an idea and not a person.
waarderen|to appreciate|En ook Nederlanders [waarderen] een compliment, al geven ze er zelf misschien niet zo veel.|And Dutch people appreciate a compliment too, even if they may not give many themselves.`),
U('u9', 'B1', 'Gezelligheid', 'Social life & culture', 'Take part in a Dutch birthday party and explain what makes something gezellig.', 'verjaardag', 'gezellig', ['imperf', 'er', 'rel'], 'vrij', 8,
'At a Dutch birthday you congratulate everyone: "Gefeliciteerd met je vrouw / je zoon!" Guests often sit in a circle, and coffee and cake come first.', `
fijn dat je er bent|great that you're here|Hoi Ingrid! [Fijn dat je er bent].|Hi Ingrid! Great that you're here.
gefeliciteerd met|congratulations on (someone's birthday)|Hoi Ahmed! [Gefeliciteerd met] Marleen!|Hi Ahmed! Congratulations on Marleen's birthday!
worden|to become|Ze is veertig [geworden], toch?|She's turned forty, right?
de taart|cake|Wil je koffie? Er is ook [taart].|Would you like coffee? There's cake too.
zelf|yourself, myself|Heb je die [zelf] gemaakt?|Did you make it yourself?
helemaal niet|not at all|Ik kan [helemaal niet] bakken.|I can't bake at all.
wennen|to get used to|In het begin was het [wennen], maar nu heb ik het erg naar mijn zin.|At first it took some getting used to, but now I'm really enjoying it.
het naar je zin hebben|to enjoy it, be happy (somewhere)|In het begin was het wennen, maar nu heb ik het erg [naar mijn zin].|At first it took some getting used to, but now I'm really enjoying it.
trouwens|by the way|Ik heb [trouwens] gehoord dat jullie gaan verhuizen?|By the way, I heard you're going to move?
vertalen|to translate|Het woord is moeilijk te [vertalen].|The word is hard to translate.
het gevoel|feeling|Gezelligheid gaat over een [gevoel] van samen zijn, ontspannen en je welkom voelen.|Gezelligheid is about a feeling of being together, relaxing and feeling welcome.
de sfeer|atmosphere|Het heeft minder te maken met de plek dan met de [sfeer].|It has less to do with the place than with the atmosphere.
elkaar|each other|Een klein, warm café waar mensen met [elkaar] praten, is gezelliger dan een groot, duur restaurant waar iedereen stil zit.|A small, warm café where people talk to each other is cosier than a big, expensive restaurant where everyone sits in silence.
het tegenovergestelde|the opposite|Het [tegenovergestelde] is "ongezellig".|The opposite is "ongezellig".`)
];

return { units, decks, grammar, dictation, dialogues, pairs, sounds, texts, writing, roleplays, resources, _word: word };
})();
