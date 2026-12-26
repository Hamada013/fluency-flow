/* «كلام وطلاقة · صغار»: young children who cannot read. Session map (16 × 30 min), smooth-speech games, the parents'
 * daily 0–9 rating with praise reminders (Lidcombe style), and the therapist report. Scores (✓ سلس ◐ بمساعدة ✗ تأتأة)
 * show only while the therapist switch (013) is open; parents play without scores and log home practice. */
(() => {
    'use strict';
    const P = window.FFProgress, ART = window.BWArt, $ = s => document.querySelector(s), main = $('#ff-main');
    const TOTAL = 16;
    const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
    const therapist = () => document.documentElement.classList.contains('suite-therapist-on');
    const parent = () => document.body.classList.contains('speech-parent') || document.documentElement.classList.contains('suite-parent');
    const scoring = () => therapist() && !parent();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seed = Date.now() % 997;
    const pick = (list, k) => list[((k % list.length) + list.length) % list.length];

    const SKILL = {
        B: { name: 'التنفس', title: 'نفخ البالون', hint: 'نفس طويل وهادئ: البالون يكبر مع النفخ أو الصوت الطويل «ففف».' },
        T: { name: 'كلام السلحفاة', title: 'كلام السلحفاة', hint: 'قل الكلمة ببطء ونعومة. السلحفاة تمشي وأنت تتكلم.' },
        O: { name: 'البداية السهلة', title: 'الزحليقة', hint: 'عندما تصل الكرة إلى النجمة، ابدأ الكلمة بلطف.' },
        P: { name: 'كلام سلس بالصور', title: 'نتكلم عن الصورة', hint: 'قل العبارة بكلام سلس: «هذه كرة»، «كرة حمراء».' }
    };
    const ORDER = ['B', 'T', 'O', 'P'];
    // The 30-minute session; the focus game gets more turns in its weeks (2–5 turtle, 6–9 easy start, 10–13 pictures).
    // 2026-12-01 (suite model): before sessions 6, 10 and 14 the therapist gives the 0–9 fluency rating; above 3, the
    // last block's focus game comes back in this session as «نعيد» (extra turns), before the new focus.
    const CHECK_AT = [6, 10, 14], blockFocus = n => n <= 5 ? 'T' : n <= 9 ? 'O' : n <= 13 ? 'P' : null;
    function build(n, short) {
        const focus = blockFocus(n), again = CHECK_AT.includes(n) && P.ff().checks?.[n]?.value > 3 ? blockFocus(n - 1) : null, turns = s => s === again ? 10 : s === focus ? 8 : 5;
        const b = (kind, skill, trials, label) => ({ kind, skill, trials, label: label || (skill ? (skill === again ? 'نعيد · ' : '') + SKILL[skill].title : '') });
        if (short) return [b('game', 'B', 2), b('game', 'T', 4), b('game', 'P', 4), b('rate', null, 0, 'تقييم اليوم'), b('bye', null, 0, 'أحسنت')];
        return [b('game', 'B', 3), b('game', 'T', turns('T')), b('game', 'O', turns('O')), b('break', null, 0, 'استراحة لعب'), b('game', 'P', turns('P')), b('praise', null, 0, 'مديح الأهل'), b('bye', null, 0, 'أحسنت')];
    }
    const isTest = n => n === 1 || n === TOTAL;
    const nextSession = ff => { for (let n = 1; n <= TOTAL; n++) if (!ff.sessions?.[n]?.date) return n; return TOTAL; };
    const doneCount = ff => Array.from({ length: TOTAL }, (_, i) => ff.sessions?.[i + 1]?.date).filter(Boolean).length;
    function skillScores(ff, only) {
        const out = {};
        for (const [n, s] of Object.entries(ff.sessions || {})) { if (only && !only(Number(n), s)) continue; for (const b of s.blocks || []) if (b.skill && b.trials?.length) (out[b.skill] ||= []).push(...b.trials); }
        return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Math.round(v.reduce((a, x) => a + x, 0) / (v.length * 2) * 100)]));
    }

    // ---- Sounds ----
    let audio;
    function tone(freqs, length = .14, type = 'sine', gain = .07) { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); freqs.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * length * .8; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + length); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + length + .02); }); } catch {} }
    const sound = { pop: () => tone([660], .12), yes: () => tone([523, 659, 784], .16), soft: () => tone([330], .18, 'triangle', .05) };

    // ---- Home ----
    function home() {
        stopMic(); document.body.dataset.view = 'home'; const child = P.active();
        if (!child) { main.innerHTML = `<section class="ff-hero"><img src="assets/icons/icon-192.png" alt="" class="ff-logo"><h1>كلام وطلاقة</h1><p>للصغار: ألعاب الكلام الناعم</p><button class="ff-go" id="ff-pick">اختر حساب الطفل</button></section>${contact()}`; $('#ff-pick').onclick = openAccounts; return; }
        const ff = P.ff(), now = nextSession(ff), finished = doneCount(ff) >= TOTAL, today = (ff.ratings || []).find(r => r.date.slice(0, 10) === new Date().toISOString().slice(0, 10) && r.by === 'parent');
        const dots = Array.from({ length: TOTAL }, (_, i) => { const n = i + 1, s = ff.sessions?.[n]; return `<button type="button" class="ff-dot ${s?.date ? 'done' : n === now ? 'now' : ''}${isTest(n) ? ' test' : ''}" data-session="${n}" aria-label="الجلسة ${n}${isTest(n) ? ' · تقييم' : ''}${s?.date ? ' · تمت' : ''}">${ar(n)}</button>`; }).join('');
        main.innerHTML = `<section class="ff-home">
            <div class="ff-who">${avatar(child)}<div><b>${esc(child.name)}</b><span>${finished ? 'انتهى البرنامج' : `الجلسة ${ar(now)} من ${ar(TOTAL)}`}</span></div></div>
            <div class="ff-road"><span class="ff-road-turtle" style="--p:${Math.round((now - 1) / (TOTAL - 1) * 100)}%">${ART.TURTLE}</span></div>
            <div class="ff-map" role="group" aria-label="خريطة الجلسات">${dots}</div>
            ${parent() || !therapist()
                ? `<button class="ff-go" id="ff-rate-today">${today ? `تقييم اليوم: ${ar(today.value)}` : 'تقييم كلام اليوم (٠–٩)'}</button><button class="ff-go alt" id="ff-home-practice">تدريب البيت</button>`
                : `<button class="ff-go" id="ff-start">${finished ? 'عرض التقرير' : now === 1 ? 'ابدأ التقييم' : now === TOTAL ? 'ابدأ إعادة التقييم' : `ابدأ الجلسة ${ar(now)}`}</button>
                   <div class="ff-tools"><button type="button" data-act="repeat">تكرار آخر جلسة</button><button type="button" data-act="skip">الجلسة التالية</button></div>`}
            <a class="ff-older" data-family-hide href="index.html?mode=older">وضع الكبار: كلمات وجمل وقصص</a>
        </section>${contact()}`;
        $('#ff-start') && ($('#ff-start').onclick = () => finished ? report() : open(now));
        $('#ff-rate-today') && ($('#ff-rate-today').onclick = () => rateScreen(home));
        $('#ff-home-practice') && ($('#ff-home-practice').onclick = () => run(Math.max(2, Math.min(TOTAL - 1, now - 1)), true));
        main.querySelectorAll('[data-session]').forEach(b => b.onclick = () => scoring() ? open(Number(b.dataset.session)) : toast(parent() ? 'تُفتح الجلسات بالترتيب، واحدة بعد الأخرى.' : 'اختيار الجلسات للمعالج فقط.'));
        main.querySelector('[data-act=repeat]')?.addEventListener('click', () => open(Math.max(1, now - 1)));
        main.querySelector('[data-act=skip]')?.addEventListener('click', () => { if (now < TOTAL) { P.saveSession({ n: now, date: new Date().toISOString(), skipped: true, blocks: [], minutes: 0 }); home(); } });
    }
    const contact = () => `<p class="ff-contact"><a href="mailto:slp.ahmadghanem@gmail.com" dir="ltr">slp.ahmadghanem@gmail.com</a></p>`;
    const avatar = child => { const a = window.SuiteAccounts?.avatarFor?.(child); return a ? `<span class="ff-avatar">${a.outerHTML}</span>` : ''; };
    const open = n => isTest(n) ? assess(n) : CHECK_AT.includes(n) && scoring() && !P.ff().checks?.[n] ? rateScreen(value => { P.saveCheck(n, { value, date: new Date().toISOString() }); run(n, false); }, 'clinic') : run(n, false);

    // ---- Assessment (1 and 16): the therapist's 0–9 severity, then ten picture phrases scored smooth or not ----
    function assess(n) {
        if (!scoring()) { toast('التقييم للمعالج فقط. افتح القفل 013.'); return; }
        const started = Date.now();
        rateScreen(value => {
            play('P', 10, { title: n === 1 ? 'التقييم' : 'إعادة التقييم', index: 1, total: 2, quit: home }, trials => {
                P.saveSession({ n, date: new Date().toISOString(), minutes: Math.max(1, Math.round((Date.now() - started) / 6e4)), sr: value, blocks: [{ skill: 'P', trials }], test: true });
                celebrate(n === 1 ? 'انتهى التقييم' : 'انتهت إعادة التقييم', n === TOTAL ? report : home);
            });
        }, 'clinic');
    }

    // ---- The 0–9 rating (Lidcombe severity rating), with praise reminders for parents ----
    function rateScreen(then, by = parent() || !therapist() ? 'parent' : 'clinic') {
        document.body.dataset.view = 'rate';
        main.innerHTML = `<section class="ff-stage"><header class="ff-bar"><b>${by === 'clinic' ? 'شدة التأتأة في الجلسة' : 'كيف كان كلام طفلك اليوم؟'}</b></header>
            <p class="ff-scale-note">٠ = بلا تأتأة · ١ = خفيفة جداً · ٩ = شديدة جداً</p>
            <div class="ff-scale" role="group" aria-label="التقييم من ٠ إلى ٩">${Array.from({ length: 10 }, (_, v) => `<button type="button" data-v="${v}" style="--h:${150 - v * 15}">${ar(v)}</button>`).join('')}</div>
            ${by === 'parent' ? `<div class="ff-praise"><p>بعد كلام ناعم قل: <b>«كلامك كان ناعم!»</b></p><p>اطلب أحياناً بلطف: <b>«قلها مرة ثانية بنعومة»</b></p><p>مديح كثير، وتصحيح قليل.</p></div>` : ''}
            <div class="ff-nav"><button type="button" data-cancel>رجوع</button></div></section>`;
        main.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const v = Number(b.dataset.v); P.rate(v, by); sound.soft(); then(v); });
        main.querySelector('[data-cancel]').onclick = home;
    }

    // ---- A practice session ----
    function run(n, atHome) {
        const blocks = build(n, atHome), started = Date.now(), results = []; let k = 0; seed = n * 11 + Date.now() % 7;
        const finish = early => {
            stopMic(); const minutes = Math.max(1, Math.round((Date.now() - started) / 6e4));
            if (atHome || !scoring()) P.logHome({ minutes, from: n }); else P.saveSession({ n, date: new Date().toISOString(), minutes, blocks: results, early: !!early, by: parent() ? 'parents' : 'therapist' });
            celebrate(atHome || !scoring() ? 'أحسنت! انتهى التدريب' : `انتهت الجلسة ${ar(n)}`, home);
        };
        const step = () => {
            if (k >= blocks.length) { finish(false); return; }
            const b = blocks[k], done = trials => { if (b.skill && trials?.length) results.push({ skill: b.skill, trials }); k++; step(); };
            const head = { title: b.label, index: k, total: blocks.length, quit: () => finish(true) };
            if (b.kind === 'break') pause(b, head, done);
            else if (b.kind === 'praise') praise(head, done);
            else if (b.kind === 'rate') rateScreen(() => done());
            else if (b.kind === 'bye') celebrate('أحسنت!', () => done());
            else play(b.skill, b.trials, head, done);
        };
        step();
    }
    const bar = (i, total, title) => `<header class="ff-bar"><b>${esc(title)}</b><div class="ff-steps">${Array.from({ length: total }, (_, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('')}</div><button type="button" class="ff-quit" data-end>إنهاء</button></header>`;
    const scoreRow = () => `<div class="ff-score" role="group" aria-label="تقييم المحاولة"><button type="button" data-score="2" class="s2"><span>✓</span>سلس</button><button type="button" data-score="1" class="s1"><span>◐</span>بمساعدة</button><button type="button" data-score="0" class="s0"><span>✗</span>تأتأة</button></div>`;
    function pause(b, head, done) {
        let left = 180; main.innerHTML = `<section class="ff-stage">${bar(head.index, head.total, b.label)}<div class="ff-card">${ART.card('ball')}<h2>${b.label}</h2><p>لعب حر بكلام بطيء وهادئ من الكبير.</p><p class="ff-time"></p></div><div class="ff-nav"><button type="button" class="ff-go" data-next>متابعة</button></div></section>`;
        const t = main.querySelector('.ff-time'), tick = () => { t.textContent = `${ar(Math.floor(left / 60))}:${ar(String(left % 60).padStart(2, '0'))}`; if (left-- <= 0) clearInterval(timer); };
        const timer = setInterval(tick, 1000); tick();
        main.querySelector('[data-next]').onclick = () => { clearInterval(timer); done(); };
        main.querySelector('[data-end]').onclick = () => { clearInterval(timer); head.quit(); };
    }
    function praise(head, done) {
        main.innerHTML = `<section class="ff-stage">${bar(head.index, head.total, 'مديح الأهل')}<div class="ff-card"><h2>تدريب الأهل</h2>
            <div class="ff-praise"><p>العب مع الطفل ٥ دقائق بالصور.</p><p>بعد كل كلام ناعم: <b>«كلامك كان ناعم!»</b></p><p>بعد تأتأة خفيفة، أحياناً فقط: <b>«قلها مرة ثانية بنعومة»</b></p></div></div>
            <div class="ff-nav"><button type="button" class="ff-go" data-next>متابعة</button></div></section>`;
        main.querySelector('[data-next]').onclick = () => done();
        main.querySelector('[data-end]').onclick = head.quit;
    }

    // ---- Games ----
    function play(skill, count, head, done) {
        const info = SKILL[skill], scores = []; let t = 0;
        const trial = () => {
            if (t >= count) { stopMic(); done(scores); return; }
            seed++;
            main.innerHTML = `<section class="ff-stage">${bar(head.index, head.total, head.title || info.title)}<p class="ff-hint">${info.hint}</p><div class="ff-game"></div><div class="ff-after"></div><p class="ff-count">${ar(t + 1)} / ${ar(count)}</p></section>`;
            main.querySelector('[data-end]').onclick = () => { stopMic(); scores.length ? done(scores) : head.quit(); };
            const area = main.querySelector('.ff-game'), after = main.querySelector('.ff-after');
            if (scoring()) { after.innerHTML = scoreRow(); after.querySelectorAll('[data-score]').forEach(b => b.onclick = () => { scores.push(Number(b.dataset.score)); t++; trial(); }); }
            else { after.innerHTML = '<button type="button" class="ff-go" data-next>التالي</button>'; after.querySelector('[data-next]').onclick = () => { t++; trial(); }; }
            GAMES[skill](area);
        };
        trial();
    }
    const word = () => pick(ART.OBJECTS, seed * 5);
    const GAMES = {
        // Breathing: the balloon grows with a long, soft sound (microphone) or while held.
        B(area) {
            area.innerHTML = `<button type="button" class="ff-balloon" aria-label="البالون"><span>${ART.card('balloon')}</span></button><p class="ff-mic">نفس طويل… «ففففف»</p>`;
            const s = area.querySelector('.ff-balloon span'), btn = area.querySelector('.ff-balloon'); let size = 1, hold = false, cheered = false;
            const grow = v => { size = Math.min(2, Math.max(1, size * .97 + v * .08)); s.style.transform = `scale(${size.toFixed(2)})`; if (size > 1.85 && !cheered) { cheered = true; sound.yes(); } };
            btn.onpointerdown = () => { hold = true; }; btn.onpointerup = btn.onpointerleave = () => { hold = false; };
            startMic(v => grow(hold ? 1 : v)).then(ok => { if (!ok) area.querySelector('.ff-mic').textContent = 'اضغط مطولاً على البالون مع النفخ.'; });
            const iv = setInterval(() => { if (!area.isConnected) { clearInterval(iv); return; } if (hold && !mic) grow(1); }, 80);
        },
        // Turtle talk: one big picture; the turtle walks along the road while the child speaks (slowly = more steps).
        T(area) {
            const w = word();
            area.innerHTML = `<div class="ff-pic">${ART.card(w)}</div><div class="ff-track"><span class="ff-flag"></span><span class="ff-turtle" style="--x:0">${ART.TURTLE}</span></div><p class="ff-mic">قل «${ART.name(w)}» ببطء… سلحفاة</p>`;
            const tur = area.querySelector('.ff-turtle'); let x = 0;
            const move = v => { if (v > .15) { x = Math.min(100, x + v * 1.2); tur.style.setProperty('--x', x.toFixed(1)); if (x >= 100) { sound.yes(); x = 100.1; } } };
            startMic(move).then(ok => { if (!ok) { area.querySelector('.ff-mic').textContent = 'اضغط على السلحفاة وأنت تقول الكلمة ببطء.'; tur.onclick = () => move(10); } });
            area.querySelector('.ff-pic').onclick = () => sound.pop();
        },
        // Easy onset: the ball slides down by itself; when it reaches the star the child starts the word gently.
        O(area) {
            const w = word();
            area.innerHTML = `<div class="ff-pic small">${ART.card(w)}</div><div class="ff-slide">${ART.SLIDE}<span class="ff-star">${ART.card('star')}</span><span class="ff-ball">${ART.card('ball')}</span></div><p class="ff-mic">«${ART.name(w)}»: ابدأ بلطف عند النجمة</p>`;
            const ball = area.querySelector('.ff-ball'); requestAnimationFrame(() => ball.classList.add('go'));
            ball.addEventListener('animationend', () => sound.pop(), { once: true });
            area.querySelector('.ff-slide').onclick = () => { ball.classList.remove('go'); void ball.offsetWidth; ball.classList.add('go'); };
        },
        // Picture talk: one big picture and a short phrase model said by the adult.
        P(area) {
            const w = word(), phrase = pick([`هذه ${ART.name(w)}`, `أرى ${ART.name(w)}`, `${ART.name(w)} كبيرة`, `أريد ${ART.name(w)}`], seed);
            area.innerHTML = `<div class="ff-pic big">${ART.card(w)}</div><p class="ff-phrase">«${phrase}»</p>`;
            area.querySelector('.ff-pic').onclick = () => sound.pop();
        }
    };
    let mic = null;
    async function startMic(onLevel) {
        stopMic();
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audio ||= new (window.AudioContext || window.webkitAudioContext)(); await audio.resume();
            const an = audio.createAnalyser(); an.fftSize = 512; audio.createMediaStreamSource(stream).connect(an);
            const data = new Uint8Array(an.fftSize); mic = { stream, raf: 0 };
            const loop = () => { an.getByteTimeDomainData(data); let s = 0; for (const v of data) s += (v - 128) ** 2; onLevel(Math.min(1, Math.max(0, (Math.sqrt(s / data.length) / 128 - .02) * 8))); mic.raf = requestAnimationFrame(loop); };
            loop(); return true;
        } catch { mic = null; return false; }
    }
    function stopMic() { if (!mic) return; cancelAnimationFrame(mic.raf); mic.stream.getTracks().forEach(t => t.stop()); mic = null; }

    // ---- Breathing on its own (footer) ----
    function breathing() { if (!P.active()) { openAccounts(); return; } const started = Date.now(); play('B', 5, { title: 'التنفس', index: 0, total: 1, quit: home }, trials => { if (scoring() && trials.length) P.saveSession({ n: 'free-' + Date.now(), home: true, date: new Date().toISOString(), minutes: 1, blocks: [{ skill: 'B', trials }] }); else P.logHome({ minutes: Math.max(1, Math.round((Date.now() - started) / 6e4)), from: 'breathing' }); celebrate('أحسنت!', home); }); }

    // ---- Report: parents' ratings over time, session 1 vs now per game, home practice ----
    function report() {
        const ff = P.ff(), child = P.active(); if (!child) return;
        const ratings = (ff.ratings || []).slice(-30), W = 300, H = 140, x = i => 24 + i * ((W - 34) / Math.max(1, ratings.length - 1)), y = v => H - 20 - v * ((H - 34) / 9);
        const line = ratings.map((r, i) => `${x(i).toFixed(1)},${y(r.value).toFixed(1)}`).join(' ');
        const chart = ratings.length ? `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="تقييم الأهل اليومي">${[0, 3, 6, 9].map(v => `<line x1="20" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e8f0"/><text x="4" y="${y(v) + 4}">${ar(v)}</text>`).join('')}<polyline points="${line}" fill="none" stroke="#3d7a6a" stroke-width="3" stroke-linejoin="round"/>${ratings.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.value)}" r="${r.by === 'clinic' ? 5 : 3.5}" fill="${r.by === 'clinic' ? '#e9a92b' : '#3d7a6a'}"/>`).join('')}</svg>` : '<p class="ff-empty">لا يوجد تقييم بعد.</p>';
        const first = skillScores(ff, n => n === 1), last = skillScores(ff, n => n === TOTAL), now = Object.keys(last).length ? last : skillScores(ff, (n, s) => n !== 1);
        const homeMin = (ff.home || []).reduce((a, h) => a + (h.minutes || 0), 0);
        const rows = ORDER.map(s => { const b = first[s] ?? null, a = now[s] ?? null, ok = (a ?? 0) >= 80;
            return `<div class="ff-row"><div class="ff-row-head"><span>${SKILL[s].name}</span><span class="tag ${a == null ? '' : ok ? 'g' : 'r'}">${a == null ? 'لم يُقيّم' : ok ? 'فوق ٨٠٪' : 'قيد العمل'}</span></div><div class="ff-bars"><i class="b" style="width:${b ?? 0}%"></i><i class="a" style="width:${a ?? 0}%"></i></div><small>الجلسة ١: <b>${b == null ? '—' : ar(b) + '٪'}</b> · ${Object.keys(last).length ? 'الجلسة ١٦' : 'الآن'}: <b>${a == null ? '—' : ar(a) + '٪'}</b></small></div>`; }).join('');
        const d = document.createElement('dialog'); d.className = 'ff-report'; d.dir = 'rtl';
        d.innerHTML = `<header><h2>${esc(child.name)}</h2><button type="button" data-close aria-label="إغلاق">×</button></header>
            <p class="ff-sum">الجلسات: <b>${ar(doneCount(ff))} من ${ar(TOTAL)}</b> · تدريب البيت: <b>${ar(homeMin)} د</b></p>
            <h3>تقييم الأهل (٠–٩)</h3><div class="ff-chart">${chart}</div><p class="ff-key"><span class="p">الأهل</span><span class="c">الجلسة</span></p>
            <h3>الألعاب (نسبة الكلام السلس)</h3>${rows}<p class="ff-rule">الهدف: ٨٠٪ وتقييم الأهل ١ أو أقل لمدة أسبوع.</p><button type="button" class="ff-go" data-plan>خطة التدخل</button>`;
        d.querySelector('[data-close]').onclick = () => d.close(); d.querySelector('[data-plan]').onclick = () => { d.close(); window.InterventionPlan?.open(); };
        // 2026-12-01: goals achieved, day-by-day chart and day log with who ran each session (report-extras.js).
        if (window.ReportExtras) { const sessions = Object.values(ff.sessions || {}).filter(x => x?.date && !x.skipped).map(x => ({ date: x.date, source: 'session', kind: 'assessment', by: x.by, records: (x.blocks || []).flatMap(b => (b.trials || []).map((t, i) => ({ key: b.skill + i, domain: 'skills', correct: Number(t) || 0, total: 2 }))) }));
            const box = document.createElement('div'); box.className = 'rx-wrap'; box.append(...window.ReportExtras.sections({ sessions, names: { session: 'جلسة' }, unit: ['محاولة', 'محاولات'], goals: scoring() ? window.InterventionGoals : null, progress: scoring() ? window.InterventionGoals?.APP?.progress?.() : null, domains: { skills: { label: 'الكلام السلس', color: '#0ea5e9' } } }));
            d.querySelector('.ff-rule').before(box); }
        d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
    }
    function celebrate(text, then) { main.innerHTML = `<section class="ff-stage"><div class="ff-card ff-bye">${ART.TURTLE}<h2>${esc(text)}</h2></div><div class="ff-nav"><button type="button" class="ff-go" data-next>متابعة</button></div></section>`; sound.yes(); main.querySelector('[data-next]').onclick = then; }
    function toast(text) { const t = $('#ff-toast'); t.textContent = text; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2600); }

    // ---- Child accounts ----
    const dialog = $('#ff-child-dialog'), nameInput = $('#ff-child-name');
    async function openAccounts() {
        if (dialog.open) return;
        if ((P.active() || P.children().length) && window.ChildAccountGate && !await window.ChildAccountGate.request()) return;
        nameInput.value = ''; dialog.querySelector('[data-close]').hidden = !P.active();
        const host = $('#ff-saved-children'), draw = () => window.SuiteAccounts.render(host, P.children(), child => { const b = document.createElement('button'); b.type = 'button'; b.textContent = child.name; b.onclick = () => enter(child.name); return window.SuiteAccounts.row(child, b, []); });
        draw(); dialog.showModal();
    }
    function enter(name) { if (!String(name).trim() || !P.signIn(name)) return; dialog.close(); header(); home(); }
    dialog.querySelector('form').onsubmit = e => { e.preventDefault(); enter(nameInput.value); };
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    function header() { const c = P.active(); $('#ff-head-child').innerHTML = c ? `${avatar(c)}<span>${esc(c.name)}</span>` : ''; }
    $('#ff-accounts').onclick = openAccounts; $('#ff-report').onclick = report; $('#ff-home').onclick = home;
    $('#ff-breath').onclick = breathing; $('#ff-rate').onclick = () => P.active() ? rateScreen(home) : openAccounts();
    window.addEventListener('voc-therapist-change', () => { if (document.body.dataset.view === 'home') home(); });
    window.addEventListener('ff-storage-error', () => toast('تعذّر الحفظ على الجهاز. تحقق من مساحة التخزين.'));
    const start = () => { header(); home(); if (!P.active() && !parent() && !document.querySelector('.speech-entry')) openAccounts(); };
    if (window.SuiteAccounts) start(); else addEventListener('DOMContentLoaded', start, { once: true });
})();
