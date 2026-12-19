/* Three more A1 grammar lessons, added so the A1 units cover the full NT2 A1 grammar list
   (coordinating conjunctions, object pronouns, separable verbs). Written for this course, December 2026. */
(function () {
  const NL = window.NL;
  const L = (id, level, title, goal, body, ex) => ({ id, level, title, goal, body, ex });
  const lessons = [
L('conj', 'A1', 'Linking sentences: en, maar, of, want, dus', 'Join two sentences without changing the word order.', `
<p>Five small words join two complete sentences. After them, the second sentence keeps its <b>normal word order</b>: subject, then verb.</p>
<table><tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>en</b></td><td>and</td><td>Ik woon in Utrecht <b>en</b> ik werk in Amsterdam.</td></tr>
<tr><td><b>maar</b></td><td>but</td><td>Ik wil komen, <b>maar</b> ik heb geen tijd.</td></tr>
<tr><td><b>of</b></td><td>or</td><td>Drink je koffie <b>of</b> wil je thee?</td></tr>
<tr><td><b>want</b></td><td>because (for)</td><td>Ik blijf thuis, <b>want</b> ik ben ziek.</td></tr>
<tr><td><b>dus</b></td><td>so</td><td>Ik ben ziek, <b>dus</b> ik blijf thuis.</td></tr></table>
<p><b>Want</b> keeps the verb in second place: <i>want ik <b>ben</b> ziek</i>. Later you will learn <b>omdat</b>, which also means because but sends the verb to the end: <i>omdat ik ziek <b>ben</b></i>.</p>
<p><b>Dus</b> is special: after <i>dus</i> you may also put the verb first: <i>Ik ben ziek, dus <b>blijf ik</b> thuis.</i> Both are correct.</p>
<p>A comma usually goes before <i>maar</i>, <i>want</i> and <i>dus</i>, not before <i>en</i> and <i>of</i>.</p>`, [
['f', 'Ik heb een broer ___ een zus. (and)', 'en', 'en = and.'],
['f', 'Het is koud, ___ de zon schijnt. (but)', 'maar', 'maar = but.'],
['f', 'Wil je thee ___ koffie? (or)', 'of', 'of = or.'],
['f', 'Ik neem de bus, ___ mijn fiets is kapot. (because)', 'want', 'want = because; word order stays normal.'],
['m', 'I stay at home because I am tired.', 'Ik blijf thuis, want ik ben moe.|Ik blijf thuis, want ben ik moe.|Ik blijf thuis, want ik moe ben.', 0, 'After want: subject + verb, as normal.'],
['f', 'Het regent, ___ ik neem een paraplu mee. (so)', 'dus', 'dus = so.'],
['m', 'Which one is correct?', 'Ik ben moe, maar ik ga naar de les.|Ik ben moe, maar ga ik naar de les.|Ik ben moe, maar ik naar de les ga.', 0, 'After maar: normal word order.'],
['o', 'want|ik|ik eet niets|heb geen honger', 'Ik eet niets, want ik heb geen honger', 'Normal order after want.'],
['t', 'I am learning Dutch, but it is difficult.', 'ik leer nederlands maar het is moeilijk|ik leer nederlands, maar het is moeilijk', 'maar + normal word order.']]),

L('objpron1', 'A1', 'Me, you, him: object pronouns', 'Say who you see, call, help or like: Ik zie hem. Bel me!', `
<p>When a person is not the subject but the <b>object</b> (the one you see, call, help), Dutch uses a different form.</p>
<table><tr><th>Subject</th><th>Object</th><th>Example</th></tr>
<tr><td>ik</td><td><b>me / mij</b></td><td>Kun je <b>me</b> helpen?</td></tr>
<tr><td>jij / je</td><td><b>je / jou</b></td><td>Ik bel <b>je</b> morgen.</td></tr>
<tr><td>u</td><td><b>u</b></td><td>Ik help <b>u</b> graag.</td></tr>
<tr><td>hij</td><td><b>hem</b></td><td>Ik zie <b>hem</b> elke dag.</td></tr>
<tr><td>zij / ze</td><td><b>haar</b></td><td>Ken je <b>haar</b>?</td></tr>
<tr><td>wij / we</td><td><b>ons</b></td><td>Bel <b>ons</b> maar.</td></tr>
<tr><td>jullie</td><td><b>jullie</b></td><td>Ik zie <b>jullie</b> morgen.</td></tr>
<tr><td>zij / ze (they)</td><td><b>ze / hen / hun</b></td><td>Ik ken <b>ze</b> niet.</td></tr></table>
<p>Use the short forms (<i>me, je, ze</i>) normally, and the long forms (<i>mij, jou</i>) for emphasis: <i>Bel <b>mij</b>, niet hem!</i></p>
<p>The object usually comes right after the verb: <i>Ik vind <b>hem</b> leuk.</i> With a preposition, use the same forms: <i>met mij, voor jou, bij hem, van haar.</i></p>
<p>For "they", speakers mostly say <b>ze</b>. In writing, <b>hen</b> (direct object) and <b>hun</b> (to them) are used, but you don't need that difference yet.</p>`, [
['m', 'I see him.', 'Ik zie hem.|Ik zie hij.|Ik hem zie.', 0, 'hij → hem as object.'],
['f', 'Kun je ___ helpen? (me)', 'me|mij', 'ik → me / mij.'],
['f', 'Ik bel ___ morgen. (you)', 'je|jou', 'jij → je / jou.'],
['f', 'Ken jij ___? (her)', 'haar', 'zij → haar.'],
['f', 'Wil je met ___ mee? (us)', 'ons', 'wij → ons.'],
['m', 'Is that for me?', 'Is dat voor mij?|Is dat voor ik?|Is dat voor mijn?', 0, 'After a preposition: mij.'],
['f', 'Ik vind ___ heel aardig. (him)', 'hem', 'Object right after the verb.'],
['m', 'Bel ___, niet haar! (emphasis: me)', 'mij|me|ik', 0, 'Emphasis: long form mij.'],
['o', 'hem|ik|elke dag|zie', 'Ik zie hem elke dag||Elke dag zie ik hem', 'Object after the verb.'],
['t', 'Can you help us?', 'kun je ons helpen|kunt u ons helpen|kan je ons helpen|kun jij ons helpen|kan jij ons helpen', 'wij → ons.']]),

L('sep1', 'A1', 'Opbellen, meegaan: separable verbs', 'Use everyday verbs like opstaan, opbellen and meegaan in simple sentences.', `
<p>Many everyday verbs have a small front part that <b>splits off</b> in a normal sentence and goes to the <b>end</b>.</p>
<table><tr><th>Infinitive</th><th>In a sentence</th></tr>
<tr><td><b>op</b>staan (get up)</td><td>Ik sta om zeven uur <b>op</b>.</td></tr>
<tr><td><b>op</b>bellen (call)</td><td>Ik bel je morgen <b>op</b>.</td></tr>
<tr><td><b>mee</b>gaan (come along)</td><td>Ga je <b>mee</b>?</td></tr>
<tr><td><b>uit</b>stappen (get off)</td><td>We stappen bij het station <b>uit</b>.</td></tr>
<tr><td><b>aan</b>komen (arrive)</td><td>De trein komt om tien uur <b>aan</b>.</td></tr>
<tr><td><b>af</b>spreken (arrange to meet)</td><td>We spreken om drie uur <b>af</b>.</td></tr></table>
<p>The stress is on the front part: <i><b>OP</b>staan, <b>MEE</b>gaan</i>. That's how you can hear it is separable.</p>
<p>With a modal verb (kunnen, willen, moeten) or <i>gaan</i>, the verb stays <b>whole</b> at the end: <i>Ik moet morgen vroeg <b>opstaan</b>. Wil je <b>meegaan</b>?</i></p>
<p>In the imperative, it also splits: <i>Stap hier <b>uit</b>! Kom <b>binnen</b>!</i></p>`, [
['m', 'I get up at seven.', 'Ik sta om zeven uur op.|Ik opsta om zeven uur.|Ik sta op om zeven uur op.', 0, 'The front part goes to the end.'],
['f', 'Ik ___ je vanavond op. (opbellen)', 'bel', 'Split: bel ... op.'],
['f', 'Ga je ___? (meegaan)', 'mee', 'Ga je mee?'],
['f', 'De trein komt om acht uur ___. (aankomen)', 'aan', 'komt ... aan.'],
['m', 'I have to get up early.', 'Ik moet vroeg opstaan.|Ik moet vroeg op staan op.|Ik moet op vroeg staan.', 0, 'With moeten the verb stays whole at the end.'],
['f', 'We stappen bij het station ___. (uitstappen)', 'uit', 'stappen ... uit.'],
['f', 'Wil je morgen ___? (meegaan)', 'meegaan', 'With willen: whole verb at the end.'],
['m', 'Get off here!', 'Stap hier uit!|Uitstap hier!|Hier uitstappen jij!', 0, 'Imperative splits too.'],
['o', 'op|ik|bel|je|morgen', 'Ik bel je morgen op||Morgen bel ik je op', 'bel ... op, op at the end.'],
['t', 'We are arranging to meet at the station.', 'we spreken af bij het station|we spreken bij het station af|wij spreken bij het station af|wij spreken af bij het station', 'afspreken splits.']])
  ];
  const gat = NL.grammar.map(l => l.level).lastIndexOf('A1') + 1;
  NL.grammar.splice(gat, 0, ...lessons);
  Object.assign(NL.transBank = NL.transBank || {}, {
    conj: [["I have a sister and a brother.", "ik heb een zus en een broer|ik heb een zus en ook een broer"], ["I want to come, but I have no time.", "ik wil komen maar ik heb geen tijd|ik wil komen, maar ik heb geen tijd"], ["Do you want tea or coffee?", "wil je thee of koffie|wil jij thee of koffie|wilt u thee of koffie"], ["I'm staying at home because I am ill.", "ik blijf thuis want ik ben ziek|ik blijf thuis, want ik ben ziek|ik blijf thuis omdat ik ziek ben"], ["It is raining, so I take the bus.", "het regent dus ik neem de bus|het regent, dus ik neem de bus|het regent dus neem ik de bus|het regent, dus neem ik de bus|het regent dus ik ga met de bus|het regent dus ga ik met de bus"], ["She works, but he studies.", "ze werkt maar hij studeert|ze werkt, maar hij studeert|zij werkt maar hij studeert|zij werkt, maar hij studeert"]],
    objpron1: [["I see him every day.", "ik zie hem elke dag|ik zie hem iedere dag|elke dag zie ik hem|iedere dag zie ik hem"], ["Can you help me?", "kun je me helpen|kun je mij helpen|kunt u me helpen|kunt u mij helpen|kan je me helpen|kun jij me helpen"], ["I'll call you tomorrow.", "ik bel je morgen|ik bel je morgen op|morgen bel ik je|morgen bel ik je op|ik bel jou morgen"], ["Do you know her?", "ken je haar|ken jij haar|kent u haar"], ["This is for you.", "dit is voor jou|dit is voor je|dit is voor u"], ["They visit us on Sunday.", "ze bezoeken ons op zondag|ze bezoeken ons zondag|op zondag bezoeken ze ons|zondag bezoeken ze ons|ze komen zondag bij ons|zij bezoeken ons op zondag|zij bezoeken ons zondag"]],
    sep1: [["I get up at seven o'clock.", "ik sta om zeven uur op|om zeven uur sta ik op"], ["Are you coming along?", "ga je mee|ga jij mee|gaat u mee|kom je mee|kom jij mee"], ["The train arrives at ten.", "de trein komt om tien uur aan|de trein komt om tien aan"], ["I'll call you tonight.", "ik bel je vanavond op|vanavond bel ik je op|ik bel je vanavond|vanavond bel ik je"], ["We get off at the station.", "we stappen bij het station uit|we stappen uit bij het station|wij stappen bij het station uit|wij stappen uit bij het station"], ["I have to get up early tomorrow.", "ik moet morgen vroeg opstaan|morgen moet ik vroeg opstaan"]]
  });
  const U = id => NL.units.find(u => u.id === id);
  const add = (uid, g, front) => { const u = U(uid); if (u && !u.gram.includes(g)) front ? u.gram.unshift(g) : u.gram.push(g); };
  add('u2', 'spell', true);                       // spelling rules sit with plurals
  const u2 = U('u2'); if (u2) u2.gram = u2.gram.filter(g => g !== 'dim');
  add('u7', 'dim');                               // diminutives (A2) move to the A2 unit Wonen
  add('u4', 'sep1');                              // instappen, uitstappen, aankomen
  add('u11', 'conj');                             // Thuis: linking sentences
  add('u16', 'objpron1');                         // Hobby's: ik vind hem leuk
})();
