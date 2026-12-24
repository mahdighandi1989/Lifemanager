// usage: node cmp.js <recordsDir> [--rec <fixturesDir> <runsRe>]   compares old scorer+old a49/a50 vs new, strict vs equiv
const path=require('path');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b1/apps/learning-architecture', O='/tmp/claude-0/s/967059300564/scratchpad/b1/old/apps/learning-architecture';
const dir=path.resolve(process.argv[2]); const ai=process.argv.indexOf('--rec');
const pc=x=>x==null?'—':(x*100).toFixed(1)+'%';
const res={};
for(const [name,root,opt] of [['gem (S6 scorer, old a49/a50)',O,{}],['b1 strict spans',W,{spans:'strict'}],['b1 span-equivalence',W,{}]]){
  for(const k of Object.keys(require.cache)) delete require.cache[k];
  const Sc=require(path.join(root,'tests/ml2_score.js'));
  let cases; if(ai>0){ const RA=require(path.join(W,'tests/ml2_real_arm.js')); cases=RA.recCases(path.resolve(process.argv[ai+1]),process.argv[ai+2]); }
  if(cases){ const Eo=require(path.join(root,'tests/test_ml2_eval_schema.js')); Eo.loadAll=()=>cases; }
  const recs=Sc.readRecords(dir); const ids=Object.keys(recs);
  const rep=Sc.score(recs,Object.assign({ids,cases},opt)); res[name]=rep;
  const t=rep.totals; console.log(name.padEnd(30),'scored',rep.scored,'malformed',rep.malformed,'P',pc(t.p),'R',pc(t.r),'item-exact',pc(t.item_exact),'wrong',t.wrong,'verified-wrong',t.verified_wrong,'drops',t.dropped,'(correct',t.dropped_correct+')','HARMFUL',t.harmful);
}
if(process.argv.includes('--fields')){ const names=Object.keys(res); for(const f of Object.keys(res[names[0]].fields)){ const r=names.map(n=>res[n].fields[f]); if(!r[0].label&&!r[0].out&&!r[2].out) continue; console.log(f.padEnd(17), names.map((n,i)=>`P ${pc(r[i].p)} R ${pc(r[i].r)} ex ${pc(r[i].item_exact)} w ${r[i].wrong} h ${r[i].let_through}`).join(' | ')); } }
if(process.argv.includes('--json')) require('fs').writeFileSync(process.argv[process.argv.indexOf('--json')+1], JSON.stringify(res,null,1));
