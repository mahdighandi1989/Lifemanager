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
//   purity    a52 holds no Arabic-script character; the bundle carries a52 last; the shadow never writes (S.put / S.del / localStorage)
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
const TID = /\b([a-z]{1,6}\d{0,3}_)m[0-9a-z]{5,8}\b/g, TMS = /\b([a-z]+\d*_)\d{17}(_\d+)\b/g;   // and «past32_20261026170939872_0» (a stamp to the millisecond)
async function visible(R) {
  const nz0 = normalizer(), nz = (v) => { const t = nz0(v); return t == null ? t : t.replace(TID, '$1#').replace(TMS, '$1#$2'); }, V = {};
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
      ok(of(T_PAST).length === 0, 'AGREE (past act «۲۰ آبان رفتم بانک …»): no difference in any family on that turn :: ' + J(of(T_PAST)));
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
        const TT = ((on.ml2 || {}).diff || {}).turns || [];
        ok(TT.length > 0 && TT.every(t => t.ok), name + ': the shadow ran on every turn of hers (' + TT.length + ')');
        sameVisible(OFF, ON, name + ' (' + upto + ' steps; ' + what + ')'); await on.close();
      }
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
