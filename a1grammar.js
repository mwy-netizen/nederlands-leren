/* Extra A1 grammar lessons for units 5–16.
   Exercise formats: ['m', question, 'a|b|c', correctIndex, why]  ['f', 'sentence with ___', 'answer|alt', why]
                     ['t', English, 'answer|alt', why]  ['o', 'tiles|in|any|order', 'answer||alt', why] */
(function () {
  const NL = window.NL;
  const L = (id, level, title, goal, body, ex) => ({ id, level, title, goal, body, ex });
  NL.grammarA1 = [
L('vraag', 'A1', 'Question words: wie, wat, waar, wanneer…', 'Ask open questions about people, places, times and reasons.', `
<p>An open question starts with a <b>question word</b>. Then comes the <b>verb</b>, then the <b>subject</b>: <i>Waar woon je?</i></p>
<table><tr><th>Dutch</th><th>English</th><th>Example</th></tr>
<tr><td>wie</td><td>who</td><td>Wie is dat?</td></tr>
<tr><td>wat</td><td>what</td><td>Wat doe je?</td></tr>
<tr><td>waar</td><td>where</td><td>Waar woon je?</td></tr>
<tr><td>waar … vandaan</td><td>where … from</td><td>Waar kom je vandaan?</td></tr>
<tr><td>wanneer</td><td>when</td><td>Wanneer heb je vrij?</td></tr>
<tr><td>hoe</td><td>how</td><td>Hoe heet je?</td></tr>
<tr><td>hoeveel</td><td>how much / how many</td><td>Hoeveel kinderen heb je?</td></tr>
<tr><td>hoe oud</td><td>how old</td><td>Hoe oud is je zus?</td></tr>
<tr><td>hoe laat</td><td>(at) what time</td><td>Hoe laat begint de les?</td></tr>
<tr><td>welke / welk</td><td>which</td><td>Welke dag? Welk huis?</td></tr>
<tr><td>waarom</td><td>why</td><td>Waarom leer je Nederlands?</td></tr></table>
<p><b>Welk</b> goes with a het-word in the singular (<i>welk huis</i>); <b>welke</b> goes with everything else (<i>welke straat, welke huizen</i>).</p>
<p>Remember: with <i>jij/je</i> after the verb, the -t drops: <i>Waar werk je?</i></p>`, [
['m', '___ kinderen heb je? — Twee.', 'Hoe|Hoeveel|Wanneer', 1, 'Asking for a number: hoeveel.'],
['m', '___ is die man? — Dat is mijn broer.', 'Wat|Wie|Waar', 1, 'Asking about a person: wie.'],
['m', '___ kom je vandaan? — Uit Polen.', 'Waar|Wanneer|Wie', 0, 'waar … vandaan = where from.'],
['m', '___ huis is van jou? — Het rode huis.', 'Welke|Welk|Wat', 1, 'het huis is a het-word: welk.'],
['m', '___ begint de film? — Om acht uur.', 'Hoe laat|Hoeveel|Waar', 0, 'A clock time: hoe laat.'],
['f', '___ woon je? — In Leiden.', 'waar', 'A place: waar.'],
['f', '___ leer je Nederlands? — Omdat ik hier woon.', 'waarom', 'A reason: waarom.'],
['f', 'Waar ___ je? (werken)', 'werk', 'je after the verb: no -t.'],
['o', 'oud|is|hoe|je zus', 'Hoe oud is je zus', 'Question word, then verb, then subject.'],
['t', 'When do you have time?', 'wanneer heb je tijd|wanneer heb jij tijd', 'Question word + verb + subject; heb without -t.']]),

L('bezit', 'A1', 'Mine, yours, ours: possessives', 'Say who something belongs to: mijn moeder, haar broer, ons huis.', `
<table><tr><th>Person</th><th>Possessive</th><th>Example</th></tr>
<tr><td>ik</td><td>mijn (spoken: m'n)</td><td>mijn vader</td></tr>
<tr><td>jij / je</td><td>jouw / je</td><td>je moeder</td></tr>
<tr><td>u</td><td>uw</td><td>uw naam</td></tr>
<tr><td>hij</td><td>zijn (spoken: z'n)</td><td>zijn zus</td></tr>
<tr><td>zij / ze</td><td>haar (spoken: d'r)</td><td>haar broer</td></tr>
<tr><td>wij / we</td><td><b>ons</b> (het-word, singular) / <b>onze</b> (all others)</td><td>ons huis, onze kat, onze kinderen</td></tr>
<tr><td>jullie</td><td>jullie / je</td><td>jullie tuin</td></tr>
<tr><td>zij / ze (plural)</td><td>hun</td><td>hun ouders</td></tr></table>
<p><b>Ons</b> or <b>onze</b>? Only a singular het-word takes <i>ons</i>: <i>ons huis, ons kind</i>. Everything else: <i>onze straat, onze kinderen</i>.</p>
<p>With names, add <b>-s</b> (no apostrophe): <i>Annes moeder</i>. After a vowel you write an apostrophe: <i>Sara's broer</i>. In speech people also say <i>de moeder van Anne</i>.</p>`, [
['f', 'Ik heb een broer. ___ broer heet Joost.', 'mijn|m\'n', 'ik → mijn.'],
['f', 'Lisa woont in Delft. ___ vriend woont in Utrecht.', 'haar', 'Lisa is a woman: haar.'],
['f', 'Ahmed is getrouwd. ___ vrouw heet Noor.', 'zijn|z\'n', 'Ahmed is a man: zijn.'],
['m', 'Wij hebben een huis. ___ huis is oud.', 'Ons|Onze', 0, 'het huis, singular → ons.'],
['m', 'Wij hebben twee kinderen. ___ kinderen zijn zes en negen.', 'Ons|Onze', 1, 'Plural → onze.'],
['m', 'Wij hebben een kat. ___ kat heet Pip.', 'Ons|Onze', 1, 'de kat is a de-word → onze.'],
['f', 'Mijn ouders hebben een tuin. ___ tuin is groot.', 'hun', 'zij (plural) → hun.'],
['m', 'At the town hall: "Wat is ___ adres?"', 'jouw|uw|hun', 1, 'Formal situation: u → uw.'],
['m', 'Which is correct?', 'Sara\'s moeder|Saras moeder|Sara moeder', 0, 'After a vowel: apostrophe + s.'],
['t', 'Our daughter is seven.', 'onze dochter is zeven|onze dochter is zeven jaar|onze dochter is zeven jaar oud|onze dochter is 7|onze dochter is 7 jaar', 'de dochter → onze.']]),

L('eris', 'A1', 'Er is, er zijn & where things are', 'Say what there is in a room and where it is: in, op, onder, naast…', `
<p>To say that something <b>exists</b> somewhere, Dutch uses <b>er is</b> (one thing) and <b>er zijn</b> (more things):</p>
<ul><li><i>Er is een supermarkt in de straat.</i> — There is a supermarket in the street.</li>
<li><i>Er zijn drie slaapkamers.</i> — There are three bedrooms.</li>
<li>Question: <i>Is er een lift?</i> — Negative: <i>Er is geen lift.</i></li></ul>
<p>If the sentence starts with a place, <i>er</i> often moves after the verb: <i>In de keuken is er een tafel</i> or simply <i>In de keuken staat een tafel</i>.</p>
<table><tr><th>Preposition</th><th>Meaning</th><th>Example</th></tr>
<tr><td>in</td><td>in</td><td>in de kast</td></tr>
<tr><td>op</td><td>on</td><td>op de tafel</td></tr>
<tr><td>onder</td><td>under</td><td>onder het bed</td></tr>
<tr><td>naast</td><td>next to</td><td>naast de bank</td></tr>
<tr><td>tussen</td><td>between</td><td>tussen de stoelen</td></tr>
<tr><td>achter / voor</td><td>behind / in front of</td><td>achter het huis, voor het raam</td></tr>
<tr><td>boven / beneden</td><td>upstairs / downstairs</td><td>De badkamer is boven.</td></tr>
<tr><td>tegenover</td><td>opposite</td><td>tegenover de bakker</td></tr></table>
<p>Dutch likes position verbs: things <b>staan</b> (upright: a table, a lamp), <b>liggen</b> (flat: a book, a phone) or <b>hangen</b> (a picture, a coat). <i>Mijn telefoon ligt op tafel.</i></p>`, [
['m', '___ een bakker in de straat.', 'Er is|Er zijn', 0, 'One bakery: er is.'],
['m', '___ twee slaapkamers.', 'Er is|Er zijn', 1, 'Two bedrooms: er zijn.'],
['f', 'Is ___ een lift in het gebouw?', 'er', 'Question: Is er…?'],
['f', 'Er is ___ tuin, maar er is wel een balkon.', 'geen', 'No garden: geen tuin.'],
['m', 'De kat slaapt ___ het bed. (under)', 'onder|op|naast', 0, 'onder = under.'],
['m', 'De lamp staat ___ de bank. (next to)', 'naast|tussen|achter', 0, 'naast = next to.'],
['m', 'Mijn boek ___ op tafel.', 'staat|ligt|hangt', 1, 'A book lies flat: ligt.'],
['m', 'De foto ___ aan de muur.', 'staat|ligt|hangt', 2, 'A picture hangs: hangt.'],
['f', 'De supermarkt is ___ de bank. (opposite)', 'tegenover', 'tegenover = opposite.'],
['t', 'There are four chairs in the kitchen.', 'er zijn vier stoelen in de keuken|in de keuken zijn er vier stoelen|in de keuken staan vier stoelen', 'More than one: er zijn.']]),

L('demo', 'A1', 'This and that: deze, die, dit, dat', 'Point at things: deze soep, dat broodje, die tafel.', `
<table><tr><th></th><th>near (this / these)</th><th>far (that / those)</th></tr>
<tr><td>de-words + all plurals</td><td><b>deze</b> soep, deze broodjes</td><td><b>die</b> soep, die broodjes</td></tr>
<tr><td>het-words (singular)</td><td><b>dit</b> broodje</td><td><b>dat</b> broodje</td></tr></table>
<p>So: <i>Ik neem deze tafel. Is dit glas vrij? Dat restaurant is duur. Die mensen zijn aardig.</i></p>
<p>To point at something without naming it, Dutch uses <b>dit</b> / <b>dat</b> with any noun: <i>Dit is mijn vriendin. Dat zijn mijn ouders.</i></p>
<p>In a shop or café, <i>deze</i> and <i>die</i> are also used alone: <i>Ik wil deze, graag.</i></p>`, [
['m', '___ soep is lekker. (this, de soep)', 'Deze|Dit', 0, 'de-word → deze.'],
['m', '___ broodje is te groot. (this, het broodje)', 'Deze|Dit', 1, 'het-word → dit.'],
['m', '___ restaurant is duur. (that, het restaurant)', 'Die|Dat', 1, 'het-word → dat.'],
['m', '___ stoelen zijn vrij. (those)', 'Die|Dat', 0, 'Plural → die.'],
['m', '___ is mijn broer.', 'Deze|Dit|Die', 1, 'Introducing someone: Dit is…'],
['f', 'Is ___ tafel vrij? (that, de tafel)', 'die', 'de-word, far → die.'],
['f', 'Ik neem ___ glas. (this, het glas)', 'dit', 'het-word, near → dit.'],
['f', '___ zijn mijn ouders. (those are)', 'dat', 'Pointing, even at plurals: Dat zijn…'],
['t', 'This menu is in English.', 'dit menu is in het engels|deze kaart is in het engels|deze menukaart is in het engels|het menu is in het engels', 'het menu → dit; de kaart → deze.']]),

L('getal', 'A1', 'Numbers and prices', 'Count, understand prices and say amounts: €3,50 = drie euro vijftig.', `
<p><b>1–12:</b> een, twee, drie, vier, vijf, zes, zeven, acht, negen, tien, elf, twaalf.<br>
<b>13–19:</b> dertien, veertien, vijftien, zestien, zeventien, achttien, negentien.<br>
<b>Tens:</b> twintig, dertig, veertig, vijftig, zestig, zeventig, tachtig, negentig, honderd.</p>
<p>From 21 on, Dutch says the <b>unit first</b> and joins it with <b>en</b> (written <b>ën</b> after an e): <i>21 = eenentwintig, 35 = vijfendertig, 22 = tweeëntwintig, 99 = negenennegentig</i>. Numbers are written as one word up to 1000: <i>honderdvijftig, tweehonderd</i>.</p>
<p><b>Prices:</b> Dutch writes a <b>comma</b> for cents: €3,50 = <i>drie euro vijftig</i>. Cents alone: €0,80 = <i>tachtig cent</i>. You never say "euro's" with a number: <i>tien euro</i>.</p>
<p><b>Ordinals</b> (first, second…): eerste, tweede, derde, vierde, vijfde… twintigste. <i>Ik woon op de derde verdieping.</i></p>`, [
['m', '47 = ?', 'veertigzeven|zevenenveertig|zeven veertig', 1, 'Unit first, then en, then tens.'],
['m', '€2,75 = ?', 'twee euro vijfenzeventig|twee euro\'s zeventig vijf|twee komma vijfenzeventig', 0, 'Euro, then the cents as one number.'],
['f', '13 = ___', 'dertien', 'drie + tien, spelled dertien.'],
['f', '80 = ___', 'tachtig', 'tachtig is irregular: not achtig.'],
['f', '22 = ___', 'tweeëntwintig|tweeentwintig', 'twee + en + twintig, with ë after the e.'],
['m', 'Which is right?', 'Het kost tien euro.|Het kost tien euro\'s.', 0, 'No plural euro after a number.'],
['f', 'Ik woon op de ___ verdieping. (3rd)', 'derde', 'Ordinal 3 = derde.'],
['f', '€0,60 = zestig ___', 'cent', 'Only cents: … cent.'],
['t', 'That costs twelve euros fifty.', 'dat kost twaalf euro vijftig|het kost twaalf euro vijftig|dat kost twaalf euro en vijftig cent|dat kost 12,50 euro|dat kost € 12,50|dat kost 12 euro 50', 'Euro is not plural.']]),

L('klok', 'A1', 'Telling the time', 'Read and say clock times the Dutch way, including the tricky "half drie".', `
<table><tr><th>Time</th><th>Dutch</th><th>Literally</th></tr>
<tr><td>3:00</td><td>drie uur</td><td>three hour</td></tr>
<tr><td>3:05</td><td>vijf over drie</td><td>five past three</td></tr>
<tr><td>3:15</td><td>kwart over drie</td><td>quarter past three</td></tr>
<tr><td>3:20</td><td>tien voor half vier</td><td>ten before half (to) four</td></tr>
<tr><td>3:30</td><td><b>half vier</b></td><td>half (to) four!</td></tr>
<tr><td>3:35</td><td>vijf over half vier</td><td>five past half four</td></tr>
<tr><td>3:45</td><td>kwart voor vier</td><td>quarter to four</td></tr></table>
<p>The big trap: <b>half vier is 3:30</b>, not 4:30. Dutch counts <i>towards</i> the next hour.</p>
<p>Questions: <i>Hoe laat is het?</i> (What time is it?) — <i>Hoe laat begint het?</i> (What time does it start?) Answer with <b>om</b>: <i>Om half acht.</i></p>
<p>Official times (trains, opening hours) use 24 hours: <i>15.30 uur = vijftien uur dertig</i>. Parts of the day: <i>'s ochtends, 's middags, 's avonds, 's nachts</i>.</p>`, [
['m', '2:30 = ?', 'half twee|half drie|twee en half', 1, 'Half drie = half way to three.'],
['m', '9:15 = ?', 'kwart over negen|kwart voor negen|kwart over tien', 0, '15 past nine: kwart over negen.'],
['m', '6:45 = ?', 'kwart voor zes|kwart over zes|kwart voor zeven', 2, '15 to seven: kwart voor zeven.'],
['m', '"Tien voor half elf" = ?', '10:20|10:40|9:50', 0, '10 minutes before half past ten = 10:20.'],
['m', '"Vijf over half acht" = ?', '8:35|7:35|7:05', 1, 'Five past 7:30 = 7:35.'],
['f', '4:00 = vier ___', 'uur', 'Full hour: … uur.'],
['f', 'Hoe ___ is het? — Het is drie uur.', 'laat', 'Hoe laat = what time.'],
['f', 'De les begint ___ negen uur.', 'om', 'At a time: om.'],
['f', '11:30 = half ___', 'twaalf', 'Half way to twelve.'],
['t', 'The shop closes at half past five.', 'de winkel gaat om half zes dicht|de winkel sluit om half zes', '5:30 = half zes.']]),

L('tijd', 'A1', 'Days, months and dates', 'Name days and months, and say when: op maandag, in mei, op 3 juni.', `
<p><b>Days</b> (no capital letter!): maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag. <b>Months:</b> januari, februari, maart, april, mei, juni, juli, augustus, september, oktober, november, december.</p>
<table><tr><th>Use</th><th>Word</th><th>Example</th></tr>
<tr><td>a day / date</td><td><b>op</b></td><td>op maandag, op 3 juni</td></tr>
<tr><td>a month / season / year</td><td><b>in</b></td><td>in mei, in de zomer, in 2025</td></tr>
<tr><td>a clock time</td><td><b>om</b></td><td>om tien uur</td></tr>
<tr><td>every Monday</td><td>-s</td><td>'s maandags / elke maandag</td></tr></table>
<p><b>Dates:</b> the day comes first: <i>3 juni = drie juni</i>. For "the third" use the ordinal: <i>Het is vandaag de derde.</i> Write dates as 3-6-2025 (day-month-year).</p>
<p>Useful: <i>vandaag</i> (today), <i>morgen</i> (tomorrow), <i>overmorgen</i> (the day after tomorrow), <i>gisteren</i> (yesterday), <i>volgende week</i> (next week), <i>vorige week</i> (last week), <i>het weekend</i>.</p>`, [
['m', 'Ik werk ___ maandag.', 'in|op|om', 1, 'A day: op.'],
['m', 'Mijn verjaardag is ___ mei.', 'in|op|om', 0, 'A month: in.'],
['m', 'De afspraak is ___ 14 maart.', 'in|op|om', 1, 'A date: op.'],
['m', 'Which is spelled correctly?', 'op Dinsdag|op dinsdag', 1, 'Days have no capital letter.'],
['f', 'De dag na maandag is ___.', 'dinsdag', 'maandag, dinsdag, woensdag…'],
['f', 'De maand na april is ___.', 'mei', 'april, mei, juni.'],
['f', 'Vandaag is het dinsdag. Morgen is het ___.', 'woensdag', 'Tomorrow = the next day.'],
['f', 'We gaan ___ de zomer naar Spanje.', 'in', 'A season: in.'],
['m', '5-8 on a Dutch form means…', '8 May|5 August', 1, 'Day first, then month.'],
['t', 'I have an appointment on Friday at two o\'clock.', 'ik heb op vrijdag om twee uur een afspraak|ik heb vrijdag om twee uur een afspraak|op vrijdag heb ik om twee uur een afspraak|vrijdag heb ik om twee uur een afspraak', 'op + day, om + time.']]),

L('imp', 'A1', 'Giving directions: the imperative', 'Tell someone what to do: Ga rechtdoor! Neem de tweede straat links.', `
<p>The imperative (a command or instruction) is just the <b>stem</b> of the verb, the same as the <i>ik</i>-form: <i>gaan → Ga! nemen → Neem! lopen → Loop!</i></p>
<ul><li><i>Ga rechtdoor.</i> — Go straight on.</li>
<li><i>Neem de eerste straat rechts.</i> — Take the first street on the right.</li>
<li><i>Steek de brug over.</i> — Cross the bridge. (oversteken is separable: the over goes to the end)</li>
<li><i>Sla linksaf bij het stoplicht.</i> — Turn left at the traffic lights.</li></ul>
<p>To make it friendlier, add <b>even</b>, <b>maar</b> or <b>eens</b>: <i>Kijk even op de kaart. Ga maar zitten.</i> <i>Alstublieft / alsjeblieft</i> also helps.</p>
<p>Formal (to strangers, older people): use the <b>u-form with -t</b> followed by <b>u</b>: <i>Gaat u zitten. Komt u binnen.</i> Even more common is a question with <i>kunt u</i>: <i>Kunt u dat herhalen?</i></p>
<p>Exception: <b>zijn</b> → <i>Wees voorzichtig!</i> (Be careful!)</p>`, [
['f', '(gaan) ___ rechtdoor tot de kerk.', 'ga', 'Stem of gaan: ga.'],
['f', '(nemen) ___ de tweede straat links.', 'neem', 'nemen → neem.'],
['f', '(lopen) ___ tot het einde van de straat.', 'loop', 'lopen → loop.'],
['f', '(kijken) ___ even op je telefoon.', 'kijk', 'kijken → kijk.'],
['m', 'Which means "Turn right"?', 'Sla rechtsaf.|Ga rechtdoor.|Steek over.', 0, 'rechtsaf slaan = to turn right.'],
['m', '(oversteken) ___ de straat ___.', 'Oversteek … — |Steek … over|Steekt … over', 1, 'Separable: steek … over.'],
['m', 'Which is friendlier?', 'Ga zitten.|Ga maar zitten.', 1, 'maar softens the command.'],
['f', '(zijn) ___ voorzichtig!', 'wees', 'Irregular: zijn → wees.'],
['o', 'de eerste straat|neem|rechts', 'Neem de eerste straat rechts', 'Imperative first.'],
['t', 'Go straight on and then turn left.', 'ga rechtdoor en sla dan linksaf|ga rechtdoor en ga dan naar links|ga rechtdoor en dan linksaf|ga rechtdoor en ga dan linksaf|ga rechtdoor en sla daarna linksaf|ga rechtdoor en dan naar links', 'Ga … sla linksaf.']]),

L('graag', 'A1', 'Likes and preferences: graag, leuk, lekker', 'Say what you like doing, what you like, and what you prefer.', `
<p>Dutch has no single verb "to like". Choose by meaning:</p>
<table><tr><th>Pattern</th><th>Use</th><th>Example</th></tr>
<tr><td>verb + <b>graag</b></td><td>you like <i>doing</i> it</td><td>Ik zwem graag. (I like swimming.)</td></tr>
<tr><td>verb + <b>liever</b></td><td>you prefer doing it</td><td>Ik fiets liever. (I'd rather cycle.)</td></tr>
<tr><td>verb + <b>het liefst</b></td><td>you like it most</td><td>Ik lees het liefst.</td></tr>
<tr><td><b>houden van</b></td><td>love / really like (things, people)</td><td>Ik hou van muziek.</td></tr>
<tr><td>iets <b>leuk</b> vinden</td><td>find something fun/nice</td><td>Ik vind voetbal leuk.</td></tr>
<tr><td>iets <b>lekker</b> vinden</td><td>like food, drink, weather</td><td>Ik vind soep lekker.</td></tr></table>
<p><b>Graag</b> comes after the verb (and after the subject in a question): <i>Speel je graag tennis?</i> Negative: <i>Ik dans <b>niet graag</b>.</i></p>
<p><b>Houden van</b>: <i>ik hou(d), jij houdt, hij houdt</i>. Both <i>ik hou</i> and <i>ik houd</i> are correct; <i>ik hou</i> is what you hear most, <i>ik houd</i> is a bit more formal.</p>`, [
['m', 'I like cooking.', 'Ik kook graag.|Ik graag kook.|Ik hou koken.', 0, 'Verb + graag.'],
['f', 'Ik zwem graag, maar ik fiets ___. (prefer)', 'liever', 'Preference: liever.'],
['f', 'Ik vind pizza erg ___. (tasty)', 'lekker', 'Food: lekker.'],
['f', 'Ik ___ van muziek. (houden)', 'hou|houd', 'ik hou / ik houd.'],
['f', 'Hij ___ van voetbal. (houden)', 'houdt', 'hij houdt.'],
['m', 'Do you like dancing?', 'Dans je graag?|Graag dans je?|Dans graag je?', 0, 'Verb, subject, graag.'],
['m', 'Ik vind die film heel ___.', 'leuk|lekker|graag', 0, 'A film is leuk, not lekker.'],
['f', 'Ik dans ___ graag. (not)', 'niet', 'niet graag.'],
['o', 'graag|lees|ik|in de trein', 'Ik lees graag in de trein||In de trein lees ik graag', 'Verb second; graag after the verb.'],
['t', 'I like playing football.', 'ik voetbal graag|ik speel graag voetbal|ik vind voetballen leuk|ik hou van voetballen|ik houd van voetballen', 'Verb + graag.']]),

L('tmp', 'A1', 'Word order: when, how, where', 'Build longer sentences: Ik fiets elke dag met mijn zus naar school.', `
<p>After the verb, information usually comes in this order: <b>T</b>ime – <b>M</b>anner (how, with whom) – <b>P</b>lace (where to): </p>
<p class="big"><i>Ik ga <b>morgen</b> <b>met de trein</b> <b>naar Utrecht</b>.</i></p>
<p>You can start with the time instead. Then the verb stays in second place and the subject follows it: <i><b>Morgen</b> ga ik met de trein naar Utrecht.</i></p>
<p>Small words that often join in:</p>
<ul><li><b>ook</b> (also): <i>Ik werk ook in Utrecht.</i></li>
<li><b>al</b> (already, for): <i>Ik woon hier al twee jaar.</i></li>
<li><b>nog</b> (still, yet): <i>Ik studeer nog.</i> — <b>nog niet</b> (not yet)</li>
<li><b>pas</b> (only, just): <i>Ik werk hier pas een week.</i></li></ul>`, [
['o', 'naar mijn werk|ik|fiets|elke dag', 'Ik fiets elke dag naar mijn werk||Elke dag fiets ik naar mijn werk', 'Time before place.'],
['o', 'met de bus|naar school|gaat|zij|morgen', 'Zij gaat morgen met de bus naar school||Morgen gaat zij met de bus naar school', 'Time – manner – place.'],
['m', 'Which is correct?', 'Ik werk in Amsterdam op maandag.|Ik werk op maandag in Amsterdam.', 1, 'Time before place.'],
['m', 'Which is correct?', 'Vandaag ik werk thuis.|Vandaag werk ik thuis.', 1, 'Verb in second place.'],
['f', 'Ik woon hier ___ drie jaar. (already)', 'al', 'al = already / for (a period up to now).'],
['f', 'Ik heb ___ geen baan. (not yet = nog …)', 'nog', 'nog geen / nog niet = not yet.'],
['f', 'Mijn zus werkt ___ in het ziekenhuis. (also)', 'ook', 'ook = also.'],
['f', 'Ik ben hier ___ een week. (only)', 'pas', 'pas = only (so far).'],
['t', 'On Monday I work at home.', 'op maandag werk ik thuis|maandag werk ik thuis|ik werk op maandag thuis|ik werk maandag thuis|op maandag werk ik vanuit huis', 'Start with time → verb → subject.']]),

L('formeel', 'A1', 'Formal and informal: u or je?', 'Choose between u and je, and ask politely at offices and desks.', `
<p><b>je/jij</b> for friends, family, colleagues, children and people your age in casual places. <b>u</b> for officials, doctors, older strangers, customers and formal letters. If someone says <i>Zeg maar je</i> ("just say je"), switch to je.</p>
<table><tr><th></th><th>informal</th><th>formal</th></tr>
<tr><td>you are</td><td>je bent</td><td>u bent</td></tr>
<tr><td>you have</td><td>je hebt</td><td>u hebt / u heeft</td></tr>
<tr><td>your</td><td>je / jouw</td><td>uw</td></tr>
<tr><td>can you…?</td><td>Kun je…?</td><td>Kunt u…?</td></tr>
<tr><td>question</td><td>Werk je?</td><td>Werkt u? (u keeps the -t!)</td></tr></table>
<p><b>Polite requests</b> (very common at a desk or on the phone):</p>
<ul><li><i>Kunt u dat herhalen?</i> — Could you repeat that?</li>
<li><i>Kunt u wat langzamer praten?</i> — Could you speak a bit more slowly?</li>
<li><i>Mag ik uw naam?</i> — May I have your name?</li>
<li><i>Ik wil graag een afspraak maken.</i> — I'd like to make an appointment.</li>
<li><i>Zou ik … mogen?</i> — Might I …? (very polite)</li></ul>`, [
['m', 'At the town hall, the clerk asks: "Wat is ___ geboortedatum?"', 'je|uw|jouw', 1, 'Formal: uw.'],
['m', 'You ask an older stranger:', 'Weet je waar het station is?|Weet u waar het station is?', 1, 'Older stranger: u.'],
['f', '___ u dat herhalen? (kunnen)', 'kunt', 'u kunt.'],
['f', 'Woont u hier? — Formal question with wonen: ___ u in Utrecht?', 'woont', 'With u, the verb keeps -t, even after inversion.'],
['m', 'Your colleague says "Zeg maar je." Now you say…', 'Hoe gaat het met u?|Hoe gaat het met je?', 1, 'Zeg maar je = use je.'],
['f', 'Kunt u wat ___ praten? (slower)', 'langzamer', 'langzaam → langzamer.'],
['f', '___ ik uw naam? (may)', 'mag', 'Mag ik…? = May I…?'],
['m', 'Which is the most polite?', 'Ik wil een afspraak.|Ik wil graag een afspraak maken.|Afspraak!', 1, 'graag makes a request polite.'],
['t', 'Could you speak more slowly, please?', 'kunt u langzamer praten alstublieft|kunt u wat langzamer praten alstublieft|kunt u alstublieft langzamer praten|kunt u langzamer spreken alstublieft|kunt u alstublieft wat langzamer praten|kunt u wat langzamer spreken alstublieft|kunt u alstublieft langzamer spreken|zou u langzamer kunnen praten alstublieft', 'Kunt u … ?']]),

L('refl1', 'A1', 'Ik voel me…: reflexive verbs', 'Say how you feel and use everyday verbs with me, je, zich.', `
<p>Some verbs need a <b>reflexive pronoun</b>, a word that points back to the subject (English: myself). Dutch uses them much more often than English.</p>
<table><tr><th>Subject</th><th>zich voelen (to feel)</th></tr>
<tr><td>ik</td><td>voel <b>me</b></td></tr>
<tr><td>jij / je</td><td>voelt <b>je</b></td></tr>
<tr><td>u</td><td>voelt <b>zich</b> (or u)</td></tr>
<tr><td>hij / zij</td><td>voelt <b>zich</b></td></tr>
<tr><td>wij</td><td>voelen <b>ons</b></td></tr>
<tr><td>jullie</td><td>voelen <b>je</b></td></tr>
<tr><td>zij (plural)</td><td>voelen <b>zich</b></td></tr></table>
<p>Common ones: <i>zich voelen</i> (to feel), <i>zich wassen</i> (to wash), <i>zich aankleden</i> (to get dressed), <i>zich haasten</i> (to hurry), <i>zich vervelen</i> (to be bored), <i>zich zorgen maken</i> (to worry).</p>
<ul><li><i>Ik voel me niet lekker.</i> — I don't feel well.</li>
<li><i>Hoe voel je je?</i> — How do you feel?</li>
<li><i>Maak je geen zorgen.</i> — Don't worry.</li></ul>`, [
['f', 'Ik voel ___ niet lekker.', 'me|mij', 'ik → me.'],
['f', 'Hoe voel jij ___?', 'je', 'jij → je.'],
['f', 'Mijn zoon voelt ___ ziek.', 'zich', 'hij → zich.'],
['f', 'Wij haasten ___, want de trein gaat zo.', 'ons', 'wij → ons.'],
['m', 'Ik kleed ___ aan.', 'me|mij zelf|zich', 0, 'ik → me.'],
['m', 'Zij (plural) vervelen ___.', 'ze|zich|hun', 1, 'zij (plural) → zich.'],
['m', '"Maak je geen zorgen" means…', 'Don\'t worry|Don\'t make noise|Don\'t be late', 0, 'zich zorgen maken = to worry.'],
['f', 'Voelt u ___ al beter?', 'zich|u', 'u → zich (or u).'],
['t', 'I don\'t feel well.', 'ik voel me niet lekker|ik voel me niet goed|ik voel mij niet lekker|ik voel mij niet goed', 'zich voelen.']]),

L('perf1', 'A1', 'What did you do? The past (1)', 'Say what you did last weekend: Ik heb gewerkt. Ik ben naar huis gefietst.', `
<p>For the past, spoken Dutch mostly uses <b>hebben + past participle</b> (the voltooide tijd):</p>
<p class="big"><i>Ik <b>heb</b> gisteren <b>gewerkt</b>.</i> — I worked yesterday.</p>
<p>The participle goes to the <b>end</b> of the sentence.</p>
<p><b>Regular verbs:</b> ge + stem + <b>t</b> or <b>d</b>. Use <b>t</b> if the stem ends in one of the letters of <b>'t kofschip</b> (t, k, f, s, ch, p); otherwise <b>d</b>.</p>
<table><tr><th>verb</th><th>stem</th><th>participle</th></tr>
<tr><td>werken</td><td>werk</td><td>gewerkt</td></tr>
<tr><td>koken</td><td>kook</td><td>gekookt</td></tr>
<tr><td>wonen</td><td>woon</td><td>gewoond</td></tr>
<tr><td>spelen</td><td>speel</td><td>gespeeld</td></tr></table>
<p><b>Frequent irregular ones</b> to learn by heart: eten → <i>gegeten</i>, drinken → <i>gedronken</i>, zien → <i>gezien</i>, lezen → <i>gelezen</i>, doen → <i>gedaan</i>, slapen → <i>geslapen</i>, kopen → <i>gekocht</i>, hebben → <i>gehad</i>.</p>
<p><b>Movement to a place</b>, a change, and the verbs <i>gaan, komen, blijven</i> use <b>zijn</b>: <i>Ik ben naar Utrecht gegaan. Ik ben thuisgebleven. We zijn naar het strand gefietst.</i> But without a destination: <i>Ik heb veel gefietst.</i> Full rules come in the A2 lesson.</p>`, [
['f', 'Ik heb gisteren lang ___. (werken)', 'gewerkt', 'werk ends in k → t.'],
['f', 'We hebben samen ___. (koken)', 'gekookt', 'kook ends in k → t.'],
['f', 'Ik heb in Spanje ___. (wonen)', 'gewoond', 'woon ends in n → d.'],
['f', 'De kinderen hebben buiten ___. (spelen)', 'gespeeld', 'speel ends in l → d.'],
['f', 'Ik heb pizza ___. (eten)', 'gegeten', 'Irregular: gegeten.'],
['f', 'Heb je die film ___? (zien)', 'gezien', 'Irregular: gezien.'],
['f', 'Ik heb een nieuwe fiets ___. (kopen)', 'gekocht', 'Irregular: gekocht.'],
['m', 'Zaterdag ___ ik naar Amsterdam gegaan.', 'heb|ben', 1, 'Movement to a place: zijn.'],
['o', 'een boek|gelezen|heb|ik', 'Ik heb een boek gelezen', 'Participle at the end.'],
['t', 'I drank coffee.', 'ik heb koffie gedronken|ik dronk koffie', 'drinken → gedronken.']]),

L('zullen', 'A1', 'Making plans: zullen we…? and gaan + verb', 'Suggest plans, accept or decline, and talk about what you are going to do.', `
<p><b>Suggesting:</b> <i>Zullen we</i> + infinitive at the end: <i>Zullen we zaterdag gaan zwemmen?</i> (Shall we go swimming on Saturday?) Also: <i>Heb je zin om …te…?</i> (Do you feel like …?) and <i>Zin in koffie?</i></p>
<p><b>Plans:</b> <i>gaan</i> + infinitive at the end = "going to": <i>Ik ga morgen boodschappen doen. We gaan in juli verhuizen.</i></p>
<table><tr><th>accept</th><th>decline</th></tr>
<tr><td>Ja, leuk! / Goed idee! / Prima!</td><td>Helaas kan ik niet.</td></tr>
<tr><td>Ja, dat lijkt me leuk.</td><td>Sorry, ik heb al iets anders.</td></tr>
<tr><td>Ja, graag!</td><td>Misschien een andere keer?</td></tr></table>
<p>Remember: in Dutch, the present tense often covers the future too, especially with a time word: <i>Morgen bel ik je.</i></p>`, [
['m', 'Shall we eat together?', 'Zullen we samen eten?|Zullen we eten samen?|Zullen samen we eten?', 0, 'Infinitive at the end.'],
['f', '___ we morgen gaan fietsen?', 'zullen', 'Suggestion: zullen we.'],
['f', 'Ik ___ zaterdag mijn moeder bellen. (going to)', 'ga', 'gaan + infinitive.'],
['f', 'Wij ___ volgend jaar verhuizen. (going to)', 'gaan', 'wij gaan.'],
['m', 'Your friend invites you, but you can\'t come. You say…', 'Helaas kan ik niet.|Ja, graag!|Goed idee!', 0, 'Declining politely.'],
['f', 'Heb je ___ in een kop koffie? (feel like)', 'zin', 'zin hebben in = feel like.'],
['o', 'naar de film|gaan|zullen we|vanavond', 'Zullen we vanavond naar de film gaan', 'zullen we + time + place + infinitive.'],
['m', '"Dat lijkt me leuk" means…', 'That looks like me|That sounds fun to me|I like myself', 1, 'lijken = to seem.'],
['t', 'I\'m going to cook tonight.', 'ik ga vanavond koken|vanavond ga ik koken|ik kook vanavond|vanavond kook ik', 'gaan + infinitive.']])
  ];
})();
