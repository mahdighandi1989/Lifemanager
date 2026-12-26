// agg.js : the tour totals — (1) the FC shadow-diff entries classified (ml2_classify), (2) the ml2rec check of every recorded turn,
// (3) the b4-style replay of the same recorded outputs with every EV49 flag OFF vs the FC flags ON (closed questions + FC effects),
// (4) the real Gemini tokens, (5) watch items: fcast items dropped for their span (R35-FCSPAN) — her stated forecasts the model omitted are from the labels.
const fs = require('fs'), path = require('path'), vm = require('vm');
const W = '/tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run4/apps/learning-architecture', SRC = path.join(W, 'src/app'), R = '/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4';
const EV = require(path.join(SRC, 'a49_events.js')), CL = require(path.join(W, 'tests/ml2_classify.js')), RA = require(path.join(W, 'tests/ml2_real_arm.js'));
const X = RA.loadX48();
const SIDS = ['s01', 'pwC2', 'tD2', 'oA1', 'dB2', 's20', 's31', 's28', 's32', 'oC1', 'dB3', 'nB1'];
function cal(today) { const A = { S: {}, h: () => '', fa: x => String(x), today: () => today }, c = { APP: A, window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), c); return A.AGE; }
const setF = (on) => { Object.keys(EV.FLAGS).forEach(k => { EV.FLAGS[k] = false; }); if (on) Object.keys(EV.FLAGS).forEach(k => { if (/^ML2_/.test(k)) EV.FLAGS[k] = true; }); };
const isFC = (f) => /^fcast/.test(String(f || ''));
function turnFold(r) { const G = cal(r.ctx.today.iso); const base = EV.fromOpen(r.ctx.open || {}, { at: '1970-01-01T00:00:00Z', run: 'open' });
  const x = EV.fromExtract(r.out, r.ctx, { at: '1970-01-01T00:00:01Z', run: 'r1', G, log: base }); const F = EV.fold(base.concat(x.events), {});
  const asks = (x.asks || []).map(a => a.kind + ':' + a.field).concat((F.state.asks || []).filter(a => x.events.some(e => e.id === a.ev)).map(a => 'corr:' + a.target));
  const fcEv = x.events.filter(e => /Forecast|Verdict/.test(e.kind)).map(e => e.kind + ':' + (e.payload.fc_id || e.payload.rid || '') + ':' + (e.payload.outcome || e.payload.p || ''));
  return { asks, fcAsks: (x.asks || []).filter(a => isFC(a.field)).length + (F.state.asks || []).filter(a => x.events.some(e => e.id === a.ev) && /fc/.test(a.target || '')).length, fcEv }; }
const tot = { recs: 0, bad: [], tok: { calls: 0, ok: 0, retried: 0, total: 0, in: 0, out: 0, thoughts: 0, cached: 0 }, offAsk: 0, onAsk: 0, liveAsk: 0, liveAskAll: 0, fcClass: {}, unexpl: [], diffs: [], spanDrops: [] };
const per = {};
for (const sid of SIDS) {
  const D = path.join(R, sid), recs = fs.readdirSync(path.join(D, 'ml2rec')).map(f => JSON.parse(fs.readFileSync(path.join(D, 'ml2rec', f), 'utf8'))).sort((a, b) => a.turn - b.turn);
  const P = per[sid] = { recs: recs.length, offAsk: 0, onAsk: 0, liveFC: 0, liveAll: 0, fxDiff: [] };
  for (const r of recs) { tot.recs++;
    if (r.v !== 'ml2rec.v1') tot.bad.push(sid + ' t' + r.turn + ' v ' + r.v);
    ['sid', 'turn', 'msg_id', 'at', 'model', 'v', 'ctx', 'tries', 'ok', 'out', 'events', 'dropped', 'asks', 'skipped', 'ms', 'usage'].forEach(k => { if (!(k in r)) tot.bad.push(sid + ' t' + r.turn + ' no ' + k); });
    if (!r.ok) tot.bad.push(sid + ' t' + r.turn + ' not ok'); else { const e = X.validate(r.out, r.ctx); if (e.length) tot.bad.push(sid + ' t' + r.turn + ': ' + e.slice(0, 2).join('; ')); }
    if (r.ask) { P.liveAll++; if (isFC(r.ask.field)) P.liveFC++; }
    (r.dropped || []).forEach(d => { if (isFC(d.field)) tot.spanDrops.push(sid + ' t' + r.turn + ' ' + d.field + ': ' + String(d.reason).slice(0, 140)); });
    if (!r.ok) continue;
    setF(false); const a = turnFold(r); setF(true); const b = turnFold(r);
    const fa = a.asks.filter(s => /fcast|corr:fc/.test(s)).length, fb = b.asks.filter(s => /fcast|corr:fc/.test(s)).length; P.offAsk += fa; P.onAsk += fb;
    if (JSON.stringify(a.fcEv) !== JSON.stringify(b.fcEv) || fa !== fb) P.fxDiff.push('t' + r.turn + ' off ' + JSON.stringify(a.fcEv) + ' asks ' + JSON.stringify(a.asks.filter(s => /fcast|corr/.test(s))) + ' | on ' + JSON.stringify(b.fcEv) + ' asks ' + JSON.stringify(b.asks.filter(s => /fcast|corr/.test(s))));
  }
  tot.offAsk += P.offAsk; tot.onAsk += P.onAsk; tot.liveAsk += P.liveFC; tot.liveAskAll += P.liveAll;
  // diff classification (FC family)
  const sh = JSON.parse(fs.readFileSync(path.join(D, 'sealed_end.json'), 'utf8')); const diff = sh.sh.diff; CL.classifyLog(diff, { run: 'ml2fc_' + sid, recs });
  const fcE = diff.entries.filter(e => e.family === 'FC' && !e.sup); P.fcEntries = fcE.length; P.fcClass = {};
  fcE.forEach(e => { P.fcClass[e.class] = (P.fcClass[e.class] || 0) + 1; tot.fcClass[e.class] = (tot.fcClass[e.class] || 0) + 1; if (e.class === 'unexplained') tot.unexpl.push(sid + ' t' + e.turn + ' ' + e.kind + ' ' + e.key + ' | old ' + String(JSON.stringify(e.old)).slice(0, 110) + ' | ml2 ' + String(JSON.stringify(e.ml2 || e.new)).slice(0, 110) + ' | ' + String(e.why).slice(0, 80)); });
  // tokens
  const U = fs.readFileSync(path.join(D, 'gem_usage.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l));
  U.forEach(u => { tot.tok.calls++; if (u.k > 0) tot.tok.retried++; if (u.cls === 'ok' && u.usage) { tot.tok.ok++; tot.tok.total += u.usage.totalTokenCount || 0; tot.tok.in += u.usage.promptTokenCount || 0; tot.tok.out += u.usage.candidatesTokenCount || 0; tot.tok.thoughts += u.usage.thoughtsTokenCount || 0; tot.tok.cached += u.usage.cachedContentTokenCount || 0; } });
  P.tok = U.filter(u => u.cls === 'ok' && u.usage).reduce((s, u) => s + (u.usage.totalTokenCount || 0), 0);
}
console.log(JSON.stringify({ per, tot }, null, 1));
