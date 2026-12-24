# A copy of the full app with Unit 1 rewritten as The Double.  python3 double/build-app.py
import json, re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'index.html').read_text()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:90], s.count(a))
    s = s.replace(a, b)


def const(name, edit):
    global s
    m = re.search(r'^const %s = (\{.*\});$' % name, s, re.M)
    assert m, name
    d = json.loads(m.group(1))
    edit(d)
    s = s[:m.start(1)] + json.dumps(d, ensure_ascii=False) + s[m.end(1):]


const('KEYS', lambda d: d.__setitem__('u1', {
    'read': ['eindelijk', 'de koffer', 'gezellig', 'de kast', 'zonder', 'het bericht', 'de politie', 'de melk', 'begrijpen', 'gelukkig'],
    'listen': ['het paspoort', 'de naam', 'spellen', 'nergens', 'vreemd', 'de foto', 'het gezicht']}))
const('KEYS', lambda d: d.__setitem__('u1b', {
    'read': ['laten zien', 'licht', 'het fornuis', 'ruiken', 'onder', 'blij', 'tevreden', 'de chocola', 'de kat', 'het verhaal'],
    'listen': ['alleen', 'de honger', 'koken', 'wandelen', 'het weekend', 'lekker', 'oud']}))
const('KEYS', lambda d: d.__setitem__('u1c', {
    'read': ['onderweg', 'vertellen', 'de brug', 'de eend', 'het dorp', 'de krant', 'gisteren', 'overmorgen', 'de hoek', 'de boom'],
    'listen': ['de achternaam', 'spellen', 'de geboortedatum', 'het adres', 'de postcode', 'de pasfoto', 'terugkomen']}))
const('WOVEN', lambda d: [d.pop(k) for k in ('u1', 'u1b', 'u1c')])
const('MORE_TEXT', lambda d: [d.pop(k) for k in ('u1', 'u1b', 'u1c')])


def line(start, new):
    """replace the whole line that begins with `start`"""
    global s
    assert s.count(start) == 1, (start, s.count(start))
    a = s.index(start)
    s = s[:a] + new + s[s.index('\n', a):]


line("    u1: [2, 'Uit Ierland, zei je?'", "    u1: [5, 'Uit Ierland, zei je?', 'Correct them: you are from England.', 'Nee, ik kom uit Engeland.'],"
     + s[s.index("    u1: [2, 'Uit Ierland, zei je?'"):].split('\n')[0].split("'Nee, ik kom uit Engeland.'],", 1)[1])
line("    u1b: ['WhatsApp · Els'", "    u1b: ['A note through the door', 'Beste Alex, kom zaterdag om drie uur thee drinken. Neem niets mee. Mevrouw Bakker', 'What should you bring?', 'Nothing', 'Tea', 'A cake'],")
line("    u1c: ['Appointment card'", "    u1c: ['Appointment card', 'Havenkantoor Rotterdam\\nvrijdag 14.30 uur · loket 3\\nMeenemen: paspoort', 'What must you bring?', 'Your passport', 'A photo', 'Money'],")
rep("u1: ['buur', 'neighbour', 'boer', 'farmer']", "u1: ['naam', 'name', 'maan', 'moon']")
line("    u1: ['Note on your door'", "    u1: ['A label on a suitcase', 'ALEX DE WIT\\nHavenstraat 12\\nRotterdam', 'Where does the owner of this suitcase live?', 'At Havenstraat 12', 'At the airport', 'In London'],")

# grammar examples from the old street
start = s.index("  const F = (q, a, why) => ['f', q, a, why], lesson = id => grammar.find(x => x.id === id);")
stop = s.index('window.NL_TALK.u1;', start)
block = s[start:stop].replace('Els', 'Robin').replace('nieuw in de straat', 'nieuw hier').replace('mijn nieuwe buur', 'niet Alex')
s = s[:start] + block + s[stop:]
line("  if (u && u.id === 'u1' && l.id === 'zijn') return", "  if (u && u.id === 'u1' && l.id === 'zijn') return { from: 'text', list: ['Ik <b>ben</b> Alex niet.', 'Dit <b>is</b> Robin.', 'Ik <b>heb</b> hier niets.'] };")
line("  if (u && u.id === 'u1' && l.id === 'present') return", "  if (u && u.id === 'u1' && l.id === 'present') return { from: 'dlg', list: ['Ik <b>kom</b> uit Engeland.', 'U <b>woont</b> in de Havenstraat.', 'Waar <b>komt</b> u vandaan?'] };")

line("const CARD1 = ", "const CARD1 = 'Vertrouw Robin niet. Morgen, negen uur. Alex';")

# its own saved progress and name
rep("const KEY = 'nl-leren-v2';", "const KEY = 'nl-double-v1';")
s = re.sub(r'<title>[^<]*</title>', '<title>The Double · app</title>', s, count=1)

rep("'u1test', 'u1flyer', 'u1abc', 'checkpoint'", "'u1test', 'u1flyer', 'u1abc', 'checkpoint', 'story', 'scene'")

tail = 'checkUnitGrammar();\nroute();\nif (!S.settings.onboarded) openSettings(true);'
rep(tail, (root / 'double/unit1-app.js').read_text() + (root / 'double/unit2-app.js').read_text() + (root / 'double/unit3-app.js').read_text() + (root / 'double/art-app.js').read_text() + (root / 'double/pics-app.js').read_text() + (root / 'double/story-app.js').read_text() + tail)
(root / 'double-app.html').write_text(s)
print('double-app.html', len(s))
