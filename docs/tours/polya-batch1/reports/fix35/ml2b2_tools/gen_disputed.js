// the disputed items of ml2b1_harmful.json with their message, label/reference items and the model's item
const path=require('path'),fs=require('fs');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture';
const Sc=require(path.join(W,'tests/ml2_score.js'));const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));
const H=JSON.parse(fs.readFileSync(path.join(W,'../../docs/tours/polya-batch1/reports/fix35/ml2b1_harmful.json'),'utf8'));
const out={};
for(const set of ['eval','r34']){
 const cases=set==='eval'?E.loadAll():require(path.join(W,'tests/ml2_real_arm.js')).recCases(path.join(W,'tests/fixtures/ml2rec'),'^r34_tour_');
 const recs=Sc.readRecords(path.join(W,'tests/ml2_eval/recorded',set==='eval'?'gemini-3.5-flash.b1':'gemini-3.5-flash.r34'));
 out[set]=[];
 const seen={};
 for(const it of H[set].items){ if(!/disputed/.test(it.class)) continue; const k=it.id+'|'+it.field; const nth=seen[k]=(seen[k]||0)+1;
  const c=cases.find(x=>x.id===it.id); const r=recs[it.id]; if(!c||!r){out[set].push({id:it.id,missing:true});continue;}
  const lab=E.expand(c), o=Sc.upgrade(r.out); const L=Sc.itemsOf(it.field,lab),O=Sc.itemsOf(it.field,o),pr=Sc.match(it.field,L,O);
  const ex=new Set(pr.filter(p=>p.exact).map(p=>p.j)); const cand=O.map((x,j)=>({x,j})).filter(z=>!ex.has(z.j));
  const z=cand[nth-1]||cand[0]; const p=z?pr.find(q=>q.j===z.j):null;
  out[set].push({id:it.id,field:it.field,reason:it.reason,msg:c.context.msg.text,prev:(c.context.prev||[]).map(m=>m.text),open:Object.fromEntries(Object.entries(c.context.open||{}).filter(([k,v])=>Array.isArray(v)?v.length:v)),
   label:p?L[p.i]:(L.length?L:'(nothing labelled for this field)'),model:z?z.x:null});}
}
fs.writeFileSync('disputed.json',JSON.stringify(out,null,1));console.log(out.eval.length,out.r34.length);
