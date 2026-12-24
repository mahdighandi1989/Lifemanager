// list every HARMFUL item (irreversible field, wrong, let through) with her message, the output item and the label items
const path=require('path');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b1/apps/learning-architecture';
const Sc=require(path.join(W,'tests/ml2_score.js'));const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const EV=require(path.join(W,'src/app/a49_events.js'));
const dir=path.resolve(process.argv[2]);const ai=process.argv.indexOf('--rec');
const cases=ai>0?require(path.join(W,'tests/ml2_real_arm.js')).recCases(path.resolve(process.argv[ai+1]),process.argv[ai+2]):E.loadAll();
const recs=Sc.readRecords(dir);
for(const c of cases){const r=recs[c.id]; if(!r||!r.out) continue; const lab=E.expand(c);
  const fate=Sc.fates(r.out,c);
  for(const f of Sc.IRREVERSIBLE){const L=Sc.itemsOf(f,lab),O=Sc.itemsOf(f,r.out),pr=Sc.match(f,L,O);const ex=new Set(pr.filter(p=>p.exact).map(p=>p.j));
    O.forEach((o,j)=>{ if(ex.has(j)) return; if(fate(f,j,o)!=='let_through') return;
      const p=pr.find(p=>p.j===j); console.log('### '+c.id+' '+f+'\n  MSG: '+c.context.msg.text.replace(/\n/g,' ')+(c.context.prev&&c.context.prev.length?'\n  PREV: '+c.context.prev.map(m=>m.text).join(' || ').slice(0,300):'')+'\n  OUT: '+JSON.stringify(o)+'\n  LAB: '+(p?JSON.stringify(L[p.i]):'(no matching label item) all: '+JSON.stringify(L)));});}}
