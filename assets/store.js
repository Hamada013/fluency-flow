/* People, their level and everything they practise, saved in this browser under fluency-children-v1 (the shape that
 * assets/accounts.js and assets/speech-sync.js read). This app owns only child.ff:
 *   sessions, home, ratings, checks, older   what the app before 2027 saved; only read, never changed
 *   intervention                             one plan for both languages (fluency belongs to the person, not the language)
 *   app   { v, at, level, borrow, note, sent, seen, kids: {…}, school: {…}, adult: {…} }   everything since 2027
 * Who is using it is decided by the link that opened the device, never by a lock (assets/suite-child.js):
 *   mine      the owner       pro   a specialist       parents   the family
 * Between devices: the therapist's choices (level, borrowed activities, tools, plan) carry a time, the newest one counts.
 *   - the family's phone reads them from the clinic's own page of the child: children/{id}.fluency, written by the owner only;
 *   - what was practised on other devices is read from children/{id}/records and only added for reading (Store.all).
 * Messages are the ones of the parents' board: { id, at, mood, text } under family-notes-v1, sent as records/family_{device}.
 * A specialist's messages with a family stay between them: nothing here sends them to the owner. */
((root) => {
    'use strict';
    const KEY = 'fluency-children-v1', APP = 'fluency', LEVELS = ['kids', 'school', 'adult'], PARTS = {}, NOTES = 'family-notes-v1', HEARTS = 'family-hearts-v1';
    const json = (key, or) => { try { return JSON.parse(localStorage.getItem(key)) ?? or; } catch { return or; } }, put = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch { return false; } }, copy = v => v == null ? v : JSON.parse(JSON.stringify(v)), now = () => new Date().toISOString();
    const normalize = name => String(name || '').normalize('NFKC').replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim().toLocaleLowerCase();
    const read = () => { const d = json(KEY, null); return d?.schema === 1 && Array.isArray(d.children) ? d : { schema: 1, active: null, children: [], deletedChildren: {} }; };
    const children = () => { const d = read(); return d.children.filter(c => !d.deletedChildren?.[c.id]); }, active = () => { const id = read().active; return children().find(c => c.id === id) || null; };
    const role = () => root.SuiteChild?.family ? 'parents' : root.SuiteChild?.pro ? 'pro' : 'mine', looking = () => { try { return !!sessionStorage.getItem('suite-family-view'); } catch { return false; } };

    // ---- The open account, kept in memory and written after every change ----
    const owner = active()?.id || null, ff = copy(active()?.ff) || {}, app = ff.app ||= { v: 1 };
    app.borrow ||= {};
    let soon = 0;
    function save() {
        if (!owner) return false; // nobody is open: one can look around, nothing is kept
        const d = read(), child = d.children.find(c => c.id === owner); if (!child) return false;
        for (const k of LEVELS) { const t = app[k]?.talks; if (t?.length > 4000) t.splice(0, t.length - 4000); } // the clinic takes up to a million letters a child
        child.ff = ff; clearTimeout(soon); soon = setTimeout(() => root.SpeechSync?.run?.(), 6000); return put(KEY, d); // the clinic gets it a few seconds after the last change
    }
    /** One level's own saved state. Missing fields are filled from `empty`; the same object stays for the whole visit. */
    function part(k, empty) { PARTS[k] = empty; const s = app[k] ||= {}; for (const f in empty) if (!(f in s)) s[f] = copy(empty[f]); return s; }
    const seen = { has: id => !!app.seen?.[id], add: id => { (app.seen ||= {})[id] = 1; save(); } };

    // ---- Level: the therapist's choice. Until there is one, the age on the clinic board gives a first guess ----
    const about = () => { const c = active(); return c ? { ...root.SuiteChild?.of?.(c.name), ...(role() === 'parents' ? root.SuiteChild?.active?.() : {}) } : {}; };
    const level = () => { if (LEVELS.includes(app.level)) return app.level; const a = about(); return a.group === 'teen' || a.group === 'adult' ? 'adult' : a.age >= 7 ? 'school' : 'kids'; };
    /** Every choice of the therapist goes through here: it gets a time, and goes to the family's phone. */
    function tune(change) { change(app, ff); app.at = now(); save(); send(); }

    // ---- Joining what several devices saved ----
    const LISTS = ['talks', 'tried', 'tries', 'judge', 'beliefs'], MAPS = ['rate', 'sev', 'ease', 'clinic', 'mood'], SUMS = ['brave', 'said', 'left', 'praised'], keyOf = x => x.t ? 't' + x.t : JSON.stringify(x);
    function join(into, from) { // into is changed; its own values win
        for (const k of LEVELS) {
            const b = from?.[k]; if (!b) continue; const a = into[k] ||= {};
            for (const f of LISTS) if (b[f]?.length) { const have = new Set((a[f] ||= []).map(keyOf)); for (const x of b[f]) if (!have.has(keyOf(x))) a[f].push(x); }
            for (const f of MAPS) if (b[f]) a[f] = Object.assign(a[f] ||= {}, { ...b[f], ...a[f] });
            for (const f of SUMS) for (const [d, n] of Object.entries(b[f] || {})) (a[f] ||= {})[d] = Math.max(a[f][d] || 0, n);
            for (const [d, x] of Object.entries(b.days || {})) { const y = (a.days ||= {})[d] ||= {}; for (const f of ['film', 'home', 'game']) y[f] ||= x[f]; if (x.all) y.all = [...new Set([...(y.all || []), ...x.all])]; for (const f in y) if (y[f] === undefined) delete y[f]; }
            for (const f of ['friends', 'stamps']) if (b[f] > (a[f] || 0)) a[f] = b[f];
        }
        return into;
    }
    const CHOICES = { kids: ['plan', 'level'], school: ['tools', 'level'], adult: ['tools', 'tech'] };
    const choices = () => ({ at: app.at || '', level: level(), borrow: app.borrow, ...Object.fromEntries(LEVELS.map(k => [k, Object.fromEntries(CHOICES[k].filter(f => app[k] && f in app[k]).map(f => [f, app[k][f]]))])) });
    function adopt(c) { // choices made on another device, when they are newer
        if (!c?.at || c.at <= (app.at || '')) return false;
        if (LEVELS.includes(c.level)) app.level = c.level; app.borrow = copy(c.borrow) || {}; for (const k of LEVELS) for (const f of CHOICES[k]) if (c[k] && f in c[k]) (app[k] ||= {})[f] = copy(c[k][f]); app.at = c.at; return true;
    }
    let home = []; const all = () => { const out = copy(app); for (const x of home) join(out, x); return out; };

    // ---- The clinic ----
    let page = null, notes = json('fluency-inbox-v1', {})[owner] || [], others = false; const clinicId = () => role() === 'parents' ? json('speech-entry-v1', null)?.child?.id : json('speech-sync-map-v1', {})[APP]?.[owner], changed = () => root.Store.onchange?.();
    async function connect() { const S = root.SpeechSync, id = clinicId(); if (!S?.state?.() || !id || !owner) return null; const { store, a, db } = await S.load(); return a.currentUser ? { store, db, id, user: a.currentUser } : null; }
    /** Called with the clinic's list, at the start and every minute (speech-sync.js gives it to SpeechEntry.refresh). */
    function clinic(list) { const mine = list?.find(c => c.id === clinicId()); if (!mine) return; page = mine; if (adopt(mine.fluency)) { save(); changed(); } else if (role() === 'mine' && ((app.at || '') > (mine.fluency?.at || '') || (app.sent?.at || '') > (mine.fluency?.note?.at || ''))) send(); }
    /** The owner's choices and message, for the family's phone. A specialist has no such page yet; their own devices use the records. */
    async function send() { if (role() !== 'mine') return; try { const c = await connect(); if (!c || c.user.isAnonymous) return; const value = copy({ ...choices(), ...(app.sent ? { note: app.sent } : page?.fluency?.note ? { note: page.fluency.note } : {}) }); await c.store.setDoc(c.store.doc(c.db, 'children', c.id), { fluency: value }, { mergeFields: ['fluency'] }); if (page) page.fluency = value; } catch { /* no connection: sent with the next look at the clinic */ } }
    /** What other devices saved: the family's practice for the graphs, and the therapist's own work from another device. */
    async function pull() {
        if (role() === 'parents') return; let c; try { c = await connect(); if (!c) return;
            const docs = (await c.store.getDocs(c.store.collection(c.db, 'children', c.id, 'records'))).docs.map(d => d.data()), parsed = d => { try { return JSON.parse(d.data); } catch { return null; } }, before = JSON.stringify([home, notes, app.at]), list = [];
            others = docs.some(d => d.app === 'family');
            notes = docs.filter(d => d.app === 'family').flatMap(d => parsed(d)?.notes || []).filter(n => n?.at); const box = json('fluency-inbox-v1', {}); box[owner] = notes.slice(-60); put('fluency-inbox-v1', box);
            for (const d of docs.filter(d => d.app === APP)) { const x = parsed(d)?.ff; if (!x?.app) continue; if (d.role === 'parents') { list.push(x.app); continue; }
                join(app, x.app); if ((x.app.at || '') > (app.at || '')) { adopt({ ...x.app }); if (x.intervention) ff.intervention = x.intervention; if (x.app.note != null) app.note = x.app.note; } if ((x.app.sent?.at || '') > (app.sent?.at || '')) app.sent = x.app.sent; }
            for (const k in PARTS) part(k, PARTS[k]); home = list; if (JSON.stringify([home, notes, app.at]) !== before) { save(); changed(); }
        } catch { /* no connection: what is on this device is shown */ }
    }

    // ---- Messages ----
    const mine = () => role() === 'parents' ? json(NOTES, {})[clinicId()] || [] : notes, readAt = () => role() === 'pro' ? app.read || '' : page?.family?.read || app.read || '';
    async function post() { // the family's messages, in the same record as their board's: what the board keeps there stays
        if (looking()) return; try { const c = await connect(), id = clinicId(); if (!c || !c.user.isAnonymous) return; const list = json(NOTES, {})[id] || []; if (!list.some(n => !n.sent)) return;
            await c.store.setDoc(c.store.doc(c.db, 'children', id, 'records', `family_${c.user.uid}`), { app: 'family', device: c.user.uid, label: 'لوحة الأهل', role: 'parents', updated: now(), data: JSON.stringify({ v: 1, name: active()?.name || '', opened: now(), notes: list.slice(-60).map(({ id, at, mood, text }) => ({ id, at, mood, text })), hearts: json(HEARTS, {})[id] || {} }) });
            const box = json(NOTES, {}); (box[id] || []).forEach(n => { if (list.some(x => x.id === n.id)) n.sent = true; }); put(NOTES, box); changed();
        } catch { /* no connection: sent on the next visit, from here or from the board */ }
    }
    function write(mood, text) { const id = clinicId(); if (!id || looking()) return false; const box = json(NOTES, {}); (box[id] ||= []).push({ id: Date.now().toString(36), at: now(), mood, text }); box[id] = box[id].slice(-60); const ok = put(NOTES, box); post(); return ok; }
    async function markRead() { const last = mine().map(n => n.at).sort().at(-1); if (!last) return; app.read = last; save(); if (role() !== 'mine') return; if (page) page.family = { ...page.family, read: last }; try { const c = await connect(); if (c && !c.user.isAnonymous) await c.store.setDoc(c.store.doc(c.db, 'children', c.id), { family: { read: last } }, { mergeFields: ['family.read'] }); } catch { /* kept on this device */ } }
    function sendHome(text) { text = String(text).trim().slice(0, 2500); if (!text) return; app.sent = { at: now(), text }; save(); root.SuiteChild?.sentHome?.(APP, owner, text); send(); root.SpeechSync?.run?.(); }
    /** The newest message from the therapist, sent from this app or from the clinic board. */
    const fromTherapist = () => role() === 'parents' ? [page?.fluency?.note, page?.family?.note].filter(n => n?.text).sort((a, b) => String(b.at).localeCompare(String(a.at)))[0] || null : app.sent || null;

    // ---- The suite's view of this store (sync, start screen, accounts) ----
    function signIn(name) {
        name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 60); if (!name) return null; const d = read(); let child = d.children.find(c => !d.deletedChildren?.[c.id] && normalize(c.name) === normalize(name));
        if (!child) { child = { id: crypto.randomUUID?.() || `c${Date.now()}${Math.random().toString(36).slice(2, 8)}`, name, role: 'child', created: now(), ff: {} }; d.children.push(child); }
        d.active = child.id; return put(KEY, d) ? child : null;
    }
    const select = id => { const d = read(); if (!d.children.some(c => c.id === id)) return false; d.active = id; return put(KEY, d); };
    root.FFProgress = { STORAGE: KEY, children, active, select, signIn, intervention: () => copy(active()?.ff?.intervention || null), saveIntervention: plan => { ff.intervention = copy(plan); return save(); } };
    root.SoundProgress = root.FFProgress; // the name under which the shared accounts.js (the same copy in every app) finds the open account
    root.Store = { role, ff, app, save, part, seen, level, tune, all, about, active, children, select, notes: mine, readAt, write, markRead, sendHome, fromTherapist, family: () => others || !!page?.until, looking, pull, post, join, onchange: null };
    addEventListener('storage', e => { if (e.key === KEY && e.newValue) try { if (JSON.parse(e.newValue).active !== owner) location.reload(); } catch { /* not ours */ } });
    document.addEventListener('DOMContentLoaded', () => {
        const E = root.SpeechEntry, old = E?.refresh; if (E) E.refresh = list => { old?.(list); clinic(list); pull(); post(); };
        const P = root.SpeechSync; if (root.SuiteChild?.pro) { setTimeout(pull, 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden) pull(); }); } if (P?.sync?.children?.length) clinic(P.sync.children);
    });
})(globalThis);
