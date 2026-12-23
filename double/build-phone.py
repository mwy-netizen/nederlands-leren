# The phone version of The Double: this folder's engine plus its content.  python3 double/build-phone.py
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'double/engine-phone.html').read_text()
assert s.count('/*CONTENT*/') == 1
s = s.replace('/*CONTENT*/', (root / 'double/content-phone.js').read_text())
(root / 'double-phone.html').write_text(s)
print('double-phone.html', len(s))
