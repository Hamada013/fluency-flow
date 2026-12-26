/* Links the teens' and adults' version to the clinic (2026-12-26). The person who practises here is the one the start
 * screen opened (assets/kids/speech-entry.js; the account is kept by assets/kids/progress.js). A summary of what they
 * practise is saved in that account as ff.older, so the clinic sync (assets/kids/speech-sync.js) sends it like in every
 * other app: { days: [{ day, at, n, rated, easy, by }], goals: { id: { percent, done, target, last, achieved, history } },
 * self: [{ at, value }] (1 very easy … 5 very hard), program: { done, total } }. */
import { GOALS, buildRecord, goalProgress } from './goals.js';
import { PROGRAM, dayFinishedAt } from './program.js';
import { dayKey } from './progress.js';

const STORE = 'fluency-flow-progress-v1', ACHIEVED = 80, P = window.FFProgress;
const plain = name => String(name || '').normalize('NFKC').replace(/\s+/g, ' ').trim().toLocaleLowerCase();
const read = () => { try { const data = JSON.parse(localStorage.getItem(STORE)); return data?.schema === 1 && Array.isArray(data.people) && data.entries ? data : null; } catch { return null; } };
const iso = time => new Date(time).toISOString();

// Before the app draws: open the same person here.
function follow() {
  const child = P?.active(); if (!child) return;
  const data = read() || { schema: 1, active: null, people: [], entries: {} };
  let person = data.people.find(item => plain(item.name) === plain(child.name));
  if (person && data.active === person.id) return;
  if (!person) { person = { id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, name: child.name, createdAt: Date.now() }; data.people.push(person); data.entries[person.id] = []; }
  data.active = person.id;
  try { localStorage.setItem(STORE, JSON.stringify(data)); } catch { /* private browsing */ }
}
export function summary(entries, extra, before = null, role = 'parents') {
  const finishes = PROGRAM.map((_, day) => dayFinishedAt(extra.program, day)).filter(Boolean), record = buildRecord(entries, extra, finishes);
  const known = new Map((before?.days || []).map(day => [day.day, day.by])), days = new Map();
  const touch = (at, more) => { const day = dayKey(at), d = days.get(day) || { day, at: iso(at), n: 0, rated: 0, easy: 0, by: known.get(day) || role }; if (more) more(d); days.set(day, d); };
  for (const entry of entries) touch(entry.at, d => { d.n++; if ([1, 2, 3].includes(entry.rating)) { d.rated++; if (entry.rating === 1) d.easy++; } });
  for (const at of [...record.tried, ...record.selfRatings, ...record.kindWords]) touch(at);
  const list = [...days.values()].sort((a, b) => a.day.localeCompare(b.day)), goals = {};
  for (const goal of GOALS) {
    const now = goalProgress(goal, record); if (!now.done && !now.manual) continue;
    const history = [];
    for (const d of list) { const at = new Date(d.day + 'T23:59:59').getTime(), then = goalProgress(goal, record, at).percent; if (then && then !== history.at(-1)?.percent) history.push({ date: d.at, percent: then }); }
    goals[goal.id] = { percent: now.percent, done: now.done, target: now.target, last: history.at(-1)?.date || list.at(-1)?.at || null, achieved: now.percent >= ACHIEVED ? history.find(point => point.percent >= ACHIEVED)?.date || null : null, history: history.slice(-40) };
  }
  return { v: 1, days: list.slice(-400), goals, self: (extra.selfRatings || []).slice(-200), program: { done: finishes.length, total: PROGRAM.length } };
}
let last = '';
function copy() {
  const raw = localStorage.getItem(STORE); if (!raw || raw === last || !P) return; last = raw;
  const data = read(); if (!data) return;
  for (const child of P.children()) {
    const person = data.people.find(item => plain(item.name) === plain(child.name)); if (!person) continue;
    const entries = data.entries[person.id] || [], extra = data.extra?.[person.id] || {}; if (!entries.length && !Object.keys(extra).length) continue;
    const next = summary(entries, extra, child.ff?.older, window.SuiteChild?.family ? 'parents' : 'therapist');
    if (JSON.stringify(next) !== JSON.stringify(child.ff?.older)) P.saveOlder(child.id, next);
  }
}
if (P) {
  follow(); copy();
  setInterval(copy, 10000);
  addEventListener('pagehide', copy);
  document.addEventListener('visibilitychange', copy, true); // before the sync sends (its own listener comes later in the page)
}
