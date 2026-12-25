// ml2-b7 (runners/ML2B7.md items 4 and 5): the page side of the b7 rules on a real page (the frozen round-33 replay B_s14 as host, as
// tests/test_ml2_b6_page.js), the extractor output from a transport the test injects (no network, no model). Sections:
//   mathq   ML2_FCMISS2: the page card's quote of her formula (s31 t10 «…\approx7.4\times10^{15}$») shows no raw TeX — no backslash command,
//           no $ — and her same message resent asks no second card; flag off ⇒ the raw quote and a second card (the recorded run-3 defect)
//   bind    ML2_FCBIND: one verdict «پیش‌بینیم شد» the model binds to two open forecasts settles neither; ONE page line asks which, naming
//           both forecasts in her words (no id); flag off ⇒ both settled (the recorded run-3 defect)
// Exit code 1 on any failure; prints «NO ERRORS» otherwise. ONLY=mathq,bind runs some sections.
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
  let k = 0; SH.transport = (ctx) => { const f = TURNS[k].out; const g = JSON.parse(JSON.stringify(f).replace(/"@FC(\d)"/g, (m0, d) => JSON.stringify((ctx.open.fcasts[Number(d)] || {}).id || 'none'))); return Promise.resolve(JSON.stringify(OUT(ctx, g))); };
  const at = new Date().toISOString(), sid = 's_b7' + Math.random().toString(36).slice(2, 8), s = { id: sid, msgs: [], coach: {}, plans: [] };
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

const B6F = Object.assign({}, BASEF, { ML2_FCASK2: true, ML2_FCREAD2: true, ML2_FCHELD: true, ML2_FCTOL2: true, ML2_FCONE: true, ML2_FCMISS: true, ML2_FCDUE2: true });
(async () => {
  const b = await chromium.launch();
  const run = async (name, upto) => replayRun(b, name, { rich: false, upto });
  try {
    if (want('mathq')) {
      cur = 'mathq';
      const R = await run('B_s14', 2);
      const T10 = '$100=3\\cdot32+4$، پس $4\\cdot3^{32}=7412080755407364\\approx7.4\\times10^{15}$.';
      const U = { uncertain: [{ field: 'fcast_verdict', span: '7.4\\times10^{15}', options: ['hit', 'miss'] }] };
      const TT = [{ text: 'برای n=۱۰۰ فکر می‌کنم جواب حدودِ $7\\times10^{15}$ باشه، ۷۵ درصد.', out: { fcast: [FC('برای n=۱۰۰ فکر می‌کنم جواب حدودِ $7\\times10^{15}$ باشه', 75, '۷۵ درصد')] } },
        { text: T10, reply: 'حسابت درست است.', out: U }, { text: T10, reply: 'این را صفحه پرسید.', out: U }];
      const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B6F, { ML2_FCMISS2: true }), TT, null]);
      const qOn = on.sysAll.filter(t => /^❓ 🎯/.test(t));
      ok(qOn.length === 1 && !/[\\$]/.test(qOn[0]) && /7\.4/.test(qOn[0]) && /10/.test(qOn[0]), 'FCMISS2: ONE card, its quote of her formula has no backslash command and no $ :: ' + J(qOn));
      const off = await R.page.evaluate(SCENE, [SCHEMA, B6F, TT, null]);
      const qOff = off.sysAll.filter(t => /^❓ 🎯/.test(t));
      ok(qOff.length === 2 && /\\times/.test(qOff[0]), 'flag off: the raw «7.4\\times10^{15}» quote and a second card on the resent message (the recorded defect) :: ' + J(qOff));
      await R.close();
    }
    if (want('bind')) {
      cur = 'bind';
      const R = await run('B_s14', 2);
      const TT = [{ text: 'تقریباً مطمئنم تا عصرِ شنبه اثباتِ کامل رو می‌نویسم، ۶۵ درصد.', out: { fcast: [FC('تا عصرِ شنبه اثباتِ کامل رو می‌نویسم', 65, '۶۵ درصد')] } },
        { text: 'ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ تو جوابِ بهینه نیست، ۸۰ درصد.', out: { fcast: [FC('ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ تو جوابِ بهینه نیست', 80, '۸۰ درصد')] } },
        { text: 'اثبات رو نوشتم، معلمم هم تأیید کرد. پیش‌بینیم شد.', reply: 'تبریک!', out: { fcast_verdict: [{ fc_id: '@FC0', outcome: 'hit', span: 'پیش‌بینیم شد', approx_span: '' }, { fc_id: '@FC1', outcome: 'hit', span: 'پیش‌بینیم شد', approx_span: '' }] } }];
      const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B6F, { ML2_FCBIND: true }), TT, null]);
      const q = on.sysAll.filter(t => /^❓ 🎯/.test(t));
      ok(on.rec3.length === 2 && on.rec3.every(r => !r.outcome), 'FCBIND: neither forecast settled :: ' + J(on.rec3));
      ok(q.length === 1 && /پیش‌بینیم شد/.test(q[0]) && /کدام پیش‌بینی/.test(q[0]) && /اثباتِ کامل/.test(q[0]) && /هیچ عاملی/.test(q[0]) && !/#/.test(q[0]), 'ONE line asks which, naming both forecasts in her words (no id) :: ' + J(q));
      const off = await R.page.evaluate(SCENE, [SCHEMA, B6F, TT, null]);
      ok(off.rec3.length === 2 && off.rec3.every(r => r.outcome === 'شد'), 'flag off: both settled from one singular verdict (the recorded defect) :: ' + J(off.rec3));
      await R.close();
    }
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { await b.close(); }
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
