/* Goal bank for «كلام وطلاقة · صغار» (young children who stutter, no reading). Smooth-speech games plus
 * Lidcombe-style parent praise and the daily 0–9 severity rating. Percentages come from the session scores
 * (✓ سلس = 2, ◐ بمساعدة = 1, ✗ تأتأة = 0). 80% is the user's achievement criterion, not a published norm. */
((root) => {
    'use strict';
    const APP = { id: 'fluency', name: 'كلام وطلاقة · صغار', therapistKey: 'fluency-kids-therapist', unlocksLevels: false, progress: () => root.FFProgress };
    const SOURCES = {
        'asha-fluency': {
            label: 'ASHA Practice Portal: Fluency Disorders',
            url: 'https://www.asha.org/practice-portal/clinical-topics/fluency-disorders/',
            note: 'Treatment for young children includes indirect and direct approaches, parent involvement and fluency-shaping strategies such as slower rate and easy onsets.'
        },
        'lidcombe': {
            label: 'Lidcombe Program Treatment Guide (Lidcombe Program Trainers Consortium)',
            url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Lidcombe+Program+severity+rating+parent',
            note: 'Parents give verbal contingencies for stutter-free speech and rate stuttering severity each day on a 0–9 scale (SR).'
        },
        'onslow-2003': {
            label: 'Onslow, M., Packman, A., & Harrison, E. (2003). The Lidcombe Program of Early Stuttering Intervention: A Clinician’s Guide. Pro-Ed.',
            url: 'https://search.worldcat.org/search?q=Lidcombe+Program+Early+Stuttering+Intervention+Clinician%27s+Guide',
            note: 'Severity rating 0 = no stuttering, 1 = extremely mild, 9 = extremely severe; stage 1 continues until SR is 0–1.'
        }
    };
    const GOALS = [
        { id: 'L1', skill: 'T', title: 'كلام السلحفاة', text: 'يتكلم الطفل ببطء وبنعومة.', sources: ['asha-fluency'],
          short: [{ id: 'S1.1', text: 'يقول كلمة ببطء مع النموذج.', where: 'لعبة السلحفاة · ✓ أو ◐' }, { id: 'S1.2', text: 'يقول كلمة ببطء وحده.', where: 'لعبة السلحفاة · ✓' }, { id: 'S1.3', text: 'يتكلم ببطء في اللعب الحر.', where: 'تقييم المعالج' }] },
        { id: 'L2', skill: 'O', title: 'البداية السهلة', text: 'يبدأ الطفل الكلمة بلطف بدون ضغط.', sources: ['asha-fluency'],
          short: [{ id: 'S2.1', text: 'يبدأ الكلمة بلطف مع النموذج.', where: 'لعبة الزحليقة · ✓ أو ◐' }, { id: 'S2.2', text: 'يبدأ الكلمة بلطف وحده.', where: 'لعبة الزحليقة · ✓' }, { id: 'S2.3', text: 'يبدأ الجمل بلطف في البيت.', where: 'تقييم المعالج' }] },
        { id: 'L3', skill: 'B', title: 'التنفس الهادئ', text: 'يأخذ الطفل نفساً هادئاً قبل الكلام.', sources: ['asha-fluency'],
          short: [{ id: 'S3.1', text: 'ينفخ البالون بنفس طويل مع النموذج.', where: 'لعبة البالون · ✓ أو ◐' }, { id: 'S3.2', text: 'يأخذ نفساً هادئاً قبل الكلام وحده.', where: 'لعبة البالون · ✓' }] },
        { id: 'L4', skill: 'P', title: 'كلام سلس بالصور', text: 'يقول الطفل عبارات قصيرة بكلام سلس.', sources: ['asha-fluency', 'lidcombe'],
          short: [{ id: 'S4.1', text: 'يقول عبارة من كلمتين بكلام سلس.', where: 'الكلام بالصور · ✓ أو ◐' }, { id: 'S4.2', text: 'يقول عبارات قصيرة بكلام سلس وحده.', where: 'الكلام بالصور · ✓' }, { id: 'S4.3', text: 'يتكلم بسلاسة في محادثة قصيرة.', where: 'تقييم المعالج' }] },
        { id: 'L5', skill: 'SR', title: 'تقييم الأهل اليومي', text: 'تنخفض شدة التأتأة حسب تقييم الأهل (٠–٩).', sources: ['lidcombe', 'onslow-2003'],
          short: [{ id: 'S5.1', text: 'تقييم الأهل ٣ أو أقل في أسبوع.', where: 'تقييم الأهل' }, { id: 'S5.2', text: 'تقييم الأهل ١ أو أقل في أسبوع.', where: 'تقييم الأهل' }] }
    ];
    const PLANS = [
        { id: 'P1', title: 'بداية', text: 'التنفس وكلام السلحفاة بمساعدة', goals: ['S3.1', 'S1.1', 'S2.1', 'S5.1'] },
        { id: 'P2', title: 'متوسط', text: 'كلمات وعبارات قصيرة', goals: ['S1.2', 'S2.2', 'S4.1', 'S5.1'] },
        { id: 'P3', title: 'متقدم', text: 'عبارات ومحادثة وتقييم ١ أو أقل', goals: ['S4.2', 'S4.3', 'S2.3', 'S5.2'] }
    ];
    const LEVELS = [20, 40, 60, 80], ACHIEVED = 80;
    const byId = new Map(GOALS.flatMap(goal => goal.short.map(item => [item.id, { ...item, long: goal }])));
    const skillOf = id => GOALS[Number(id.slice(1).split('.')[0]) - 1].skill;
    const MEASURES = {};
    for (const goal of GOALS.slice(0, 4)) { MEASURES[goal.short[0].id] = v => v >= 1; MEASURES[goal.short[1].id] = v => v === 2; }

    function estimate(child) {
        const ff = child?.ff || {}, out = {};
        const sessions = Object.values(ff.sessions || {}).filter(s => s.date && s.blocks?.length && !s.home).sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
        for (const session of sessions) for (const [id, counts] of Object.entries(MEASURES)) {
            const scores = session.blocks.filter(b => b.skill === skillOf(id)).flatMap(b => b.trials || []);
            if (!scores.length) continue;
            const value = Math.round(scores.filter(counts).length / scores.length * 100), goal = out[id] ||= { percent: null, sessions: 0, streak: 0, achieved: null, history: [] };
            goal.percent = goal.percent == null ? value : Math.round((goal.percent + value) / 2);
            goal.sessions++; goal.streak = value >= ACHIEVED ? goal.streak + 1 : 0; goal.last = session.date;
            goal.history.push({ date: session.date, score: value, percent: goal.percent });
            if (goal.streak >= 3 && !goal.achieved) goal.achieved = session.date;
        }
        // Parents' 0–9 ratings: a week (7 ratings in a row) at or under the target counts as achieved.
        const ratings = (ff.ratings || []).slice().sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
        for (const [id, max] of [['S5.1', 3], ['S5.2', 1]]) {
            if (!ratings.length) continue;
            const recent = ratings.slice(-7), ok = recent.filter(r => r.value <= max).length;
            const run = ratings.reduce((n, r) => r.value <= max ? n + 1 : 0, 0), last = ratings.at(-1).date;
            out[id] = { percent: Math.round(ok / recent.length * 100), sessions: ratings.length, streak: run, achieved: run >= 7 ? last : null, last, history: [] };
        }
        return out;
    }
    function suggest(planIds, achievedIds, limit = 4) {
        const inPlan = new Set(planIds), done = new Set(achievedIds), out = [];
        for (const goal of GOALS) { const ids = goal.short.map(item => item.id); if (!ids.some(id => done.has(id))) continue; const next = ids.find(id => !inPlan.has(id)); if (next) out.push(next); }
        return out.slice(0, limit);
    }
    root.InterventionGoals = { MEASURES, estimate, suggest, APP, SOURCES, GOALS, PLANS, LEVELS, ACHIEVED, short: id => byId.get(id) || null };
})(globalThis);
