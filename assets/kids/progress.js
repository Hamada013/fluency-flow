/* Device-local child accounts for «كلام وطلاقة · صغار». The shared store keeps every child; this app owns only child.ff:
 * { sessions: { "<n>": { n, date, minutes, blocks: [{ skill, game, trials: [0|1|2] }], probes?: { itemId: 0|1|2 } } },
 *   home: [{ date, minutes, from }], intervention }  Session 1 and the last session are the assessments (probes). */
((root) => {
    'use strict';
    const STORAGE = 'fluency-children-v1';
    const clone = v => v == null ? v : JSON.parse(JSON.stringify(v));
    const norm = v => String(v || '').normalize('NFKC').trim().replace(/\s+/g, ' ').slice(0, 60);
    let storage; try { storage = root.localStorage; } catch {}
    const empty = () => ({ schema: 1, active: null, children: [] });
    const read = () => { try { const d = JSON.parse(storage.getItem(STORAGE)); return d?.schema === 1 && Array.isArray(d.children) ? d : empty(); } catch { return empty(); } };
    let owner = read().active;
    function write(change) {
        const data = read(); change(data);
        try { storage.setItem(STORAGE, JSON.stringify(data)); return true; } catch { root.dispatchEvent?.(new Event('ff-storage-error')); return false; }
    }
    const find = (data, id) => data.deletedChildren?.[id] ? null : data.children.find(c => c.id === id) || null;
    const active = () => clone(find(read(), owner));
    const uid = () => root.crypto?.randomUUID?.() || `child-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    function signIn(name) {
        name = norm(name); if (!name) return null;
        write(data => {
            let child = data.children.find(c => norm(c.name).toLowerCase() === name.toLowerCase());
            if (!child) { child = { id: uid(), name, role: 'child', created: new Date().toISOString() }; data.children.push(child); }
            child.ff ||= { sessions: {}, home: [], ratings: [] }; owner = child.id; data.active = child.id;
        });
        return active();
    }
    const mine = fn => owner ? write(data => { const c = find(data, owner); if (c) { c.ff ||= { sessions: {}, home: [], ratings: [] }; fn(c.ff); } }) : false;
    const api = {
        STORAGE, active, signIn,
        children: () => { const d = read(); return clone(d.children.filter(c => !d.deletedChildren?.[c.id])); },
        ff: () => clone(active()?.ff || { sessions: {}, home: [], ratings: [] }),
        saveSession: session => mine(ff => { ff.sessions ||= {}; ff.sessions[session.n] = clone(session); }),
        clearSession: n => mine(ff => { delete ff.sessions?.[n]; }),
        rate: (value, by) => mine(ff => { (ff.ratings ||= []).push({ value, by, date: new Date().toISOString() }); }),
        // 2026-12-01: the therapist's fluency check before sessions 6, 10 and 14 ({ value 0–9, date }).
        saveCheck: (n, check) => mine(ff => { (ff.checks ||= {})[n] = clone(check); }),
        logHome: entry => mine(ff => { (ff.home ||= []).push({ ...entry, date: new Date().toISOString() }); }),
        // The teens' and adults' version keeps its summary here (assets/older-link.js).
        saveOlder: (id, older) => write(data => { const c = find(data, id); if (c) { c.ff ||= { sessions: {}, home: [], ratings: [] }; c.ff.older = clone(older); } }),
        intervention: () => clone(active()?.ff?.intervention || null),
        saveIntervention: plan => mine(ff => { ff.intervention = clone(plan); }),
        reportChild: () => active()
    };
    root.FFProgress = api;
    root.addEventListener?.('storage', e => { if (e.key === STORAGE && e.newValue) { try { if (JSON.parse(e.newValue).active !== owner) location.reload(); } catch {} } });
})(globalThis);
