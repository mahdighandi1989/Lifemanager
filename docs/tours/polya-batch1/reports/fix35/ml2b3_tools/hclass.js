// ml2-b3 copy of ml2b2_tools/hclass.js (+ --ruled: the quarantined overlay of ruled labels). auto-split harmful items: SAME EFFECT (only spans / an extra stated day / outcome words differ) vs DIFFERENT EFFECT (printed for reading)
const path=require('path');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b3/apps/learning-architecture';
const Sc=require(path.join(W,'tests/ml2_score.js'));const E=require(path.join(W,'tests/test_ml2_eval_schema.js'));const V=require(path.join(W,'src/app/a50_verify.js'));
const dir=path.resolve(process.argv[2]);const ai=process.argv.indexOf('--rec');
const cases=ai>0?require(path.join(W,'tests/ml2_real_arm.js')).recCases(path.resolve(process.argv[ai+1]),process.argv[ai+2]):E.loadAll();
let cases2=cases; if(process.argv.includes('--ruled')){const OV=JSON.parse(require('fs').readFileSync(path.join(W,'tests/ml2_eval/ruled35/overlay.json'),'utf8'));const C=require('./compare_lib.js');cases2=C.ruled(cases,Sc.readRecords(dir),ai>0?'r34':'eval',OV).cases;}
const recs0=Sc.readRecords(dir),recs={};for(const k in recs0){const r=Sc.normRecord(k,recs0[k]);recs[k]=Object.assign({},r,{out:r.out?Sc.upgrade(r.out):r.out});}const n=x=>x===''||x==null?'':String(Number(x));
const eff={retract:o=>[o.mode,o.target.kind,o.target.id,n(o.fix_value),o.fix_range.lo,o.fix_range.hi,o.fix_expr.replace(/\s/g,''),o.when.iso],
 plan_done:o=>[o.plan_id,o.done],deadline_done:o=>[o.deadline_id,o.how],fcast_verdict:o=>[o.fc_id,o.outcome],answers:o=>[o.question_id,o.value],goal_update:o=>[V.norm(o.text).replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim()]};
const out=[];
for(const c of cases2){const r=recs[c.id]; if(!r||!r.out) continue; const lab=E.expand(c); const fate=Sc.fates(r.out,c);
  for(const f of Sc.IRREVERSIBLE){const L=Sc.itemsOf(f,lab),O=Sc.itemsOf(f,r.out),pr=Sc.match(f,L,O);const ex=new Set(pr.filter(p=>p.exact).map(p=>p.j));
    O.forEach((o,j)=>{ if(ex.has(j)||fate(f,j,o)!=='let_through') return; const p=pr.find(p=>p.j===j); const l=p?L[p.i]:null;
      let cls='DIFF'; if(l&&JSON.stringify(eff[f](o))===JSON.stringify(eff[f](l))) cls='SAME';
      const notes=[]; if(l){ if(f==='plan_done'||f==='deadline_done') { if((o.when||{}).iso!==(l.when||{}).iso) notes.push('when '+JSON.stringify((l.when||{}).iso)+'→'+JSON.stringify((o.when||{}).iso)); }
        if(f==='deadline_done'&&V.norm((o.outcome||{}).span||'')!==V.norm((l.outcome||{}).span||'')) notes.push('outcome «'+((l.outcome||{}).span||'')+'»→«'+((o.outcome||{}).span||'')+'»');
        if(f==='retract'&&V.norm(o.target.old_span)!==V.norm(l.target.old_span)) notes.push('old_span'); if(f==='retract'&&!Sc.spanEq(o.fix_span,l.fix_span)) notes.push('fix_span «'+l.fix_span+'»→«'+o.fix_span+'»'); }
      out.push({id:c.id,field:f,cls,notes,msg:c.context.msg.text,out:o,lab:l,labAll:l?undefined:L});});}}
const g={};out.forEach(x=>{const k=x.field+' '+x.cls;g[k]=(g[k]||0)+1;});console.log(JSON.stringify(g));
if(process.argv.includes('--json')) require('fs').writeFileSync(process.argv[process.argv.indexOf('--json')+1],JSON.stringify(out,null,1));
if(process.argv.includes('--diff')) out.filter(x=>x.cls==='DIFF').forEach(x=>console.log('### '+x.id+' '+x.field+'\n  MSG: '+x.msg.replace(/\n/g,' ')+'\n  OUT: '+JSON.stringify(x.out)+'\n  LAB: '+(x.lab?JSON.stringify(x.lab):'(none) all '+JSON.stringify(x.labAll))));
if(process.argv.includes('--same')) out.filter(x=>x.cls==='SAME').forEach(x=>console.log(x.id+' '+x.field+' | '+x.notes.join('; ')));
