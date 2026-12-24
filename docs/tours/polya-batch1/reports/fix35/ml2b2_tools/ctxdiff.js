// per run: compare the new capture's records with the quarantined x5 records, turn by turn (msg text, reply, open keys, dropped/asks)
const path=require('path'),fs=require('fs');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture/tests';
const R=require(path.join(W,'ml2_rec.js'));const runs=process.argv.slice(2);
const norm=s=>String(JSON.stringify(s===undefined?null:s)).replace(/pb_l_[a-z0-9]{6,}/g,'P').replace(/\b(achat|ses|sess|s)_[a-z0-9]{6,}\b/g,'$1_#').replace(/\b([a-z]{1,6}_)m[a-z0-9]{9,}\b/g,'$1#').replace(/"at":"[^"]*"/g,'"at":""');
for(const run of runs){const d=R.dirOf(run);const A=R.loadRecs(path.join(W,'fixtures/ml2rec_x5',d)),B=R.loadRecs('/tmp/claude-0/s/967059300564/scratchpad/b2/cap/'+d);
 const out=[]; const n=Math.max(A.length,B.length);
 for(let i=0;i<n;i++){const a=A[i],b=B[i]; if(!a||!b){out.push('t'+(i+1)+' missing '+(!a?'old':'new'));continue;}
  const k=[]; if(a.ctx.msg.text!==b.ctx.msg.text) k.push('msg'); if(norm(a.ctx.reply)!==norm(b.ctx.reply)) k.push('reply');
  for(const key of new Set([...Object.keys(a.ctx.open||{}),...Object.keys(b.ctx.open||{})])) if(norm(a.ctx.open[key])!==norm(b.ctx.open[key])) k.push('open.'+key);
  if(norm(a.dropped)!==norm(b.dropped)) k.push('dropped'); if(norm(a.asks)!==norm(b.asks)) k.push('asks');
  if(k.length) out.push('t'+a.turn+':'+k.join(','));}
 console.log(run.padEnd(18),A.length,B.length,out.join(' | ').slice(0,700));}
