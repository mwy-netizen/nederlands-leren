/* Placement test item bank: listening and reading.
   Each item: [Dutch, correct option, near-miss option, near-miss option]. The wrong options reuse the same
   words and topic and differ in one detail (time, number, negation, who, direction), so one recognised word is not enough. */
(function () {
  const NL = window.NL;
  NL.placeBank = {
    listen: {
      A1: [
        ['Ik woon niet in Amsterdam, maar in Haarlem.', 'I live in Haarlem, not in Amsterdam.', 'I live in Amsterdam, not in Haarlem.', 'I work in Haarlem, not in Amsterdam.'],
        ['De winkel gaat om half zes dicht.', 'The shop closes at 5:30.', 'The shop closes at 6:30.', 'The shop opens at 5:30.'],
        ['Mijn zus heeft twee kinderen en een hond.', 'My sister has two children and a dog.', 'My sister has one child and two dogs.', 'My brother has two children and a dog.'],
        ['Het kost drie euro vijftig.', 'It costs €3.50.', 'It costs €5.30.', 'It costs €3.15.'],
        ['Ik heb geen tijd, want ik moet werken.', 'I don\'t have time, because I have to work.', 'I have time, because I don\'t have to work.', 'I don\'t want to work, because I have no time.'],
        ['We gaan morgen met de trein naar Utrecht.', 'Tomorrow we are going to Utrecht by train.', 'Yesterday we went to Utrecht by train.', 'Tomorrow we are coming back from Utrecht by train.'],
        ['De afspraak is op donderdag om tien over negen.', 'The appointment is on Thursday at 9:10.', 'The appointment is on Tuesday at 9:10.', 'The appointment is on Thursday at 8:50.'],
        ['Hij drinkt geen koffie, alleen thee.', 'He doesn\'t drink coffee, only tea.', 'He only drinks coffee, no tea.', 'He drinks both coffee and tea.'],
        ['Neem de tweede straat links.', 'Take the second street on the left.', 'Take the first street on the left.', 'Take the second street on the right.']],
      A2: [
        ['Ik kan vrijdag helaas niet komen, want mijn dochter is jarig.', 'I can\'t come on Friday, because it\'s my daughter\'s birthday.', 'I can come on Friday, after my daughter\'s birthday.', 'I can\'t come on Friday, because my daughter is ill.'],
        ['Als het morgen regent, blijven we gewoon thuis.', 'If it rains tomorrow, we\'ll just stay at home.', 'Even if it rains tomorrow, we\'ll go out.', 'It rained yesterday, so we stayed at home.'],
        ['De trein van 14.12 naar Zwolle rijdt vandaag niet. Reizigers kunnen de bus nemen.', 'The 14:12 train to Zwolle isn\'t running today; passengers can take the bus.', 'The 14:12 train to Zwolle is delayed today; passengers should wait.', 'The bus to Zwolle isn\'t running today; passengers can take the 14:12 train.'],
        ['Ik heb vorig jaar in Spanje gewoond, maar nu woon ik weer hier.', 'I lived in Spain last year, but now I live here again.', 'I\'m going to live in Spain next year.', 'I have lived in Spain for a year and I still live there.'],
        ['Kun je de boodschappen doen? Ik ben pas om acht uur thuis.', 'Can you do the shopping? I won\'t be home until eight.', 'I\'ll do the shopping; I\'ll be home at eight.', 'Can you do the shopping before eight? I\'m at home now.'],
        ['Mijn broer is ouder dan ik, maar hij is wel kleiner.', 'My brother is older than me, but he is shorter.', 'My brother is younger than me, but he is taller.', 'My brother is older and taller than me.'],
        ['U moet dit medicijn drie keer per dag na het eten innemen.', 'Take this medicine three times a day after meals.', 'Take this medicine three times a day before meals.', 'Take this medicine once a day after meals.'],
        ['We hebben ons huis verkocht en we gaan in maart verhuizen.', 'We have sold our house and we\'re moving in March.', 'We have bought a house and we\'re moving in March.', 'We sold our house in March and we have already moved.'],
        ['Ik wil graag een kamer reserveren voor twee nachten.', 'I\'d like to book a room for two nights.', 'I\'d like to book a room for two people.', 'I\'d like to cancel my room for two nights.']],
      B1: [
        ['Hoewel het hard regende, zijn we toch gaan fietsen.', 'Although it was raining hard, we went cycling anyway.', 'Because it was raining hard, we didn\'t go cycling.', 'We went cycling before the heavy rain started.'],
        ['Had ik dat maar eerder geweten, dan was ik niet gekomen.', 'If only I had known that earlier, I wouldn\'t have come.', 'I knew that earlier, so I didn\'t come.', 'Next time I\'ll come earlier, now that I know.'],
        ['De vergadering is uitgesteld tot volgende week, omdat de directeur ziek is.', 'The meeting has been postponed until next week, because the director is ill.', 'The meeting has been cancelled, because the director is ill.', 'The meeting has been moved to this week, because the director is ill next week.'],
        ['Je hoeft niets extra te betalen; het is bij de prijs inbegrepen.', 'You don\'t have to pay anything extra; it\'s included in the price.', 'You have to pay extra; it isn\'t included in the price.', 'You don\'t have to pay now; you can pay later.'],
        ['Ze heeft de baan niet gekregen, terwijl ze de meeste ervaring had.', 'She didn\'t get the job, even though she had the most experience.', 'She got the job, because she had the most experience.', 'She didn\'t get the job, because she had the least experience.'],
        ['Het is de bedoeling dat iedereen zijn eigen afval opruimt.', 'Everyone is expected to clear up their own rubbish.', 'Someone will come and clear up everyone\'s rubbish.', 'Nobody needs to clear up their own rubbish.'],
        ['Pas nadat je je hebt ingeschreven, krijg je een BSN.', 'You only get a BSN after you have registered.', 'You need a BSN before you can register.', 'You get a BSN first, and then you have to register.'],
        ['Ik heb er spijt van dat ik zo laat ben begonnen met Nederlands leren.', 'I regret starting to learn Dutch so late.', 'I\'m glad I started learning Dutch so early.', 'I regret stopping my Dutch lessons so early.'],
        ['Mocht u nog vragen hebben, dan kunt u altijd contact met ons opnemen.', 'If you have any questions, you can always contact us.', 'You may only contact us if we ask you a question.', 'You can\'t contact us with questions any more.']]
    },
    read: {
      A1: [
        ['Gesloten op maandag. Dinsdag tot en met zaterdag open van 9.00 tot 17.30 uur.', 'The shop is open Tuesday to Saturday, 9:00–17:30.', 'The shop is open Monday to Saturday, 9:00–17:30.', 'The shop is open Tuesday to Saturday, 9:00–18:30.'],
        ['Hoi Sanne, ik ben ziek. Ik kom vanavond niet naar de les. Groetjes, Bram', 'Bram is ill and won\'t come to class tonight.', 'Bram is ill, but he will come to class tonight.', 'Sanne is ill and won\'t come to class tonight.'],
        ['Fietsen verboden. Loop met uw fiets.', 'You must walk with your bike here.', 'You can park your bike here.', 'You must cycle slowly here.'],
        ['Te koop: fiets, 2 jaar oud, € 80. Bel na 18.00 uur.', 'A two-year-old bike is for sale for €80; call after 6 pm.', 'A bike is for sale for €80; call before 6 pm.', 'Someone wants to buy a two-year-old bike for €80.'],
        ['Mijn naam is Lisa. Ik ben 32 jaar en ik woon met mijn vriend in Delft. Ik werk in een ziekenhuis.', 'Lisa lives with her boyfriend in Delft and works in a hospital.', 'Lisa lives alone in Delft and works in a hospital.', 'Lisa lives with her boyfriend in Delft and works in a school.'],
        ['Deze week: 2 pakken melk voor € 2.', 'This week, two cartons of milk cost €2 together.', 'This week, one carton of milk costs €2.', 'This week, you get milk for free when you spend €2.'],
        ['Les 3 begint om 19.30 uur in lokaal 12. Neem je boek mee.', 'Lesson 3 starts at 19:30 in room 12; bring your book.', 'Lesson 12 starts at 19:30 in room 3; bring your book.', 'Lesson 3 starts at 19:30; your book is in room 12.'],
        ['Wij zijn op vakantie van 1 tot 15 augustus. De praktijk is dan dicht.', 'The practice is closed from 1 to 15 August.', 'The practice is only open from 1 to 15 August.', 'The practice is closed in August, except from 1 to 15 August.'],
        ['Hoi! Zullen we zaterdag samen koken? Ik neem de groente mee. Neem jij de rijst mee?', 'The writer suggests cooking together on Saturday and will bring the vegetables.', 'The writer suggests cooking together on Saturday and will bring the rice.', 'The writer suggests eating out on Saturday.']],
      A2: [
        ['Beste bewoners, op woensdag 12 juni is er geen water van 9.00 tot 13.00 uur, vanwege onderhoud.', 'There will be no water on Wednesday 12 June from 9:00 to 13:00 because of maintenance.', 'There will be no water all day on Wednesday 12 June.', 'The water will be checked on Wednesday 12 June; you need to be at home from 9:00 to 13:00.'],
        ['Let op: vanaf 1 januari wordt het oud papier één keer per twee weken opgehaald, op dinsdag.', 'From 1 January, waste paper will be collected every two weeks, on Tuesdays.', 'From 1 January, waste paper will be collected twice a week, on Tuesdays.', 'Until 1 January, waste paper will be collected every week on Tuesdays.'],
        ['Gezocht: vrijwilligers voor de voedselbank. Twee uur per week, geen ervaring nodig.', 'The food bank is looking for volunteers for two hours a week; no experience needed.', 'The food bank has a paid job for two hours a week; experience required.', 'The food bank is looking for volunteers for two days a week; no experience needed.'],
        ['Het feest begint om acht uur, maar kom gerust eerder als je wilt helpen met de voorbereidingen.', 'The party starts at eight, but you can come earlier if you want to help prepare.', 'The party starts at eight; please don\'t come earlier.', 'The party starts earlier than eight for people who help.'],
        ['Uw pakket kon niet worden bezorgd. U kunt het vanaf morgen ophalen bij het servicepunt in de supermarkt.', 'Your parcel couldn\'t be delivered; you can collect it at the supermarket from tomorrow.', 'Your parcel will be delivered tomorrow.', 'Your parcel is at the supermarket; you must collect it today.'],
        ['Wie zijn fiets na 22.00 uur nog in de hal laat staan, krijgt een boete.', 'You get a fine if your bike is still in the hall after 10 pm.', 'You may leave your bike in the hall after 10 pm.', 'You get a fine if you park your bike in the hall before 10 pm.'],
        ['Door de drukte kan het tot vijf werkdagen duren voordat u antwoord krijgt op uw e-mail.', 'Because it is busy, a reply to your email may take up to five working days.', 'You will get a reply to your email within five hours.', 'The office is closed for five working days, so don\'t send emails.'],
        ['Ik heb gisteren mijn telefoon in de trein laten liggen. Heeft iemand hem gevonden?', 'The writer left their phone on the train yesterday and asks if anyone found it.', 'The writer found a phone on the train yesterday.', 'The writer\'s phone was stolen on the train yesterday.'],
        ['Kinderen onder de 12 jaar mogen alleen onder begeleiding van een volwassene zwemmen.', 'Children under 12 may only swim with an adult.', 'Children over 12 may not swim.', 'Adults may only swim with children under 12.']],
      B1: [
        ['Ondanks de stijgende prijzen gaan steeds meer Nederlanders op vakantie naar het buitenland.', 'More and more Dutch people go abroad on holiday, despite rising prices.', 'Fewer Dutch people go abroad on holiday because of rising prices.', 'Prices are rising because more Dutch people go abroad on holiday.'],
        ['Het kabinet wil dat werkgevers meer doen om oudere werknemers in dienst te houden.', 'The government wants employers to do more to keep older employees.', 'Employers want the government to do more for older employees.', 'The government wants older employees to retire earlier.'],
        ['Wie zich niet op tijd afmeldt, betaalt de volledige cursusprijs.', 'If you don\'t cancel in time, you pay the full course fee.', 'If you cancel, you never have to pay.', 'If you cancel late, you pay half the course fee.'],
        ['Uit onderzoek blijkt dat kinderen die veel buiten spelen, minder vaak overgewicht hebben.', 'Research shows that children who play outside a lot are less often overweight.', 'Research shows that children who play outside a lot are more often overweight.', 'Research shows that overweight children rarely play outside.'],
        ['De gemeente heeft besloten de bibliotheek open te houden, mits er genoeg vrijwilligers komen.', 'The library will stay open, provided enough volunteers come forward.', 'The library will close, even if enough volunteers come forward.', 'The library is closing because there are no volunteers.'],
        ['Hij beweert dat hij de brief nooit heeft ontvangen, maar dat valt te betwijfelen.', 'He claims he never received the letter, but that is doubtful.', 'He admits he received the letter.', 'It is certain that he never received the letter.'],
        ['In tegenstelling tot vroeger werken veel vaders nu ook parttime.', 'Unlike in the past, many fathers now also work part-time.', 'Just like in the past, many fathers work part-time.', 'In the past many fathers worked part-time, but now they work full-time.'],
        ['Bewoners klagen al maanden over geluidsoverlast van het nieuwe café, maar tot nu toe is er niets veranderd.', 'Residents have complained about noise from the new café for months, but nothing has changed so far.', 'Residents complained about the new café, and the noise has now stopped.', 'The new café has been complaining about noisy residents for months.'],
        ['U kunt uw abonnement op elk moment opzeggen, mits u dat een maand van tevoren doet.', 'You can cancel your subscription at any time, with one month\'s notice.', 'You cannot cancel your subscription in the first month.', 'You can cancel your subscription at any time, and it stops immediately.']]
    }
  };
})();
/* Realistic writing tasks for the placement test and the final tests.
   [task (shown to the learner), model answer, checklist, minimum words] */
(function () {
  window.NL.writeBank = {
    A1: [
      ['Je buurvrouw Anja heeft een pakket voor jou aangenomen. Schrijf haar een berichtje: bedank haar, vraag wanneer je het kunt ophalen en zeg wanneer je thuis bent.',
        'Hoi Anja,\nDank je wel voor het pakket! Wanneer kan ik het ophalen? Ik ben vanavond vanaf zes uur thuis. Morgen ben ik de hele dag thuis.\nGroetjes, Sam',
        ['You thank her', 'You ask when you can pick it up', 'You say when you are at home (a day or time)', 'Greeting and your name', 'The verb is in second place in every sentence'], 20],
      ['Je bent ziek en je kunt morgen niet naar de Nederlandse les. Schrijf een berichtje aan je docent Margriet: zeg dat je niet komt, waarom niet, en vraag wat het huiswerk is.',
        'Hallo Margriet,\nIk ben ziek. Ik heb koorts en hoofdpijn. Ik kom morgen niet naar de les. Wat is het huiswerk? Dan maak ik het thuis.\nGroeten, Sam',
        ['You say you are not coming', 'You give a reason', 'You ask about the homework', 'Greeting and your name', 'niet / geen used correctly'], 20],
      ['Een nieuwe collega vraagt: "Vertel eens iets over jezelf!" Schrijf vijf zinnen: je naam, je land, waar je woont, je werk of studie en een hobby.',
        'Ik heet Sam en ik kom uit Ierland. Ik woon nu twee jaar in Utrecht. Ik werk als programmeur bij een klein bedrijf. In mijn vrije tijd fiets ik graag. Ik leer ook Nederlands.',
        ['Name, country, where you live, work or study, a hobby', 'Five sentences', 'Verb forms match the subject (ik woon, hij woont)', 'The verb is in second place'], 25]],
    A2: [
      ['De verwarming in je huurhuis doet het niet. Schrijf een e-mail aan je huisbaas, meneer De Groot: wat is het probleem, sinds wanneer, en wanneer kan iemand komen? Je bent woensdag de hele dag thuis.',
        'Beste meneer De Groot,\nDe verwarming in mijn huis doet het sinds zaterdag niet meer. Het is erg koud, vooral \'s avonds. Kunt u iemand sturen om de verwarming te repareren? Ik ben woensdag de hele dag thuis.\nAlvast bedankt.\nMet vriendelijke groet,\nSam Murphy',
        ['Formal greeting and closing (Beste meneer …, Met vriendelijke groet)', 'The problem and since when', 'A polite request (Kunt u …?)', 'When you are at home', 'u, not je'], 35],
      ['Je hebt online schoenen gekocht, maar ze zijn te klein. Schrijf een e-mail aan de webwinkel: wat heb je gekocht en wanneer, wat is het probleem, en wat wil je: ruilen of je geld terug?',
        'Geachte heer, mevrouw,\nVorige week heb ik bij u zwarte schoenen in maat 40 gekocht. Helaas zijn ze te klein. Ik wil ze graag ruilen voor maat 41. Als dat niet kan, wil ik graag mijn geld terug. Hoe kan ik de schoenen terugsturen?\nMet vriendelijke groet,\nSam Murphy',
        ['What you bought and when (perfect tense: heb … gekocht)', 'The problem', 'What you want', 'A question about the next step', 'Formal greeting and closing'], 35],
      ['Je kunt zaterdag niet naar de verjaardag van je vriend Daan. Schrijf hem een berichtje: feliciteer hem, zeg waarom je niet kunt komen en stel iets anders voor.',
        'Hoi Daan,\nVan harte gefeliciteerd! Helaas kan ik zaterdag niet komen, want mijn ouders komen uit Ierland op bezoek. Zullen we volgende week samen uit eten gaan? Ik trakteer!\nVeel plezier op je feest!\nSam',
        ['You congratulate him', 'You give a reason with want or omdat', 'You suggest another plan (Zullen we …?)', 'Informal tone (je, Hoi)'], 30]],
    B1: [
      ['In de buurtapp vraagt de gemeente: "Moet onze straat autovrij worden?" Schrijf je mening in 60 tot 80 woorden. Geef twee argumenten en doe een voorstel.',
        'Ik vind dat onze straat autovrij moet worden, maar niet de hele dag. Ten eerste is het veiliger voor de kinderen, want zij spelen vaak op straat. Ten tweede wordt de lucht schoner. Aan de andere kant hebben ouderen en mensen met een beperking soms wel een auto nodig. Daarom stel ik voor dat de straat alleen van 8.00 tot 18.00 uur autovrij is, met een uitzondering voor bewoners met een parkeervergunning.',
        ['A clear opinion', 'Two arguments, linked with words like ten eerste, want, omdat', 'Something about the other side (aan de andere kant)', 'A concrete proposal', 'Verb at the end after omdat / dat'], 55],
      ['Je pakket is twee weken te laat bezorgd en de doos was kapot. Schrijf een klacht aan de webwinkel: wat is er gebeurd, wat zijn de gevolgen voor jou, en wat verwacht je van de winkel?',
        'Geachte heer, mevrouw,\nOp 3 mei heb ik bij u een koffiezetapparaat besteld. Het pakket zou binnen twee dagen bezorgd worden, maar het kwam pas twee weken later. Bovendien was de doos kapot en werkt het apparaat niet. Ik heb meerdere keren gebeld, maar niemand kon mij helpen. Ik verwacht dat u mij binnen een week een nieuw apparaat stuurt of het volledige bedrag terugbetaalt.\nMet vriendelijke groet,\nSam Murphy',
        ['What happened, with dates', 'The consequences for you', 'A clear expectation and deadline', 'Formal register', 'Past tenses used correctly'], 55]]
  };
})();
