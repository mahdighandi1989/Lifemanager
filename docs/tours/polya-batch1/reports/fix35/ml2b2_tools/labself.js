// labels as outputs through fromExtract: which label items are dropped / held / asked (new vs old a49/a50)
const path=require('path');const W=process.argv[2];
const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const EV=require(path.join(W,'src/app/a49_events.js'));const Sc=require(path.join(W,'tests/ml2_score.js'));
const fs=require('fs'),vm=require('vm');const A={S:{},h:()=>'',fa:x=>String(x),today:()=>''},c0={APP:A,window:{},console};vm.createContext(c0);vm.runInContext(fs.readFileSync(path.join(W,'src/app/a43_age.js'),'utf8'),c0);
let n=0;const out=[];
for(const c of E.loadAll()){const o=E.expand(c);const base=EV.fromOpen(c.context.open||{},{at:'1970-01-01T00:00:00Z',by:'page',run:'open'});
 const x=EV.fromExtract(o,c.context,{at:'1970-01-01T00:00:01Z',by:'t',run:'r1',G:A.AGE,log:base});
 x.dropped.forEach(d=>out.push(c.id+' DROP '+d.field+'#'+d.i+' '+d.reason.slice(0,140)));
 x.skipped.filter(s=>/Q4|held/.test(s.reason)).forEach(d=>out.push(c.id+' HOLD '+d.field+'#'+d.i+' '+d.reason.slice(0,140)));
 x.asks.forEach(a=>out.push(c.id+' ASK '+a.kind+' '+a.field+'#'+a.i));}
console.log(out.join('\n'));
