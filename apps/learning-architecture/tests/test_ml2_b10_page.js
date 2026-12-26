// ml2-b10 (runners/ML2B10.md, ruling_run5): the page side of ML2_A13D, ML2_FCHELDV and ML2_FCSUBJ on a real page (the frozen round-33
// replay B_s14 as host, as tests/test_ml2_b9_page.js), the extractor output from a transport the test injects (no network, no model). Sections:
//   settle  s31-like: «n=100 … حدودِ 7×10^15, 75 %», «… no factor bigger than 4 …, 70 %», her result ⇒ ONE ❓ card, the same message again ⇒ no
//           second card, then «شد؛ برای من مرتبه و رقمِ اول کافیه» (the run-5 shape: her verdict on the n=100 row + her answer to the parked
//           card) ⇒ the row «شد» with the settle line, no ⏳ line, no new card; b9 flags only ⇒ nothing booked and nothing said (the defect);
//           FCHELDV alone ⇒ nothing booked, ONE ⏳ line that names the row and says why
//   look    F5: the same words, the model's verdict on the OTHER forecast ⇒ nothing settled, ONE ⏳ line
//   subj    dB2-like: «… رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه، ۶۰ درصد» with the claim span «حدودِ ۶٫۵ بشه» ⇒ the book line and the coach's 🎯
//           context show «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه»; the row's claim stays the span; flag off ⇒ the span only
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path'), fs = require('fs');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');
const SCHEMA = JSON.parse(fs.readFileSync(path.join(__dirname, 'ml2_eval', 'schema.json'), 'utf8'));
const J = x => JSON.stringify(x);
let pass = 0; const fails = []; let cur = '';
const ok = (c, m) => { if (c) pass++; else fails.push('[' + cur + '] ' + m); };

/* runs in the page: her turns through SH.beforeTurn / afterTurn with given outputs, then (optionally) the coach's fcast_verdict action */
const SCENE = async ([SCH, FL, TURNS, ACT, HAND]) => {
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
  let k = 0; SH.transport = (ctx) => { const f = TURNS[k].out; const g = JSON.parse(JSON.stringify(f).replace(/"@FC(\d)"/g, (m0, d) => JSON.stringify((ctx.open.fcasts[Number(d)] || {}).id || 'none')).replace(/"@FS(\d)"/g, (m0, d) => JSON.stringify(((ctx.open.fcasts_settled || [])[Number(d)] || {}).id || 'none')).replace(/"@LQ"/g, () => JSON.stringify((ctx.open.last_question || {}).id || 'none')).replace(/"@PREV"/g, () => JSON.stringify((ctx.prev[ctx.prev.length - 1] || {}).id || ''))); o['ctx' + (k + 1)] = { settled: ctx.open.fcasts_settled || null }; return Promise.resolve(JSON.stringify(OUT(ctx, g))); };
  const at = new Date().toISOString(), sid = 's_b8' + Math.random().toString(36).slice(2, 8), s = { id: sid, msgs: [], coach: {}, plans: [] };
  const recs = () => S.all('fcast', r => r && (r.by === 'ml2' || /^fc_ml2_/.test(String(r.id)))).map(r => ({ id: r.id, q: r.q, p: r.p, due: r.due, outcome: r.outcome || '', ml2: r.ml2 || {}, disputed: r.disputed || null }));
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
    /* the coach's prompt lines about the settled 🎯 of this session, on her next message */
    o.hooks = (AS.promptHooks || []).map(f => { try { return String(f(s, 'باشه') || ''); } catch (e) { return ''; } }).filter(x => /🎯 (پیش‌بینی‌های بازِ|داوری‌های) این گفت‌وگو/.test(x));
    /* the 🎯 page: the disputed mark, then her own «تغییرِ داوری» — it stays hers after the store writes through again */
    if (APP.V && APP.V.fcast) { const root = APP.V.fcast(); const m = root.querySelector('.fc-disputed'); o.mark = m ? m.textContent : null;
      const sel = Array.from(root.querySelectorAll('select')).find(x => /کارتن/.test(x.getAttribute('aria-label') || ''));
      if (sel && HAND) { sel.value = HAND; sel.dispatchEvent(new Event('change')); SH.syncFC(); o.afterHand = recs(); const root2 = APP.V.fcast(); o.mark2 = (root2.querySelector('.fc-disputed') || {}).textContent || null; } }
  } finally {
    SH.transport = null; AS._turnSession = null;
    Object.keys(APP.Q31).forEach(k2 => { if (!(k2 in was)) delete APP.Q31[k2]; }); Object.assign(APP.Q31, was);
    S.all('fcast', r => r && (r.by === 'ml2' || /^fc_ml2_/.test(String(r.id)))).forEach(r => S.del(r.id));
  }
  return o;
};
const W0 = { span: '', hour: '', iso: '' };
const FC = (span, p, ps, due) => ({ span, p, p_span: ps, due: due || W0, outcome: { span: '', verdict: '' }, problem_ref: 'none' });
const B8F = { ML2: true, ML2_SHADOW: true, ML2_FC: true, ML2_A11: true, ML2_A13: true, ML2_FCKEEP: true, ML2_FCDUE: true, ML2_FCSURE: true, ML2_FCCAL: true, ML2_FCASK: true, ML2_FCTOL: true, ML2_FCOMIT: true, ML2_FCEV: true,
  ML2_FCASK2: true, ML2_FCREAD2: true, ML2_FCHELD: true, ML2_FCTOL2: true, ML2_FCONE: true, ML2_FCMISS: true, ML2_FCDUE2: true,
  ML2_FCTOL3: true, ML2_A13B: true, ML2_FCASK3: true, ML2_FCMISS2: true, ML2_FCBIND: true, ML2_FCHOLD: true, ML2_FCHELD2: true,
  ML2_FCEV2: true, ML2_FCUPD: true, ML2_FCREAD3: true, ML2_A13C: true, ML2_FCEV3: true };
const B10F = Object.assign({}, B8F, { ML2_A13D: true, ML2_FCHELDV: true, ML2_FCSUBJ: true });
(async () => {
  const b = await chromium.launch();
  try {
    cur = 'settle';
    const R = await replayRun(b, 'B_s14', { rich: false, upto: 2 });
    const T1 = 'برای n=۱۰۰ فکر می‌کنم جواب حدودِ $7\\times10^{15}$ باشه، ۷۵ درصد.', T2 = 'تا جمعه ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ نیست، ۷۰ درصد.';
    const T3 = 'پس $4\\cdot3^{32}=7412080755407364\\approx7.4\\times10^{15}$.', SP3 = '$4\\cdot3^{32}=7412080755407364\\approx7.4\\times10^{15}$', T5 = 'شد؛ برای من مرتبه و رقمِ اول کافیه.';
    const U3 = { results: [{ span: SP3, kind: 'final', value: '7412080755407364', problem_ref: 'none', step: '', calc_id: '' }], uncertain: [{ field: 'fcast_verdict', span: SP3, options: ['hit', 'miss'] }] };
    const TT = fc => [{ text: T1, out: { fcast: [FC('جواب حدودِ $7\\times10^{15}$ باشه', 75, '۷۵ درصد')] } }, { text: T2, out: { fcast: [FC('ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ نیست', 70, '۷۰ درصد')] } },
      { text: T3, out: U3 }, { text: T3, out: U3 },
      { text: T5, out: { fcast_verdict: [{ fc_id: fc, outcome: 'hit', span: 'شد', approx_span: fc === '@FC0' ? 'حدودِ' : '' }], answers: [{ question_id: '@LQ', value: 'yes', value_span: 'شد', span: 'شد' }], others: [{ span: 'برای من مرتبه و رقمِ اول کافیه', kind: 'aside' }] } }];
    const row = (o, re) => (o.rec5 || []).find(r => re.test(String(r.q))) || {};
    const cards = o => o.sysAll.filter(t => /^❓ 🎯/.test(t)), waits = o => o.sysAll.filter(t => /^⏳ /.test(t) && /داوری/.test(t));
    const on = await R.page.evaluate(SCENE, [SCHEMA, B10F, TT('@FC0'), null, '']);
    ok(cards(on).length === 1 && /7\.4/.test(cards(on)[0]), 'ONE card on her result (t3), none on the resend :: ' + J(cards(on)));
    ok(row(on, /حدودِ/).outcome === 'شد' && !row(on, /هیچ عاملی/).outcome, 'A13D: the n=100 row «شد», the other open :: ' + J(on.rec5));
    ok(on.sysAll.some(t => /داوری ثبت شد/.test(t) && /حدودِ/.test(t)) && !waits(on).length, 'the settle line, no ⏳ line :: ' + J(on.sysAll));
    const off = await R.page.evaluate(SCENE, [SCHEMA, B8F, TT('@FC0'), null, '']);
    ok(!row(off, /حدودِ/).outcome && !waits(off).length && !off.sysAll.some(t => /داوری ثبت شد/.test(t)), 'b9 flags: nothing booked, nothing said (the run-5 defect) :: ' + J([off.rec5, off.sysAll]));
    const hv = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B8F, { ML2_FCHELDV: true }), TT('@FC0'), null, '']);
    ok(!row(hv, /حدودِ/).outcome && waits(hv).length === 1 && /حدودِ/.test(waits(hv)[0]) && /«شد»/.test(waits(hv)[0]) && /نگه داشته شد/.test(waits(hv)[0]) && /پرسشِ پیشینِ/.test(waits(hv)[0]), 'FCHELDV alone: held, ONE ⏳ line naming the row, her «شد» and why :: ' + J(hv.sysAll));
    cur = 'look';
    const f5 = await R.page.evaluate(SCENE, [SCHEMA, B10F, TT('@FC1'), null, '']);
    ok(!row(f5, /حدودِ/).outcome && !row(f5, /هیچ عاملی/).outcome && waits(f5).length === 1 && /هیچ عاملی/.test(waits(f5)[0]) && cards(f5).length === 1, 'F5: her words fit the parked card, the verdict is about the other forecast ⇒ nothing settled, ONE ⏳ line :: ' + J([f5.rec5, f5.sysAll]));
    cur = 'subj';
    const D1 = 'و لیسنینگِ آزمونِ واقعی ۷ یا بیشتر میشه، ۷۰ درصد. رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه، ۶۰ درصد.';
    const DD = [{ text: D1, out: { fcast: [FC('لیسنینگِ آزمونِ واقعی ۷ یا بیشتر میشه', 70, '۷۰ درصد'), FC('حدودِ ۶٫۵ بشه', 60, '۶۰ درصد')] } }, { text: 'باشه، شروع می‌کنم.', out: {} }];
    const s1 = await R.page.evaluate(SCENE, [SCHEMA, B10F, DD, null, '']), s0 = await R.page.evaluate(SCENE, [SCHEMA, B8F, DD, null, '']);
    const bk = o => o.sysAll.filter(t => /ثبت شد در/.test(t));
    ok(bk(s1).some(t => /«رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه»/.test(t)) && bk(s1).some(t => /«لیسنینگِ آزمونِ واقعی ۷ یا بیشتر میشه»/.test(t)), 'the book line shows her clause with its subject; «و» is not taken :: ' + J(bk(s1)));
    ok(((s1.rec2 || []).find(r => r.p === 60) || {}).q === 'حدودِ ۶٫۵ بشه', 'the row\'s claim stays the verified span :: ' + J(s1.rec2));
    ok((s1.hooks || []).some(x => /رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه/.test(x)), 'the coach\'s 🎯 context names it :: ' + J(s1.hooks));
    ok(bk(s0).some(t => /«حدودِ ۶٫۵ بشه»/.test(t)) && !(s0.hooks || []).some(x => /رایتینگم/.test(x)), 'flag off: the span only :: ' + J([bk(s0), s0.hooks]));
    await R.close();
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { await b.close(); }
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
