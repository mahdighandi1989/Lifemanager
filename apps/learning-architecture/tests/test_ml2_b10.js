// ml2-b10 (docs/tours/polya-batch1/runners/ML2B10.md — the coordinator's ruling on ML2FC run 5, reports/ml2fc/ruling_run5.md): red-first
// tests of ML2_A13D, ML2_FCHELDV and ML2_FCSUBJ from the RECORDED run-5 turns (docs/tours/polya-batch1/kit/ml2fc/run5/<sid>/ml2rec) and the
// real-model samples of probe_b10, replayed by tests/ml2_fc_replay.js through the shadow's own SH.context + SH.step. Plain node, no browser,
// no model. Every flag is OFF by default; each flag-ON check FAILS on ml2fc-run5 186cd0ec (LLA_SRC=<that checkout's src>); flag OFF ⇒
// exactly the b9 behaviour. The base set = the run-5 page (b9's 30 rule flags). Sections:
//   card    EV.cardFc: the forecast a hit / miss card on her words is about — every recorded card of runs 2–5 that has one, and none when
//           no forecast is told apart
//   settle  s31 t12 «شد؛ برای من مرتبه و رقمِ اول کافیه» (the recorded verdict + answer to the parked t10 card, the t11 resend between):
//           the n=100 row ⇐ hit, the card closes, no line; flag off ⇒ held (the run-5 defect)
//   look    look-alikes: her words fit the parked card but the verdict is about ANOTHER forecast (F5) ⇒ held (+ the line); a resend that
//           changed something (another text that booked a result) ⇒ held; her «no» to the card ⇒ held; a second open card ⇒ held;
//           a card with no forecast told apart ⇒ held
//   heldv   FCHELDV: the held verdict of s31 t12 (A13D off) ⇒ x.heldV {why a13}; run-1 dB2 t4 «آره شد دیگه!» (FCSURE's quiet hold) ⇒
//           {why part}; flag off ⇒ none
//   subj    FCSUBJ: run-5 dB2 t2 «حدودِ ۶٫۵ بشه» ⇒ row.subj «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه», the claim q unchanged; a leading particle
//           («و لیسنینگِ …») and her due words (s31 t5 «تا آخرِ همین هفته») are never taken; flag off ⇒ no subj
//   samples the real-model samples (probe_b10): s31 t12 ×3 (+ the recorded one) ⇒ the n=100 row hit, its card closed; s31 t10 ×3 ⇒ the card
//           carries t6#fc1 and the recorded t12 then settles; dB2 t2 ×3 ⇒ the writing row names «رایتینگ» (q or subj)
//   prompt  the model's prompt and context are byte-equal with and without the b10 flags (s31 t10 / t12, dB2 t2 / t8)
//   runs    over the recorded turns of runs 1–5: the b10 flags change only the named turns (s31 t12 of run 5, the run-1 dB2 t4 line), the
//           notes, the subj of the rows and the cards that close with their settled forecast
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const R = require('./ml2_fc_replay.js');
let pass = 0; const fails = [], sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.stack || e)); } }
const J = x => JSON.stringify(x);
const B9 = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV', 'ML2_FC',
  'ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2',
  'ML2_FCTOL3', 'ML2_A13B', 'ML2_FCASK3', 'ML2_FCMISS2', 'ML2_FCBIND', 'ML2_FCHOLD', 'ML2_FCHELD2',
  'ML2_FCEV2', 'ML2_FCUPD', 'ML2_FCREAD3', 'ML2_A13C', 'ML2_FCEV3'];
const B10 = ['ML2_A13D', 'ML2_FCHELDV', 'ML2_FCSUBJ'];
const K = n => n === 1 ? R.KIT0 : path.join(R.KIT0, '..', 'run' + n), K5 = K(5);
const PB = path.join(R.KIT0, '..', 'probe_b10');
const rep = (sid, extra, kit, opts) => R.replay(sid, B9.concat(extra || []), kit || K5, Object.assign({ remap: true }, opts || {}));
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fcq = (res, re) => res.fc.find(f => re.test(String(f.q))) || {};
const recs = (sid, kit) => { const D = path.join(kit || K5, sid, 'ml2rec'); return fs.readdirSync(D).filter(x => /\.json$/.test(x)).map(x => ({ f: x, r: JSON.parse(fs.readFileSync(path.join(D, x), 'utf8')) })); };
const recOf = (sid, t, kit) => recs(sid, kit).filter(x => x.r.turn === t)[0].r;
const outAt = (sid, t, edit, kit) => { const o = JSON.parse(J(recOf(sid, t, kit).out)); if (edit) edit(o); return o; };
const N100 = /n=۱۰۰/, A1 = /هیچ عاملی/;
/* a copy of a run-5 scenario's recordings with some turns edited (her text and the model's output) — a look-alike the run never had */
function kitWith(sid, edits) {
  const D = fs.mkdtempSync(path.join(os.tmpdir(), 'ml2b10_')), O = path.join(D, sid, 'ml2rec'); fs.mkdirSync(O, { recursive: true });
  recs(sid).forEach(({ f, r }) => { if (edits[r.turn]) edits[r.turn](r); fs.writeFileSync(path.join(O, f), J(r)); });
  return D; }
const samples = (sid, t) => fs.existsSync(PB) ? fs.readdirSync(PB).filter(f => new RegExp('^run5_' + sid + '_t' + t + '(_s\\d+)?\\.json$').test(f)).map(f => ({ f: 'probe_b10/' + f, y: JSON.parse(fs.readFileSync(path.join(PB, f), 'utf8')) })).filter(x => x.y.ok) : [];

guard('card', () => {
  const M = R.load([]), V = M.APP.V50, EV = M.EV;
  ok(typeof EV.cardFc === 'function', 'EV.cardFc exists'); if (typeof EV.cardFc !== 'function') return;
  const C = [[5, 's31', 10, 't6#fc1'], [5, 'pwC2', 12, 't11#fc1'], [5, 'tD2', 10, 't4#fc2'], [5, 's32', 6, 't4#fc2'], [5, 'dB3', 5, 't2#fc2'], [5, 'dB3', 8, 't2#fc1'], [3, 's31', 10, 't6#fc1'], [4, 'dB2', 8, 't2#fc2']];
  C.forEach(([k, sid, t, want]) => { const r = recOf(sid, t, K(k)), u = (r.out.uncertain || []).filter(x => x.field === 'fcast_verdict')[0] || {};
    ok(EV.cardFc(V, String(u.span), r.ctx.open.fcasts) === want, 'run' + k + ' ' + sid + ' t' + t + ' «' + u.span + '» ⇒ ' + want + ' :: ' + EV.cardFc(V, String(u.span), r.ctx.open.fcasts)); });
  const r5 = recOf('dB2', 8, K5), u5 = r5.out.uncertain.filter(x => x.field === 'fcast_verdict')[0];
  ok(EV.cardFc(V, u5.span, r5.ctx.open.fcasts) === '', 'run5 dB2 t8 «رایتینگ ۶» with the claim «حدودِ ۶٫۵ بشه» (no word of it) and «۷ یا بیشتر»: none told apart ⇒ ""');
  ok(EV.cardFc(V, 'شد', r5.ctx.open.fcasts) === '', 'words with no number ⇒ ""');
  const s31 = recOf('s31', 10, K5).ctx.open.fcasts;
  ok(EV.cardFc(V, '۴ تا', s31.filter(r => r.id === 't5#fc1')) === '', 'her number equal to the one number of a forecast is no other number for it ⇒ none (s31 «۴», a1 only)');
  ok(EV.cardFc(V, '۴ تا', s31) === 't6#fc1', 'with a1 out (her 4 is its own number) the ONE forecast her number is another number for (A13D settles only when the model\'s verdict names the same one)');
});

guard('settle', () => {
  const on = rep('s31', B10), off = rep('s31');
  ok(fcq(on, N100).outcome === 'hit' && (T(on, 12).ev || []).indexOf('Verdict:t6#fc1:hit') >= 0, 's31 t12: the n=100 row ⇐ hit :: ' + J(T(on, 12)));
  ok((on.cards.find(c => c[0] === 'q_which_1') || [])[1] === 'withdrawn' && (on.cards.find(c => c[0] === 'q_which_1') || [])[2] === 't6#fc1', 'the t10 card carries t6#fc1 and closes :: ' + J(on.cards));
  ok(!T(on, 12).heldV && !T(on, 12).ask, 'nothing held, no card at t12');
  ok(fcq(on, A1).outcome === '' && fcq(on, A1).p === 70, 'a1 untouched (open, 70)');
  ok(fcq(off, N100).outcome === '' && (T(off, 12).skip || []).some(x => /A13: these words are the answer to q_which_1/.test(x)), 'flag off: held (the run-5 defect) :: ' + J(T(off, 12)));
  const aOnly = rep('s31', ['ML2_A13D']); ok(fcq(aOnly, N100).outcome === 'hit', 'A13D alone settles it');
});

guard('look', () => {
  /* F5: the same words answer the parked card, but the model's verdict is about the OTHER open forecast (a1) — held, with the line */
  const f5 = rep('s31', B10, K5, { subst: { 12: outAt('s31', 12, o => { o.fcast_verdict[0].fc_id = 't5#fc1'; o.fcast_verdict[0].approx_span = ''; }) } });
  ok(fcq(f5, A1).outcome === '' && fcq(f5, N100).outcome === '', 'F5: a verdict on another forecast than the card\'s ⇒ nothing settled :: ' + J(f5.fc));
  ok((T(f5, 12).heldV || []).length === 1 && T(f5, 12).heldV[0].why === 'a13' && T(f5, 12).heldV[0].fc_id === 't5#fc1', 'F5: ONE held-verdict line (why a13) :: ' + J(T(f5, 12).heldV));
  /* a resend that changed something: t11 is another text that booked a result (no card of its own) — t12 stays held */
  const KX = kitWith('s31', { 11: r => { r.ctx.msg.text = '$4\\cdot3^{32}=7412080755407364$ رو یه بار دیگه حساب کردم.'; r.out.results = [{ span: '$4\\cdot3^{32}=7412080755407364$', kind: 'final', value: '7412080755407364', problem_ref: 'none', step: '', calc_id: '' }]; r.out.uncertain = []; } });
  const rx = rep('s31', B10, KX); ok(fcq(rx, N100).outcome === '' && (T(rx, 12).heldV || []).length === 1, 'a message between that changed something (another text, a result booked) ⇒ held + the line :: ' + J([T(rx, 11), T(rx, 12)]));
  /* the same text again but nothing in between booked? (the recorded t11 IS that) — and a between message with another text that booked nothing settles */
  const KN = kitWith('s31', { 11: r => { r.ctx.msg.text = 'یه لحظه صبر کن.'; r.out.results = []; r.out.uncertain = []; } });
  const rn = rep('s31', B10, KN); ok(fcq(rn, N100).outcome === 'hit', 'a message between that booked nothing ⇒ nothing changed ⇒ settled :: ' + J(T(rn, 12)));
  const no = rep('s31', B10, K5, { subst: { 12: outAt('s31', 12, o => { o.answers[0].value = 'no'; }) } });
  ok(fcq(no, N100).outcome === '', 'her answer «no» to the card ⇒ held :: ' + J(T(no, 12)));
  /* a second open card: the card is not the only open question */
  const K2 = kitWith('s31', { 11: r => { r.ctx.msg.text = 'تا جمعه هم حدودِ ۵ تا مثالِ دیگه حل می‌کنم؟'; r.out.results = []; r.out.uncertain = [{ field: 'fcast_verdict', span: 'تا جمعه هم حدودِ ۵ تا مثالِ دیگه حل می‌کنم؟', options: ['hit', 'miss'] }]; } });
  const r2 = rep('s31', B10, K2); ok(fcq(r2, N100).outcome === '', 'another page card shown after it ⇒ held :: ' + J([T(r2, 11).ask, T(r2, 12)]));
  /* the card told no forecast apart (dB2 run 5 «رایتینگ ۶»): nothing settles by A13D — its t9 path is the b9 one */
  ok(J(rep('dB2', B10).fc.map(f => [f.id, f.outcome, f.p])) === J(rep('dB2').fc.map(f => [f.id, f.outcome, f.p])), 'dB2 (card with no forecast told apart): the rows as b9');
  /* pwC2 t15 (run 5): «نه ببخشید، همون درسته، شد» settles g3 while the g2 card is parked (F5 in the run) — as b9 */
  ok(J(rep('pwC2', B10).fc.map(f => [f.id, f.outcome, f.p])) === J(rep('pwC2').fc.map(f => [f.id, f.outcome, f.p])), 'pwC2 run 5 (the recorded F5): the rows as b9');
});

guard('heldv', () => {
  const h = rep('s31', ['ML2_FCHELDV']); ok((T(h, 12).heldV || []).length === 1 && T(h, 12).heldV[0].why === 'a13' && T(h, 12).heldV[0].fc_id === 't6#fc1' && T(h, 12).heldV[0].outcome === 'hit', 's31 t12 (A13D off): the held verdict is reported :: ' + J(T(h, 12).heldV));
  const d = rep('dB2', ['ML2_FCHELDV'], K(1)), dt = d.turns.filter(t => t.heldV);
  ok(dt.length === 1 && dt[0].heldV[0].why === 'part' && /هر دو/.test(dt[0].heldV[0].q) && !dt[0].ask, 'run-1 dB2: ONE quiet hold reported (why part), no card :: ' + J(dt.map(t => [t.t, t.heldV])));
  ok(!rep('s31').turns.some(t => t.heldV) && !rep('dB2', [], K(1)).turns.some(t => t.heldV), 'flag off: none');
});

guard('subj', () => {
  const on = rep('dB2', ['ML2_FCSUBJ']), e2 = on.fc.find(f => f.p === 60) || {}, e3 = on.fc.find(f => f.p === 70 && /لیسنینگ/.test(f.q)) || {};
  ok(e2.q === 'حدودِ ۶٫۵ بشه' && e2.subj === 'رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه', 'dB2 t2: the claim stays the verified span, shown with her subject :: ' + J(e2));
  ok(!e3.subj, '«و لیسنینگِ …»: a leading particle is no subject — not widened :: ' + J(e3));
  const s = rep('s31', ['ML2_FCSUBJ']); ok(!fcq(s, A1).subj, 's31 t5: her due words «تا آخرِ همین هفته» are never taken :: ' + J(fcq(s, A1)));
  ok(!rep('dB2').fc.some(f => f.subj), 'flag off: no subj');
  const M = R.load([]); ok(M.EV.subjWiden(M.APP.V50, 'الف، ب ج د، ه', 'ج د', []) === 'ب ج د' || M.EV.subjWiden(M.APP.V50, 'الف، ب ج د، ه', 'ج د', []) === 'ج د', 'subjWiden returns an exact substring');
  ok(M.EV.subjWiden(M.APP.V50, 'رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه، ۶۰ درصد.', 'حدودِ ۶٫۵ بشه', ['۶۰ درصد']) === 'رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه', 'subjWiden: her clause start');
  ok(M.EV.subjWiden(M.APP.V50, 'رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه، ۶۰ درصد.', 'حدودِ ۶٫۵ بشه', ['رایتینگم']) === 'حدودِ ۶٫۵ بشه', 'subjWiden: never over another item\'s words');
});

guard('samples', () => {
  const S12 = samples('s31', 12); ok(S12.length >= 3, '≥ 3 real-model samples of s31 t12 :: ' + S12.length);
  S12.concat([{ f: 'recorded run5 t12', y: { out: recOf('s31', 12).out } }]).forEach(({ f, y }) => {
    const r = rep('s31', B10, K5, { subst: { 12: y.out } });
    ok(fcq(r, N100).outcome === 'hit' && fcq(r, A1).outcome === '' && (r.cards.find(c => c[0] === 'q_which_1') || [])[1] === 'withdrawn' && !T(r, 12).ask && !T(r, 12).heldV, f + ': the n=100 row hit, a1 open, its card closed, no card / line at t12 :: ' + J([T(r, 12), r.cards])); });
  const S10 = samples('s31', 10); ok(S10.length >= 3, '≥ 3 real-model samples of s31 t10 :: ' + S10.length);
  S10.forEach(({ f, y }) => { const r = rep('s31', B10, K5, { subst: { 10: y.out } });
    ok((r.cards.find(c => c[0] === 'q_which_1') || [])[2] === 't6#fc1' && fcq(r, N100).outcome === 'hit', f + ': the card carries t6#fc1; the recorded t12 settles it :: ' + J([T(r, 10).ask, r.cards, fcq(r, N100).outcome])); });
  const S2 = samples('dB2', 2); ok(S2.length >= 3, '≥ 3 real-model samples of dB2 t2 :: ' + S2.length);
  S2.forEach(({ f, y }) => { const r = rep('dB2', B10, K5, { subst: { 2: y.out } }), e2 = r.fc.find(x => x.p === 60) || {};
    ok(/رایتینگ/.test(String(e2.subj || e2.q)) && e2.outcome === 'miss', f + ': the writing row names «رایتینگ» (claim or as she reads it) and ends «نشد» :: ' + J(e2)); });
});

guard('prompt', () => {
  [['s31', 10], ['s31', 12], ['dB2', 2], ['dB2', 8], ['pwC2', 15]].forEach(([sid, t]) => {
    const a = rep(sid, [], K5, { ctxAt: t }), b = rep(sid, B10, K5, { ctxAt: t });
    const pa = a.M.X.prompt(a.ctx, {}), pb = b.M.X.prompt(b.ctx, {});
    ok(J(a.ctx) === J(b.ctx) && pa.system === pb.system && pa.user === pb.user, sid + ' t' + t + ': context and prompt byte-equal with and without the b10 flags'); });
});

guard('runs', () => {
  const allowed = { 'run5:s31:12': 1, 'run:dB2:4': 1 }, NOTE = /^(fcast_verdict|fcast): (A13D: the hit \/ miss card|FCSUBJ: )/;
  let n = 0; const bad = [];
  [1, 2, 3, 4, 5].forEach(k => R.SIDS.forEach(sid => { const kit = K(k), a = R.replay(sid, B9, kit, { remap: true }), b = R.replay(sid, B9.concat(B10), kit, { remap: true }), kn = k === 1 ? 'run' : 'run' + k;
    const beh = t => J([t.ev || [], t.ask ? [t.ask.kind, t.ask.field, t.ask.span] : null, (t.skip || []).filter(x => !NOTE.test(x)), t.drop || [], t.heldV || []]);
    b.turns.forEach(tb => { n++; const ta = a.turns.find(x => x.t === tb.t) || {}; if (beh(ta) !== beh(tb) && !allowed[kn + ':' + sid + ':' + tb.t]) bad.push(kn + ' ' + sid + ' t' + tb.t); });
    const row = f => [f.id, f.q, f.p, f.due, f.outcome, !!f.disputed];
    if (J(a.fc.map(row)) !== J(b.fc.map(row)) && !(kn === 'run5' && sid === 's31')) bad.push(kn + ' ' + sid + ' rows');
    b.cards.forEach(x => { const y = a.cards.find(z => z[0] === x[0]); if (y && y[1] !== x[1] && !(x[1] === 'withdrawn' && x[2] && (b.fc.find(f => f.id === x[2]) || {}).outcome) && !(kn === 'run5' && sid === 's31')) bad.push(kn + ' ' + sid + ' card ' + x[0]); }); }));
  ok(n >= 600, 'the recorded turns of runs 1–5 :: ' + n);
  ok(!bad.length, 'the b10 flags change only s31 t12 (run 5) and the run-1 dB2 t4 line (+ notes, subj, cards closing with their settled forecast) :: ' + J(bad));
});

Object.keys(sect).forEach(k => console.log('  ' + k + ': ' + sect[k].pass + ' passed, ' + sect[k].fail + ' failed'));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
