// old (ml2-gem) vs new a49/a50 over the eval labels (986) and the recorded outputs (663 turns): drops, asks, calc verdicts, data values
const path=require('path'),fs=require('fs');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b1/apps/learning-architecture', O='/tmp/claude-0/s/967059300564/scratchpad/b1/old/apps/learning-architecture';
const load=r=>{for(const k of Object.keys(require.cache)) if(k.indexOf('/src/app/')>=0) delete require.cache[k]; return require(path.join(r,'src/app/a49_events.js'));};
const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const RA=require(path.join(W,'tests/ml2_real_arm.js'));
const cases=E.loadAll().map(c=>({id:c.id,ctx:c.context,out:E.expand(c)})).concat(RA.recCases(path.join(W,'tests/fixtures/ml2rec')).map(c=>({id:c.id,ctx:c.context,out:c.expect})));
const vm=require('vm');function cal(root){const A={S:{},h:()=>'',fa:x=>String(x),today:()=>'2026-01-01'};const c={APP:A,window:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(root,'src/app/a43_age.js'),'utf8'),c);return A.AGE;}
function sig(EV,G,c){const base=EV.fromOpen(c.ctx.open||{},{at:'1970-01-01T00:00:00Z',by:'page',run:'open'});const x=EV.fromExtract(c.out,c.ctx,{at:'1970-01-01T00:00:01Z',by:'s',run:'r1',G,log:base});
 const F=EV.fold(base.concat(x.events),{});const calcs=(F.state.calcs||[]).filter(k=>/^r1#/.test(k.id)).map(k=>k.id+':'+k.ok+':'+k.result);
 const data=(F.state.data||[]).map(d=>d.id+'='+d.value+' '+(d.unit||''));
 return {drop:x.dropped.map(d=>d.field+'#'+d.i+' '+d.reason).sort(),ask:x.asks.map(a=>a.kind+':'+a.field).concat((F.state.asks||[]).map(a=>a.kind+':'+a.target+':'+a.why)).sort(),calcs,data,goal:x.events.filter(e=>e.kind==='GoalUpdate').length};}
const EO=load(O),GO=cal(O);const so=cases.map(c=>sig(EO,GO,c));const EN=load(W),GN=cal(W);const sn=cases.map(c=>sig(EN,GN,c));
let n=0;cases.forEach((c,i)=>{const a=so[i],b=sn[i];for(const k of ['drop','ask','calcs','data','goal']){if(JSON.stringify(a[k])!==JSON.stringify(b[k])){n++;const A=[].concat(a[k]),B=[].concat(b[k]);console.log(c.id,k,'\n   OLD-only:',JSON.stringify(A.filter(x=>B.indexOf(x)<0)),'\n   NEW-only:',JSON.stringify(B.filter(x=>A.indexOf(x)<0)));}}});
console.log('cases',cases.length,'differences',n);
