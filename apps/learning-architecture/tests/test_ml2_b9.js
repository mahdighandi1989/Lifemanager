// ml2-b9 (docs/tours/polya-batch1/runners/ML2B9.md — the coordinator's ruling on the ML2B8 hand-back, reports/ml2fc/ruling_b8.md): red-first
// tests of ML2_FCEV3 from the RECORDED run-4 turns (docs/tours/polya-batch1/kit/ml2fc/run4/<sid>/ml2rec) and the real-model samples of
// probe_b8 / probe_b9 (the same context: FCEV3 adds nothing to the model's context), replayed by tests/ml2_fc_replay.js through the shadow's
// own SH.context + SH.step. Plain node, no browser, no model. The flag is OFF by default; each flag-ON check FAILS on ml2-b8 f49baf3c
// (LLA_SRC=<that checkout's src>); flag OFF ⇒ exactly the b8 behaviour. The base set = the run-4 page + the four b8 flags. Sections:
//   nums    EV.outcomeNums: the numbers of her clauses that name the forecast or hold the verdict words, never its p
//   held    nB1 t4 «اون داوری رو قبول ندارم؛ شد — یکی از کارتن‌ها شکسته بود، وگرنه ۲۲ تا بس بود» (every real-model sample): n1 stays miss,
//           marked disputed (her verdict, her words, the numbers 23 / 22), no card; flag off ⇒ hit (the b8 behaviour the ruling refused)
//   look    look-alikes: tD2 t13 «نشد» (no recorded numbers ⇒ FCEV2 books, no card); her fix that gives the outcome another number
//           (the model's fix_value on the recorded outcome words) ⇒ booked; the same verdict again ⇒ nothing; a row settled before the
//           flag (no outcomeNums) ⇒ FCEV2 as is; the recorded t4 (no items) ⇒ nothing
//   prompt  the model's prompt and context are byte-equal with and without FCEV3 (the samples of b8 are samples of b9)
//   runs    over the 487 recorded turns of runs 1–4: FCEV3 changes no turn (FC effect, page question, skip / drop) and no verdict
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs'), path = require('path');
const R = require('./ml2_fc_replay.js');
let pass = 0; const fails = [], sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.stack || e)); } }
const J = x => JSON.stringify(x);
const B8 = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV', 'ML2_FC',
  'ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2',
  'ML2_FCTOL3', 'ML2_A13B', 'ML2_FCASK3', 'ML2_FCMISS2', 'ML2_FCBIND', 'ML2_FCHOLD', 'ML2_FCHELD2',
  'ML2_FCEV2', 'ML2_FCUPD', 'ML2_FCREAD3', 'ML2_A13C'];
const B9 = ['ML2_FCEV3'];
const K = n => n === 1 ? R.KIT0 : path.join(R.KIT0, '..', 'run' + n), K4 = K(4);
const PB = n => path.join(R.KIT0, '..', n);
const rep = (sid, extra, kit, opts) => R.replay(sid, B8.concat(extra || []), kit || K4, Object.assign({ remap: true }, opts || {}));
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fcq = (res, re) => res.fc.find(f => re.test(String(f.q))) || {};
const has = (L, re) => (L || []).some(x => re.test(x));
const recOf = (sid, t, kit) => { const D = path.join(kit || K4, sid, 'ml2rec'); return fs.readdirSync(D).filter(x => /\.json$/.test(x)).map(x => JSON.parse(fs.readFileSync(path.join(D, x), 'utf8'))).filter(r => r.turn === t)[0]; };
const outAt = (sid, t, edit, kit) => { const o = JSON.parse(J(recOf(sid, t, kit).out)); if (edit) edit(o); return o; };
/* the real-model samples of a turn: probe_b9 (this builder's) and probe_b8 (the same context) — run4_<sid>_t<turn>[_s<k>].json */
const samples = (sid, t) => ['probe_b9', 'probe_b8'].filter(d => fs.existsSync(PB(d))).flatMap(d => fs.readdirSync(PB(d)).filter(f => new RegExp('^run4_' + sid + '_t' + t + '(_s\\d+)?\\.json$').test(f)).map(f => ({ f: d + '/' + f, y: JSON.parse(fs.readFileSync(path.join(PB(d), f), 'utf8')) }))).filter(x => x.y.ok);

guard('nums', () => {
  const V = R.load([]).APP.V50, EV = R.load([]).EV;
  ok(typeof EV.outcomeNums === 'function', 'EV.outcomeNums exists');
  if (typeof EV.outcomeNums !== 'function') return;
  ok(J(EV.outcomeNums(V, '۲۲ کارتن بسه', 75, '۲۳ تا کارتن رفت. اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.', 'اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.')) === J([23]), 'nB1 u3: [23] (the clause that names «کارتن»; 75 is the p) :: ' + J(EV.outcomeNums(V, '۲۲ کارتن بسه', 75, '۲۳ تا کارتن رفت. اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.', 'اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.')));
  ok(J(EV.outcomeNums(V, 'باربری تا عصرِ شنبه وسایل رو می‌رسونه رشت', 80, 'باربری اومد، عصرِ شنبه سرِ وقت. خونهٔ رشت هم از پنج‌شنبه خالی بود.', 'باربری اومد، عصرِ شنبه سرِ وقت')) === J([]), 'tD2 u12: no outcome number');
  ok(J(EV.outcomeNums(V, 'هزینهٔ اسباب‌کشی هم حدودِ ۴۰ میلیون میشه', 35, 'دربارهٔ هزینه: ۴۳ برای من یعنی نشد، سقفم ۴۰ بود.', '۴۳ برای من یعنی نشد')).indexOf(43) >= 0, 'tD2 u17: 43 on record for the cost row');
  ok(J(EV.outcomeNums(V, '۲۲ کارتن بسه', 75, 'امروز بارون اومد، ۱۲ درجه بود.', 'شد')) === J([]), 'a number in a clause that names nothing of the forecast is not its outcome');
});

guard('held', () => {
  const S = samples('nB1', 4); ok(S.length >= 3, '≥ 3 real-model samples of nB1 t4 :: ' + S.length);
  S.forEach(({ f, y }) => {
    const on = rep('nB1', B9, K4, { subst: { 4: y.out } }), off = rep('nB1', [], K4, { subst: { 4: y.out } }), n1 = fcq(on, /کارتن/), d = n1.disputed || {};
    ok(n1.outcome === 'miss' && d.verdict === 'hit' && J(d.outcome) === J([23]) && J(d.claim) === J([22]) && d.kept === 'miss', f + ': n1 stays miss, disputed (hers hit, 23 on record vs 22) :: ' + J(n1));
    ok(!on.turns.some(t => t.ask), f + ': no card on any nB1 turn :: ' + J(on.turns.map(t => t.ask)));
    ok(fcq(off, /کارتن/).outcome === 'hit' && !fcq(off, /کارتن/).disputed, f + ': flag off ⇒ hit (b8: FCEV2 books her objection) :: ' + J(fcq(off, /کارتن/)));
    ok(J(R.calibOf(on)) === J(R.labelCalib('nB1', K4)), f + ': calibration = the hand count (miss 75) :: ' + J([R.calibOf(on), R.labelCalib('nB1', K4)]));
  });
  const rec = rep('nB1', B9); ok(J(fcq(rec, /کارتن/).onums) === J([23]) && fcq(rec, /کارتن/).outcome === 'miss' && !fcq(rec, /کارتن/).disputed, 'recorded: the row keeps 23 as its outcome on record at t3; t4 (no items) changes nothing :: ' + J(fcq(rec, /کارتن/)));
  ok(!fcq(rep('nB1'), /کارتن/).onums, 'flag off: no outcomeNums on the row (the b8 shape)');
});

guard('look', () => {
  const S = samples('tD2', 13); ok(S.length >= 3, '≥ 3 real-model samples of tD2 t13 :: ' + S.length);
  S.forEach(({ f, y }) => {
    const on = rep('tD2', B9, K4, { subst: { 13: y.out } }), m1 = fcq(on, /باربری/);
    ok(m1.outcome === 'miss' && !m1.disputed && fcq(on, /خونهٔ رشت/).outcome === 'hit' && !T(on, 13).ask && !T(on, 14).ask, f + ': no recorded numbers ⇒ her «نشد» booked (FCEV2), تخلیه hit, no card t13 / t14 :: ' + J([m1, T(on, 13).ask, T(on, 14).ask]));
  });
  /* her fix that gives the outcome another number (the model reads «۲۲ تا بس بود» as her fixed value of «۲۳ تا کارتن رفت») ⇒ the record changes ⇒ booked */
  const y = (samples('nB1', 4)[0] || {}).y; if (!y) return;
  const fixN = JSON.parse(J(y.out)); fixN.retract = [Object.assign({}, fixN.retract[0], { target: { kind: 'said', id: '', msg_id: 'u3', old_span: '۲۳ تا کارتن رفت.' }, fix_span: '۲۲ تا بس بود', fix_value: '22' })];
  const nn = rep('nB1', B9, K4, { subst: { 4: fixN } });
  ok(fcq(nn, /کارتن/).outcome === 'hit' && !fcq(nn, /کارتن/).disputed, 'her fix gives the outcome another number (fix_value 22 for «۲۳ تا کارتن رفت») ⇒ hers booked, not disputed :: ' + J(fcq(nn, /کارتن/)));
  /* the same verdict again (miss) ⇒ nothing changes, nothing disputed */
  const same = JSON.parse(J(y.out)); same.fcast_verdict = [Object.assign({}, same.fcast_verdict[0], { outcome: 'miss' })]; same.retract = [];
  const sm = rep('nB1', B9, K4, { subst: { 4: same } }); ok(fcq(sm, /کارتن/).outcome === 'miss' && !fcq(sm, /کارتن/).disputed && !T(sm, 4).ask, 'the same verdict again: nothing changes :: ' + J(fcq(sm, /کارتن/)));
  /* her objection with no retract (the model's verdict item only: FCEV2 builds the fix) ⇒ held the same way */
  const only = JSON.parse(J(y.out)); only.retract = [];
  const ov = rep('nB1', B9, K4, { subst: { 4: only } }); ok(fcq(ov, /کارتن/).outcome === 'miss' && (fcq(ov, /کارتن/).disputed || {}).verdict === 'hit' && !T(ov, 4).ask, 'verdict item only (no retract): held, disputed, no card :: ' + J(fcq(ov, /کارتن/)));
  /* a row settled before the flag (no outcome numbers on it) ⇒ FCEV2 as is: the log of the replay, nums9 stripped, folded again */
  const L = R.load(B8.concat(B9)), lg = rep('nB1', B9, K4, { subst: { 4: y.out }, log: true }).log;
  ok(Array.isArray(lg) && lg.some(e => e.kind === 'Verdict' && e.payload.nums9), 'the t3 Verdict carries nums9 under the flag');
  const lg0 = JSON.parse(J(lg)); lg0.forEach(e => { if (e.kind === 'Verdict') delete e.payload.nums9; });
  const f0 = (L.EV.fold(lg0, {}).state.fcasts || []).find(x => /کارتن/.test(x.q)) || {};
  ok(f0.outcome === 'hit' && !f0.disputed, 'settled before the flag (no outcome numbers on record) ⇒ FCEV2 books hers :: ' + J(f0));
  const f1 = (L.EV.fold(lg, {}).state.fcasts || []).find(x => /کارتن/.test(x.q)) || {};
  ok(f1.outcome === 'miss' && f1.disputed, 'the same log with its numbers ⇒ held');
});

guard('prompt', () => {
  const a = R.replay('nB1', B8, K4, { ctxAt: 4, remap: true }), b = R.replay('nB1', B8.concat(B9), K4, { ctxAt: 4, remap: true });
  ok(J(a.ctx) === J(b.ctx), 'nB1 t4: the model context is the same with and without FCEV3');
  const pa = a.M.X.prompt(a.ctx, {}), pb = b.M.X.prompt(b.ctx, {}); ok(pa.system === pb.system && pa.user === pb.user, 'nB1 t4: the prompt is byte-equal');
  const c = R.replay('tD2', B8, K4, { ctxAt: 13, remap: true }), d = R.replay('tD2', B8.concat(B9), K4, { ctxAt: 13, remap: true });
  ok(J(c.ctx) === J(d.ctx) && c.M.X.prompt(c.ctx, {}).user === d.M.X.prompt(d.ctx, {}).user, 'tD2 t13: the same context and prompt');
});

guard('runs', () => {
  /* every recorded turn of runs 1–4: b8 set vs b8 + FCEV3 — no turn changes, and no row's verdict or p */
  const got = [];
  for (const n of [1, 2, 3, 4]) for (const sid of R.SIDS) {
    const a = rep(sid, [], K(n)), b = rep(sid, B9, K(n));
    const sig = t => J([t.ev || [], t.ask ? [t.ask.kind, t.ask.field, t.ask.span] : null, t.skip || [], t.drop || []]);
    b.turns.forEach(tb => { const ta = a.turns.find(x => x.t === tb.t) || {}; if (sig(ta) !== sig(tb)) got.push('run' + n + ' ' + sid + ' t' + tb.t); });
    const fa = J(a.fc.map(f => [f.id, f.p, f.outcome])), fb = J(b.fc.map(f => [f.id, f.p, f.outcome])); if (fa !== fb) got.push('run' + n + ' ' + sid + ' rows');
    if (b.fc.some(f => f.disputed)) got.push('run' + n + ' ' + sid + ' disputed');
  }
  ok(J(got) === J([]), 'FCEV3 changes no recorded turn :: ' + J(got));
});

console.log(Object.keys(sect).map(k => k + ' ' + sect[k].pass + '/' + (sect[k].pass + sect[k].fail)).join(' · '));
if (fails.length) { console.log('FAILED ' + fails.length + ' / passed ' + pass); fails.forEach(f => console.log(' ✗ ' + f)); process.exit(1); }
console.log('test_ml2_b9: ' + pass + ' checks — NO ERRORS');
