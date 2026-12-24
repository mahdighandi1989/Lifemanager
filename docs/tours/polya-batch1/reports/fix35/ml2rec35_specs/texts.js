// node texts.js <capdir/rundir> <out.json>: her message texts in turn order
const fs=require('fs');const [dir,o]=process.argv.slice(2);const out=[];const walk=d=>{for(const x of fs.readdirSync(d,{withFileTypes:true})){const f=d+'/'+x.name;if(x.isDirectory())walk(f);else if(/^t\d+\.json$/.test(x.name))out.push(f);}};walk(dir);
const R=out.map(f=>JSON.parse(fs.readFileSync(f))).sort((a,b)=>a.turn-b.turn);fs.writeFileSync(o,JSON.stringify(R.map(r=>r.ctx.msg.text)));console.log(R.length);
