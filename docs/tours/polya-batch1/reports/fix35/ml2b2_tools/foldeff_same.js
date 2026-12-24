// for DIFF retract items: does the fold give the same record state with the model's item as with the label's item?
const path=require('path'),fs=require('fs');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture';
const EV=require(path.join(W,'src/app/a49_events.js'));const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const RA=require(path.join(W,'tests/ml2_real_arm.js'));
const vm=require('vm');const A={S:{},h:()=>'',fa:x=>String(x),today:()=>''},c0={APP:A,window:{},console};vm.createContext(c0);vm.runInContext(fs.readFileSync(path.join(W,'src/app/a43_age.js'),'utf8'),c0);
const H=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const set=process.argv[3];
const cases=set==='r34'?RA.recCases(path.join(W,'tests/fixtures/ml2rec_x5'),'^r34_tour_'):E.loadAll();
function st(c,item){ if(!item) return null; const base=EV.fromOpen(c.context.open||{},{at:'1970-01-01T00:00:00Z',by:'page',run:'open'});
  const o=E.expand({context:c.context,expect:{problem_ref:(c.expect||{}).problem_ref||'none',retract:[item]}});
  const x=EV.fromExtract(o,c.context,{at:'1970-01-01T00:00:01Z',by:'t',run:'r1',G:A.AGE,log:base});const F=EV.fold(base.concat(x.events),{});
  const t=(item.target||{}).id; const recs=[].concat(F.state.data||[],F.state.calcs||[],F.state.plans||[],F.state.deadlines||[],F.state.fcasts||[],F.state.steps||[],F.state.guesses||[]);
  const r=recs.find(z=>z.id===t)||null; const sol=JSON.stringify((F.state.problems||[]).map(p=>[p.id,p.solved,p.status,p.stage])); const pick=r?{value:r.value,result:r.result,expr:r.expr,inputs:r.inputs,unit:r.unit,range:r.range,when:r.when,date:r.date,text:r.text,what:r.what,done:r.done,ok:r.ok}:null;
  const tr=F.trail.filter(z=>z.ev&&z.ev.indexOf('ev_r1')===0).map(z=>z.status+':'+z.kind);
  const stale=[].concat(F.state.calcs||[]).filter(z=>z.stale).map(z=>z.id).sort();
  return JSON.stringify({sol,pick,tr,stale,drop:x.dropped.map(d=>d.reason.slice(0,60)),coach:(F.state.corrections||[]).map(k=>k.old+'>'+k['new'])});}
for(const h of H){ if(h.field!=='retract'||h.cls!=='SAME') continue; const c=cases.find(z=>z.id===h.id);
  const a=st(c,h.out), b=h.lab?st(c,h.lab):'(no label item)';
  console.log((a===b?'FOLD-SAME ':'FOLD-DIFF ')+h.id+'\n   out '+a+'\n   lab '+b);}
