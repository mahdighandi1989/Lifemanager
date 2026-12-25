// fold.js SID : the final shadow store (flags A11/A13/FCKEEP on) of the sealed run — fcasts and the asks the fold made
const fs=require('fs'),path=require('path');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run3/apps/learning-architecture/src/app';
const EV=require(path.join(W,'a49_events.js'));Object.assign(EV.FLAGS,{ML2_A11:true,ML2_A13:true,ML2_FCKEEP:true});
const D='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3/'+process.argv[2];const sh=JSON.parse(fs.readFileSync(D+'/sealed_end.json','utf8'));
for(const k in sh.sh.sessions){const b=sh.sh.sessions[k];const F=EV.fold(b.log,{});const st=F.state;
 console.log('session',k,'log',b.log.length,'q51',JSON.stringify(b.q51||{}).slice(0,1500));
 (st.fcasts||[]).forEach(f=>console.log(' FC',JSON.stringify({id:f.id,q:f.q,p:f.p,hist:f.hist||f.ps,due:f.due&&f.due.iso,outcome:f.outcome,by:f.verdict_by||f.settle})));
 (st.asks||[]).forEach(a=>console.log(' FOLDASK',JSON.stringify(a).slice(0,300)));
 b.log.filter(e=>e.kind==='Verdict'||e.kind==='Answer'||/Forecast/.test(e.kind)).forEach(e=>console.log(' LOG',e.id,e.kind,e.src_msg,JSON.stringify(e.payload).slice(0,250)));
 const tr=F.trail||[];tr.filter(t=>t.status!=='applied').forEach(t=>console.log(' TRAIL',JSON.stringify(t).slice(0,250)));}
