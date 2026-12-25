// ml2-b6 (runners/ML2B6.md items 5, 2, 6): the page side of the FC switch on a real page (the frozen round-33 replay B_s14 as host, as
// tests/test_ml2_fcswitch.js), the extractor output from a transport the test injects (no network, no model). Sections:
//   coach   under APP.Q31.ML2_FC the coach's own fcast_verdict action (a41 AS.DO.fcast_verdict) changes no 🎯 record and writes nothing in her
//           chat (a quiet note to the model) — ONE decider; its prompt lines list the open / settled 🎯 as context without the action;
//           OLD_FC_COACH brings the old action back, and a verdict it sets stays the store's to settle (not taken for her hand verdict);
//           with ML2_FC off everything is as before (two-sided)
//   read2   ML2_FCREAD2: the held percent's question is ONE page line naming the two readings (not «شد یا نشد»), and the ⏳ notice of
//           the same words is not repeated beside it; flag off ⇒ the ⏳ notice only
//   due2    ML2_FCDUE2: a due the model left «unresolved» (tD2 t5) is written as no due — «بی موعد», never «Invalid Date»
// Exit code 1 on any failure; prints «NO ERRORS» otherwise. ONLY=coach,read2,due2 runs some sections.
'use strict';
const path = require('path'), fs = require('fs');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');
const SCHEMA = JSON.parse(fs.readFileSync(path.join(__dirname, 'ml2_eval', 'schema.json'), 'utf8'));
const J = x => JSON.stringify(x);
let pass = 0; const fails = []; let cur = '';
const ok = (c, m) => { if (c) pass++; else fails.push('[' + cur + '] ' + m); };
const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;

/* runs in the page: her turns through SH.beforeTurn / afterTurn with given outputs, then (optionally) the coach's fcast_verdict action */
const SCENE = async ([SCH, FL, TURNS, ACT]) => {
  const SH = APP.SH52, S = APP.S, AS = APP.ASSIST, o = {}; APP.Q31 = APP.Q31 || {}; const was = Object.assign({}, APP.Q31);
  Object.keys(FL).forEach(k => { APP.Q31[k] = FL[k]; }); SH.reset();
  const deref = (x) => { while (x && x.$ref) { const d = SCH.$defs[x.$ref.replace('#/$defs/', '')]; x = Object.assign({}, d, x); delete x.$ref; } return x; };
  const emp = (x0, n) => { const x = deref(x0), t = [].concat(x.type || []); if (n === 'problem_ref') return 'none'; if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
    if (t.includes('integer')) return x.minimum > 0 ? null : 0; if (t.includes('object')) { const r = {}; (x.required || []).forEach(k => { r[k] = emp(x.properties[k], k); }); return r; }
    if (t.includes('string')) { if ('const' in x) return x.const; if (x.enum) return x.enum.includes('') ? '' : x.enum.includes('none') ? 'none' : x.enum[0]; return ''; } return null; };
  const fl = (x0, v, n) => { const x = deref(x0), t = [].concat(x.type || []); if (v === undefined) return emp(x0, n);
    if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && x.properties) { const r = {}; (x.required || []).forEach(k => { r[k] = fl(x.properties[k], v[k], k); }); return r; }
    if (t.includes('array') && Array.isArray(v) && x.items) return v.map(y => fl(x.items, y, n)); return v; };
  const OUT = (ctx, f) => fl(SCH, Object.assign({ v: SCH.properties.v.const, msg_id: ctx.msg.id }, f), '');
  let k = 0; SH.transport = (ctx) => { const f = TURNS[k].out; const g = JSON.parse(JSON.stringify(f).replace(/"@FC0"/g, JSON.stringify((ctx.open.fcasts[0] || {}).id || 'none'))); return Promise.resolve(JSON.stringify(OUT(ctx, g))); };
  const at = new Date().toISOString(), sid = 's_b6' + Math.random().toString(36).slice(2, 8), s = { id: sid, msgs: [], coach: {}, plans: [] };
  const recs = () => S.all('fcast', r => r && (r.by === 'ml2' || /^fc_ml2_/.test(String(r.id)))).map(r => ({ id: r.id, q: r.q, p: r.p, due: r.due, outcome: r.outcome || '', ml2: r.ml2 || {} }));
  try {
    for (let i = 0; i < TURNS.length; i++) {
      const t = TURNS[i].text; k = i; s.msgs.push({ role: 'user', text: t, at: at, seq: i + 1 }); SH.beforeTurn(s, t); SH.afterTurn(s, { reply: TURNS[i].reply || 'باشه.' }); await SH.idle();
      s.msgs.push({ role: 'ai', text: TURNS[i].reply || 'باشه.', at: at });
      o['rec' + (i + 1)] = recs();
      if (ACT && ACT.after === i + 1) {
        /* the coach's prompt lines about the open 🎯 of this session (before the action) */
        o.hooks = (AS.promptHooks || []).map(f => { try { return String(f(s, 'سلام') || ''); } catch (e) { return ''; } }).filter(x => /🎯 (پیش‌بینی‌های بازِ|داوری‌های) این گفت‌وگو/.test(x));
        AS._turnSession = s; const r0 = recs()[0] || {};
        const nSys = s.msgs.filter(m => m.role === 'sys').length;
        s.msgs.push({ role: 'user', text: ACT.text, at: at, seq: 90 });
        try { o.act = AS.DO.fcast_verdict({ id: r0.id, res: ACT.res, quote: ACT.quote }); } catch (e) { o.actErr = String(e.message || e); }
        o.actSys = s.msgs.filter(m => m.role === 'sys').slice(nSys).map(m => m.text); o.afterAct = recs(); AS._turnSession = null; s.msgs.pop();
      }
    }
    o.sysAll = s.msgs.filter(m => m.role === 'sys').map(m => m.text);
  } finally {
    SH.transport = null; AS._turnSession = null;
    Object.keys(APP.Q31).forEach(k2 => { if (!(k2 in was)) delete APP.Q31[k2]; }); Object.assign(APP.Q31, was);
    S.all('fcast', r => r && (r.by === 'ml2' || /^fc_ml2_/.test(String(r.id)))).forEach(r => S.del(r.id));
  }
  return o;
};
const W0 = { span: '', hour: '', iso: '' };
const FC = (span, p, ps, due) => ({ span, p, p_span: ps, due: due || W0, outcome: { span: '', verdict: '' }, problem_ref: 'none' });
const BASEF = { ML2: true, ML2_SHADOW: true, ML2_FC: true, ML2_A11: true, ML2_A13: true, ML2_FCKEEP: true, ML2_FCDUE: true, ML2_FCSURE: true, ML2_FCCAL: true, ML2_FCASK: true, ML2_FCTOL: true, ML2_FCOMIT: true, ML2_FCEV: true };

(async () => {
  const b = await chromium.launch();
  const run = async (name, upto) => replayRun(b, name, { rich: false, upto });
  try {
    if (want('coach')) {
      cur = 'coach';
      const R = await run('B_s14', 2);
      const TT = [{ text: 'باربری تا عصرِ شنبه وسایل رو می‌رسونه، ۸۰ درصد.', out: { fcast: [FC('باربری تا عصرِ شنبه وسایل رو می‌رسونه', 80, '۸۰ درصد')] } },
        { text: 'باربری رسید، شد.', out: { fcast_verdict: [{ fc_id: '@FC0', outcome: 'hit', span: 'باربری رسید، شد.', approx_span: '' }] } }];
      const ACT = { after: 1, text: 'باربری هنوز نرسیده، نشد.', res: 'نشد', quote: 'باربری هنوز نرسیده' };
      const on = await R.page.evaluate(SCENE, [SCHEMA, BASEF, TT, ACT]);
      ok(on.act && on.act.quiet === true && !on.actErr, 'switch on: the coach\'s fcast_verdict returns a quiet note to the model :: ' + J([on.act, on.actErr]));
      ok(on.afterAct.length === 1 && on.afterAct[0].outcome === '' && on.actSys.length === 0, 'switch on: no 🎯 record changed, nothing in her chat :: ' + J([on.afterAct, on.actSys]));
      ok(on.rec2.length === 1 && on.rec2[0].outcome === 'شد', 'switch on: her own verdict (the store) settles the row next turn :: ' + J(on.rec2));
      ok(on.hooks.length >= 1 && on.hooks.every(h => !/\{"do":"fcast_verdict"/.test(h) && /کنش \(fcast_verdict\)/.test(h)), 'switch on: the coach prompt lists the open 🎯 as context and says not to send the action :: ' + J(on.hooks));
      const old = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, BASEF, { OLD_FC_COACH: true }), TT, ACT]);
      ok(old.afterAct.length === 1 && old.afterAct[0].outcome === 'نشد' && old.afterAct[0].ml2.coach === true, 'OLD_FC_COACH: the old action settles the row and marks it the coach\'s (ml2.coach) :: ' + J(old.afterAct));
      ok(old.rec2.length === 1 && old.rec2[0].outcome === 'شد', 'OLD_FC_COACH: the row stays the store\'s — her later verdict (the store) still settles it (not taken for her hand verdict) :: ' + J(old.rec2));
      ok(old.hooks.some(h => /\{"do":"fcast_verdict"/.test(h)), 'OLD_FC_COACH: the coach prompt carries the action line again :: ' + J(old.hooks));
      const off = await R.page.evaluate(SCENE, [SCHEMA, { ML2: true, ML2_SHADOW: true }, TT.slice(0, 1), ACT]);
      ok(!(off.act && off.act.quiet) && typeof off.act !== 'undefined', 'switch off: the action is the old decider (no quiet note) :: ' + J(off.act));
      await R.close();
    }
    if (want('read2')) {
      cur = 'read2';
      const R = await run('B_s14', 2);
      const TT = [{ text: 'فکر می‌کنم با این کمپین فروشِ این ماه دست‌کم ۲۰ درصد بیشتر میشه، ۷۰ درصد؛ و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد.', reply: 'خوب است. فروشِ پایهٔ ماهانه چقدر است؟',
        out: { fcast: [FC('با این کمپین فروشِ این ماه دست‌کم ۲۰ درصد بیشتر میشه', 70, '۷۰ درصد')], others: [{ span: 'و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد', kind: 'aside' }] } }];
      const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, BASEF, { ML2_FCREAD2: true, ML2_FCASK2: true }), TT, null]);
      const q = on.sysAll.filter(t => /^❓ 🎯/.test(t));
      ok(q.length === 1 && /دو جور می‌شود خواند/.test(q[0]) && /سهم/.test(q[0]) && /۳۰ درصد/.test(q[0]), 'FCREAD2: ONE page question naming the two readings of «۳۰ درصد» :: ' + J(on.sysAll));
      ok(!on.sysAll.some(t => /^⏳/.test(t)), 'FCREAD2: the ⏳ notice of the same words is not repeated beside the question :: ' + J(on.sysAll));
      const off = await R.page.evaluate(SCENE, [SCHEMA, BASEF, TT, null]);
      ok(!off.sysAll.some(t => /^❓ 🎯/.test(t)) && off.sysAll.some(t => /^⏳/.test(t)), 'flag off: the ⏳ notice only (the recorded run-2 behaviour) :: ' + J(off.sysAll));
      await R.close();
    }
    if (want('due2')) {
      cur = 'due2';
      const R = await run('B_s14', 2);
      const TT = [{ text: 'صاحب‌خونهٔ تهران ودیعه رو تا روزِ تحویل پس میده، ۵۰ درصد. اینترنتِ خونهٔ جدید تا یه هفته وصل میشه، ۵۵ درصد.',
        out: { fcast: [FC('صاحب‌خونهٔ تهران ودیعه رو تا روزِ تحویل پس میده', 50, '۵۰ درصد', { span: 'روزِ تحویل', hour: '', iso: 'unresolved' })] } }];
      const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, BASEF, { ML2_FCDUE2: true }), TT, null]);
      ok(on.rec1.length === 1 && on.rec1[0].due === '' && on.sysAll.some(t => /^🎯 ثبت شد/.test(t) && /بی موعد/.test(t)) && !on.sysAll.some(t => /Invalid Date|undefined/.test(t)), 'FCDUE2: booked with no due — «بی موعد», no «Invalid Date» :: ' + J([on.rec1, on.sysAll]));
      const off = await R.page.evaluate(SCENE, [SCHEMA, BASEF, TT, null]);
      ok(off.rec1.length === 1 && off.rec1[0].due === 'unresolved', 'flag off: «unresolved» written as the due (the recorded run-2 defect) :: ' + J(off.rec1));
      await R.close();
    }
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { await b.close(); }
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
