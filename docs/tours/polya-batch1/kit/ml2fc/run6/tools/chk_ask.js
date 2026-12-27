// agg.js : the tour totals — (1) the FC shadow-diff entries classified (ml2_classify), (2) the ml2rec check of every recorded turn,
// (3) the b4-style replay of the same recorded outputs with every EV49 flag OFF vs the FC flags ON (closed questions + FC effects),
// (4) the real Gemini tokens, (5) watch items: fcast items dropped for their span (R35-FCSPAN) — her stated forecasts the model omitted are from the labels.
const fs = require('fs'), path = require('path'), vm = require('vm');
const W = '/tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run6/apps/learning-architecture', SRC = path.join(W, 'src/app'), R = '/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run6';
const EV = require(path.join(SRC, 'a49_events.js')), CL = require(path.join(W, 'tests/ml2_classify.js')), RA = require(path.join(W, 'tests/ml2_real_arm.js'));
const X = RA.loadX48();
const SIDS = ['s01', 'pwC2', 'tD2', 'oA1', 'dB2', 's20', 's31', 's28', 's32', 'oC1', 'dB3', 'nB1'];
function cal(today) { const A = { S: {}, h: () => '', fa: x => String(x), today: () => today }, c = { APP: A, window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), c); return A.AGE; }
const XF=(process.env.XF||'').split(',').filter(Boolean); const setF = (on) => { Object.keys(EV.FLAGS).forEach(k => { EV.FLAGS[k] = false; }); if (on) Object.keys(EV.FLAGS).forEach(k => { if (/^ML2_/.test(k) && !XF.includes(k)) EV.FLAGS[k] = true; }); };
const isFC = (f) => /^fcast/.test(String(f || ''));
function turnFold(r) { const G = cal(r.ctx.today.iso); const base = EV.fromOpen(r.ctx.open || {}, { at: '1970-01-01T00:00:00Z', run: 'open' });
  const x = EV.fromExtract(r.out, r.ctx, { at: '1970-01-01T00:00:01Z', run: 'r1', G, log: base }); const F = EV.fold(base.concat(x.events), {});
  const asks = (x.asks || []).map(a => a.kind + ':' + a.field).concat((F.state.asks || []).filter(a => x.events.some(e => e.id === a.ev)).map(a => 'corr:' + a.target));
  const fcEv = x.events.filter(e => /Forecast|Verdict/.test(e.kind)).map(e => e.kind + ':' + (e.payload.fc_id || e.payload.rid || '') + ':' + (e.payload.outcome || e.payload.p || ''));
  return { asks, fcAsks: (x.asks || []).filter(a => isFC(a.field)).length + (F.state.asks || []).filter(a => x.events.some(e => e.id === a.ev) && /fc/.test(a.target || '')).length, fcEv }; }

const files=process.argv.slice(2);
for (const f of files){ const r=JSON.parse(fs.readFileSync(f,'utf8'));
  for (const on of [false,true]){ setF(on); const G=cal(r.ctx.today.iso); const base=EV.fromOpen(r.ctx.open||{},{at:'1970-01-01T00:00:00Z',run:'open'});
    const x=EV.fromExtract(r.out,r.ctx,{at:'1970-01-01T00:00:01Z',run:'r1',G,log:base});
    console.log(f.split('/').slice(-3).join('/'),'flags',on?'ON':'off','asks',JSON.stringify((x.asks||[]).map(a=>a.kind+':'+a.field+':'+((a.effect||{}).i||'')+':'+((a.vars||{}).span||''))));
    console.log('   skipped',JSON.stringify((x.skipped||[]).map(k=>String(k.reason).slice(0,60)))); } }
