// ml2-b1 (docs/tours/polya-batch1/runners/ML2B1.md items 1, 2, 3, 5, 7): red-first tests for the first ML2 builder after the real-model
// arm. Plain node, no browser, no model. Each section FAILS on ml2-gem cc9a35da and passes after; every rule is also checked two-sided
// (what must stay as it was). Sections:
//   g15     a fix of a datum written under a scale word carries that scale («متری ۱۶۰ هزار» ⇒ «۱۷۰» = 170 000); never 170; ask when
//           her words do not show the scale
//   g10     a retract / replacing datum with a unit keeps it: «۲۵ متر بر ثانیه» on a km/h datum (compound unit, exact ratio 3.6)
//   g11     a replacing datum + a retract of the same target in one message are ONE correction — no no-op refusal, no lost unit
//   g14     «۲ و ۴ دهم» reads 2.4 (a mixed number): the checked line is kept and marked ✗, not dropped
//   goal    goal_update.text: her span's words, or (a parameter-only change) the open goal's words with her changed number / day
//   prov    per-record provenance fixed at write time; EV49.ofProblem lists a problem's records by id, never by word overlap
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path');
const fs = require('fs');
const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const EV = require(path.join(SRC, 'a49_events.js'));
const V = require(path.join(SRC, 'a50_verify.js'));
const E = require('./test_ml2_eval_schema.js');

let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const J = x => JSON.stringify(x);
const TODAY = new Date().toISOString().slice(0, 10);   // no hard-coded date: only the order of the stamps below matters
const AT = h => TODAY + 'T' + String(h).padStart(2, '0') + ':00:00Z';

/* one message over an open context ⇒ {x: fromExtract, F: fold(base + events)} */
function run(open, text, expect, opts) {
  opts = opts || {};
  const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: opts.mid || 'm5', text }, prev: [], reply: '', open: open };
  const out = E.expand({ context: ctx, expect: Object.assign({ problem_ref: opts.pref || 'p1' }, expect) });
  const base = opts.log || EV.fromOpen(open, { at: AT(8), by: 'page', run: 'open' });
  const x = EV.fromExtract(out, ctx, { at: opts.at || AT(9), by: 'extractor@test', run: opts.run || 't5', log: base });
  const log = base.concat(x.events);
  return { x, F: EV.fold(log, {}), log };
}
const datum = (F, id) => (F.state.data || []).find(d => d.id === id) || {};
const R = (o) => Object.assign({ mode: 'fix', fix_expr: '', when: { span: '', hour: '', iso: '' }, fix_range: { lo: '', hi: '' }, rests: [] }, o);
const P1 = [{ id: 'p1', title: 'parquet', focused: true }];

/* ================= g15 ================= */
section('g15');
{ const open = { problems: P1, data: [{ id: 'd1', name: 'قیمتِ هر متر قرنیز', value: '160000', unit: '', problem_id: 'p1', value_span: '۱۶۰ هزار' }] };
  const msg = 'قیمتِ قرنیز متری ۱۶۰ نیست، ۱۷۰ ـه.';
  const fx = (v, old) => ({ retract: [R({ span: 'قیمتِ قرنیز متری ۱۶۰ نیست، ۱۷۰ ـه', target: { kind: 'datum', id: 'd1', msg_id: '', old_span: old }, fix_span: '۱۷۰', fix_value: v })] });
  let r = run(open, msg, fx('170', '۱۶۰'));
  ok(r.x.dropped.length === 0 && datum(r.F, 'd1').value === '170000', 'her bare «۱۷۰» for «۱۶۰ هزار», the old number restated bare (old_span «۱۶۰») ⇒ stored 170 000 (was 170) — got ' + datum(r.F, 'd1').value);
  ok(J(datum(r.F, 'd1').corr.map(c => c.old + '>' + c.new)) === J(['160000>170000']), 'one correction row 160 000 ⇒ 170 000');
  r = run(open, msg, fx('170000', '۱۶۰'));
  ok(r.x.dropped.length === 0 && datum(r.F, 'd1').value === '170000', 'the model reading «۱۷۰» under the carried scale (170 000) is a reading: accepted (was refused «not a reading»)');
  r = run(open, msg, fx('170', ''));
  ok(datum(r.F, 'd1').value === '160000' && r.x.dropped.some(d => d.field === 'retract' && /scale/.test(d.reason)) && r.x.asks.some(a => a.field === 'retract'), 'no old_span: two readings stay possible ⇒ nothing stored, ONE closed question (irreversible) — never 170');
  r = run(open, 'قیمتِ قرنیز متری ۱۶۰ هزار نیست، ۱۷۰ هزاره.', { retract: [R({ span: 'قیمتِ قرنیز متری ۱۶۰ هزار نیست، ۱۷۰ هزاره', target: { kind: 'datum', id: 'd1', msg_id: '', old_span: '۱۶۰ هزار' }, fix_span: '۱۷۰ هزاره', fix_value: '170000' })] });
  ok(datum(r.F, 'd1').value === '170000' && r.x.dropped.length === 0, 'two-sided: a fix with its own scale word reads as before (170 000)');
  const open2 = { problems: P1, data: [{ id: 'd1', name: 'n', value: '160', unit: '', problem_id: 'p1', value_span: '۱۶۰' }] };
  r = run(open2, msg, fx('170', '۱۶۰'));
  ok(datum(r.F, 'd1').value === '170', 'two-sided: a datum without a scale word takes her bare number (170)');
  r = run(open, msg, { parts: { unknown: [], conditions: [], whole: '', data: [{ id: 'n1', span: '۱۷۰ ـه', name: 'قیمت', value: '170', value_span: '۱۷۰', unit: '', problem_ref: 'p1', replaces: 'd1' }] } });
  ok(datum(r.F, 'd1').value === '160000' && r.x.dropped.some(d => d.field === 'parts.data' && /scale/.test(d.reason)), 'a replacing datum «۱۷۰» for «۱۶۰ هزار» with nothing in her words to show the scale is not stored (never 170)');
}

/* ================= g10 ================= */
section('g10');
{ const open = { problems: P1, data: [{ id: 'd2', name: 'سرعتِ ماشین', value: '72', unit: 'کیلومتر بر ساعت', problem_id: 'p1', value_span: '۷۲' }] };
  const msg = 'سرعتش هم ۷۲ کیلومتر بر ساعت نبود، ۲۵ متر بر ثانیه بود.';
  const dat = { id: 'n1', span: '۲۵ متر بر ثانیه بود', name: 'سرعتِ ماشین', value: '25', value_span: '۲۵', unit: 'متر بر ثانیه', problem_ref: 'p1', replaces: 'd2' };
  const ret = R({ span: 'سرعتش هم ۷۲ کیلومتر بر ساعت نبود، ۲۵ متر بر ثانیه بود', target: { kind: 'datum', id: 'd2', msg_id: '', old_span: '۷۲ کیلومتر بر ساعت' }, fix_span: '۲۵ متر بر ثانیه', fix_value: '25' });
  let r = run(open, msg, { parts: { unknown: [], conditions: [], whole: '', data: [dat] }, retract: [ret] });
  const d = datum(r.F, 'd2');
  ok(d.value === '90' && d.unit === 'کیلومتر بر ساعت', 'replaces + retract: 25 m/s on the km/h datum ⇒ 90 km/h, the exact ratio (was 25 «km/h») — got ' + d.value + ' ' + d.unit);
  ok(r.F.state.asks.filter(a => a.target === 'd2').length === 0 && !r.F.trail.some(t => /several units/.test(t.reason || '')), 'the compound unit is ONE unit: no «several units» question (was asked)');
  ok(datum(r.F, 't5#n1').value === '25' && datum(r.F, 't5#n1').unit === 'متر بر ثانیه', 'the replacing datum keeps her value and unit verbatim (25 m/s)');
  r = run(open, msg, { parts: { unknown: [], conditions: [], whole: '', data: [dat] } });
  ok(datum(r.F, 'd2').value === '90' && datum(r.F, 'd2').unit === 'کیلومتر بر ساعت', 'replaces alone carries its own unit to the fix ⇒ 90 km/h (was 25 km/h)');
  const open3 = { problems: P1, data: [{ id: 'd4', name: 'وزن', value: '3', unit: 'کیلو', problem_id: 'p1', value_span: '۳ کیلو' }] };
  r = run(open3, 'وزنش ۳ کیلو نبود، ۴ متر بود.', { parts: { unknown: [], conditions: [], whole: '', data: [{ id: 'n1', span: '۴ متر بود', name: 'وزن', value: '4', value_span: '۴', unit: 'متر', problem_ref: 'p1', replaces: 'd4' }] } });
  ok(datum(r.F, 'd4').value === '3' && r.F.state.asks.some(a => a.target === 'd4' && /incommensurable/.test(a.why)), 'two-sided: an incommensurable unit is refused with ONE question, the value stays');
}

/* ================= g11 ================= */
section('g11');
{ const open = { problems: P1, data: [{ id: 'd3', name: 'ارتفاعِ بار', value: '1.6', unit: '', problem_id: 'p1', value_span: '۱.۶' }] };
  const msg = 'اولش گفتم ارتفاعِ بار ۱.۶ـه؛ ۱۶۰ سانت نبود، ۱۵۰ سانته.';
  const r = run(open, msg, { parts: { unknown: [], conditions: [], whole: '', data: [{ id: 'n1', span: '۱۵۰ سانته', name: 'ارتفاعِ بار', value: '150', value_span: '۱۵۰', unit: 'سانت', problem_ref: 'p1', replaces: 'd3' }] },
    retract: [R({ span: '۱۶۰ سانت نبود، ۱۵۰ سانته', target: { kind: 'datum', id: 'd3', msg_id: '', old_span: '۱.۶' }, fix_span: '۱۵۰ سانته', fix_value: '150' })] });
  const d = datum(r.F, 'd3');
  ok(d.value === '150' && d.unit === 'سانت', 'the unit is kept: 150 cm (was 150 with unit "") — got ' + d.value + ' «' + d.unit + '»');
  ok(r.F.state.corrections.filter(c => c.target.id === 'd3').length === 1 && !r.F.trail.some(t => t.status === 'refused' && /no-op/.test(t.reason || '')), 'ONE correction, applied by the retract; no no-op refusal (was: the replaces fix lost the unit, the retract refused as a no-op)');
}

/* ================= g14 ================= */
section('g14');
{ ok(V.hasReading('۲ و ۴ دهم', 2.4) && V.hasReading('۷ و ۵ دهم', 7.5) && V.hasReading('سه و یک چهارم', 3.25), '«۲ و ۴ دهم» 2.4, «۷ و ۵ دهم» 7.5, «سه و یک چهارم» 3.25 are readings (were not)');
  ok(V.hasReading('۲ و ۴ دهم', 6) && V.hasReading('۴ دهم', 0.4) && V.hasReading('فصلِ سوم', 3) && !V.hasReading('فصلِ سوم', 1 / 3), 'two-sided: the old readings stay (6, 0.4, the ordinal 3); a lone ordinal is no fraction of one');
  const msg = 'زمانِ کار: ۱۵ ÷ ۲ = ۷ و ۵ دهم ساعت، ۱۰ ÷ ۴ = ۲ و ۴ دهم ساعت.';
  const C = (id, span, expr, res, rs) => ({ id, span, expr, inputs: [], result: res, result_span: rs, approx: false, approx_span: '', problem_ref: 'p1', replaces: '' });
  const r = run({ problems: P1 }, msg, { calc: [C('c1', '۱۵ ÷ ۲ = ۷ و ۵ دهم ساعت', '15/2', '7.5', '۷ و ۵ دهم'), C('c2', '۱۰ ÷ ۴ = ۲ و ۴ دهم ساعت', '10/4', '2.4', '۲ و ۴ دهم')] });
  const c1 = r.F.state.calcs.find(c => c.id === 't5#c1'), c2 = r.F.state.calcs.find(c => c.id === 't5#c2');
  ok(r.x.dropped.length === 0 && c2 && c2.ok === false && c2.result === '2.4', 'the line «۱۰ ÷ ۴ = ۲ و ۴ دهم» is kept and marked ✗ (2.5 ≠ 2.4; was dropped and never marked)');
  ok(c1 && c1.ok === true && c1.exact === true, '«۱۵ ÷ ۲ = ۷ و ۵ دهم» ✓ exact (was dropped)');
}

/* ================= goal ================= */
section('goal');
{ const gu = (open, msg, text, span) => run(open, msg, { goal_update: { text, span } });
  let r = gu({ goal: { text: 'نوشتنِ کلِ فصلِ ۳' } }, 'هدفِ جلسه را از «نوشتنِ کلِ فصل» به «نوشتنِ طرحِ کلیِ فصل» تغییر می‌دهم.', 'نوشتنِ طرحِ کلیِ فصلِ ۳', 'هدفِ جلسه را از «نوشتنِ کلِ فصل» به «نوشتنِ طرحِ کلیِ فصل» تغییر می‌دهم');
  ok(r.x.dropped.some(d => d.field === 'goal_update') && r.x.asks.some(a => a.field === 'goal_update') && !r.x.events.some(e => e.kind === 'GoalUpdate'), 'a goal text with an open-goal word kept beside a changed WORDING («… فصلِ ۳») is dropped, one question (was booked)');
  r = gu({ goal: { text: 'قبولی در مرحلهٔ دوم' } }, 'هدف رو بالاتر می‌برم: نه فقط قبولی، مدالِ نقره.', 'مدالِ نقره در مرحلهٔ دوم', 'هدف رو بالاتر می‌برم: نه فقط قبولی، مدالِ نقره');
  ok(r.x.dropped.some(d => d.field === 'goal_update'), '«مدالِ نقره در مرحلهٔ دوم» for «… نه فقط قبولی، مدالِ نقره» is dropped (was booked)');
  r = gu({ goal: { text: 'قبولی در مرحلهٔ دوم' } }, 'هدف رو بالاتر می‌برم: نه فقط قبولی، مدالِ نقره.', 'مدالِ نقره', 'هدف رو بالاتر می‌برم: نه فقط قبولی، مدالِ نقره');
  ok(r.x.events.some(e => e.kind === 'GoalUpdate') && !r.x.dropped.length, 'two-sided: her own words («مدالِ نقره») are booked');
  r = gu({ goal: { text: 'تمام‌کردنِ پایان‌نامه تا آخرِ دی' } }, 'مهلتِ هدفم رو از آخرِ دی بردم آخرِ بهمن.', 'تمام‌کردنِ پایان‌نامه تا آخرِ بهمن', 'مهلتِ هدفم رو از آخرِ دی بردم آخرِ بهمن');
  ok(r.x.events.some(e => e.kind === 'GoalUpdate'), 'two-sided: a parameter-only change (a day) keeps the open goal\'s words (ruling go13) — booked');
  r = gu({ goal: { text: 'کم کردنِ ۵ کیلو تا خرداد' } }, 'هدفم کم کردنِ ۳ کیلوئه.', 'کم کردنِ ۳ کیلو تا خرداد', 'هدفم کم کردنِ ۳ کیلوئه');
  ok(r.x.events.some(e => e.kind === 'GoalUpdate'), 'two-sided: a parameter-only change (a number) keeps the open goal\'s words — booked');
  const bad = []; let n = 0;
  E.loadAll().forEach(c => { const L = E.expand(c); if (!(L.goal_update && L.goal_update.text)) return; n++; const og = (c.context.open || {}).goal; const w = (V.goalWordsOk || (() => 'no V50.goalWordsOk'))(L.goal_update.text, L.goal_update.span, og ? (og.text || og) : ''); if (w) bad.push(c.id + ': ' + w); });
  ok(n >= 19 && !bad.length, 'every labelled goal_update of the eval set (' + n + ') passes the rule (no correct item dropped)' + (bad.length ? ': ' + bad.join(' | ') : ''));
}

/* ================= prov ================= */
section('prov');
{ const open = { problems: [{ id: 'p1', title: 'parquet', focused: true }, { id: 'p2', title: 'curtain', focused: false }] };
  const D = (id, span, name, v, pr) => ({ id, span, name, value: v, value_span: v === '12' ? '۱۲' : '۳', unit: 'متر', problem_ref: pr, replaces: '' });
  let r = run(open, 'اتاق ۱۲ متره و پرده ۳ متر.', { parts: { unknown: ['اتاق'], conditions: [], whole: '', data: [D('n1', 'اتاق ۱۲ متره', 'اتاق', '12', 'p1'), D('n2', 'پرده ۳ متر', 'پرده', '3', 'p2')] } }, { run: 't1', at: AT(9) });
  const pv = r.F.state.prov || {}, part = Object.keys(pv).find(k => pv[k].view === 'parts');
  ok(pv['t1#n1'] && pv['t1#n1'].problem_id === 'p1' && pv['t1#n1'].from === 'item' && pv['t1#n2'] && pv['t1#n2'].problem_id === 'p2' && pv['t1#n2'].from === 'item', 'provenance at write time: each datum under the problem it names (p1, p2; «item»)');
  ok(part && pv[part].problem_id === 'p1' && (pv[part].from === 'message' || (E.SCHEMA.properties.v.const !== 'ml2.x5' && pv[part].from === 'item')), 'an unknown on the message\'s problem (p1; «message» under x5 — under ml2.x6 every part names its problem, the expansion writes the message\'s: «item»)');
  const openB = { problems: open.problems, data: [{ id: 't1#n1', name: 'اتاق', value: '12', unit: 'متر', problem_id: 'p1', value_span: '۱۲' }, { id: 't1#n2', name: 'پرده', value: '3', unit: 'متر', problem_id: 'p2', value_span: '۳' }] };
  const r2 = run(openB, 'نه، اتاق ۱۴ متره.', { retract: [R({ span: 'اتاق ۱۴ متره', target: { kind: 'datum', id: 't1#n1', msg_id: '', old_span: '' }, fix_span: '۱۴ متره', fix_value: '14' })] }, { pref: 'p2', run: 't2', at: AT(10), mid: 'm6', log: r.log });
  const pv2 = r2.F.state.prov || {}; pv2['t1#n1'] = pv2['t1#n1'] || {};
  ok(datum(r2.F, 't1#n1').value === '14' && pv2['t1#n1'].problem_id === 'p1' && pv2['t1#n1'].ev === (pv['t1#n1'] || {}).ev, 'a later fix written while another problem is current never moves the record: still p1, the same write event');
  const of1 = (EV.ofProblem || (() => []))(r2.F.state, 'p1').filter(x => x.view === 'data').map(x => x.id), of2 = (EV.ofProblem || (() => []))(r2.F.state, 'p2').map(x => x.id);
  ok(J(of1) === J(['t1#n1']) && J(of2) === J(['t1#n2']), 'EV49.ofProblem lists each problem\'s records by id (p1: the room, p2: the curtain)');
  const r3 = run(openB, 'پرده رو برای اتاق می‌خوام، ۳ متر.', { parts: { unknown: [], conditions: [], whole: '', data: [D('n1', 'پرده رو برای اتاق می‌خوام، ۳ متر', 'پرده', '3', 'p2')] } }, { run: 't3', at: AT(11), mid: 'm7', log: r2.log });
  ok((EV.ofProblem || (() => []))(r3.F.state, 'p1').map(x => x.id).indexOf('t3#n1') < 0, 'a p2 record whose words name p1\'s room is NOT p1\'s (no word overlap anywhere)');
  const r4 = run(openB, 'یه چیزِ دیگه: ۱۲ متر.', { parts: { unknown: [], conditions: [], whole: '', data: [D('n1', '۱۲ متر', 'x', '12', 'none')] } }, { pref: 'none', run: 't4', at: AT(12), mid: 'm8', log: r3.log });
  ok(((r4.F.state.prov || {})['t4#n1'] || {}).from === 'none' && !['p1', 'p2'].some(p => (EV.ofProblem || (() => []))(r4.F.state, p).some(x => x.id === 't4#n1')), 'a record booked with no problem belongs to none');
  const k = r2.log.find(e => e.kind === 'Correction' && e.payload.target.id === 't1#n1'), withUndo = EV.fold(r2.log.concat([EV.event('Undo', { id: 'ev_u1', at: AT(10).replace(':00:00', ':30:00'), src_msg: 'm6', span: '', problem_id: '', by: 'her', run: 'u', supersedes: k.id, payload: { corr_id: k.payload.corr_id } })]), {}), without = EV.fold(r2.log.filter(e => e.id !== k.id), {});
  ok(withUndo.state.prov !== undefined && J(withUndo.state.prov) === J(without.state.prov), 'take-back: fold(log + Undo(k)).prov = fold(log − k).prov');
  ok(EV.fromOpen(open, { at: 'x', by: 'page', run: 'open' }).every(e => !('prob_from' in e)), 'two-sided: the page\'s own open records carry no prob_from (their problem is the page\'s, as before)');
}

for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(8) + String(s.pass).padStart(5) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
