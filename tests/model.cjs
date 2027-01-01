/* Goals, recordings and pictures without a browser. node tests/model.cjs */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), A = path.join(__dirname, '../assets'), read = f => fs.readFileSync(path.join(A, f), 'utf8'), { sample } = require('./sample.cjs');
const run = (...files) => { const w = {}; w.window = w.globalThis = w; for (const f of files) new Function('globalThis', 'window', 'self', 'module', 'L', read(f))(w, w, w, undefined, ar => ar); return w; };
// The goal file runs alone: the boards load it without the app.
const B = run('intervention-goals.js').InterventionGoals, ids = B.GOALS.flatMap(l => l.short.map(s => s.id)); assert.equal(new Set(ids).size, ids.length); assert.equal(B.ACHIEVED, 80);
for (const l of B.GOALS) { for (const s of l.sources) assert.ok(B.SOURCES[s], s); for (const s of l.short) assert.ok(s.text && s.textEn && s.where, s.id); } for (const p of B.PLANS) for (const id of p.goals) assert.ok(B.short(id), id);
assert.deepEqual(B.PLANS.slice(0, 3).map(p => p.level), ['kids', 'school', 'adult']);
for (const [level, id] of [['kids', 'A1'], ['school', 'E1'], ['adult', 'G1']]) { const e = B.estimate(sample(level, { old: true })['fluency-children-v1'].children[0]); assert.ok(e[id].percent > 50 && e[id].history.length > 2, id); assert.ok(e['S1.1'].percent > 80 && e.onset.percent === 60, 'the percentages from before 2027'); }
assert.deepEqual(B.estimate({}), {}); assert.deepEqual(B.estimate({ ff: {} }), {});
// One mark helped counts for the goal with the model, not for the goal alone.
const one = B.estimate({ ff: { app: { kids: { talks: [{ d: '2027-01-01', k: 'words', v: 1, t: 1 }] } } } }); assert.deepEqual([one.A1.percent, one.A2.percent], [100, 0]);
// Every film line has its recording and its words in both languages; every recording named in the code is there.
const w = run('lines.js', 'voice.js', 'films.js'), snd = new Set(fs.readdirSync(path.join(A, 'snd')).map(f => f.replace('.m4a', ''))), img = new Set(fs.readdirSync(path.join(A, 'img')).map(f => f.replace('.webp', '')));
for (const f of w.FILMS) f.lines.forEach((line, n) => { for (const [lang, text] of [['ar', line[0]], ['en', line[1]]]) { const key = `film-${f.id}-${lang}-${n + 1}`; assert.ok(snd.has(key), key); assert.equal(w.LINES[key]?.length, text.split(' ').length, 'words of ' + key); } for (const p of line[2]?.p || []) assert.ok(img.has(p[0]), 'picture ' + p[0]); });
for (const k of Object.keys(w.HAVE)) assert.ok(snd.has(k), 'recording ' + k); for (const k of w.SLOW) assert.ok(snd.has(k) && snd.has(k + '-slow'), 'slow copy of ' + k);
// The English dictionary of the shared files has no Arabic on its English side; the app never links back to the website or the boards.
const en = run('lang-en-data.js'); assert.ok([...en.EN_DATA.ui, ...en.EN_DATA.patterns].every(x => !/[\u0600-\u06ff]/.test(x[1])));
for (const f of ['../index.html', ...fs.readdirSync(A).filter(f => /\.(js|css)$/.test(f))]) assert.ok(!/speech-website|hamada013\.github\.io\/tools|tools\.html|href="\.\.\//.test(read(f)), f + ' links back');
console.log('ok model', ids.length, 'goals', snd.size, 'recordings', img.size, 'pictures');
