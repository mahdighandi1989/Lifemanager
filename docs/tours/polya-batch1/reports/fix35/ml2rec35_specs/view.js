// compact view of a capture's records: node view.js <capdir>/<rundir> [from] [to] [--full]
const fs=require('fs'),path=require('path');
const [dir,from,to]=process.argv.slice(2).filter(x=>!x.startsWith('--')); const full=process.argv.includes('--full'); const ev=process.argv.includes('--ev');
const out=[];const walk=d=>{for(const x of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,x.name);if(x.isDirectory())walk(f);else if(/^t\d+\.json$/.test(x.name))out.push(f);}};walk(dir);
const R=out.map(f=>JSON.parse(fs.readFileSync(f,'utf8'))).sort((a,b)=>a.turn-b.turn);
const cut=(s,n)=>{s=String(s);return s.length>n?s.slice(0,n)+'…':s};
let lastToday='',lastSid='';const lite=process.argv.includes('--lite');const lastO={};
for(const r of R){ if(from&&r.turn<+from)continue; if(to&&r.turn>+to)continue; const c=r.ctx;
  let h='## t'+r.turn+' '+r.msg_id; if(c.today.iso!==lastToday){h+=' ['+c.today.iso+' '+c.today.weekday+' '+c.today.jalali+']';lastToday=c.today.iso;} if(r.sid!==lastSid){h+=' sid='+r.sid;lastSid=r.sid;}
  console.log(h); console.log('M: '+c.msg.text);
  if(c.reply) console.log('R: '+cut(c.reply.replace(/\s+/g,' '),full?4000:260));
  const o=c.open||{}; for(const k of Object.keys(o)){ if(!o[k]||!o[k].length)continue; const ser=JSON.stringify(o[k]); if(lite&&lastO[k]===ser)continue; lastO[k]=ser; if(!Array.isArray(o[k])){console.log('O.'+k+': '+cut(JSON.stringify(o[k]),full?2000:300));continue;} console.log('O.'+k+': '+o[k].map(x=>cut(JSON.stringify(x),full?2000:220)).join(' | ')); }
  for(const k of Object.keys(c)) if(['today','msg','prev','reply','open'].indexOf(k)<0) console.log('X.'+k+': '+cut(JSON.stringify(c[k]),400));
  if(r.dropped&&r.dropped.length) console.log('DROP: '+cut(JSON.stringify(r.dropped),600));
  if(r.ask) console.log('ASK: '+cut(JSON.stringify(r.ask),300));
  if(!r.ok) console.log('FAILED: '+JSON.stringify(r.failed||r.tries).slice(0,300));
  if(ev&&r.events&&r.events.length) console.log('EV: '+r.events.map(e=>e.kind||e.type).join(','));
}
