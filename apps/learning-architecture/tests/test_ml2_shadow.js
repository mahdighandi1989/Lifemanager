// ml2 step S3 (docs/decisions/2026-12-23-ml2-design.md §7.2, §9 row S3): SHADOW MODE (src/app/a52_shadow.js, APP.SH52, behind APP.Q31.ML2_SHADOW,
// default off) and the per-family diff log (APP.ML2_DIFF). Browser test on the frozen round-33 replays (tests/fixtures/r33_tour, the same
// tour1_r31_fullreplay.replayRun the r33 suites use): the coach is recorded, the page really runs, the extractor output comes from a transport
// the test injects (no network, no model). Sections:
//   off       flag off (the default) ⇒ no shadow state, no diff entry, the injected transport is never called
//   fold      flag on + injected outputs ⇒ the shadow log and state equal the EV49 fold of exactly those outputs, computed here in node
//             from the contexts the page handed the transport (same seeding of the page's problems, same run ids)
//   diff      the diff log names the expected family differences: an output that AGREES with the old engine on a turn (a past act; a
//             correction and its take-back, with the stale marks they set and withdraw) gives no entry in that family; an output that
//             DISAGREES (another plan than the one the old engine booked) gives exactly the expected only_old / only_ml2 entries; every
//             entry carries turn, family, old value, new value and both provenances
//   failed    a missing recording and a malformed output (after the one retry) ⇒ ExtractFailed: nothing booked for that message, the next
//             context lists it as unread, one «extract_failed» entry
//   rec       the replay hook: LLA_ML2_REC=<file> (recorded outputs, matched by her text) + LLA_ML2_DIFF=<dir> (the dumped diff log)
//   same      flag on ⇒ her VISIBLE page is unchanged: per turn the chat lines, the main view text, marks, overlay and tour text, the final
//             records, the prompts sent to the coach and the closed questions to her are identical (after the replay's own normalizer)
//             to flag off, on four round-33 runs with corrections, take-backs and plans (C_aC3, B_s14, B_oB1, B_dB1)
//   gaps      (ml2-gaps, contract ml2.x5) the held item in the context and its completion by held_id; her written spans in the context;
//             the ✗ of her lines in the ST diff on both sides (old coach.arithBad, the store's ok:false)
//   purity    a52 holds no Arabic-script character; the bundle carries a52 last; the shadow never writes (S.put / S.del / localStorage)
//   s5        (ml2 S5, STATE rulings Q2/Q3) on a live page with synthetic records: ONE id space (the shadow is seeded with EV49.fromOpen of the
//             page's own records at the session's first turn — the context lists the page ids, an output that names them is accepted); the
//             Q51 ask queue (at most one question per turn, its id in the next context, her answer binds ONLY by question_id); the follow-up
//             «[سامانه…]» turn (the chain is compared again, the earlier entries are marked superseded); the old-side projection of step
//             reports, checks and tool-fit replies; the per-turn ml2rec record (design §6.1) handed to window.__llaML2Record
// No expectation is tied to a calendar date (the clock is the fixture's). Exit code 1 on any failure; prints «NO ERRORS» otherwise.
// ONLY=off,fold,… runs some sections. LLA_FILE = another build (red-first: the build without a52 fails every section).
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun, normalizer } = require('./tour1_r31_fullreplay.js');
const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const SCHEMA = JSON.parse(fs.readFileSync(path.join(__dirname, 'ml2_eval', 'schema.json'), 'utf8'));
const J = x => JSON.stringify(x);
let pass = 0; const fails = []; let cur = '';
const ok = (c, m) => { if (c) pass++; else fails.push('[' + cur + '] ' + m); };
const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;

/* ---------- complete extractor outputs: the schema's explicit empties + the fields a case states ---------- */
const deref = s => { while (s && s.$ref) { const d = SCHEMA.$defs[s.$ref.replace('#/$defs/', '')]; s = Object.assign({}, d, s); delete s.$ref; } return s; };
function emptyOf(s0, name) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (name === 'problem_ref') return 'none';
  if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
  if (t.includes('integer')) return s.minimum > 0 ? null : 0;
  if (t.includes('object')) { const o = {}; for (const k of s.required || []) o[k] = emptyOf(s.properties[k], k); return o; }
  if (t.includes('string')) { if ('const' in s) return s.const; if (s.enum) return s.enum.includes('') ? '' : s.enum.includes('none') ? 'none' : s.enum[0]; return ''; }
  return null;
}
function fill(s0, v, name) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (v === undefined) return emptyOf(s0, name);
  if (typeof v === 'string' && t.includes('object') && s.properties && s.properties.span) v = { span: v };   // ml2.x6: a part written as a bare span
  if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && s.properties) { const o = {}; for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k); return o; }
  if (t.includes('array') && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name));
  return v;
}
const OUT = (ctx, fields) => fill(SCHEMA, Object.assign({ v: SCHEMA.properties.v.const, msg_id: ctx.msg.id }, fields || {}), '');
const W0 = { span: '', hour: '', iso: '' };

/* ---------- the hand-made outputs for C_aC3 (her texts of round 33, steps 89–95) ---------- */
const T_PAST = '۲۰ آبان رفتم بانک و قبضِ آب رو دادم.', T_PLANS = 'سه‌شنبه می‌رم آزمایشگاه، چهارشنبه هم می‌رم بازار.';
const T_MOVE = 'سلام. اسباب‌کشیِ پسرم: کامیون ۴ میلیون و ۲۰۰ + کارگر ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰. از ۸ میلیونی که کنار گذاشتم، ۲ میلیون و ۳۰۰ می‌مونه.';
const T_FIX = 'ببخشید، کامیون ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰.', T_UNDO = 'نه ببخشید، همون ۴ میلیون و ۲۰۰ درست بود.';
const T_MISS = 'ماهِ پیش رفتم بانک.', T_BAD = 'آره.';
const C1_SPAN = 'اسباب‌کشیِ پسرم: کامیون ۴ میلیون و ۲۰۰ + کارگر ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰', C2_SPAN = 'از ۸ میلیونی که کنار گذاشتم، ۲ میلیون و ۳۰۰ می‌مونه';
function handMade(ctx, seen) {
  const t = ctx.msg.text, focused = (ctx.open.problems.filter(p => p.focused)[0] || {}).id || 'none';
  seen[t] = (seen[t] || 0) + 1;
  if (t === T_PAST) return OUT(ctx, { past: [{ span: '۲۰ آبان رفتم بانک و قبضِ آب رو دادم', when: W0 }] });   // agrees with the old engine's past act
  if (t === T_PLANS) return OUT(ctx, { plans: [{ span: 'چهارشنبه هم می‌رم بازار', what_span: 'چهارشنبه هم می‌رم بازار', when: W0, repeat: { per: '', n: 0 } }] });   // disagrees: the other plan
  if (t === T_MOVE) return OUT(ctx, { problem_ref: focused,
    parts: { unknown: [], conditions: [], whole: '', data: [
      { id: 'n1', span: 'کامیون ۴ میلیون و ۲۰۰', name: 'کامیون', value: '4200000', value_span: '۴ میلیون و ۲۰۰', unit: '', problem_ref: focused, replaces: '' },
      { id: 'n2', span: 'کارگر ۱ میلیون و ۵۰۰', name: 'کارگر', value: '1500000', value_span: '۱ میلیون و ۵۰۰', unit: '', problem_ref: focused, replaces: '' },
      { id: 'n3', span: '۸ میلیونی که کنار گذاشتم', name: 'کنار گذاشته', value: '8000000', value_span: '۸ میلیون', unit: '', problem_ref: focused, replaces: '' }] },
    calc: [{ id: 'c1', span: C1_SPAN, expr: '$1+$2', inputs: ['n1', 'n2'], result: '5700000', result_span: '۵ میلیون و ۷۰۰', approx: false, problem_ref: focused, approx_span: '', replaces: '' },
      { id: 'c2', span: C2_SPAN, expr: '$1-$2', inputs: ['n3', 'c1'], result: '2300000', result_span: '۲ میلیون و ۳۰۰', approx: false, problem_ref: focused, approx_span: '', replaces: '' }] });
  if (t === T_FIX) { const d = ctx.open.data.filter(x => x.name === 'کامیون')[0];
    return OUT(ctx, { problem_ref: focused, retract: [{ span: 'کامیون ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰', mode: 'fix', target: { kind: 'datum', id: d ? d.id : 'nope', msg_id: (ctx.prev.filter(p => p.text === T_MOVE)[0] || {}).id || '', old_span: '۴ میلیون و ۲۰۰' },
      fix_span: '۴ میلیون و ۵۰۰', fix_value: '4500000', rests: [], fix_expr: '', when: W0 }] }); }
  if (t === T_UNDO) { const c = ctx.open.corrections[ctx.open.corrections.length - 1];
    return OUT(ctx, { problem_ref: focused, retract: [{ span: 'همون ۴ میلیون و ۲۰۰ درست بود', mode: 'undo', target: { kind: 'correction', id: c ? c.id : 'nope', msg_id: (ctx.prev.filter(p => p.text === T_FIX)[0] || {}).id || '', old_span: '۴ میلیون و ۵۰۰' },
      fix_span: '۴ میلیون و ۲۰۰', fix_value: '4200000', rests: [], fix_expr: '', when: W0 }] }); }
  if (t === T_MISS) return null;                     // a missing recording ⇒ ExtractFailed
  if (t === T_BAD && seen[t] === 1) return 'this is not json';   // malformed twice (the harness answers once per extraction) ⇒ ExtractFailed
  return OUT(ctx, {});                               // every other turn: looked and found nothing
}

/* ---------- node-side EV49 (the same sources the bundle carries; no page involved) ---------- */
function nodeEV() {
  const ctx = { console }; vm.createContext(ctx); ctx.APP = {};
  for (const f of ['a50_verify.js', 'a49_events.js']) vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), ctx, { filename: f });
  return ctx.APP.EV49;
}

/* ---------- the visible page of one replay (rendered text per turn, final records, prompts, closed questions) ---------- */
const QRE = /(?:درست است\?|درست است؟|کدام[^«»]{0,30}؟|انجام شد؟|حساب می‌شود؟|عوض شود؟|رد کردی؟|شد یا نشد؟|چند درصد مطمئنی؟)/;
/* the replay's own normalizer, plus the short time-derived ids it does not cover (corr29 «c1_mvpauoq5»: base-36 milliseconds, 8 characters).
   They differ between two flag-OFF replays of the same run (wall time inside a step), so they cannot show a shadow effect. */
/* S5 (ruling Q3): the replay's own normalizer now covers them (one implementation; tour1_r31_fullreplay.js normalizer) */
async function visible(R) {
  const nz = normalizer(), V = {};
  V.turns = R.turns.map(t => { const r = Object.assign({}, t.r); delete r.pe; return nz(J(r)); });
  const fin = await R.page.evaluate(() => { const recs = Object.keys(APP.S.recs || {}).map(k => JSON.stringify([k, APP.S.recs[k]]));
    const ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = k === 'mla.records.v1' ? '(records)' : localStorage.getItem(k); }
    const s = APP.ASSIST.cur(); return { recs: recs, ls: JSON.stringify(Object.keys(ls).sort().map(k => [k, ls[k]])), sys: s ? (s.msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')) : [] }; });
  V.recs = fin.recs.map(nz).sort().join('\n');   /* normalized first, then sorted: two records whose time-derived ids normalize alike keep a stable order */ V.ls = nz(fin.ls); V.prompts = R.calls.map(c => nz(c.user)); V.asks = fin.sys.filter(x => QRE.test(x) && !/بی‌جواب ماند/.test(x)).length;
  return V;
}
function sameVisible(a, b, tag) {
  ok(a.turns.length === b.turns.length && a.turns.length > 0, tag + ': same number of turns (' + a.turns.length + ' / ' + b.turns.length + ')');
  const bad = []; a.turns.forEach((x, i) => { if (x !== b.turns[i]) bad.push(i); });
  ok(!bad.length, tag + ': every turn renders the same (chat lines, main view, marks, overlay, tour) — differing turns ' + J(bad.slice(0, 8)) + (bad.length ? ' :: ' + a.turns[bad[0]].slice(0, 300) + ' ≠ ' + b.turns[bad[0]].slice(0, 300) : ''));
  const fd = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return i >= x.length && x.length === y.length ? '' : ' :: first difference at ' + i + ': «' + x.slice(Math.max(0, i - 160), i + 80) + '» ≠ «' + y.slice(Math.max(0, i - 160), i + 80) + '»'; };
  ok(a.recs === b.recs, tag + ': the final records are byte-identical (normalized ids/times) — ' + a.recs.length + ' / ' + b.recs.length + ' chars' + fd(a.recs, b.recs));
  ok(a.ls === b.ls, tag + ': localStorage holds the same keys and values (no shadow key)');
  ok(J(a.prompts) === J(b.prompts), tag + ': the coach got the same prompts (' + a.prompts.length + ')');
  ok(a.asks === b.asks, tag + ': the same closed questions to her (' + a.asks + ' / ' + b.asks + ')');
}

(async () => {
  const b = await chromium.launch(); const logs = [];
  const run = async (name, upto, opt) => { const R = await replayRun(b, name, Object.assign({ rich: false, upto }, opt || {})); return R; };
  let OFF_A = null;   // the C_aC3 flag-off visible page, reused by «same»
  try {
    /* ================= off ================= */
    if (want('off') || want('same')) {
      cur = 'off';
      const R = await run('C_aC3', 95);
      const o = await R.page.evaluate(() => ({ has: !!APP.SH52, on: APP.SH52 ? APP.SH52.on() : null, S: APP.SH52 ? Object.keys(APP.SH52.S).length : -1, entries: APP.ML2_DIFF ? APP.ML2_DIFF.entries.length : -1, turns: APP.ML2_DIFF ? APP.ML2_DIFF.turns.length : -1, flag: !!(APP.Q31 || {}).ML2_SHADOW }));
      ok(o.has && o.on === false && !o.flag, 'the module is in the bundle and the flag is off by default :: ' + J(o));
      ok(o.S === 0 && o.entries === 0 && o.turns === 0, 'flag off ⇒ no shadow state and an empty diff log after 95 steps :: ' + J(o));
      ok(R.ml2 == null, 'flag off ⇒ the replay exports no shadow (no ML2 hook active)');
      OFF_A = await visible(R); await R.close();
    }
    /* ================= fold + diff + failed + same(C_aC3) ================= */
    if (want('fold') || want('diff') || want('failed') || want('same')) {
      const seen = {};
      const R = await run('C_aC3', 95, { ml2: { transport: (ctx) => handMade(ctx, seen) } });
      const X = R.ml2 || {}, calls = X.calls || [], sid = Object.keys(X.sessions || {})[0], SS = (X.sessions || {})[sid] || {};
      const pageState = sid ? await R.page.evaluate((sid) => APP.SH52.state(sid), sid) : null;
      const D = (X.diff || {}), E = D.entries || [], TT = D.turns || [];
      cur = 'fold';
      ok(!!sid && calls.length > 40 && calls.length === TT.length, 'one extraction per turn of hers, through the injected transport (' + calls.length + ' contexts, ' + TT.length + ' turn records)');
      /* the expected log: for every turn, in order — failed ⇒ nothing; else seed the page problems not seen yet, then fromExtract */
      const EV = nodeEV(), log = [], seeded = {}, seen2 = {};
      calls.forEach((ctx, i) => {
        const tr = TT[i] || {}, out = handMade(ctx, seen2);
        if (!tr.ok) return;
        const o = typeof out === 'string' ? null : out; if (!o) return;
        ctx.open.problems.filter(p => p.id.indexOf('#') < 0).forEach(p => { if (seeded[p.id]) return; seeded[p.id] = 1; log.push(EV.event('NewProblem', { id: 'ev_pg_' + (log.length + 1), at: tr.at, by: 'page', run: 'page', payload: { rid: p.id, statement: p.title, kind: '', nat: '', own: 'her' } })); });
        const x = EV.fromExtract(JSON.parse(J(o)), ctx, { at: tr.at, by: 'extractor@shadow', run: 't' + tr.turn, G: null, log: log.slice() });
        x.events.forEach(e => log.push(e));
      });
      const want_ = EV.fold(log, {}).state;
      ok(J(SS.log) === J(log), 'the shadow log is exactly the events of the injected outputs (' + (SS.log || []).length + ' / ' + log.length + ' events) :: ' + J((SS.log || []).map(e => e.kind)).slice(0, 300) + ' vs ' + J(log.map(e => e.kind)).slice(0, 300));
      ok(J(pageState) === J(want_), 'the shadow state equals the EV49 fold of those outputs, computed in node');
      ok(log.some(e => e.kind === 'Calc') && log.some(e => e.kind === 'Correction') && log.some(e => e.kind === 'Undo') && log.some(e => e.kind === 'Past') && log.some(e => e.kind === 'Plan'), 'the outputs booked a past act, a plan, data and calcs, a correction and its take-back :: ' + J([...new Set(log.map(e => e.kind))]));
      ok(pageState && pageState.data.filter(d => d.name === 'کامیون').map(d => d.value).join() === '4200000' && pageState.calcs.every(c => !c.stale), 'after the take-back the datum is 4 200 000 again and no calc is stale (exact restore by replay) :: ' + J(pageState && pageState.data));
      cur = 'diff';
      const at = (t) => { const c = calls.filter(x => x.msg.text === t)[0]; return c ? c.msg.id : '?'; };
      const of = (t, fam) => E.filter(e => e.msg_id === at(t) && (!fam || e.family === fam));
      ok(E.length > 0 && E.every(e => e.turn > 0 && e.family && e.key && e.kind && 'old' in e && 'ml2' in e && e.prov && ('old' in e.prov) && ('ml2' in e.prov) && e.msg_id), 'every entry carries turn, msg_id, family, key, kind, old value, new value and both provenances (' + E.length + ' entries)');
      ok(E.every(e => e.family === '*' || ['ST', 'STORY', 'TK', 'DATE', 'LOOP', 'STAGE', 'FC'].indexOf(e.family) >= 0), 'families are ST, STORY, TK, DATE, LOOP, STAGE, FC');
      /* S5: the old side now also projects the a47 arbiter's decisions (answer|<kind>); on this turn it bound her past act to four date questions
         and a done question by word matching — LOOP entries the classifier marks intended (ARB-NARROWED / ARB-GONE); every other family agrees */
      ok(of(T_PAST).filter(e => e.family !== 'LOOP').length === 0 && of(T_PAST, 'LOOP').every(e => e.kind === 'only_old' && /^answer\|/.test(e.key) && e.prov.old[0].src === 'a47 ARB.decide'),
        'AGREE (past act «۲۰ آبان رفتم بانک …»): no difference in any family but the old arbiter\'s word-matched answers (LOOP) :: ' + J(of(T_PAST).map(e => [e.family, e.kind, e.key])));
      const dP = of(T_PLANS, 'DATE');
      ok(dP.length === 2 && dP.some(e => e.kind === 'only_old' && /^plan\|سهشنبه میرم آزمایشگاه$/.test(e.key) && e.prov.old[0].src.indexOf('session.plans#') === 0)
        && dP.some(e => e.kind === 'only_ml2' && /^plan\|چهارشنبه هم میرم بازار$/.test(e.key) && /^ev_t\d+_1$/.test(e.prov.ml2[0].ev) && e.prov.ml2[0].span === 'چهارشنبه هم می‌رم بازار'),
        'DISAGREE (another plan): DATE names the old plan only_old (provenance session.plans) and the shadow plan only_ml2 (provenance the event and her span) :: ' + J(dP));
      ok(of(T_FIX, 'TK').length === 0 && of(T_UNDO, 'TK').length === 0, 'AGREE (correction 4 200 000 ⇒ 4 500 000 and its take-back): no TK difference :: ' + J(of(T_FIX, 'TK').concat(of(T_UNDO, 'TK'))));
      ok(of(T_MOVE, 'STORY').length === 0, 'AGREE (the moving costs go to the focused problem): no STORY difference :: ' + J(of(T_MOVE, 'STORY')));
      const sF = of(T_FIX, 'ST');
      ok(!sF.some(e => e.key === 'stale|' + 'اسبابکشی پسرم: کامیون 4 میلیون و 200 + کارگر 1 میلیون و 500 = 5 میلیون و 700'), 'AGREE (staleness): the sum the correction makes stale is stale on both sides (same key) :: ' + J(sF.map(e => [e.kind, e.key])));
      ok(sF.some(e => e.kind === 'only_ml2' && e.key === 'stale|از 8 میلیونی که کنار گذاشتم، 2 میلیون و 300 میمونه'), 'DISAGREE (staleness): the remainder computed from the sum is stale by reachability in the shadow; the old projection has no such mark under that key :: ' + J(sF.map(e => [e.kind, e.key])));
      const dS = of(T_MOVE, 'STAGE');
      ok(dS.length === 1 && dS[0].kind === 'only_ml2' && dS[0].key === 'part|d', 'DISAGREE (stage): the shadow books her given values (part d), the old engine books no stated part for that message :: ' + J(dS));
      cur = 'failed';
      const tMiss = TT.filter(t => t.msg_id === at(T_MISS))[0] || {}, tBad = TT.filter(t => t.msg_id === at(T_BAD))[0] || {};
      ok(tMiss.ok === false && /no recorded extractor output/.test(tMiss.failed || ''), 'a missing recording ⇒ ExtractFailed :: ' + J(tMiss));
      ok(tBad.ok === false && tBad.tries === 2 && /not JSON/.test(tBad.failed || ''), 'a malformed output ⇒ one retry, then ExtractFailed :: ' + J(tBad));
      ok(!(SS.log || []).some(e => e.src_msg === at(T_MISS) || e.src_msg === at(T_BAD)), 'ExtractFailed ⇒ nothing booked for that message');
      const nx = calls[calls.findIndex(c => c.msg.text === T_MISS) + 1];
      ok(nx && (nx.unread || []).indexOf(at(T_MISS)) >= 0, 'the next context lists the unread message (design §6) :: ' + J(nx && nx.unread));
      ok(E.filter(e => e.kind === 'extract_failed').length >= 2 && E.filter(e => e.kind === 'extract_failed' && e.msg_id === at(T_MISS))[0].family === '*', 'one «extract_failed» entry per failed turn, family «*»');
      ok((SS.failed || []).every(f => f.kind === 'ExtractFailed' && f.msg_id), 'the session keeps its ExtractFailed records :: ' + J(SS.failed));
      ok(D.limit && D.limit.entries > 0 && D.entries.length <= D.limit.entries && D.cover && D.cover.TK, 'the log is bounded and states what each side projects (cover)');
      if (want('same')) { cur = 'same'; const ON = await visible(R); if (OFF_A) sameVisible(OFF_A, ON, 'C_aC3 (95 steps; a correction, its take-back, plans, a past act)'); }
      await R.close();
    }
    /* ================= rec (the replay hook) + same(B_s14) ================= */
    if (want('rec') || want('same')) {
      cur = 'rec';
      const off = await run('B_s14', 10); const OFF = await visible(off); await off.close();
      if (want('same')) { cur = 'same'; const off2 = await run('B_s14', 10); sameVisible(OFF, await visible(off2), 'control: B_s14 flag OFF twice (the determinism floor of this comparison)'); await off2.close(); cur = 'rec'; }
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ml2s3-')), recF = path.join(dir, 'B_s14.json'), outD = path.join(dir, 'diff');
      const fx = JSON.parse(fs.readFileSync(path.join(process.env.LLA_FX_DIR, 'B_s14.json'), 'utf8')), says = fx.steps.slice(0, 10).filter(s => s.say != null).map(s => String(s.say));
            const recorded = { v: 'ml2.rec.v1', run: 'B_s14', outputs: says.filter(t => t !== says[0]).map(t => ({ text: t, out: OUT({ msg: { id: 'x' } }, {}) })) };
      fs.writeFileSync(recF, J(recorded));
      process.env.LLA_ML2_REC = recF; process.env.LLA_ML2_DIFF = outD;
      let on = null; try { on = await run('B_s14', 10); } finally { delete process.env.LLA_ML2_REC; delete process.env.LLA_ML2_DIFF; }
      const X = on.ml2 || {}, TT = (X.diff || {}).turns || [], dumped = path.join(outD, 'B_s14.ml2diff.json');
      ok(TT.length === says.length && TT[0].ok === false && /no recorded extractor output/.test(TT[0].failed || '') && TT.slice(1).every(t => t.ok && t.transport === 'recording'), 'LLA_ML2_REC: the recorded outputs are used by her text; her first message has none ⇒ ExtractFailed :: ' + J(TT.map(t => [t.msg_id, t.ok, t.transport])));
      ok(fs.existsSync(dumped) && JSON.parse(fs.readFileSync(dumped, 'utf8')).diff.turns.length === TT.length, 'LLA_ML2_DIFF: the diff log is dumped to <dir>/<run>.ml2diff.json');
      if (want('same')) { cur = 'same'; sameVisible(OFF, await visible(on), 'B_s14 (10 steps; her answer taken back «جوابم عوض شد»)'); }
      await on.close(); fs.rmSync(dir, { recursive: true, force: true });
    }
    /* ================= same (two more runs: a correction chain, a plan close) ================= */
    if (want('same')) {
      cur = 'same';
      for (const [name, upto, what] of [['B_oB1', 29, 'a forecast settled and corrected «۴ روز از ۷ بوده، نه ۵»'], ['B_dB1', 35, 'plans and deadlines, «آزمون رو پنجشنبه نه، یکشنبه», a plan closed']]) {
        const off = await run(name, upto); const OFF = await visible(off); await off.close();
        const on = await run(name, upto, { ml2: { transport: (ctx) => OUT(ctx, {}) } }); const ON = await visible(on);
        const TT = (((on.ml2 || {}).diff || {}).turns || []).filter(t => !t.followup), FU = (((on.ml2 || {}).diff || {}).turns || []).filter(t => t.followup);   /* S5: follow-up records ride along */
        ok(TT.length > 0 && TT.every(t => t.ok), name + ': the shadow ran on every turn of hers (' + TT.length + (FU.length ? ', and ' + FU.length + ' automatic follow-up turn(s) re-compared' : '') + ')');
        sameVisible(OFF, ON, name + ' (' + upto + ' steps; ' + what + ')'); await on.close();
      }
    }
    /* ================= s5 ================= */
    if (want('s5')) {
      cur = 's5';
      const R = await run('B_s14', 2);
      const o = await R.page.evaluate(async ([SCH]) => {
        const SH = APP.SH52, S = APP.S, o = {}; APP.Q31 = APP.Q31 || {}; const was = APP.Q31.ML2_SHADOW; APP.Q31.ML2_SHADOW = true; SH.reset();
        const recs = []; window.__llaML2Record = (r) => { recs.push(r); return true; };
        const liveWas = APP.liveAll; APP.liveAll = () => [{ p: { id: 'pb_l_t5aaaaaa', title: 'مسئلهٔ آزمون' } }];
        S.put({ id: 'eprog_pb_l_t5aaaaaa', type: 'eprog', solve: { live: { steps: [{ id: 'ls1', text: 'گام یک', out: { from: 'chat', mid: 'u1', what: 'گام یک را انجام دادم' } }], pre22: { sys: [{ id: 'y1', number: 104, state: 'other', otherQuote: 'از راهِ دیگری رفتم' }] } } } });
        S.put({ id: 'dl_t5aaaaaa', type: 'deadline', what: 'تحویلِ گزارش', date: '2030-01-02', done: false });
        const at = new Date().toISOString();
        const s = { id: 's_t5aaaaaa', msgs: [{ role: 'user', text: 'فردا گزارش را می‌نویسم؛ حساب: ۴ + ۵ = ۹', at: at, seq: 1 }], plans: [{ id: 'pl_t5aaaaaa', text: 'نوشتنِ پیش‌نویس', when: '2030-01-01', state: 'open' }],
          coach: { checkRep: { key: 'k1', msgs: ['u1'] } }, pinned: 'تمامِ گزارش تا ماهِ بعد' };
        /* the outputs: turn 1 names the page's plan by its page id and leaves a calc reading uncertain (an asking field ⇒ one question);
           turn 2 answers that question by its id */
        const fill = (ctx, f) => { const deref = (x) => { while (x && x.$ref) { const d = SCH.$defs[x.$ref.replace('#/$defs/', '')]; x = Object.assign({}, d, x); delete x.$ref; } return x; };
          const emp = (x0, n) => { const x = deref(x0), t = [].concat(x.type || []); if (n === 'problem_ref') return 'none'; if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
            if (t.includes('integer')) return x.minimum > 0 ? null : 0; if (t.includes('object')) { const r = {}; (x.required || []).forEach(k => { r[k] = emp(x.properties[k], k); }); return r; }
            if (t.includes('string')) { if ('const' in x) return x.const; if (x.enum) return x.enum.includes('') ? '' : x.enum.includes('none') ? 'none' : x.enum[0]; return ''; } return null; };
          const fl = (x0, v, n) => { const x = deref(x0), t = [].concat(x.type || []); if (v === undefined) return emp(x0, n); if (typeof v === 'string' && t.includes('object') && x.properties && x.properties.span) v = { span: v }; if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && x.properties) { const r = {}; (x.required || []).forEach(k => { r[k] = fl(x.properties[k], v[k], k); }); return r; } if (t.includes('array') && Array.isArray(v) && x.items) return v.map(y => fl(x.items, y, n)); return v; };
          return fl(SCH, Object.assign({ v: SCH.properties.v.const, msg_id: ctx.msg.id }, f), ''); };
        const ctxs = [];
        SH.transport = (ctx) => { ctxs.push(JSON.parse(JSON.stringify(ctx))); if (ctxs.length === 1) return Promise.resolve(JSON.stringify(fill(ctx, { plan_done: [{ plan_id: 'pl_t5aaaaaa', done: true, span: 'فردا گزارش را می‌نویسم', when: { span: '', hour: '', iso: '' } }],
              uncertain: [{ field: 'calc', span: '۴ + ۵ = ۹', options: ['۴ + ۵', '۹'] }] })));
          const q = (ctx.open.questions || [])[0] || {}; return Promise.resolve(JSON.stringify(fill(ctx, { answers: [{ question_id: q.id || 'q_none', value: 'value', value_span: '۹', span: 'همان ۹' }] }))); };
        try {
          SH.beforeTurn(s, s.msgs[0].text); const bx = SH.S[s.id];
          o.seed = bx.log.map(e => [e.kind, e.by, e.run, (e.payload || {}).rid || '']);
          SH.afterTurn(s, { reply: 'باشه.' }); await SH.idle();
          s.msgs.push({ role: 'ai', text: 'کدام؟', at: at }); s.msgs.push({ role: 'user', text: 'همان ۹', at: at, seq: 2 });
          SH.beforeTurn(s, 'همان ۹'); SH.afterTurn(s, { reply: 'باشه.' }); await SH.idle();
          o.ctx1 = ctxs[0] && { plans: ctxs[0].open.plans.map(p => p.id), problems: ctxs[0].open.problems.map(p => p.id), deadlines: ctxs[0].open.deadlines.map(d => d.id), goal: ctxs[0].open.goal };
          o.ctx2q = ctxs[1] && ctxs[1].open.questions; o.lastQ = ctxs[1] && ctxs[1].open.last_question;
          o.events1 = (recs[0] || {}).events && recs[0].events.map(e => [e.kind, (e.payload || {}).plan_id || '']);
          o.ask1 = recs[0] && recs[0].ask && { id: recs[0].ask.id, kind: recs[0].ask.kind }; o.bound2 = recs[1] && recs[1].bound; o.unbound2 = recs[1] && recs[1].unbound;
          o.recKeys = recs[0] && Object.keys(recs[0]).sort();
          const D = SH.diff(); o.loop2 = D.entries.filter(e => e.turn === 2 && e.family === 'LOOP').map(e => [e.kind, e.key, ((e.prov.ml2 || [])[0] || {}).question_id || '']);
          o.ask1F = D.entries.filter(e => e.turn === 1 && e.family === 'LOOP' && /^ask#/.test(e.key)).map(e => [e.kind, ((e.prov.ml2 || [])[0] || {}).question_id]);
          /* follow-up: the old engine writes a plan during an automatic system turn ⇒ the chain is compared again */
          const n2 = D.entries.filter(e => e.turn === 2).length; s.plans.push({ id: 'pl_t5bbbbbb', text: 'خریدِ کاغذ', when: '', state: 'open' });
          SH.afterSysTurn(s, {}, [], '[سامانه: ادامه بده.]'); await SH.idle();
          o.fu = { before: n2, sup: D.entries.filter(e => e.turn === 2 && e.sup === 1).length, fu: D.entries.filter(e => e.turn === 2 && e.followup === 1).map(e => [e.family, e.kind, e.key]), turns: D.turns.filter(t => t.turn === 2).map(t => t.followup || 0) };
          const F = SH.oldFacts(s); o.old = { stage: F.STAGE.map(x => x.key), loop: F.LOOP.map(x => [x.key, x.val]) };
        } finally { APP.liveAll = liveWas; APP.Q31.ML2_SHADOW = was; SH.transport = null; delete window.__llaML2Record; S.del('eprog_pb_l_t5aaaaaa'); S.del('dl_t5aaaaaa'); }
        return o;
      }, [SCHEMA]);
      ok(J(o.seed.filter(x => x[2] === 'open').map(x => x[0] + ':' + x[3]).sort()) === J(['Deadline:dl_t5aaaaaa', 'GoalUpdate:', 'NewProblem:pb_l_t5aaaaaa', 'Plan:pl_t5aaaaaa']) && o.seed.every(x => x[1] === 'page'),
        'one id space: the first turn seeds the shadow with EV49.fromOpen of the page\'s own records (problem, open plan, open deadline, goal), by the page, with the page ids :: ' + J(o.seed));
      ok(o.ctx1 && o.ctx1.plans.indexOf('pl_t5aaaaaa') >= 0 && o.ctx1.problems.indexOf('pb_l_t5aaaaaa') >= 0 && o.ctx1.deadlines.indexOf('dl_t5aaaaaa') >= 0 && !!o.ctx1.goal, 'the X48 context lists the PAGE\'s ids :: ' + J(o.ctx1));
      ok(J(o.events1) === J([['PlanDone', 'pl_t5aaaaaa']]), 'an output that names a page id is accepted (PlanDone on pl_t5…) :: ' + J(o.events1));
      ok(o.ask1 && o.ask1.kind === 'which' && /^q_which_\d+$/.test(o.ask1.id) && o.ask1F.length === 1 && o.ask1F[0][1] === o.ask1.id, 'Q51 in the shadow: the uncertain calc reading is ONE question with an id, the turn\'s LOOP fact carries it :: ' + J([o.ask1, o.ask1F]));
      ok(Array.isArray(o.ctx2q) && o.ctx2q.length === 1 && o.ctx2q[0].id === o.ask1.id && o.lastQ && o.lastQ.id === o.ask1.id, 'the next context lists the open question by its id (and last_question) :: ' + J([o.ctx2q, o.lastQ]));
      ok(o.bound2 && o.bound2.length === 1 && o.bound2[0].question_id === o.ask1.id && o.loop2.some(x => x[1] === 'answer|which' && x[2] === o.ask1.id), 'her answer binds ONLY by question_id; the LOOP fact is «answer|which» with that id :: ' + J([o.bound2, o.loop2]));
      ok(o.recKeys && ['sid', 'turn', 'msg_id', 'at', 'model', 'v', 'ctx', 'tries', 'ok', 'out', 'events', 'dropped', 'asks', 'skipped', 'ms', 'usage'].every(k => o.recKeys.indexOf(k) >= 0), 'the ml2rec record of design §6.1 is handed to window.__llaML2Record :: ' + J(o.recKeys));
      ok(o.fu.sup === o.fu.before && o.fu.fu.some(x => x[0] === 'DATE' && x[1] === 'only_old' && /خرید کاغذ/.test(x[2])) && J(o.fu.turns) === J([0, 1]), 'a follow-up «[سامانه…]» turn compares the chain again: the turn\'s earlier entries are superseded (sup), the plan the old engine wrote in the follow-up is a new entry :: ' + J(o.fu));
      ok(o.old.stage.indexOf('step') >= 0 && o.old.stage.indexOf('check') >= 0 && o.old.loop.some(x => x[0] === 'sys|104' && x[1].kind === 'done_other_way'), 'old-side projection: a live step closed from the chat, coach.checkRep and a tool-fit reply (pre22 sys «other» ⇒ done_other_way) :: ' + J(o.old));
      await R.close();
    }
    /* ================= gaps (ml2-gaps, STATE «Rulings on the gaps» of «ml2-s5 DONE», contract ml2.x5) ================= */
    if (want('gaps')) {
      cur = 'gaps';
      const R = await run('B_s14', 2);
      const o = await R.page.evaluate(async ([SCH]) => {
        const SH = APP.SH52, o = {}; APP.Q31 = APP.Q31 || {}; const was = APP.Q31.ML2_SHADOW; APP.Q31.ML2_SHADOW = true; SH.reset();
        const at = new Date().toISOString(), HS = 'تا جمعه پیش‌نویس رو برای استادم می‌فرستم';
        const s = { id: 's_tgaaaaaa', msgs: [{ role: 'user', text: 'بودجه ۲ میلیون و ۵۰۰ و سرور ۳ میلیون و ۱۰۰ میشه، ۵۰۰ کم دارم. ' + HS + '.', at: at, seq: 1 }], plans: [], coach: {} };
        const fill = (ctx, f) => { const deref = (x) => { while (x && x.$ref) { const d = SCH.$defs[x.$ref.replace('#/$defs/', '')]; x = Object.assign({}, d, x); delete x.$ref; } return x; };
          const emp = (x0, n) => { const x = deref(x0), t = [].concat(x.type || []); if (n === 'problem_ref') return 'none'; if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
            if (t.includes('integer')) return x.minimum > 0 ? null : 0; if (t.includes('object')) { const r = {}; (x.required || []).forEach(k => { r[k] = emp(x.properties[k], k); }); return r; }
            if (t.includes('string')) { if ('const' in x) return x.const; if (x.enum) return x.enum.includes('') ? '' : x.enum.includes('none') ? 'none' : x.enum[0]; return ''; } return null; };
          const fl = (x0, v, n) => { const x = deref(x0), t = [].concat(x.type || []); if (v === undefined) return emp(x0, n); if (typeof v === 'string' && t.includes('object') && x.properties && x.properties.span) v = { span: v }; if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && x.properties) { const r = {}; (x.required || []).forEach(k => { r[k] = fl(x.properties[k], v[k], k); }); return r; }
            if (t.includes('array') && Array.isArray(v) && x.items) return v.map(y => fl(x.items, y, n)); return v; };
          return fl(SCH, Object.assign({ v: SCH.properties.v.const, msg_id: ctx.msg.id }, f), ''); };
        const D = (id, span, value, vs) => ({ id: id, span: span, name: id, value: value, value_span: vs, unit: '', problem_ref: 'none', replaces: '' });
        const ctxs = [];
        SH.transport = (ctx) => { ctxs.push(JSON.parse(JSON.stringify(ctx)));
          if (ctxs.length === 1) return Promise.resolve(JSON.stringify(fill(ctx, { parts: { unknown: [], conditions: [], whole: '', data: [D('n1', 'بودجه ۲ میلیون و ۵۰۰', '2500000', '۲ میلیون و ۵۰۰'), D('n2', 'سرور ۳ میلیون و ۱۰۰ میشه', '3100000', '۳ میلیون و ۱۰۰')] },
            calc: [{ id: 'c1', span: '۵۰۰ کم دارم', expr: '$2-$1', inputs: ['n1', 'n2'], result: '500', result_span: '۵۰۰', approx: false, approx_span: '', problem_ref: 'none', replaces: '' }],
            uncertain: [{ field: 'plans', span: HS, options: ['این جمعه', 'جمعهٔ بعد'] }] })));
          const h = (ctx.open.held || [])[0] || {};
          return Promise.resolve(JSON.stringify(fill(ctx, { plans: [{ span: HS, what_span: 'پیش‌نویس رو برای استادم می‌فرستم', when: { span: 'جمعهٔ بعد', hour: '', iso: APP.V50.calReadings('جمعهٔ بعد', ctx.today.iso).isos.slice(-1)[0] }, held_id: h.id || 'none_held', repeat: { per: '', n: 0 }, same_as: '', on_guess: '', step_id: '', problem_ref: 'none' }] }))); };
        try {
          SH.beforeTurn(s, s.msgs[0].text); SH.afterTurn(s, { reply: 'باشه.' }); await SH.idle();
          s.msgs.push({ role: 'ai', text: 'کدام جمعه؟', at: at }); s.msgs.push({ role: 'user', text: 'جمعهٔ بعد.', at: at, seq: 2 });
          SH.beforeTurn(s, 'جمعهٔ بعد.'); SH.afterTurn(s, { reply: 'باشه.' }); await SH.idle();
          const st = SH.state(s.id) || {};
          o.held2 = ctxs[1] && ctxs[1].open.held; o.data2 = ctxs[1] && ctxs[1].open.data.map(d => [d.id, d.value_span || '']); o.calc2 = ctxs[1] && ctxs[1].open.calcs.map(c => [c.id, c.result, c.result_span || '']);
          o.plans = (st.plans || []).map(p => [p.id, p.text, p.src_msg, p.held || '']); o.held = (st.held || []).map(h => [h.id, h.src_msg, !!h.resolved]);
          o.ctx3held = SH.open(s, st).held;
          const DD = SH.diff(); o.st1 = DD.entries.filter(e => e.turn === 1 && e.family === 'ST').map(e => [e.kind, e.key]);
          /* the old side: the ✗ table coach.arithBad is projected as «wrong|»; leaving the table (its last-12 window) is no entry */
          s.coach.arithBad = [{ seq: 1, text: 'x', expr: '۷ − ۲', said: '۴' }, { seq: 1, text: 'x', expr: '۱ + ۱', said: '۳', other: 'نوه' }];
          const F1 = SH.oldFacts(s); o.oldST = F1.ST.map(x => x.key);
          const F0 = JSON.parse(JSON.stringify(F1)); s.coach.arithBad = []; const d0 = SH.delta(F0, SH.oldFacts(s)); o.gone = d0.ST.length;
          /* the turn's start: a46's prompt hook (it runs before a52's) has already written THIS turn's ✗ — the snapshot must not hold it */
          const s2 = { id: 's_tgbbbbbb', seq: 4, msgs: [{ role: 'user', text: '۷ − ۲ = ۴', at: at, seq: 4 }], plans: [], coach: { arithBad: [{ seq: 3, text: 'y', expr: '۹ − ۱', said: '۷' }, { seq: 4, text: 'x', expr: '۷ − ۲', said: '۴' }] } };
          SH.beforeTurn(s2, s2.msgs[0].text); o.before4 = (SH.S[s2.id].before.facts.ST || []).map(x => x.id);
        } finally { APP.Q31.ML2_SHADOW = was; SH.transport = null; }
        return o;
      }, [SCHEMA]);
      ok(o.held2 && o.held2.length === 1 && o.held2[0].id === 't1#h1' && o.held2[0].msg_id === 'u1' && /پیش‌نویس رو برای استادم/.test(o.held2[0].span) && o.held2[0].field === 'plans',
        '(2) the next context lists the quiet hold as a held item with its id, its own message and its words :: ' + J(o.held2));
      ok(o.plans && o.plans.length === 1 && o.plans[0][2] === 'u1' && o.plans[0][3] === 't1#h1' && J(o.held) === J([['t1#h1', 'u1', true]]) && Array.isArray(o.ctx3held) && o.ctx3held.length === 0,
        '(2) her next message completes it by held_id: the plan is booked from the held message (src u1), the hold resolved, no longer in the context :: ' + J([o.plans, o.held, o.ctx3held]));
      ok(o.data2 && o.data2.some(d => d[1] === '۳ میلیون و ۱۰۰') && o.calc2 && o.calc2.some(c => c[1] === '500' && c[2] === '۵۰۰'), '(3b) the context lists her written spans (value_span / result_span) — what the carried scale is read from :: ' + J([o.data2, o.calc2]));
      ok(o.st1 && o.st1.some(x => x[0] === 'only_ml2' && x[1] === 'wrong|500 کم دارم'), '(3c) the store\'s ✗ (500 ≠ 600 000 under every reading) is a «wrong|» fact of the ST diff :: ' + J(o.st1));
      ok(o.before4 && o.before4.length === 1 && /^bad:3:/.test(o.before4[0]), '(3c) the turn\'s start leaves out the ✗ a46 wrote in THIS turn (its hook runs first), keeps the earlier one :: ' + J(o.before4));
      ok(o.oldST && o.oldST.filter(k => /^wrong\|/.test(k)).length === 1 && o.gone === 0, '(3c) old side: coach.arithBad (her line; another person\'s line excluded) is a «wrong|» fact; dropping out of the table is no entry :: ' + J([o.oldST, o.gone]));
      await R.close();
    }
    /* ================= purity ================= */
    if (want('purity')) {
      cur = 'purity';
      const src = fs.readFileSync(path.join(SRC, 'a52_shadow.js'), 'utf8');
      ok(!/[\u0600-\u06FF]/.test(src), 'a52 holds no Arabic-script character (the closed-question shape and punctuation are escapes)');
      const html = fs.readFileSync(require('./lla_boot.js').FILE.replace('file://', ''), 'utf8');
      const i50 = html.indexOf('— a50_verify.js ====='), i52 = html.indexOf('— a52_shadow.js =====');
      ok(i50 > 0 && i52 > i50, 'the bundle carries a52 after a50');
      /* the shadow never writes: run it on a live page with every write trapped */
      const R = await run('B_s14', 10, { ml2: { transport: (ctx) => OUT(ctx, {}) } });
      const w = await R.page.evaluate(async () => { const S = APP.S, put = S.put, del = S.del, P = Storage.prototype, set = P.setItem, rem = P.removeItem; let n = 0;
        S.put = function () { n++; return put.apply(this, arguments); }; S.del = function () { n++; return del.apply(this, arguments); }; P.setItem = function () { n++; return set.apply(this, arguments); }; P.removeItem = function () { n++; return rem.apply(this, arguments); };
        const s = APP.ASSIST.cur(), before = JSON.stringify(s);
        try { APP.SH52.beforeTurn(s, 'x'); APP.SH52.afterTurn(s, { reply: 'r' }); await APP.SH52.idle(); } finally { S.put = put; S.del = del; P.setItem = set; P.removeItem = rem; }
        return { n, same: before === JSON.stringify(s) }; });
      ok(w.n === 0 && w.same, 'a shadow turn writes nothing (S.put / S.del / localStorage setItem, removeItem) and leaves the session object unchanged :: ' + J(w));
      await R.close();
    }
  } catch (e) { fails.push('[' + cur + '] exception: ' + String(e && e.stack || e).split('\n').slice(0, 4).join(' | ')); }
  await b.close();
  console.log('test_ml2_shadow: ' + pass + ' checks passed');
  if (fails.length) { console.log('ERRORS (' + fails.length + '):\n - ' + fails.join('\n - ')); process.exit(1); }
  console.log('NO ERRORS');
})();
