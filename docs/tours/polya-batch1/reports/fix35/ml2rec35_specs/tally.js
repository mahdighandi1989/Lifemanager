// node tally.js <diffdir> [--list harm|unexplained|<class>] : per-family table of a capture's classified ml2diff logs
const fs=require('fs'),path=require('path');const CL=require('/tmp/claude-0/s/967059300564/scratchpad/wt_ml2rec35/apps/learning-architecture/tests/ml2_classify.js');
const [dir]=process.argv.slice(2);const li=process.argv.indexOf('--list');const list=li>0?process.argv[li+1]:null;
const F=['ST','STORY','TK','DATE','LOOP','STAGE','FC'];const T={};F.forEach(f=>T[f]={agree:0,only_old:0,only_ml2:0,changed:0,intended:0,'side-effect':0,environment:0,unexplained:0,harm:0});
const TOT={entries:0,intended:0,'side-effect':0,environment:0,unexplained:0,harm:0,agree:0};const HB={};const per=[];
for(const f of fs.readdirSync(dir).filter(x=>/\.ml2diff\.json$/.test(x)).sort()){const d=JSON.parse(fs.readFileSync(path.join(dir,f)));const diff=d.diff||{};const t=CL.tally(diff);
  const run=f.replace('.ml2diff.json','');let ag=0;
  F.forEach(k=>{T[k].agree+=t.families[k].agree;ag+=t.families[k].agree;['only_old','only_ml2','changed'].forEach(x=>T[k][x]+=t.families[k][x]||0);});
  TOT.agree+=ag;
  (diff.entries||[]).forEach(e=>{TOT.entries++;TOT[e.class]=(TOT[e.class]||0)+1;if(e.harm){TOT.harm++;const h=e.harm.split(':')[0];HB[h]=(HB[h]||0)+1;}
    const fam=T[e.family];if(fam&&!e.sup){fam[e.class]=(fam[e.class]||0)+1;if(e.harm)fam.harm++;}
    if(list&&((list==='harm'&&e.harm)||e.class===list))console.log(run+' t'+e.turn+' '+e.family+' '+e.kind+' '+e.key+' | '+e.class+' '+e.rule+' | '+(e.harm||'')+' | '+String(e.why).slice(0,200)+' | old='+JSON.stringify(e.old||'').slice(0,120)+' ml2='+JSON.stringify(e.ml2||'').slice(0,120));});
  per.push(run+': entries '+(diff.entries||[]).length+', agree '+ag+', classes '+JSON.stringify(t.classes)+', harm '+t.harm);}
if(!list){per.forEach(x=>console.log(x));console.log('family | agree | only_old | only_ml2 | changed | intended | side-effect | environment | unexplained | harm');F.forEach(k=>{const x=T[k];console.log([k,x.agree,x.only_old,x.only_ml2,x.changed,x.intended,x['side-effect'],x.environment,x.unexplained,x.harm].join(' | '));});console.log(JSON.stringify(TOT),JSON.stringify(HB));}
