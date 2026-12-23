# The phone version of The Double: the sample's engine with this folder's content.  python3 double/build-phone.py
import json, re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'sample/unit1.html').read_text()


def between(start, stop, new):
    global s
    assert s.count(start) == 1 and s.count(stop) == 1, (start, stop)
    a, b = s.index(start), s.index(stop)
    s = s[:a] + new + s[b:]


def rep(a, b):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, b)


between('/* ---------- content ---------- */', '/* ---------- screens ---------- */', (root / 'double/content-phone.js').read_text())

# other ways to say each answer
ways = {
    'Ik ben Sam Brown.': '(?:ik ben|ik heet|mijn naam is) sam(?: brown)?|sam brown|sam',
    'B, R, O, W, N.': '(?:dat is )?b r o w n',
    'Ik kom uit Engeland.': '(?:ik kom|ik ben) uit engeland|uit engeland|engeland|ik ben engels',
    'Ik ben verpleegkundige.': 'ik ben (?:een )?(?:verpleegkundige|verpleger|verpleegster)|ik werk als (?:een )?verpleegkundige|ik werk in (?:een|het) ziekenhuis|verpleegkundige',
    'Nee, ik ben Sam Brown.': '(?:ik ben|ik heet|mijn naam is) sam(?: brown)?|ik ben alex niet|ik ben niet alex|dat ben ik niet',
    'Sorry, wat zegt u?': 'wat zegt u|kunt u dat (?:nog een keer )?(?:herhalen|zeggen)(?: alstublieft)?|ik (?:begrijp|versta) (?:u|het) niet',
    'Nee, ik woon in Londen.': 'ik woon in londen|ik woon niet in de havenstraat|ik woon daar niet|ik woon niet hier',
    'Dat is niet mijn naam.': 'dat is niet mijn naam|zo heet ik niet|ik ben alex niet|ik ben niet alex',
    'Ik ben Alex niet.': 'ik ben alex niet|ik ben niet alex|ik heet niet alex|dat ben ik niet',
    'Ik heet Sam.': '(?:ik ben|ik heet|mijn naam is) sam(?: brown)?|sam',
    'Ik heb geen telefoon.': 'ik heb geen telefoon|geen telefoon|ik heb niet een telefoon bij me',
    'Sorry, ik ken je niet.': 'ik ken (?:je|jou|robin) niet|ik weet niet wie (?:je|jij) bent|wie ben (?:je|jij)',
    'Waar is Alex?': 'waar is alex(?: dan)?(?: nu)?|waar is de echte alex|weet (?:je|jij) waar alex is',
}
a = s.index('const WAYS = {'); b = s.index('function said(q, t)')
s = s[:a] + 'const WAYS = ' + json.dumps(ways, ensure_ascii=False, indent=2) + ';\n' + s[b:]
s = re.sub(r"const ME = .*\n", '', s)
s = re.sub(r"const FROMS = .*\n", '', s)
rep('|els|tom|leuk je te ontmoeten|', '|robin|')
a = s.index('const BYE = {'); b = s.index('function talkScreen(s) {')
s = s[:a] + '''const BYE = {
  'At the desk': 'Dank u. Een moment…',
  'Convince the officer': 'U kunt gaan. Welkom thuis.',
  'Talk to Robin': 'Stop. Kom mee. Nu.',
  'Without help': 'Niet hier. Morgen vertel ik alles.'
};
''' + s[b:]

# faces, titles and its own saved progress
rep("const FACE = { Els: face('#f1c6a6', '#c98a3a', '#2f6f6a', true), Sam:", "const FACE = { Officer: face('#c98f6b', '#2b1c16', '#14213d', false), Robin: face('#f1c6a6', '#c98a3a', '#6a5a8c', true), Sam:")
s = s.replace('u1sample', 'double-phone')
rep('<title>Kastanjelaan · Unit 1 sample</title>', '<title>The Double · phone</title>')
rep('<p class="eyebrow">Unit 1</p><h1>Kastanjelaan</h1>', '<p class="eyebrow">Unit 1</p><h1>The Double</h1>')
rep('That was a great conversation.', 'Nicely handled.')
rep('Els understood', 'They understood') if 'Els understood' in s else None
(root / 'double-phone.html').write_text(s)
print('double-phone.html', len(s))
