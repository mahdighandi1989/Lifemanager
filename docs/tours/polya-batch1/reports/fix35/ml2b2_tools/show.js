const path=require('path');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture';
const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const Sc=require(path.join(W,'tests/ml2_score.js'));
const ids=process.argv.slice(3);const dir=process.argv[2];
let cases;
if(dir.includes('r34')) cases=require(path.join(W,'tests/ml2_real_arm.js')).recCases(path.join(W,'tests/fixtures/ml2rec'),'^r34_tour_'); else cases=E.loadAll();
const recs=Sc.readRecords(path.join(W,'tests/ml2_eval/recorded',dir));
for(const id of ids){const c=cases.find(x=>x.id===id); if(!c){console.log('NO',id);continue;}
 const o=c.context.open||{};
 console.log('=== '+id);console.log('MSG:',c.context.msg.text);console.log('PREV:',JSON.stringify(c.context.prev));console.log('REPLY:',(c.context.reply||'').slice(0,400));
 const ok=Object.keys(o).filter(k=>Array.isArray(o[k])?o[k].length:o[k]);
 ok.forEach(k=>console.log(' open.'+k+':',JSON.stringify(o[k]).slice(0,600)));
 console.log('LABEL:',JSON.stringify(c.expect));
 const r=recs[id]; if(r&&r.out){const x={};for(const k in r.out){const v=r.out[k];if(Array.isArray(v)?v.length:(v&&typeof v==='object'?Object.values(v).some(z=>z&&z!=='none'&&(!Array.isArray(z)||z.length)):v&&v!=='none'))x[k]=v;} console.log('OUT:',JSON.stringify(x));}
}
