/* The goal bank of the three levels, the ready plans, and how each goal's percentage is worked out from real practice. Used by the
 * app, and by the clinic board, the parents' board and the specialists' portal (they run this file alone, so it needs no page).
 * Goals in a plan: {id, rating, history, added, achieved}, ratings 20/40/60/80, achieved at 80% (the user's criterion, not a norm).
 * by: ['m', level, station, least]  the therapist's marks after each turn (2 easy, 1 with help, 0 stuttered)
 *     ['w', field, max]             a week of daily severity ratings (0-10) at or under max
 *     ['n', counter, target]        something done so many times
 *     ['s']                         the share of moments where the person spoke up instead of letting it go
 * The goals of the app before 2027 stay known here (OLD), with the percentages they had. */
((root) => {
'use strict';
const STATION = root.STATION = {
  kids: { words: ['كلام السلحفاة', 'Turtle talk'], frogs: ['ضفادع المقاطع', 'Syllable frogs'], sentences: ['جمل صغيرة', 'Little sentences'], stories: ['قصص الألوان', 'Paint stories'], asks: ['سؤال وجواب', 'Ask and answer'], homeTalk: ['نحكي في البيت', 'Talking at home'] },
  school: { facts: ['صح أم غلط؟', 'True or false?'], soft: ['إقلاع ناعم', 'Gentle take-off'], flights: ['طيران متصل', 'One long flight'], light: ['لمسة خفيفة', 'Light touch'], bumps: ['مطبّات هوائية', 'Bumpy air'], asks: ['ماذا أقول؟', 'What do I say?'], clouds: ['غيوم الأفكار', 'Thought clouds'], steps: ['سلّم الشجاعة', 'Brave steps'], interview: ['مقابلة الطيار', 'Pilot’s interview'] },
  adult: { studio: ['الاستوديو', 'The studio'], call: ['مواقف حقيقية', 'Real situations'], stuck: ['عندما أعلق', 'When I get stuck'], thoughts: ['أفكار قبل الكلام', 'Thoughts before talking'], saying: ['أقولها بنفسي', 'Saying it myself'], longPlan: ['خطتي الطويلة', 'My long plan'] }
};
const GOALS = root.GOALS = {
  LEVELS: [20, 40, 60, 80], ACHIEVED: 80,
  LONG: [
    { id: 'A', lv: 'kids', t: ['كلام بطيء وناعم في اللعب', 'Slow, easy talking in play'], src: ['asha'], short: [
      { id: 'A1', t: ['يقول كلمة ببطء ونعومة مع النموذج.', 'Says a word slowly and easily with the model.'], by: ['m', 'kids', 'words', 1] },
      { id: 'A2', t: ['يقول كلمة ببطء ونعومة وحده.', 'Says a word slowly and easily alone.'], by: ['m', 'kids', 'words', 2] },
      { id: 'A3', t: ['يقول جملة قصيرة بكلام متصل.', 'Says a short sentence with joined words.'], by: ['m', 'kids', 'sentences', 2] },
      { id: 'A4', t: ['يحكي صفحة من القصة بسهولة.', 'Tells a page of the story with ease.'], by: ['m', 'kids', 'stories', 2] },
      { id: 'A5', t: ['يجيب عن سؤال بكلام سهل.', 'Answers a question with easy talking.'], by: ['m', 'kids', 'asks', 2] }] },
    { id: 'B', lv: 'kids', t: ['كلام بالمقاطع', 'Syllable talking'], src: ['westmead'], short: [
      { id: 'B1', t: ['يقول كلمة على إيقاع الضفدع مع النموذج.', 'Says a word on the frog’s beat with the model.'], by: ['m', 'kids', 'frogs', 1] },
      { id: 'B2', t: ['يقول جملة على إيقاع متساوٍ وحده.', 'Says a sentence on an even beat alone.'], by: ['m', 'kids', 'frogs', 2] }] },
    { id: 'C', lv: 'kids', t: ['الكلام في البيت', 'Talking at home'], src: ['lidcombe'], short: [
      { id: 'C1', t: ['الأهل يقيّمون الكلام كل يوم لمدة أسبوعين.', 'Parents rate talking every day for two weeks.'], by: ['n', 'rated', 14] },
      { id: 'C2', t: ['الأهل يقومون بخطوة البيت عشر مرات.', 'The family does the home step ten times.'], by: ['n', 'home', 10] },
      { id: 'C3', t: ['الشدة 3 أو أقل لمدة أسبوع.', 'Severity 3 or less for a week.'], by: ['w', 'rate', 3] },
      { id: 'C4', t: ['الشدة 1 أو أقل لمدة أسبوع.', 'Severity 1 or less for a week.'], by: ['w', 'rate', 1] }] },
    { id: 'D', lv: 'school', t: ['فهم التأتأة', 'Understanding stuttering'], src: ['asha', 'nidcd'], short: [
      { id: 'D1', t: ['يميّز الصحيح من الخطأ عن التأتأة في ثلاثة أيام.', 'Sorts true from false about stuttering on three days.'], by: ['n', 'facts', 3] }] },
    { id: 'E', lv: 'school', t: ['أدوات الكلام', 'Speech tools'], src: ['asha', 'review'], short: [
      { id: 'E1', t: ['يبدأ الكلمة بصوت ناعم.', 'Starts a word with a soft voice.'], by: ['m', 'school', 'soft', 2] },
      { id: 'E2', t: ['يربط كلمات الجملة بخط واحد.', 'Joins the words of a sentence in one line.'], by: ['m', 'school', 'flights', 2] },
      { id: 'E3', t: ['يلمس أصوات الشفاه واللسان بلا ضغط.', 'Touches lip and tongue sounds without pushing.'], by: ['m', 'school', 'light', 2] },
      { id: 'E4', t: ['يقف ويخفّف ثم ينزلق من الكلمة العالقة.', 'Stops, lets go and slides out of a stuck word.'], by: ['m', 'school', 'bumps', 2] }] },
    { id: 'F', lv: 'school', t: ['الثقة مع الآخرين', 'Confidence with others'], src: ['asha'], short: [
      { id: 'F1', t: ['يجيب بهدوء من يسأل أو يضحك.', 'Answers calmly when someone asks or laughs.'], by: ['m', 'school', 'asks', 1] },
      { id: 'F2', t: ['يبدّل فكرة مخيفة بفكرة ألطف.', 'Changes a scary thought for a kinder one.'], by: ['m', 'school', 'clouds', 1] },
      { id: 'F3', t: ['يجرّب خمس خطوات من سلّم الشجاعة.', 'Tries five steps of the brave ladder.'], by: ['n', 'steps', 5] },
      { id: 'F4', t: ['يتكلم بحرية في المقابلة ويسمح بالوقفات.', 'Talks freely in the interview and allows pauses.'], by: ['m', 'school', 'interview', 1] }] },
    { id: 'G', lv: 'adult', t: ['السيطرة على الكلام', 'Control of speech'], src: ['camperdown'], short: [
      { id: 'G1', t: ['يستعمل النمط المختار في القراءة.', 'Uses the chosen technique in reading.'], by: ['m', 'adult', 'studio', 2] },
      { id: 'G2', t: ['يحكم على كلامه بنفسه عشر مرات.', 'Judges own speech ten times.'], by: ['n', 'judged', 10] },
      { id: 'G3', t: ['يقيّم شدة كلامه كل يوم لمدة أسبوعين.', 'Rates own severity every day for two weeks.'], by: ['n', 'selfRated', 14] },
      { id: 'G4', t: ['الشدة 3 أو أقل لمدة أسبوع.', 'Severity 3 or less for a week.'], by: ['w', 'sev', 3] }] },
    { id: 'H', lv: 'adult', t: ['هدوء عند الكلمة العالقة', 'Calm with a stuck word'], src: ['asha'], short: [
      { id: 'H1', t: ['يتدرّب على أدوات الكلمة العالقة في خمسة أيام.', 'Practises the stuck-word tools on five days.'], by: ['n', 'stuck', 5] },
      { id: 'H2', t: ['يخبر الآخرين عن التأتأة بجملته الخاصة.', 'Tells others about the stuttering in own words.'], by: ['m', 'adult', 'saying', 1] }] },
    { id: 'I', lv: 'adult', t: ['الكلام في الحياة', 'Talking in real life'], src: ['cbt', 'camperdown'], short: [
      { id: 'I1', t: ['يتدرّب على ستة مواقف ويقارن توقعه بما حدث.', 'Rehearses six situations and compares guess with result.'], by: ['n', 'tries', 6] },
      { id: 'I2', t: ['يجرّب خمسة مواقف في الحياة الحقيقية.', 'Tries five situations in real life.'], by: ['n', 'real', 5] },
      { id: 'I3', t: ['يقول ما يريد بدل أن يتركه.', 'Says what was meant instead of letting it go.'], by: ['s'] },
      { id: 'I4', t: ['يخفّ تصديقه للأفكار المخيفة أربع مرات.', 'Believes the scary thoughts less, four times.'], by: ['n', 'beliefs', 4] }] }
  ],
  PLANS: [
    { id: 'k1', lv: 'kids', t: ['بداية', 'First steps'], goals: ['A1', 'C1', 'C2'] }, { id: 'k2', lv: 'kids', t: ['متوسط', 'Middle'], goals: ['A2', 'A3', 'C2', 'C3'] }, { id: 'k3', lv: 'kids', t: ['متقدم', 'Advanced'], goals: ['A4', 'A5', 'C4'] },
    { id: 's1', lv: 'school', t: ['بداية', 'First steps'], goals: ['D1', 'E1', 'F2'] }, { id: 's2', lv: 'school', t: ['متوسط', 'Middle'], goals: ['E2', 'E3', 'F1'] }, { id: 's3', lv: 'school', t: ['متقدم', 'Advanced'], goals: ['E4', 'F3', 'F4'] },
    { id: 'a0', lv: 'adult', t: ['تمهيد من المستوى 2', 'Warm-up from level 2'], goals: ['E1', 'E2', 'E3', 'G3'], borrow: ['soft', 'flights', 'light'] }, { id: 'a1', lv: 'adult', t: ['بداية', 'First steps'], goals: ['G1', 'G3', 'H1'] }, { id: 'a2', lv: 'adult', t: ['متوسط', 'Middle'], goals: ['G2', 'H2', 'I1', 'I4'] }, { id: 'a3', lv: 'adult', t: ['متقدم', 'Advanced'], goals: ['I2', 'I3', 'G4'] }
  ],
  SOURCES: { asha: ['ASHA: Fluency Disorders', 'https://www.asha.org/practice-portal/clinical-topics/fluency-disorders/'], lidcombe: ['Lidcombe Program Treatment Guide, 2025', 'https://drupal.uts.edu.au/sites/default/files/2025-08/The%20Lidcombe%20Program%20Treatment%20Guide%20V1.7c_2025-08-14.pdf'], westmead: ['Westmead Program Treatment Guide, 2020', 'https://www.uts.edu.au/sites/default/files/2021-01/Westmead%20Program%20Treatment%20Guide_v1.1_2020-11-21.pdf'], camperdown: ['Camperdown Program Treatment Guide, 2024', 'https://uts.edu.au/sites/default/files/2024-07/Camperdown%20Program%20Treatment%20Guide%202024-07-02.pdf'], review: ['School-age review, 2023', 'https://opus.lib.uts.edu.au/handle/10453/172733'], cbt: ['Online CBT trial, 2019', 'https://pubmed.ncbi.nlm.nih.gov/31112442'], nidcd: ['NIDCD: Stuttering', 'https://www.nidcd.nih.gov/health/stuttering'] }
};
const G = GOALS, by = new Map(G.LONG.flatMap(l => l.short.map(s => [s.id, { ...s, long: l }]))); G.short = id => by.get(id) || null;
/** st = { kids, school, adult }: everything saved for this person. Every goal gets { percent, last, achieved, history: [[day, percent]] }. */
G.estimate = st => {
    const out = {}, all = ['kids', 'school', 'adult'].flatMap(lv => (st[lv].talks || []).map(t => ({ ...t, lv: lv === 'kids' || STATION.kids[t.k] && !STATION.school[t.k] ? 'kids' : STATION.school[t.k] ? 'school' : 'adult' })));
    const days = (S, k) => Object.entries(S.days || {}).filter(([, d]) => d.game === k || d.all?.includes(k)).map(([d]) => d);
    const COUNT = { rated: Object.keys(st.kids.rate || {}), home: Object.entries(st.kids.days || {}).filter(([, d]) => d.home).map(([d]) => d), facts: [...days(st.school, 'facts'), ...days(st.adult, 'facts')], steps: (st.school.tried || []).map(t => t.d), judged: (st.adult.judge || []).map(t => t.d), selfRated: Object.keys(st.adult.sev || {}), stuck: [...days(st.adult, 'stuck'), ...days(st.school, 'stuck')], tries: (st.adult.tries || []).map(t => t.d), real: (st.adult.tries || []).filter(t => t.real).map(t => t.d), beliefs: (st.adult.beliefs || []).filter(b => b.b < b.a).map(b => b.d) };
    for (const [id, s] of by) {
        const [kind, a, b, c] = s.by, h = []; let achieved = null;
        if (kind === 'm') { let p = null, run = 0; const own = all.filter(t => t.lv === a && t.k === b), list = [...new Set(own.map(t => t.d))].sort(); for (const d of list) { const t = own.filter(x => x.d === d), v = Math.round(t.filter(x => x.v >= c).length / t.length * 100); p = p == null ? v : Math.round((p + v) / 2); run = v >= 80 ? run + 1 : 0; h.push([d, p]); if (run >= 3 && p >= 80) achieved ||= d; } }
        if (kind === 'n') COUNT[a].filter(Boolean).sort().forEach((d, i) => { const p = Math.min(100, Math.round((i + 1) / b * 100)); h.at(-1)?.[0] === d ? h.at(-1)[1] = p : h.push([d, p]); if (p >= 80) achieved ||= d; });
        if (kind === 'w') { const R = a === 'rate' ? st.kids.rate : st.adult.sev; let run = 0; Object.keys(R || {}).sort().forEach((d, i, L) => { const last = L.slice(Math.max(0, i - 6), i + 1); run = R[d] <= b ? run + 1 : 0; h.push([d, Math.round(last.filter(x => R[x] <= b).length / 7 * 100)]); if (run >= 7) achieved ||= d; }); }
        if (kind === 's') { const yes = st.adult.said || {}, no = st.adult.left || {}, L = [...new Set([...Object.keys(yes), ...Object.keys(no)])].sort(); L.forEach((d, i) => { const w = L.slice(Math.max(0, i - 6), i + 1), y = w.reduce((n, x) => n + (yes[x] || 0), 0), n = w.reduce((q, x) => q + (no[x] || 0), 0); if (y + n) { const p = Math.round(y / (y + n) * 100); h.push([d, p]); if (p >= 80 && w.length >= 7) achieved ||= d; } }); }
        if (h.length) out[id] = { percent: h.at(-1)[1], last: h.at(-1)[0], achieved, history: h };
    }
    return out;
};

// ---- Before 2027: «صغار» (S…) and «كبار». Only read ----
const OLD = [['كلام السلحفاة', { 'S1.1': ['يقول كلمة ببطء مع النموذج.', 'Says a word slowly with the model.'], 'S1.2': ['يقول كلمة ببطء وحده.', 'Says a word slowly alone.'], 'S1.3': ['يتكلم ببطء في اللعب الحر.', 'Talks slowly in free play.'] }],
    ['البداية السهلة', { 'S2.1': ['يبدأ الكلمة بلطف مع النموذج.', 'Starts a word gently with the model.'], 'S2.2': ['يبدأ الكلمة بلطف وحده.', 'Starts a word gently alone.'], 'S2.3': ['يبدأ الجمل بلطف في البيت.', 'Starts sentences gently at home.'] }],
    ['التنفس الهادئ', { 'S3.1': ['ينفخ البالون بنفس طويل مع النموذج.', 'Blows the balloon with a long breath, with the model.'], 'S3.2': ['يأخذ نفساً هادئاً قبل الكلام وحده.', 'Takes a calm breath before talking, alone.'] }],
    ['كلام سلس بالصور', { 'S4.1': ['يقول عبارة من كلمتين بكلام سلس.', 'Says a two-word phrase smoothly.'], 'S4.2': ['يقول عبارات قصيرة بكلام سلس وحده.', 'Says short phrases smoothly alone.'], 'S4.3': ['يتكلم بسلاسة في محادثة قصيرة.', 'Talks smoothly in a short conversation.'] }],
    ['تقييم الأهل اليومي', { 'S5.1': ['تقييم الأهل 3 أو أقل في أسبوع.', 'Parents’ rating 3 or less for a week.'], 'S5.2': ['تقييم الأهل 1 أو أقل في أسبوع.', 'Parents’ rating 1 or less for a week.'] }],
    ['تشكيل الطلاقة', { slower: ['يتكلم بمعدل أبطأ في الكلمات والجمل والقصص.', 'Talks at a slower rate in words, sentences and stories.'], onset: ['يبدأ الصوت بسهولة في الكلمات والجمل والقصص.', 'Starts the voice easily in words, sentences and stories.'], light: ['يلمس لمساً خفيفاً في الأصوات الانفجارية والكلمات والجمل.', 'Uses light contacts in plosive sounds, words and sentences.'] }],
    ['تعديل التأتأة', { cancel: ['يُكمل الكلمة ثم يتوقف ثم يعيدها بنعومة.', 'Finishes the word, pauses and says it again gently.'], pull: ['يخرج بهدوء من الكلمة العالقة.', 'Slides calmly out of a stuck word.'], prep: ['يتهيأ قبل الكلمات الصعبة.', 'Gets ready before difficult words.'] }],
    ['التنفس', { breath: ['يستخدم التنفس الهادئ والمنضبط.', 'Uses calm, controlled breathing.'] }], ['النقل إلى الكلام الحقيقي', { conversation: ['يستخدم أداة أثناء دقيقة من الكلام الحر.', 'Uses a tool during a minute of free talking.'], situations: ['يجرّب مواقف كلام حقيقية من الأسهل إلى الأصعب.', 'Tries real speaking situations, from easy to hard.'] }],
    ['الإدارة الذاتية والاتجاهات', { daily: ['يُكمل البرنامج اليومي لمدة 14 يوماً.', 'Completes the daily programme for 14 days.'], selfRating: ['يقيّم كلامه بنفسه بانتظام.', 'Rates own speech regularly.'], kindWords: ['يتدرب على كلمات لطيفة عن كلامه.', 'Practises kind words about own speech.'] }]];
root.OLD_GOAL = Object.assign({}, ...OLD.map(o => o[1]));
function oldEstimate(ff) {
    const out = {}, sessions = Object.values(ff.sessions || {}).filter(s => s.date && s.blocks?.length && !s.home).sort((a, b) => Date.parse(a.date) - Date.parse(b.date)), SKILL = { S1: 'T', S2: 'O', S3: 'B', S4: 'P' };
    for (const session of sessions) for (const [p, skill] of Object.entries(SKILL)) for (const [n, least] of [['.1', 1], ['.2', 2]]) {
        const marks = session.blocks.filter(b => b.skill === skill).flatMap(b => b.trials || []); if (!marks.length) continue;
        const v = Math.round(marks.filter(x => x >= least).length / marks.length * 100), g = out[p + n] ||= { percent: null, streak: 0, achieved: null, history: [] }; g.percent = g.percent == null ? v : Math.round((g.percent + v) / 2); g.streak = v >= 80 ? g.streak + 1 : 0; g.last = session.date; g.history.push({ date: session.date, percent: g.percent }); if (g.streak >= 3) g.achieved ||= session.date;
    }
    const R = (ff.ratings || []).slice().sort((a, b) => Date.parse(a.date) - Date.parse(b.date)); if (R.length) for (const [id, max] of [['S5.1', 3], ['S5.2', 1]]) { const last7 = R.slice(-7), run = R.reduce((n, r) => r.value <= max ? n + 1 : 0, 0); out[id] = { percent: Math.round(last7.filter(r => r.value <= max).length / last7.length * 100), achieved: run >= 7 ? R.at(-1).date : null, last: R.at(-1).date, history: [] }; }
    for (const [id, g] of Object.entries(ff.older?.goals || {})) out[id] = { percent: g.percent, achieved: g.achieved || null, last: g.last || null, history: g.history || [] };
    return out;
}

// ---- The same bank in the shape of the other apps, for the boards ----
const where = s => { const [kind, a, b] = s.by; return kind === 'm' ? STATION[a][b][0] : kind === 'w' || /ated/.test(a) ? 'التقييم اليومي' : kind === 's' ? 'تقدّمي' : ({ home: 'خطوة البيت', facts: 'صح أم غلط؟', steps: 'سلّم الشجاعة', judged: 'الاستوديو', stuck: 'عندما أعلق', tries: 'مواقف حقيقية', real: 'في الحياة', beliefs: 'أفكار قبل الكلام' })[a] || ''; };
const BANK = [...G.LONG.map(l => ({ id: l.id, title: l.t[0], text: l.t[0] + '.', level: l.lv, sources: l.src, short: l.short.map(s => ({ id: s.id, text: s.t[0], textEn: s.t[1], where: where(s) })) })), ...OLD.map(([title, list], i) => ({ id: 'old' + (i + 1), title, text: title + '.', sources: ['asha'], old: true, short: Object.entries(list).map(([id, t]) => ({ id, text: t[0], textEn: t[1], where: 'قبل 2027' })) }))];
const known = new Map(BANK.flatMap(l => l.short.map(s => [s.id, { ...s, long: l }]))), NONE = { kids: {}, school: {}, adult: {} };
function estimate(child) { const ff = child?.ff || {}, out = oldEstimate(ff), now = ff.app ? G.estimate({ ...NONE, ...Object.fromEntries(Object.keys(NONE).map(k => [k, ff.app[k] || {}])) }) : {}; for (const [id, g] of Object.entries(now)) out[id] = { percent: g.percent, achieved: g.achieved, last: g.last, history: g.history.map(([date, percent]) => ({ date, percent })) }; return out; }
const suggest = (inPlan, done, limit = 3) => { const have = new Set([...inPlan, ...done]), levels = new Set(inPlan.map(id => by.get(id)?.long.lv).filter(Boolean)); return G.LONG.filter(l => levels.has(l.lv)).flatMap(l => l.short).filter(s => !have.has(s.id)).slice(0, limit).map(s => s.id); };
root.InterventionGoals = { APP: { id: 'fluency', name: 'كلام وطلاقة', progress: () => root.FFProgress }, LEVELS: G.LEVELS, ACHIEVED: G.ACHIEVED, GOALS: BANK, estimate, suggest, short: id => known.get(id) || null,
    SOURCES: Object.fromEntries(Object.entries(G.SOURCES).map(([k, [label, url]]) => [k, { label, url, note: '' }])), PLANS: ['k1', 's1', 'a1', 'k2', 's2', 'a2', 'k3', 's3', 'a3', 'a0'].map(id => G.PLANS.find(p => p.id === id)).map(p => ({ id: p.id, title: p.t[0], text: p.t[0], level: p.lv, goals: p.goals })) };
})(globalThis);
