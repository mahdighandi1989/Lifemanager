// ml2-b5 (runners/ML2B5.md item 8): the FC SWITCH — APP.Q31.ML2_FC (default OFF; needs ML2_SHADOW). Browser test on a real page (the frozen
// round-33 replay B_s14 as host, as tests/test_ml2_shadow.js «s5»), the extractor output from a transport the test injects (no network, no
// model). Sections:
//   off     flag off (the default): the store writes no 🎯 record, the coach prompt carries STATE_X with its forecast part, the old FC deciders
//           run (a27 coach_state.fcast ⇒ PR.fcast33; a41 predVerdict / predExplicit / predNews31; a47 settle / rejudge providers)
//   on      flag on: the store is the truth — a forecast the extractor reports is a 🎯 record (by ml2, the page's shape) with ONE news line;
//           its update keeps the row; a verdict settles it with her quote; the store's FC question of the turn is ONE page line; a percent
//           held by FCOMIT is one news line and is listed on the 🎯 page as «held»; the 🎯 page reads the store (its rows, her sentence)
//   old     flag on: the coach prompt carries STATE_X without its forecast part; the old deciders do not run — each comes back alone with its
//           OLD_FC_* flag; a verdict she set by hand on the 🎯 page is never undone by the store
// Exit code 1 on any failure; prints «NO ERRORS» otherwise. ONLY=off,on,old runs some sections.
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

/* runs in the page: a session of three turns of hers through SH.beforeTurn / afterTurn with outputs built from the schema's empties */
const SCENE = async ([SCH, FL, MANUAL]) => {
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
  const W0 = { span: '', hour: '', iso: '' }, today = APP.today();
  const T1 = 'هر دو فصل تا جمعه تمومه، ۸۰ درصد؛ و ۶۰ درصد تا آخرِ ماه ظرفیتِ کلاس پر میشه.', T2 = 'الان ۷۰ درصد مطمئنم.', T3 = 'هر دو فصل رو خوندم، شد!', T4 = 'تمرین‌ها ۲۴ دقیقه طول کشید.';
  const outs = [
    ctx => OUT(ctx, { fcast: [{ span: 'هر دو فصل تا جمعه تمومه', p: 80, p_span: '۸۰ درصد', due: W0, outcome: { span: '', verdict: '' }, problem_ref: 'none' }], others: [{ span: '۶۰ درصد تا آخرِ ماه ظرفیتِ کلاس پر میشه', kind: 'aside' }] }),
    ctx => OUT(ctx, { fcast_update: [{ fc_id: ctx.open.fcasts[0] ? ctx.open.fcasts[0].id : 'none', p: 70, p_span: '۷۰ درصد' }] }),
    ctx => OUT(ctx, { fcast_verdict: [{ fc_id: ctx.open.fcasts[0] ? ctx.open.fcasts[0].id : 'none', outcome: 'hit', span: 'هر دو فصل رو خوندم، شد!', approx_span: '' }] }),
    ctx => OUT(ctx, { uncertain: [{ field: 'fcast_verdict', span: 'تمرین‌ها ۲۴ دقیقه طول کشید.', options: ['hit', 'miss'] }] })];
  const ctxs = []; SH.transport = (ctx) => { ctxs.push(JSON.parse(JSON.stringify(ctx))); return Promise.resolve(JSON.stringify(outs[ctxs.length - 1](ctx))); };
  /* spies on the old FC deciders */
  const spy = { fcast33: 0, predVerdict: 0, predExplicit: 0, predNews31: 0 }, PR = APP.PR, keep = {};
  Object.keys(spy).forEach(k => { keep[k] = PR[k]; PR[k] = function () { spy[k]++; return keep[k].apply(this, arguments); }; });
  const at = new Date().toISOString(), sid = 's_fcsw' + Math.random().toString(36).slice(2, 8), s = { id: sid, msgs: [], coach: {}, plans: [] };
  const turn = async (t, i) => { s.msgs.push({ role: 'user', text: t, at: at, seq: i }); SH.beforeTurn(s, t); SH.afterTurn(s, { reply: 'باشه.' }); await SH.idle(); s.msgs.push({ role: 'ai', text: 'باشه.', at: at });
    (AS.afterTurnHooks || []).forEach(fn => { if (fn.toString().indexOf('predVerdict') >= 0) try { fn(s, { reply: 'باشه.' }, [], t); } catch (e) { } }); };
  try {
    await turn(T1, 1);
    o.rec1 = S.all('fcast', r => r && r.by === 'ml2').map(r => ({ id: r.id, q: r.q, p: r.p, due: r.due, outcome: r.outcome || '', by: r.by, said: r.said || '' }));
    o.sys1 = s.msgs.filter(m => m.role === 'sys').map(m => m.text);
    o.held = SH.heldFC ? SH.heldFC().map(h => h.span) : null;
    await turn(T2, 2); o.rec2 = S.all('fcast', r => r && r.by === 'ml2').map(r => ({ id: r.id, p: r.p, hist: (r.pHist || []).map(h => h.p) }));
    if (MANUAL && o.rec2[0]) { const r = S.get(o.rec2[0].id); r.outcome = 'نشد'; r.outcomeAt = at; S.put(r); }   // she settles it by hand on the 🎯 page
    await turn(T3, 3); o.rec3 = S.all('fcast', r => r && r.by === 'ml2').map(r => ({ id: r.id, outcome: r.outcome || '', quote: (r.judgedBy || {}).quote || '' }));
    const nSys3 = s.msgs.filter(m => m.role === 'sys').length; await turn(T4, 4); o.sys4 = s.msgs.filter(m => m.role === 'sys').slice(nSys3).map(m => m.text);
    o.sysAll = s.msgs.filter(m => m.role === 'sys').map(m => m.text);
    /* the coach prompt's STATE_X */
    const outsP = (AS.promptFilters || []).reduce((acc, f) => { try { return f(acc, s, 'سلام') || acc; } catch (e) { return acc; } }, []);
    o.stateX = { full: outsP.indexOf(AS.COACH_STATE_X) >= 0, nofc: outsP.indexOf(AS.COACH_STATE_X_NOFC) >= 0, hasFc: /fcast \[\{"text"/.test(AS.COACH_STATE_X_NOFC || ''), fullHasFc: /fcast \[\{"text"/.test(AS.COACH_STATE_X || ''), differ: AS.COACH_STATE_X !== AS.COACH_STATE_X_NOFC };
    /* a27 coach_state.fcast (the coach's report) */
    const n33 = spy.fcast33; AS._turnSession = s; s.msgs.push({ role: 'user', text: 'سهمِ تبلیغات تا جمعه به ۳۰ درصد می‌رسه، ۵۰ درصد مطمئنم.', at: at, seq: 5 });
    try { AS.DO.coach_state({ fcast: [{ text: 'سهمِ تبلیغات تا جمعه به ۳۰ درصد می‌رسه', p: 50 }] }); } catch (e) { o.csErr = String(e.message || e); }
    o.coach33 = spy.fcast33 - n33; AS._turnSession = null;
    /* a47 providers */
    s.predAsk = { state: 'open', sent: 'هر دو فصل تا جمعه تمومه', msg: at }; s.coach.rj32 = { state: 'open', lab: 'x', was: 'شد', want: 'نشد', msg: 'other' };
    o.prov = {}; try { ['settle', 'rejudge'].forEach(k => { const f = APP.ARB._prov[k]; const fn = Array.isArray(f) ? f[0] : f; o.prov[k] = typeof fn === 'function' ? fn(s, { prev: { at: at }, um: { at: 'z' } }).length : 'nofn'; }); } catch (e) { o.provErr = String(e.message || e); }
    /* the 🎯 page reads the store */
    APP.go && APP.go('fcast'); await new Promise(r => setTimeout(r, 50));
    const root = document.querySelector('#view') || document.body; o.page = (root.innerText || '').slice(0, 4000);
    o.spy = Object.assign({}, spy);
  } finally {
    Object.keys(keep).forEach(k => { PR[k] = keep[k]; }); SH.transport = null;
    Object.keys(APP.Q31).forEach(k => { if (!(k in was)) delete APP.Q31[k]; }); Object.assign(APP.Q31, was);   // in place: a27 / a41 keep a reference to this object
    S.all('fcast', r => r && (r.by === 'ml2' || /^fc_ml2_/.test(String(r.id)))).forEach(r => S.del(r.id));
  }
  return o;
};

(async () => {
  const b = await chromium.launch();
  const run = async (name, upto) => replayRun(b, name, { rich: false, upto });
  try {
    if (want('off')) {
      cur = 'off';
      const R = await run('B_s14', 2);
      const o = await R.page.evaluate(SCENE, [SCHEMA, { ML2: true, ML2_SHADOW: true, ML2_FCOMIT: true, ML2_FCSURE: true }, false]);
      ok(o.rec1 && o.rec1.length === 0 && o.rec3.length === 0, 'flag off: the store writes no 🎯 record :: ' + J([o.rec1, o.rec3]));
      ok(!o.sysAll.some(t => /^🎯|^⏳|^❓ 🎯/.test(t)), 'flag off: no store line in her chat :: ' + J(o.sysAll));
      ok(o.stateX.full && !o.stateX.nofc && o.stateX.fullHasFc && !o.stateX.hasFc && o.stateX.differ, 'flag off: the coach prompt carries STATE_X with its forecast part (the NOFC copy exists, without it) :: ' + J(o.stateX));
      ok(o.coach33 === 1, 'flag off: the coach\'s coach_state.fcast report reaches the old decider (PR.fcast33) :: ' + J([o.coach33, o.csErr]));
      ok(o.spy.predVerdict >= 4 && o.spy.predExplicit >= 4 && o.spy.predNews31 >= 4, 'flag off: a41\'s predVerdict / predExplicit / predNews31 run every turn :: ' + J(o.spy));
      ok(o.prov.settle === 1 && o.prov.rejudge === 1, 'flag off: the a47 settle / rejudge providers offer their question :: ' + J([o.prov, o.provErr]));
      await R.close();
    }
    if (want('on') || want('old')) {
      cur = 'on';
      const R = await run('B_s14', 2);
      const FL = { ML2: true, ML2_SHADOW: true, ML2_FC: true, ML2_A11: true, ML2_A13: true, ML2_FCKEEP: true, ML2_FCDUE: true, ML2_FCSURE: true, ML2_FCCAL: true, ML2_FCASK: true, ML2_FCTOL: true, ML2_FCOMIT: true, ML2_FCEV: true };
      const o = await R.page.evaluate(SCENE, [SCHEMA, FL, false]);
      const r1 = (o.rec1 || [])[0] || {};
      ok(o.rec1.length === 1 && r1.q === 'هر دو فصل تا جمعه تمومه' && r1.p === 80 && /^fc_ml2_/.test(r1.id) && r1.by === 'ml2', 'a forecast the extractor reports is a 🎯 record of the store (by ml2, the page\'s shape) :: ' + J(o.rec1));
      ok(o.sys1.filter(t => /^🎯 ثبت شد/.test(t)).length === 1 && o.sys1.some(t => /^⏳ «و ۶۰ درصد تا آخرِ ماه ظرفیتِ کلاس پر میشه»/.test(t)), 'ONE news line for the booking, ONE for the held percent (FCOMIT) :: ' + J(o.sys1));
      ok(J(o.held) === J(['و ۶۰ درصد تا آخرِ ماه ظرفیتِ کلاس پر میشه']), 'the store holds the percent no item booked (SH.heldFC) :: ' + J(o.held));
      ok(o.rec2.length === 1 && o.rec2[0].p === 70 && J(o.rec2[0].hist) === J([80]), 'her update changes p on the same row (history 80) :: ' + J(o.rec2));
      ok(o.rec3.length === 1 && o.rec3[0].outcome === 'شد' && o.rec3[0].quote === 'هر دو فصل رو خوندم، شد!', 'her verdict settles it in the page\'s words with her quote :: ' + J(o.rec3));
      ok(o.sys4.filter(t => /^❓ 🎯/.test(t)).length === 1 && o.sys4.some(t => /شد یا نشد؟$/.test(t)), 'the store\'s FC question of the turn is ONE page line :: ' + J(o.sys4));
      ok(/هر دو فصل تا جمعه تمومه/.test(o.page) && /⏳ نگه‌داشته — ثبت نشده/.test(o.page) && /۶۰ درصد تا آخرِ ماه ظرفیتِ کلاس پر میشه/.test(o.page), 'the 🎯 page reads the store: its row and the held item :: ' + o.page.slice(0, 600));
      cur = 'old';
      ok(!o.stateX.full && o.stateX.nofc && !o.stateX.hasFc, 'the coach prompt carries STATE_X WITHOUT its forecast part :: ' + J(o.stateX));
      ok(o.coach33 === 0 && !o.csErr, 'the coach\'s coach_state.fcast report books nothing (PR.fcast33 not called) :: ' + J([o.coach33, o.csErr]));
      ok(o.spy.predVerdict === 0 && o.spy.predExplicit === 0 && o.spy.predNews31 === 0, 'a41\'s old FC deciders do not run :: ' + J(o.spy));
      ok(o.prov.settle === 0 && o.prov.rejudge === 0, 'the a47 settle / rejudge providers are silent :: ' + J([o.prov, o.provErr]));
      const o2 = await R.page.evaluate(SCENE, [SCHEMA, Object.assign({}, FL, { OLD_FC_BOOK: true, OLD_FC_VERDICT: true, OLD_FC_READ: true, OLD_FC_NEWS: true, OLD_FC_ASK: true, OLD_FC_STATE: true }), false]);
      ok(o2.coach33 === 1 && o2.spy.predVerdict >= 4 && o2.spy.predExplicit >= 4 && o2.spy.predNews31 >= 4 && o2.prov.settle === 1 && o2.prov.rejudge === 1 && o2.stateX.full, 'each OLD_FC_* flag brings its old decider back alone (two-sided) :: ' + J([o2.coach33, o2.spy, o2.prov, o2.stateX]));
      const o3 = await R.page.evaluate(SCENE, [SCHEMA, FL, true]);
      ok(o3.rec3.length === 1 && o3.rec3[0].outcome === 'نشد', 'a verdict she set by hand on the 🎯 page is not undone by the store (her «نشد» stands; the store\'s later hit does not overwrite it) :: ' + J(o3.rec3));
      await R.close();
    }
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { await b.close(); }
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
