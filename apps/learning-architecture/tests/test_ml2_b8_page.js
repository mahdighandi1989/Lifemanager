// ml2-b8 (runners/ML2B8.md items 1 and 2): the page side of the b8 rules on a real page (the frozen round-33 replay B_s14 as host, as
// tests/test_ml2_b7_page.js), the extractor output from a transport the test injects (no network, no model). Sections:
//   rejudge ML2_FCEV2: two verdicts from one message; her objection to ONE of them with her new verdict (the model's item on the settled
//           forecast, named from context.open.fcasts_settled) ⇒ that row alone changes to hers, ONE «… به حرفِ خودت عوض شد» line, no card;
//           the other verdict stands; flag off ⇒ the settled id is unknown, both verdicts reopen, a card (the recorded run-4 defect)
//   updq    ML2_FCUPD: a bare confidence whose claim is her math step, with two open forecasts and none re-rated right before ⇒ nothing
//           booked, ONE «این درصد برای کدام پیش‌بینی است؟» line (no id); flag off ⇒ a new 🎯 row whose claim is her step
// Exit code 1 on any failure; prints «NO ERRORS» otherwise. ONLY=rejudge,updq runs some sections.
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
  let k = 0; SH.transport = (ctx) => { const f = TURNS[k].out; const g = JSON.parse(JSON.stringify(f).replace(/"@FC(\d)"/g, (m0, d) => JSON.stringify((ctx.open.fcasts[Number(d)] || {}).id || 'none')).replace(/"@FS(\d)"/g, (m0, d) => JSON.stringify(((ctx.open.fcasts_settled || [])[Number(d)] || {}).id || 'none')).replace(/"@PREV"/g, () => JSON.stringify((ctx.prev[ctx.prev.length - 1] || {}).id || ''))); o['ctx' + (k + 1)] = { settled: ctx.open.fcasts_settled || null }; return Promise.resolve(JSON.stringify(OUT(ctx, g))); };
  const at = new Date().toISOString(), sid = 's_b8' + Math.random().toString(36).slice(2, 8), s = { id: sid, msgs: [], coach: {}, plans: [] };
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
const B7F = { ML2: true, ML2_SHADOW: true, ML2_FC: true, ML2_A11: true, ML2_A13: true, ML2_FCKEEP: true, ML2_FCDUE: true, ML2_FCSURE: true, ML2_FCCAL: true, ML2_FCASK: true, ML2_FCTOL: true, ML2_FCOMIT: true, ML2_FCEV: true,
  ML2_FCASK2: true, ML2_FCREAD2: true, ML2_FCHELD: true, ML2_FCTOL2: true, ML2_FCONE: true, ML2_FCMISS: true, ML2_FCDUE2: true,
  ML2_FCTOL3: true, ML2_A13B: true, ML2_FCASK3: true, ML2_FCMISS2: true, ML2_FCBIND: true, ML2_FCHOLD: true, ML2_FCHELD2: true };
(async () => {
  const b = await chromium.launch();
  const run = async (name, upto) => replayRun(b, name, { rich: false, upto });
  try {
    if (want('rejudge')) {
      cur = 'rejudge';
      const R = await run('B_s14', 2);
      const T3 = 'باربری اومد، عصرِ شنبه سرِ وقت. خونهٔ رشت هم از پنج‌شنبه خالی بود.', T4 = 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد — دو تا کارتن نیومده بود.';
      const RT = { span: T4, mode: 'fix', target: { kind: 'said', id: '', msg_id: '@PREV', old_span: 'باربری اومد، عصرِ شنبه سرِ وقت' }, fix_span: 'نشد — دو تا کارتن نیومده بود', fix_value: '', fix_expr: '', when: W0, rests: ['verdict'], fix_range: { lo: '', hi: '' } };
      const TT = [{ text: 'باربری تا عصرِ شنبه وسایل رو می‌رسونه رشت، ۸۰ درصد.', out: { fcast: [FC('باربری تا عصرِ شنبه وسایل رو می‌رسونه رشت', 80, '۸۰ درصد')] } },
        { text: 'خونهٔ رشت پیش از رسیدنِ باربری تخلیه میشه، ۶۵ درصد.', out: { fcast: [FC('خونهٔ رشت پیش از رسیدنِ باربری تخلیه میشه', 65, '۶۵ درصد')] } },
        { text: T3, out: { fcast_verdict: [{ fc_id: '@FC0', outcome: 'hit', span: 'باربری اومد، عصرِ شنبه سرِ وقت', approx_span: '' }, { fc_id: '@FC1', outcome: 'hit', span: 'خونهٔ رشت هم از پنج‌شنبه خالی بود', approx_span: '' }] } },
        { text: T4, reply: 'اعتراضت را شنیدم.', out: { retract: [RT], fcast_verdict: [{ fc_id: '@FS0', outcome: 'miss', span: 'نشد — دو تا کارتن نیومده بود', approx_span: '' }] } }];
      const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B7F, { ML2_FCEV2: true }), TT, null]);
      const by = (L, re) => (L || []).find(r => re.test(String(r.q))) || {};
      ok(by(on.rec3, /باربری/).outcome === 'شد' && by(on.rec3, /خونهٔ رشت/).outcome === 'شد', 'both settled at t3 :: ' + J(on.rec3));
      ok(((on.ctx4 || {}).settled || []).length === 2, 'the t4 context lists the two settled forecasts :: ' + J(on.ctx4));
      ok(by(on.rec4, /باربری/).outcome === 'نشد' && by(on.rec4, /خونهٔ رشت/).outcome === 'شد', 'FCEV2: باربری ⇐ نشد (hers), خونهٔ رشت still شد :: ' + J(on.rec4));
      const q = on.sysAll.filter(t => /^❓ 🎯/.test(t)), rj = on.sysAll.filter(t => /به حرفِ خودت عوض شد/.test(t));
      ok(!q.length && rj.length === 1 && /باربری/.test(rj[0]) && /نشد/.test(rj[0]) && !/خونهٔ رشت/.test(rj[0]), 'no card; ONE line «… به حرفِ خودت عوض شد: ⇐ نشد» on باربری :: ' + J([q, rj]));
      const off = await R.page.evaluate(SCENE, [SCHEMA, B7F, TT, null]);
      ok(!((off.ctx4 || {}).settled) && by(off.rec4, /خونهٔ رشت/).outcome === '' && off.sysAll.some(t => /^❓ 🎯/.test(t)), 'flag off: no settled list, both verdicts reopened, a card (the run-4 defect) :: ' + J([off.ctx4, off.rec4]));
      await R.close();
    }
    if (want('updq')) {
      cur = 'updq';
      const R = await run('B_s14', 2);
      const T3 = 'آهان: اگه $k\\ge5$ باشه، $2(k-2)=2k-4>k$. پس می‌شکنمش. ۷۰ درصد.', SP = 'اگه $k\\ge5$ باشه، $2(k-2)=2k-4>k$. پس می‌شکنمش.';
      const TT = [{ text: 'تا آخرِ همین هفته ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ تو جوابِ بهینه نیست، ۸۰ درصد.', out: { fcast: [FC('تا آخرِ همین هفته ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ تو جوابِ بهینه نیست', 80, '۸۰ درصد')] } },
        { text: 'برای n=۱۰۰ فکر می‌کنم جواب حدودِ $7\\times10^{15}$ باشه، ۷۵ درصد.', out: { fcast: [FC('برای n=۱۰۰ فکر می‌کنم جواب حدودِ $7\\times10^{15}$ باشه', 75, '۷۵ درصد')] } },
        { text: 'یه لحظه فکر کنم.', out: {} },
        { text: T3, reply: 'گامِ درستی است.', out: { results: [{ span: 'اگه $k\\ge5$ باشه، $2(k-2)=2k-4>k$', kind: 'partial', value: '', problem_ref: 'none', step: '', calc_id: '' }], fcast: [FC(SP, 70, '۷۰ درصد')] } }];
      const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B7F, { ML2_FCUPD: true }), TT, null]);
      const q = on.sysAll.filter(t => /^❓ 🎯/.test(t));
      ok(on.rec4.length === 2 && !on.rec4.some(r => /k\\ge5|می‌شکنمش/.test(r.q)), 'FCUPD: no row whose claim is her step :: ' + J(on.rec4));
      ok(q.length === 1 && /این درصد برای کدام پیش‌بینی است/.test(q[0]) && /هیچ عاملی/.test(q[0]) && /n=۱۰۰/.test(q[0]) && !/#/.test(q[0]) && /عوض نمی‌شود/.test(q[0]), 'ONE line asks which forecast her 70 % is for, in her words (no id) :: ' + J([q, on.sysAll]));
      const off = await R.page.evaluate(SCENE, [SCHEMA, B7F, TT, null]);
      ok(off.rec4.length === 3 && off.rec4.some(r => /می‌شکنمش/.test(r.q) && r.p === 70), 'flag off: a new 🎯 row whose claim is her step (the run-4 defect) :: ' + J(off.rec4));
      await R.close();
    }
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { await b.close(); }
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
