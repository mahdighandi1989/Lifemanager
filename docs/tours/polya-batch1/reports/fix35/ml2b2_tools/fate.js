// for given ids, print each irreversible output item's fate + match to label in a run (b2 code)
const path=require('path');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture';
const Sc=require(path.join(W,'tests/ml2_score.js'));const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const RA=require(path.join(W,'tests/ml2_real_arm.js'));
const [dir,set]=process.argv.slice(2,4);const ids=process.argv.slice(4);
const cases=set==='r34'?RA.recCases(path.join(W,'tests/fixtures/ml2rec_x5'),'^r34_tour_'):E.loadAll();
const recs=Sc.readRecords(path.join(W,'tests/ml2_eval/recorded',dir));
for(const id of ids){const c=cases.find(x=>x.id===id);const r=recs[id];if(!c||!r||!r.out){console.log(id,'NO REC');continue;}
 const o=Sc.upgrade(r.out),lab=E.expand(c),fate=Sc.fates(o,c);
 for(const f of Sc.IRREVERSIBLE.concat(['uncertain'])){const L=Sc.itemsOf(f,lab),O=Sc.itemsOf(f,o),pr=Sc.match(f,L,O);if(!L.length&&!O.length)continue;
  const ex=new Set(pr.filter(p=>p.exact).map(p=>p.j));
  console.log(id,f,'L'+L.length,'O'+O.length,O.map((x,j)=>(ex.has(j)?'EXACT':fate(f,j,x))+' '+JSON.stringify(x).slice(0,200)).join(' || '));}}
