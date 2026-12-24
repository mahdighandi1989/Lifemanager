// ml2 step S6 (docs/decisions/2026-12-23-ml2-design.md §6 «Real-model arm», §7.4 (1), §9 row S6): the PER-FIELD SCORER of extractor
// outputs against the eval labels (tests/ml2_eval/cases). Plain node, no browser, no network. Not a gate by itself (no «test» prefix):
// tests/test_ml2_score.js self-tests it; tests/ml2_real_arm.js runs it on recorded model outputs.
//
// Input: a directory of <case id>.json files, or a JSONL file (one line per case). Each record is either the extractor output itself
// (an object with `v` and `msg_id`) or a recording {id, out?, raw?, ok?, error?} (tests/ml2_real_arm.js writes these). A record with only
// `raw` is parsed as the page would (a fenced or prefixed JSON object). An output that is not JSON or does not validate against the schema
// (types, required fields, enums, no extra keys, the contract version, msg_id) is MALFORMED: the page books nothing for it (design §6),
// so its labels all count as misses. Files whose name starts with «_» (run manifests) are ignored.
//
// Per field (parts is split into parts.data / parts.unknown / parts.conditions / parts.whole) it reports:
//   label / out      item counts (an object field is one item when non-empty — the eval runner's own emptiness rule)
//   p / r            precision and recall at the ANCHOR level («found the right thing»): an output item is matched one-to-one to a label
//                    item that names the same referenced id (plan_id, deadline_id, fc_id, guess_id, question_id, step_id, sheet, a retract
//                    target id, a defer msg_id) or, without one, whose main span overlaps it after the verifier's norm() (one contains the
//                    other); an object field matches on its value (register / role / taste value, cause kind, age years, stuck)
//   exact            the share of scored cases in which the WHOLE field equals the label (spans after norm(), numbers by value, ids and
//                    enums equal); exact_active = the same over the cases where the label or the output is non-empty; item_exact = the
//                    share of matched items filled exactly
//   drop_rate        output items the verifier dropped (APP.EV49.fromExtract runs every APP.V50 check) / output items;
//                    dropped_correct = exactly right items it dropped anyway (a false alarm of the verifier)
//   wrong            output items that equal no label item (a spurious item, or a matched one filled wrongly), split by their fate in
//                    EV49.fromExtract: caught_verifier (dropped), caught_ask (a closed question names the field / item), held (not booked:
//                    uncertain or waiting for «which problem»), let_through (booked as an event — «verified-and-wrong»)
//                    (a wrong uncertain[] item always counts as let_through: it takes effect — a hold or a closed question)
//   missed           label items no output item matches
// and, for each IRREVERSIBLE field (EV49.IRREVERSIBLE: retract, plan_done, deadline_done, fcast_verdict, goal_update, answers), the share of
// its wrong items the verifier or the ask queue would catch versus let through (= HARMFUL: an irreversible effect applied wrongly).
//
// Usage: node tests/ml2_score.js <dir|file.jsonl> [--json <file>|-] [--ids <file with one case id per line>] [--exclude <ids file>] [--quiet]
//        [--strict-spans]   (ml2-b1: spans compared character-exact after norm(), the S6 rule; default = span equivalence, see spanEq)
// Output: a short table on stdout, and the full JSON (stdout with «--json -»). Nothing here sets a gate number: the per-field numbers ARE
// the measurement the family switch gates are read from (§7.4 (1)); no conventional threshold is applied.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const EV = require(path.join(SRC, 'a49_events.js'));
const V = require(path.join(SRC, 'a50_verify.js'));
const E = require('./test_ml2_eval_schema.js');   // one expansion, one emptiness rule, one case loader, one schema validator

function isoOf(d) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
let G0 = null;
function calendar() {   // a43 in a sandbox: the page's own calendar (whenCheck needs it)
  if (G0) return G0;
  const today = isoOf(new Date());
  const A = { S: {}, h: () => '', fa: x => String(x), today: () => today };
  const ctx = { APP: A, window: {}, console }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), ctx, { filename: 'a43_age.js' });
  return (G0 = A.AGE);
}

/* ---------- the scored slots ---------- */
const PART_SLOTS = ['parts.data', 'parts.unknown', 'parts.conditions', 'parts.whole'];
const SLOTS = E.FIELDS.flatMap(f => f === 'parts' ? PART_SLOTS : [f]);
const IRREVERSIBLE = EV.IRREVERSIBLE.slice();
function itemsOf(slot, out) {
  if (!out) return [];
  if (slot === 'parts.data') return ((out.parts || {}).data || []).slice();
  /* ml2.x6: a part is {span, problem_ref}; a bare x5 span is read as {span, problem_ref: the message's} */
  const pt = x => typeof x === 'string' ? { span: x, problem_ref: out.problem_ref } : x;
  if (slot === 'parts.unknown') return ((out.parts || {}).unknown || []).map(pt);
  if (slot === 'parts.conditions') return ((out.parts || {}).conditions || []).map(pt);
  if (slot === 'parts.whole') { const w = (out.parts || {}).whole; return w && (typeof w === 'string' ? w : w.span) ? [pt(w)] : []; }
  const v = out[slot];
  if (Array.isArray(v)) return v.slice();
  if (v === undefined || v === null) return [];
  return E.nonEmpty(slot, v) ? [v] : [];
}
/* where EV49.fromExtract reports an item of a slot: field name and index (the parts list is unknown…, conditions…, whole) */
function fateKey(slot, out, i) {
  const P = out.parts || {};
  if (slot === 'parts.unknown') return ['parts', i];
  if (slot === 'parts.conditions') return ['parts', (P.unknown || []).length + i];
  if (slot === 'parts.whole') return ['parts', (P.unknown || []).length + (P.conditions || []).length];
  if (Array.isArray(out[slot]) || slot === 'parts.data') return [slot, i];
  return [slot, ''];
}

/* ---------- item comparison ---------- */
/* SPAN EQUIVALENCE (ml2-b1 item 4, WORKLOG 213 decision 2): two spans are the same span when, after the verifier's norm(), they differ only
   at their two ends by punctuation and by boundary particles — the closed class of conjunctions / object and focus particles that start or
   end a clause without changing what it says («که», «را/رو», «هم», «و», «پس», «ولی/اما», «یعنی», «خب»). A content word, a number, a negation
   («نه») or a frame («مسئله اینه:») is never stripped, so the meaning span must be the same. The score's bar is unchanged otherwise; the
   old character-exact comparison stays available (opts.spans = 'strict', --strict-spans) so both numbers are reported side by side. */
const BOUNDARY = ['که', 'را', 'رو', 'هم', 'و', 'پس', 'ولی', 'اما', 'یعنی', 'خب'].map(w => V.norm(w));
const EDGE = /^[\s.!?\u061F\u060C,;\u061B:\u2026«»"'()\[\]\-\u2014\u2013]+|[\s.!?\u061F\u060C,;\u061B:\u2026«»"'()\[\]\-\u2014\u2013]+$/g;
function spanCore(x) {
  let t = V.norm(String(x == null ? '' : x)).replace(EDGE, ''), w = t.split(' ').filter(Boolean), moved = true;
  while (moved && w.length) { moved = false;
    if (w.length > 1 && BOUNDARY.indexOf(w[0].replace(EDGE, '')) >= 0) { w.shift(); moved = true; }
    if (w.length > 1 && BOUNDARY.indexOf(w[w.length - 1].replace(EDGE, '')) >= 0) { w.pop(); moved = true; }
    t = w.join(' ').replace(EDGE, ''); w = t.split(' ').filter(Boolean); }
  return w.join(' ');
}
const spanEq = (a, b) => a === b || V.norm(a) === V.norm(b) || (!!spanCore(a) && spanCore(a) === spanCore(b));
let SPAN_MODE = 'equiv';
const isSpanKey = k => typeof k === 'string' && /(^|_)span$/.test(k);
const isNumStr = s => typeof s === 'string' && s.trim() !== '' && isFinite(Number(s));
function same(a, b, key) {
  if (typeof a === 'string' && typeof b === 'string' && SPAN_MODE === 'equiv' && isSpanKey(key) && spanEq(a, b)) return true;
  if (typeof a === 'string' && typeof b === 'string') return a === b || V.norm(a) === V.norm(b) || (isNumStr(a) && isNumStr(b) && V.numEq(Number(a), Number(b)));
  if (typeof a === 'number' && typeof b === 'number') return V.numEq(a, b);
  if ((typeof a === 'number' && isNumStr(b)) || (typeof b === 'number' && isNumStr(a))) return V.numEq(Number(a), Number(b));
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i], key));
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const ks = new Set(Object.keys(a).concat(Object.keys(b)));
    for (const k of ks) if (!same(a[k], b[k], k)) return false;
    return true;
  }
  return a === b;
}
const REF_KEYS = ['plan_id', 'deadline_id', 'fc_id', 'guess_id', 'question_id', 'step_id', 'sheet'];
const VALUE_KEY = { register: 'value', role: 'value', taste: 'value', cause: 'kind', age: 'years', stuck: 'value' };
function mainSpan(x) {
  if (typeof x === 'string') return x;
  if (!x || typeof x !== 'object') return '';
  return x.span || x.statement_span || x.ask_span || x.p_span || '';
}
const overlap = (a, b) => { a = V.norm(a || ''); b = V.norm(b || ''); return !!a && !!b && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0); };
function anchorEq(slot, a, b) {
  if (slot === 'problem_ref') return a === b;
  if (VALUE_KEY[slot]) return same(a[VALUE_KEY[slot]], b[VALUE_KEY[slot]]);
  if (slot === 'retract') return a.mode === b.mode && (a.target || {}).id === (b.target || {}).id && ((a.target || {}).id ? true : overlap(a.span, b.span));
  if (slot === 'defer') return a.msg_id === b.msg_id && overlap(a.ask_span, b.ask_span);
  if (slot === 'uncertain') return a.field === b.field;
  if (a && typeof a === 'object') for (const k of REF_KEYS) if (k in a || k in b) { if (String(a[k]) !== String(b[k])) return false; if (k !== 'step_id' || a[k]) return true; }
  const sa = mainSpan(a), sb = mainSpan(b);
  if (!sa && !sb) return true;   // an object field without a span on either side (goal text only, …): non-empty on both sides is the anchor
  return overlap(sa, sb);
}
/* one-to-one matching: exact pairs first, then anchor pairs, both greedy in order */
const SPAN_SLOTS = ['parts.unknown', 'parts.conditions', 'parts.whole'];   // their items are spans ({span, problem_ref} since ml2.x6)
function match(slot, L, O) {
  const usedL = new Set(), pairs = [], key = SPAN_SLOTS.indexOf(slot) >= 0 ? 'span' : '';
  O.forEach((o, j) => { const i = L.findIndex((l, k) => !usedL.has(k) && same(l, o, key)); if (i >= 0) { usedL.add(i); pairs.push({ i, j, exact: true }); } });
  const usedO = new Set(pairs.map(p => p.j));
  O.forEach((o, j) => { if (usedO.has(j)) return; const i = L.findIndex((l, k) => !usedL.has(k) && anchorEq(slot, l, o)); if (i >= 0) { usedL.add(i); usedO.add(j); pairs.push({ i, j, exact: false }); } });
  return pairs;
}

/* ---------- records ---------- */
function parseRaw(raw) {
  let t = String(raw == null ? '' : raw).trim(); const m = /^```(?:json)?\s*([\s\S]*?)\s*```$/.exec(t); if (m) t = m[1];
  if (t.charAt(0) !== '{') { const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a >= 0 && b > a) t = t.slice(a, b + 1); }
  try { return { out: JSON.parse(t) }; } catch (e) { return { error: 'not JSON: ' + e.message }; }
}
function normRecord(id, r) {
  if (r && typeof r === 'object' && 'v' in r && 'msg_id' in r && !('out' in r) && !('raw' in r)) return { id, out: r };
  r = r || {};
  if (r.norm === true) return r;
  if (r.out && typeof r.out === 'object') return { norm: true, id: r.id || id, out: r.out, error: '' };
  if (typeof r.raw === 'string' && r.raw) { const p = parseRaw(r.raw); return p.out ? { norm: true, id: r.id || id, out: p.out, error: '' } : { norm: true, id: r.id || id, out: null, error: p.error }; }
  return { norm: true, id: r.id || id, out: null, error: r.error || 'no output recorded' };
}
function readRecords(src) {
  const recs = {};
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    for (const f of fs.readdirSync(src).filter(x => /\.json$/.test(x) && x.charAt(0) !== '_').sort()) {
      const id = f.replace(/\.json$/, ''); let r;
      try { r = JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')); } catch (e) { recs[id] = { id, out: null, error: 'record not JSON: ' + e.message }; continue; }
      const n = normRecord(id, r); recs[n.id] = n;
    }
  } else {
    fs.readFileSync(src, 'utf8').split('\n').forEach((line, k) => {
      if (!line.trim()) return; let r;
      try { r = JSON.parse(line); } catch (e) { recs['line' + (k + 1)] = { id: 'line' + (k + 1), out: null, error: 'line not JSON' }; return; }
      const n = normRecord(r.id || '', r); if (n.id) recs[n.id] = n;
    });
  }
  return recs;
}
/* ml2-b2: an output of the previous contract (ml2.x5) is scored under ml2.x6 by the mechanical upgrade its changelog defines — a bare part
   span becomes {span, problem_ref: the message's}, every new item problem_ref is the message's, fcast_verdict.approx_span is "" — so an old
   run can be scored by the new verifier on the same labels (reported as «upgraded»); nothing else of the output is touched */
const X6_ITEMS = ['steps', 'past', 'fcast', 'prereq', 'learned'], X6_ONE = ['stuck', 'lesson', 'best_q', 'cause'];
function upgrade(out) {
  if (!out || out.v !== 'ml2.x5' || E.SCHEMA.properties.v.const !== 'ml2.x6') return out;
  const o = JSON.parse(JSON.stringify(out)), pr = o.problem_ref || 'none', pt = x => typeof x === 'string' ? { span: x, problem_ref: pr } : x;
  o.v = 'ml2.x6';
  if (o.parts) { o.parts.unknown = (o.parts.unknown || []).map(pt); o.parts.conditions = (o.parts.conditions || []).map(pt); o.parts.whole = pt(o.parts.whole == null ? '' : o.parts.whole); }
  X6_ITEMS.forEach(k => (o[k] || []).forEach(x => { if (x && !('problem_ref' in x)) x.problem_ref = pr; }));
  X6_ONE.forEach(k => { if (o[k] && !('problem_ref' in o[k])) o[k].problem_ref = pr; });
  (o.fcast_verdict || []).forEach(x => { if (x && !('approx_span' in x)) x.approx_span = ''; });
  o.__upgraded = true; return o;
}
function malformed(out, c) {
  const errs = []; E.validate(E.SCHEMA, out, '$', errs);
  if (!errs.length && out.msg_id !== c.context.msg.id) errs.push('$.msg_id must be ' + c.context.msg.id);
  return errs;
}

/* ---------- the fate of each output item in the page's own pipeline ---------- */
function fates(out, c) {
  const base = EV.fromOpen(c.context.open || {}, { at: '1970-01-01T00:00:00Z', by: 'page', run: 'open' });
  const x = EV.fromExtract(out, c.context, { at: '1970-01-01T00:00:01Z', by: 'extractor@score', run: 'r1', G: calendar(), log: base });
  const key = (f, i) => f + '#' + (i === undefined || i === null ? '' : String(i));
  const dropped = new Set(x.dropped.map(d => key(d.field, d.i)));
  const asked = new Set(), askedField = new Set(), held = new Set(), heldField = new Set();
  x.asks.forEach(a => { if (a.i !== undefined && a.i !== '') asked.add(key(a.field, a.i)); else if (a.field) askedField.add(a.field); });
  x.skipped.forEach(s => { if (s.i !== undefined && s.i !== '' && !/^a wrong line/.test(s.reason || '')) held.add(key(s.field, s.i)); else if (s.i === undefined || s.i === '') heldField.add(s.field); });
  return function fate(slot, i, item) {
    const [f, idx] = fateKey(slot, out, i), k = key(f, idx);
    if (dropped.has(k)) return 'caught_verifier';
    if (asked.has(k) || (f === 'calc' && item && asked.has(key('calc', item.id))) || askedField.has(f)) return 'caught_ask';
    if (held.has(k) || heldField.has(f)) return 'held';
    return 'let_through';
  };
}

/* ---------- score ---------- */
function blank() { return { label: 0, out: 0, tp: 0, exact_items: 0, cases: 0, exact_cases: 0, active: 0, exact_active: 0, dropped: 0, dropped_correct: 0, wrong: 0, caught_verifier: 0, caught_ask: 0, held: 0, let_through: 0, missed: 0 }; }
const ratio = (a, b) => b ? a / b : null;
function score(records, opts) {
  opts = opts || {}; const prevMode = SPAN_MODE; SPAN_MODE = opts.spans === 'strict' ? 'strict' : 'equiv';
  try { return score1(records, opts); } finally { SPAN_MODE = prevMode; }
}
function score1(records, opts) {
  const all = opts.cases || E.loadAll(), excl = new Set(opts.exclude || []), want = opts.ids ? new Set(opts.ids) : null;   // opts.cases: another case list (the recorded tour turns, ml2_real_arm --rec)
  const cases = all.filter(c => !excl.has(c.id) && (!want || want.has(c.id)));
  const S = {}; SLOTS.forEach(s => { S[s] = blank(); });
  const rep = { contract: E.SCHEMA.properties.v.const, spans: SPAN_MODE, cases_in_set: cases.length, scored: 0, missing: 0, malformed: 0, malformed_ids: [], unknown_ids: [] };
  const known = new Set(all.map(c => c.id)); Object.keys(records).forEach(id => { if (!known.has(id)) rep.unknown_ids.push(id); });
  for (const c of cases) {
    const rec = records[c.id] ? normRecord(c.id, records[c.id]) : null;   // a bare output, a recording with out or raw, or an error record
    if (!rec) { rep.missing++; continue; }
    rep.scored++;
    const lab = E.expand(c);
    let out = rec.out, bad = rec.error ? [rec.error] : [];
    if (out && out.v === 'ml2.x5' && !bad.length) { out = upgrade(out); if (out.__upgraded) { rep.upgraded = (rep.upgraded || 0) + 1; delete out.__upgraded; } }
    if (out && !bad.length) bad = malformed(out, c);
    if (bad.length) { rep.malformed++; rep.malformed_ids.push(c.id + ': ' + bad.slice(0, 2).join('; ')); out = null; }
    const fate = out ? fates(out, c) : null;
    for (const slot of SLOTS) {
      const s = S[slot], L = itemsOf(slot, lab), O = itemsOf(slot, out), pairs = match(slot, L, O);
      s.cases++; s.label += L.length; s.out += O.length; s.tp += pairs.length; s.missed += L.length - pairs.length;
      const ex = pairs.filter(p => p.exact).length; s.exact_items += ex;
      const whole = L.length === O.length && ex === L.length; if (whole) s.exact_cases++;
      if (L.length || O.length) { s.active++; if (whole) s.exact_active++; }
      const exactJ = new Set(pairs.filter(p => p.exact).map(p => p.j));
      O.forEach((o, j) => {
        const f = fate(slot, j, o);
        if (f === 'caught_verifier') { s.dropped++; if (exactJ.has(j)) s.dropped_correct++; }
        if (exactJ.has(j)) return;
        s.wrong++; s[f]++;
      });
    }
  }
  rep.fields = {};
  for (const slot of SLOTS) {
    const s = S[slot];
    rep.fields[slot] = Object.assign({}, s, { p: ratio(s.tp, s.out), r: ratio(s.tp, s.label), exact: ratio(s.exact_cases, s.cases), exact_active: ratio(s.exact_active, s.active),
      item_exact: ratio(s.exact_items, s.tp), drop_rate: ratio(s.dropped, s.out), irreversible: IRREVERSIBLE.indexOf(slot) >= 0 });
  }
  rep.irreversible = {};
  for (const f of IRREVERSIBLE) {
    const s = S[f];
    rep.irreversible[f] = { wrong: s.wrong, caught_verifier: s.caught_verifier, caught_ask: s.caught_ask, held: s.held, harmful: s.let_through, missed: s.missed,
      caught_share: ratio(s.caught_verifier + s.caught_ask + s.held, s.wrong), harmful_share: ratio(s.let_through, s.wrong) };
  }
  const T = blank(); SLOTS.forEach(sl => Object.keys(T).forEach(k => { T[k] += S[sl][k]; }));
  rep.totals = { label: T.label, out: T.out, tp: T.tp, p: ratio(T.tp, T.out), r: ratio(T.tp, T.label), item_exact: ratio(T.exact_items, T.tp), dropped: T.dropped, drop_rate: ratio(T.dropped, T.out),
    dropped_correct: T.dropped_correct, wrong: T.wrong, verified_wrong: T.let_through, harmful: IRREVERSIBLE.reduce((a, f) => a + S[f].let_through, 0) };
  return rep;
}

/* ---------- the short table ---------- */
const pc = x => x === null || x === undefined ? '   —' : (Math.round(x * 1000) / 10).toFixed(1).padStart(5) + '%';
function table(rep) {
  const L = [];
  L.push('ml2 scorer — contract ' + rep.contract + ', spans ' + (rep.spans || 'equiv') + '; cases ' + rep.cases_in_set + ', scored ' + rep.scored + ', missing ' + rep.missing + ', malformed ' + rep.malformed + (rep.upgraded ? ', upgraded from ml2.x5 ' + rep.upgraded : ''));
  L.push('field'.padEnd(17) + 'label'.padStart(6) + 'out'.padStart(5) + '     P' + '      R' + '  exact' + '  ex/act' + '  drop' + '  wrong' + ' ver' + ' ask' + ' held' + ' thru' + ' miss');
  for (const [k, f] of Object.entries(rep.fields)) {
    if (!f.label && !f.out) continue;
    L.push((k + (f.irreversible ? ' !' : '')).padEnd(17) + String(f.label).padStart(6) + String(f.out).padStart(5) + ' ' + pc(f.p) + ' ' + pc(f.r) + ' ' + pc(f.exact) + ' ' + pc(f.exact_active) + pc(f.drop_rate)
      + String(f.wrong).padStart(6) + String(f.caught_verifier).padStart(4) + String(f.caught_ask).padStart(4) + String(f.held).padStart(5) + String(f.let_through).padStart(5) + String(f.missed).padStart(5));
  }
  const t = rep.totals;
  L.push('total'.padEnd(17) + String(t.label).padStart(6) + String(t.out).padStart(5) + ' ' + pc(t.p) + ' ' + pc(t.r) + '   item-exact ' + pc(t.item_exact) + '  drops ' + t.dropped + ' (correct ' + t.dropped_correct + ')  verified-and-wrong ' + t.verified_wrong);
  L.push('irreversible (! above): ' + Object.entries(rep.irreversible).map(([k, v]) => k + ' wrong ' + v.wrong + ' caught ' + (v.caught_verifier + v.caught_ask + v.held) + ' HARMFUL ' + v.harmful).join(' · ') + ' — harmful total ' + t.harmful);
  return L.join('\n');
}

module.exports = { SLOTS, IRREVERSIBLE, upgrade, score, table, readRecords, normRecord, parseRaw, itemsOf, match, same, anchorEq, spanEq, spanCore, BOUNDARY, fates };

if (require.main === module) {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
  const src = a.find((x, i) => x.charAt(0) !== '-' && !['--json', '--ids', '--exclude'].includes(a[i - 1]));
  if (!src) { console.log('usage: node tests/ml2_score.js <dir|file.jsonl> [--json <file>|-] [--ids <file>] [--exclude <file>] [--quiet]'); process.exit(2); }
  const ids = f => f ? fs.readFileSync(f, 'utf8').split(/\s+/).filter(Boolean) : undefined;
  const rep = score(readRecords(src), { ids: ids(opt('--ids')), exclude: ids(opt('--exclude')), spans: a.includes('--strict-spans') ? 'strict' : 'equiv' });
  if (!a.includes('--quiet')) console.log(table(rep));
  const j = opt('--json');
  if (j === '-') console.log(JSON.stringify(rep, null, 1)); else if (j) fs.writeFileSync(j, JSON.stringify(rep, null, 1));
}
