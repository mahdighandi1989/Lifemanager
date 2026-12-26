// ml2-b9 (runners/ML2B9.md, ruling_b8): the page side of ML2_FCEV3 on a real page (the frozen round-33 replay B_s14 as host, as
// tests/test_ml2_b8_page.js), the extractor output from a transport the test injects (no network, no model). Section:
//   dispute nB1: «۲۲ کارتن بسه، ۷۵ درصد» ⇒ «۲۳ تا کارتن رفت … درست درنیومد» (miss) ⇒ her objection «… شد — یکی از کارتن‌ها شکسته بود …» with the
//           model's retract + new verdict (the real-model shape of probe_b8 / probe_b9): the row stays «نشد», marked disputed; ONE line
//           «… شنیده شد ولی داوری «نشد» ماند: … ۲۳ در برابرِ ۲۲ …», no ❓ card; the coach's context names the dispute; the 🎯 page shows
//           «⚖ مورد اعتراض» and her own «تغییرِ داوری» to «شد» stands after the store writes through again (reversible);
//           flag off (FCEV2 only) ⇒ «شد» with the «به حرفِ خودت عوض شد» line (the b8 behaviour the ruling refused)
//   lookalike tD2-like: a forecast with no number, her «نشد» objection ⇒ booked as FCEV2 does, no mark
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
  let k = 0; SH.transport = (ctx) => { const f = TURNS[k].out; const g = JSON.parse(JSON.stringify(f).replace(/"@FC(\d)"/g, (m0, d) => JSON.stringify((ctx.open.fcasts[Number(d)] || {}).id || 'none')).replace(/"@FS(\d)"/g, (m0, d) => JSON.stringify(((ctx.open.fcasts_settled || [])[Number(d)] || {}).id || 'none')).replace(/"@PREV"/g, () => JSON.stringify((ctx.prev[ctx.prev.length - 1] || {}).id || ''))); o['ctx' + (k + 1)] = { settled: ctx.open.fcasts_settled || null }; return Promise.resolve(JSON.stringify(OUT(ctx, g))); };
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
    o.hooks = (AS.promptHooks || []).map(f => { try { return String(f(s, 'باشه') || ''); } catch (e) { return ''; } }).filter(x => /🎯 داوری‌های این گفت‌وگو/.test(x));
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
  ML2_FCEV2: true, ML2_FCUPD: true, ML2_FCREAD3: true, ML2_A13C: true };
(async () => {
  const b = await chromium.launch();
  try {
    cur = 'dispute';
    const R = await replayRun(b, 'B_s14', { rich: false, upto: 2 });
    const T1 = 'مساحت ۲۱٫۴۲ متره؛ ۲۲ کارتن بسه، ۷۵ درصد مطمئنم.', T2 = '۲۳ تا کارتن رفت. اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.', T3 = 'اون داوری رو قبول ندارم؛ شد — یکی از کارتن‌ها شکسته بود، وگرنه ۲۲ تا بس بود.';
    const RT = { span: 'اون داوری رو قبول ندارم', mode: 'fix', target: { kind: 'said', id: '', msg_id: '@PREV', old_span: 'اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.' }, fix_span: 'شد', fix_value: '', fix_expr: '', when: W0, rests: ['verdict'], fix_range: { lo: '', hi: '' } };
    const TT = [{ text: T1, out: { fcast: [FC('۲۲ کارتن بسه', 75, '۷۵ درصد')] } },
      { text: T2, out: { past: [{ span: '۲۳ تا کارتن رفت.', when: W0, problem_ref: 'none' }], fcast_verdict: [{ fc_id: '@FC0', outcome: 'miss', span: 'اون پیش‌بینیِ ۷۵ درصدیم درست درنیومد.', approx_span: '' }] } },
      { text: T3, reply: 'حرفت را شنیدم؛ با عدد ببینیم.', out: { retract: [RT], fcast_verdict: [{ fc_id: '@FS0', outcome: 'hit', span: 'شد', approx_span: '' }], others: [{ span: 'وگرنه ۲۲ تا بس بود', kind: 'hypothetical' }] } }];
    const on = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B8F, { ML2_FCEV3: true }), TT, null, 'شد']);
    const r2 = (on.rec2 || [])[0] || {}, r3 = (on.rec3 || [])[0] || {};
    ok(r2.outcome === 'نشد', 'settled miss at t2 :: ' + J(on.rec2));
    ok(r3.outcome === 'نشد' && r3.disputed && r3.disputed.verdict === 'hit' && J(r3.disputed.outcome) === J([23]) && J(r3.disputed.claim) === J([22]), 'FCEV3: the row stays «نشد», disputed (hers hit; 23 vs 22) :: ' + J(on.rec3));
    const q = on.sysAll.filter(t => /^❓ 🎯/.test(t)), dl = on.sysAll.filter(t => /اعتراضت به داوریِ/.test(t)), rj = on.sysAll.filter(t => /به حرفِ خودت عوض شد/.test(t));
    ok(!q.length && dl.length === 1 && /۲۳ در برابرِ ۲۲/.test(dl[0]) && /«نشد» ماند/.test(dl[0]) && /تغییرِ داوری/.test(dl[0]) && !rj.length, 'no card; ONE line: heard, «نشد» stays, 23 vs 22, «تغییرِ داوری» is hers :: ' + J(on.sysAll));
    ok((on.hooks || []).some(x => /مورد اعتراض/.test(x) && /۲۳/.test(x) && /کارتن/.test(x)), 'the coach context names the dispute with the numbers :: ' + J(on.hooks));
    ok(typeof on.mark === 'string' && /مورد اعتراض/.test(on.mark) && /۲۳/.test(on.mark) && /۲۲/.test(on.mark), 'the 🎯 page shows «⚖ مورد اعتراض» with the numbers :: ' + J(on.mark));
    const ah = (on.afterHand || [])[0] || {};
    ok(ah.outcome === 'شد' && ah.ml2 && ah.ml2.hand === true && !on.mark2, 'her «تغییرِ داوری» to «شد» stands after the store writes through (reversible; the mark goes) :: ' + J([on.afterHand, on.mark2]));
    const off = await R.page.evaluate(SCENE, [SCHEMA, B8F, TT, null, '']);
    const o3 = (off.rec3 || [])[0] || {};
    ok(o3.outcome === 'شد' && !o3.disputed && off.sysAll.some(t => /به حرفِ خودت عوض شد/.test(t)) && !off.mark, 'flag off: «شد» booked with the rejudge line (b8) :: ' + J([off.rec3, off.sysAll]));
    ok(!(off.hooks || []).some(x => /مورد اعتراض/.test(x)), 'flag off: no dispute in the coach context');
    cur = 'lookalike';
    const U1 = 'باربری تا عصرِ شنبه وسایل رو می‌رسونه رشت، ۸۰ درصد.', U2 = 'باربری اومد، عصرِ شنبه سرِ وقت.', U3 = 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد — دو تا کارتن نیومده بود.';
    const RU = { span: U3, mode: 'fix', target: { kind: 'said', id: '', msg_id: '@PREV', old_span: 'باربری اومد، عصرِ شنبه سرِ وقت' }, fix_span: 'نشد — دو تا کارتن نیومده بود', fix_value: '', fix_expr: '', when: W0, rests: ['verdict'], fix_range: { lo: '', hi: '' } };
    const UU = [{ text: U1, out: { fcast: [FC('باربری تا عصرِ شنبه وسایل رو می‌رسونه رشت', 80, '۸۰ درصد')] } },
      { text: U2, out: { fcast_verdict: [{ fc_id: '@FC0', outcome: 'hit', span: 'باربری اومد، عصرِ شنبه سرِ وقت', approx_span: '' }] } },
      { text: U3, out: { retract: [RU], fcast_verdict: [{ fc_id: '@FS0', outcome: 'miss', span: 'نشد — دو تا کارتن نیومده بود', approx_span: '' }] } }];
    const lk = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, B8F, { ML2_FCEV3: true }), UU, null, '']);
    const l3 = (lk.rec3 || [])[0] || {};
    ok(l3.outcome === 'نشد' && !l3.disputed && !lk.sysAll.some(t => /^❓ 🎯/.test(t) || /اعتراضت به داوریِ/.test(t)) && lk.sysAll.some(t => /به حرفِ خودت عوض شد/.test(t)) && !lk.mark, 'no recorded numbers: her «نشد» booked (FCEV2), no mark, no card :: ' + J([lk.rec3, lk.sysAll]));
    await R.close();
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { await b.close(); }
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
