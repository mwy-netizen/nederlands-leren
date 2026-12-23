// Marking tests. Run before every update:  node tests/marking.js
// Serves the app itself, then checks unit tests and conversations with right, wrong and irrelevant answers.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const hook = `window.__marking = () => {
  const out = { model: [], nonsense: [], cases: [], n: 0 };
  const run = (where, spec, v, want) => { out.n++; const got = JUDGE.check(spec, v).state; if ((want === 'ok') !== (got === 'ok')) out[where].push(spec.id + ' | ' + spec.ask + ' | "' + v + '" → ' + got); };
  const junk = ['banaan', 'Ik ben banaan tafel stoel', 'tafel stoel banaan', 'asdf qwer'];
  for (const id in TQ) TQ[id].forEach((q, i) => { if (q.kind === 'note' || !q.model) return; const spec = { id: id + ' test ' + (i + 1), ask: q.ask, ok: q.ok, model: q.model, line: q.line };
    run('model', spec, q.model, 'ok'); junk.forEach(j => run('nonsense', spec, j, 'no')); });
  for (const id in window.NL_CONV) { if (!STORY.has(id)) continue; window.__turns(id).T.forEach((t, i) => { const spec = { id: id + ' talk ' + (i + 1), ask: t.cue, model: t.model, turn: true, line: t.them };
    run('model', spec, t.model, 'ok'); junk.forEach(j => run('nonsense', spec, j, 'no')); }); }
  const u1 = (n, v, want) => { const q = TQ.u1[n - 1]; run('cases', { id: 'u1 test ' + n, ask: q.ask, ok: q.ok, model: q.model, line: q.line, extra: n === 6 ? /^(wat is (je|jouw|uw) (werk|beroep)|waar werk (je|jij)|waar werkt u|wat doe je|wat doet u)$/ : n === 4 ? /^ik werk (op|in|bij) (de |het )?(universiteit|kantoor|school|winkel)/ : undefined }, v, want); };
  // name
  u1(1, 'Mijn naam is Noor.', 'ok'); u1(1, 'Ik heet Priyanka.', 'ok'); u1(1, 'Ik ben banaan.', 'no'); u1(1, 'Ik woon in Utrecht.', 'no');
  // country
  u1(2, 'Ik kom uit Nigeria.', 'ok'); u1(2, 'Ik kom uit de supermarkt.', 'no'); u1(2, 'Ik kom van Engeland.', 'no'); u1(2, 'Ik komt uit Engeland.', 'no');
  // home
  u1(3, 'Ik woon in Amersfoort.', 'ok'); u1(3, 'Ik woon op de Kastanjelaan.', 'ok'); u1(3, 'Ik woont in Utrecht.', 'no'); u1(3, 'Ik woon in de banaan.', 'no');
  // work
  u1(4, 'Ik werk op de universiteit.', 'ok'); u1(4, 'Ik ben leraar.', 'ok'); u1(4, 'Ik ben tafel.', 'no');
  u1(6, 'Wat is je werk?', 'ok'); u1(6, 'Waar woon je?', 'no');
  u1(5, 'Waar woont u?', 'ok'); u1(5, 'Waar je woon?', 'no');
  u1(8, 'Ik heb nog geen stoelen.', 'ok'); u1(8, 'Ik heb niet een stoel.', 'no');
  return out;
};`;
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(root, url === '/_t.html' ? 'index.html' : url);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(file);
  if (url === '/_t.html') body = body.toString().replace('\ncheckUnitGrammar();\n', () => '\n' + hook + '\ncheckUnitGrammar();\n');
  res.writeHead(200, { 'content-type': file.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  res.end(body);
});
server.listen(0, async () => {
  const b = await chromium.launch(), p = await b.newPage(), errors = [];
  await p.route(u => !/localhost/.test(String(u)), r => r.abort());
  p.on('pageerror', e => { if (!/localStorage/.test(e.message)) errors.push(e.message); });
  await p.goto(`http://localhost:${server.address().port}/_t.html`);
  await p.waitForTimeout(1800);
  const r = await p.evaluate(() => window.__marking());
  const bad = r.model.length + r.nonsense.length + r.cases.length + errors.length;
  console.log(`${r.n} checks | model answers rejected: ${r.model.length} | nonsense accepted: ${r.nonsense.length} | special cases wrong: ${r.cases.length} | page errors: ${errors.length}`);
  for (const k of ['model', 'nonsense', 'cases']) if (r[k].length) console.log(`\n${k}:\n` + r[k].slice(0, 60).join('\n'));
  if (errors.length) console.log(errors.slice(0, 5));
  await b.close(); server.close(); process.exit(bad ? 1 : 0);
});
