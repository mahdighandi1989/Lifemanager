// ml2-b5 (runners/ML2B5.md item 9): the node replay of the recorded ML2FC live turns (docs/tours/polya-batch1/kit/ml2fc/run/<sid>/ml2rec)
// through the page's OWN shadow path — a52 SH.context (the context builder, rebuilt from the replay's own store, so a fixed context row
// shows) + SH.rebase (the recorded output's ids mapped to this context) + SH.step (EV49.fromExtract ⇒ log ⇒ fold ⇒ Q51 ask queue), the same
// function the live turn calls. No model, no browser, no network: the model's recorded output of each turn is replayed as it was.
// What the node cannot rebuild (the page's live problems, steps, prereqs, sheets, goal) is taken from the recorded context.
//   node tests/ml2_fc_replay.js [--flags A,B,…] [--kit DIR] [--json OUT] [SID …]
//   flags: a comma list of APP.Q31 names set true (default: the run's NEW set ML2_A11,ML2_A13,ML2_FCKEEP); «none» = every flag off.
// Prints per scenario the turns with an FC effect / ask, the store's forecasts at the end, and a summary row; --json writes everything.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const LLA = path.join(__dirname, '..'), SRC = process.env.LLA_SRC ? path.resolve(process.env.LLA_SRC, 'app') : path.join(fs.realpathSync(path.join(LLA, 'src')), 'app'), REPO = path.dirname(path.dirname(LLA));   // LLA_SRC=<a checkout's src>: red-first against another source
const KIT0 = path.join(REPO, 'docs', 'tours', 'polya-batch1', 'kit', 'ml2fc', 'run');
const SIDS = ['s01', 'pwC2', 'tD2', 'oA1', 'dB2', 's20', 's31', 's28', 's32', 'oC1', 'dB3', 'nB1'];
const copy = x => x == null ? x : JSON.parse(JSON.stringify(x));
const isFC = f => /^fcast/.test(String(f || ''));

function load(flags) {
  const MT = fs.readFileSync(path.join(REPO, 'frontend', 'src', 'lib', 'llaBundle.js'), 'utf8'), manifest = JSON.parse(MT.slice(MT.indexOf('= ') + 2).trim().replace(/;$/, ''));
  const bundle = fs.readFileSync(path.join(REPO, 'frontend', 'public', 'assets', 'lla', manifest.js), 'utf8');
  const B0 = bundle.indexOf('/* ===== ML2_SCHEMA — GENERATED'), B1 = bundle.indexOf('/* ===== ML2_SCHEMA:END ===== */');
  if (B0 < 0 || B1 < B0) throw new Error('the bundle carries no ML2_SCHEMA chunk (run build.py)');
  const clock = { today: '1970-01-01', now: '1970-01-01T00:00:00Z' };
  const APP = { Q31: {}, S: {}, h: () => '', fa: x => String(x), today: () => clock.today, nowISO: () => clock.now,
    ASSIST: { msgId: m => 'u' + m.seq, promptHooks: [], afterTurnHooks: [], afterSysTurnHooks: [] } };
  (flags || []).forEach(k => { APP.Q31[k] = true; });
  const c = { APP, window: {}, console }; vm.createContext(c);
  vm.runInContext(bundle.slice(B0, B1), c, { filename: 'ML2_SCHEMA' });
  ['a43_age.js', 'a50_verify.js', 'a49_events.js', 'a51_ask.js', 'a48_extract.js', 'a52_shadow.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), c, { filename: f }));
  return { APP, clock, SH: APP.SH52, EV: APP.EV49, Q: APP.Q51, X: APP.X48 };
}
const KEEP = ['problems', 'steps', 'prereqs', 'sheets', 'goal'];   // page structure the node cannot rebuild

function replay(sid, flags, kit, opts) {
  opts = opts || {};   // {subst: {turn: out} — another output for that turn (a probe), ctxAt: turn — stop there and return {ctx, M}}
  const M = load(flags), { SH, Q, clock } = M, D = path.join(kit || KIT0, sid, 'ml2rec');
  const recs = fs.readdirSync(D).filter(f => /\.json$/.test(f)).map(f => JSON.parse(fs.readFileSync(path.join(D, f), 'utf8'))).sort((a, b) => a.turn - b.turn);
  SH.reset(); const s = { id: sid, msgs: [] }, bx = SH.box ? SH.box(sid) : (SH.S[sid] = { sid: sid, log: [], trail: [], state: null, turn: 0, failed: [], unread: [], seeded: {}, opened: false, q51: null, lastAsk: null, chain: null, q: null, before: null });
  bx.opened = true; bx.q51 = Q.empty();
  /* a source before ml2-b5 has no SH.step: the same job body as its afterTurn (red-first runs only) */
  const step = SH.step || function (b, ctx, out, meta) { const EV = M.EV, x = EV.fromExtract(out, ctx, { at: meta.at, by: 'extractor@shadow', run: meta.run, G: M.APP.AGE, log: b.log });
    x.events.forEach(e => b.log.push(e)); const fr = EV.fold(b.log, {}); b.state = fr.state; b.trail = fr.trail; b.unread = b.unread.filter(u => u !== meta.mid);
    const okQ = {}; x.events.forEach(e => { if (e.kind === 'Answer') okQ[String((e.payload || {}).question_id)] = true; });
    const qt = Q.turn(b.q51 || Q.empty(), { turn: meta.mid, answers: (out.answers || []).filter(a => okQ[String(a.question_id)]), cands: Q.fromEv(x, fr.state, {}) }); b.q51 = qt.state; let asked = [];
    if (qt.ask) { asked = [qt.ask]; b.lastAsk = { id: qt.ask.id, kind: qt.ask.kind, text: Q.render(qt.ask, SH.QTEXT) }; }
    return { x, fr, qt, asked }; };
  const turns = [];
  for (const r of recs) {
    clock.today = r.ctx.today.iso; clock.now = r.at;
    const um = { role: 'user', text: r.ctx.msg.text, seq: Number(String(r.msg_id).replace(/^u/, '')) || r.turn, at: r.at }; s.msgs.push(um);
    const ctx = SH.context(s, um, r.ctx.reply, bx); KEEP.forEach(k => { if (Object.prototype.hasOwnProperty.call(r.ctx.open || {}, k)) ctx.open[k] = copy(r.ctx.open[k]); else delete ctx.open[k]; });
    const T = { t: r.turn, msg: um.text, today: clock.today, ctxFc: copy(ctx.open.fcasts), ok: !!r.ok };
    if (opts.ctxAt === r.turn) return { ctx: copy(ctx), M, rec: r };
    if (opts.subst && opts.subst[r.turn]) { const o2 = copy(opts.subst[r.turn]); o2.msg_id = ctx.msg.id; T.probe = true; const st2 = step(bx, ctx, o2, { at: r.at, run: 't' + r.turn, mid: ctx.msg.id }); fill(T, st2); turns.push(T); continue; }
    if (!r.ok) { turns.push(T); continue; }
    /* the page's questions of the recording and of this replay are matched by their TEXT (a replay that asks fewer questions numbers them
       otherwise); an answer to a question this replay never asked is left out — the model answers only the questions it is shown (a replay
       approximation, listed in T.noQ) */
    let out = copy(r.out); const qmap = {}, rq = (r.ctx.open || {}).questions || [], cq = ctx.open.questions || [];
    rq.forEach(q => { const m = cq.find(x => x.text === q.text); if (m) qmap[q.id] = m.id; });
    T.noQ = (out.answers || []).filter(a => !qmap[a.question_id]).map(a => a.question_id);
    out.answers = (out.answers || []).filter(a => qmap[a.question_id]).map(a => Object.assign({}, a, { question_id: qmap[a.question_id] }));
    const rctx = copy(r.ctx); rctx.open.questions = []; delete rctx.open.last_question;
    out = SH.rebase(out, rctx, ctx); out.msg_id = ctx.msg.id;
    /* ml2-b6 (opts.remap): a recorded forecast id this replay's context does not have (the rows were merged by FCONE) is mapped to the ONE new
       row whose words hold the recorded row's words — what the model would see (a replay approximation, listed in T.remap) */
    if (opts.remap) { const nf = ctx.open.fcasts || [], rf = (r.ctx.open || {}).fcasts || [], has = id => nf.some(x => x.id === id); T.remap = [];
      ['fcast_verdict', 'fcast_update'].forEach(k => (out[k] || []).forEach(it => { if (!it || has(it.fc_id)) return; const ro = rf.find(x => x.id === (r.out[k] || []).map(y => y.fc_id).find(y => y === it.fc_id) || x.id === it.fc_id);
        const cand = ro ? nf.filter(x => M.APP.V50.spanIn(ro.text, x.text)) : []; if (cand.length === 1) { T.remap.push(it.fc_id + '=>' + cand[0].id); it.fc_id = cand[0].id; } })); }
    const st = step(bx, ctx, out, { at: r.at, run: 't' + r.turn, mid: ctx.msg.id });
    fill(T, st); turns.push(T);
  }
  function fill(T, st) {
    const ask = st.asked[0] || null;
    T.ask = ask ? { kind: ask.kind, field: ask.field, span: String((ask.vars || {}).span || ''), why: String((ask.vars || {}).why || (ask.effect || {}).why || '').slice(0, 160), fc: isFC(ask.field) || /fc/.test(String(((ask.effect || {}).target) || '')) } : null;
    T.ev = st.x.events.filter(e => /Forecast|Verdict|Correction|FcReopen/.test(e.kind)).map(e => e.kind + ':' + (e.payload.fc_id || e.payload.rid || (e.payload.target || {}).id || '') + ':' + (e.payload.outcome || (e.payload.p != null ? e.payload.p : '')));
    T.skip = st.x.skipped.filter(x => isFC(x.field) || /fc|A11|FC/.test(String(x.reason))).map(x => x.field + ': ' + String(x.reason).slice(0, 200));
    T.drop = st.x.dropped.filter(x => isFC(x.field)).map(x => x.field + ': ' + String(x.reason).slice(0, 200));
    T.bound = (st.qt ? st.qt.bound : []).map(b => b.question_id + '=' + b.value);
    if (st.x.heldV) T.heldV = copy(st.x.heldV);   // ml2-b10 (FCHELDV): the verdicts she stated that the page holds
  }
  const fc = ((bx.state || {}).fcasts || []).map(f => ({ id: f.id, q: f.q, p: f.p, due: f.due, outcome: f.outcome || '', src: (f.src || {}).mid, reopen: f.reopened || undefined, disputed: f.disputed || undefined, onums: f.outcomeNums || undefined, subj: f.subj || undefined }));   // ml2-b9: the FCEV3 mark and the outcome numbers on record; ml2-b10: the claim as she reads it (FCSUBJ)
  const q51 = (bx.q51 || {}).qs || [];
  return { sid, flags, turns, fc, asked: turns.filter(t => t.ask).length, askedFC: turns.filter(t => t.ask && t.ask.fc).length, waiting: q51.filter(q => q.status === 'wait').length, cards: q51.map(q => [q.id, q.status, (q.vars || {}).fc_id || '']), log: opts.log ? copy(bx.log) : undefined };   // ml2-b9: opts.log ⇒ the log (a fold-level look-alike)
}

const HIT = { hit: 'hit', miss: 'miss', '\u0634\u062f': 'hit', '\u0646\u0634\u062f': 'miss' };
function calibOf(res) { return res.fc.filter(f => HIT[f.outcome]).map(f => [HIT[f.outcome], f.p]).sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1])); }
function labelCalib(sid, kit) { try { const L = JSON.parse(fs.readFileSync(path.join(kit || KIT0, 'labels', sid + '.json'), 'utf8')); return (L.calib || []).map(c => [c[1], Math.round(c[2] * 100)]).sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1])); } catch (e) { return null; } }

module.exports = { load, replay, calibOf, labelCalib, SIDS, KIT0 };

if (require.main === module) {
  const a = process.argv.slice(2), opt = { flags: ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP'], kit: KIT0, json: '', sids: [] };
  for (let i = 0; i < a.length; i++) { if (a[i] === '--flags') { const v = a[++i]; opt.flags = v === 'none' ? [] : v.split(',').filter(Boolean); } else if (a[i] === '--kit') opt.kit = a[++i]; else if (a[i] === '--json') opt.json = a[++i]; else opt.sids.push(a[i]); }
  const all = [];
  for (const sid of (opt.sids.length ? opt.sids : SIDS)) {
    const R = replay(sid, opt.flags, opt.kit); all.push(R);
    console.log('=== ' + sid + '  asks ' + R.asked + ' (FC ' + R.askedFC + ')  waiting ' + R.waiting);
    R.turns.forEach(t => { if (!(t.ev && t.ev.length) && !t.ask && !(t.skip && t.skip.length) && !(t.drop && t.drop.length) && !(t.bound && t.bound.length) && !(t.noQ && t.noQ.length)) return;
      console.log(' t' + t.t + ' ' + (t.ev || []).join(' ') + (t.ask ? '  ASK ' + t.ask.kind + ':' + t.ask.field + ' «' + t.ask.span.slice(0, 50) + '»' : '') + ((t.bound || []).length ? '  BOUND ' + t.bound.join(',') : '') + ((t.noQ || []).length ? '  (answer to an unasked ' + t.noQ.join(',') + ' left out)' : ''));
      (t.skip || []).forEach(x => console.log('    skip ' + x)); (t.drop || []).forEach(x => console.log('    drop ' + x)); });
    R.fc.forEach(f => console.log('  FC ' + f.id + ' p' + f.p + ' due ' + (f.due || '-') + ' ' + (f.outcome || 'open') + ' «' + String(f.q).slice(0, 50) + '»'));
    const cs = calibOf(R), cl = labelCalib(sid, opt.kit); console.log('  calib store ' + JSON.stringify(cs) + ' | hand ' + JSON.stringify(cl) + (JSON.stringify(cs) === JSON.stringify(cl) ? '  = ✓' : '  ≠'));
  }
  if (opt.json) fs.writeFileSync(opt.json, JSON.stringify(all, null, 1));
}
