const path=require('path'),fs=require('fs');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture';
const Sc=require(path.join(W,'tests/ml2_score.js'));const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const RA=require(path.join(W,'tests/ml2_real_arm.js'));
const H1=JSON.parse(fs.readFileSync(path.join(W,'../../docs/tours/polya-batch1/reports/fix35/ml2b1_harmful.json'),'utf8'));
const H2=JSON.parse(fs.readFileSync(path.join(W,'../../docs/tours/polya-batch1/reports/fix35/ml2b2_harmful.json'),'utf8'));
const out={};
for(const [set,dir,oldDir] of [['eval','gemini-3.5-flash.b2','gemini-3.5-flash.b1'],['r34','gemini-3.5-flash.r34b2','gemini-3.5-flash.r34']]){
 const cases=set==='r34'?RA.recCases(path.join(W,'tests/fixtures/ml2rec_x5'),'^r34_tour_'):E.loadAll();
 const recs=Sc.readRecords(path.join(W,'tests/ml2_eval/recorded',dir)), old=Sc.readRecords(path.join(W,'tests/ml2_eval/recorded',oldDir));
 const seen=new Set(); out[set]=[];
 for(const it of H1[set].items){ if(it.class!=='real meaning error') continue; const k=it.id+'|'+it.field; if(seen.has(k)) continue; seen.add(k);
  const c=cases.find(x=>x.id===it.id); const lab=E.expand(c);
  const fz=(r)=>{ if(!r||!r.out) return 'no record'; const o=Sc.upgrade(r.out); const fate=Sc.fates(o,c); const L=Sc.itemsOf(it.field,lab),O=Sc.itemsOf(it.field,o),pr=Sc.match(it.field,L,O);const ex=new Set(pr.filter(p=>p.exact).map(p=>p.j));
    const U=Sc.itemsOf('uncertain',o).filter(u=>u.field===it.field||(it.field==='plan_done'&&u.field==='plan_done'));
    return (O.length?O.map((x,j)=>ex.has(j)?'exact':fate(it.field,j,x)).join(','):'none')+(U.length?' +uncertain['+it.field+']':''); };
  const now=H2[set].items.filter(x=>x.id===it.id&&x.field===it.field).map(x=>x.class);
  out[set].push({id:it.id,field:it.field,b1:fz(old[it.id]),b2:fz(recs[it.id]),b2_harmful:now});}
}
fs.writeFileSync('oldreal.json',JSON.stringify(out,null,1));
for(const s in out) for(const x of out[s]) console.log(s, x.id.replace('r34_tour_','').slice(0,42).padEnd(42), x.field.padEnd(14), 'b1:',x.b1.padEnd(26),'b2:',x.b2.padEnd(40), JSON.stringify(x.b2_harmful));
