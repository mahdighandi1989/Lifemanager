// old vs new, side by side, on the CURRENT labels. usage: node compare.js <out.json>
const path=require('path'),fs=require('fs');const W='/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2/apps/learning-architecture';
const Sc=require(path.join(W,'tests/ml2_score.js'));const RA=require(path.join(W,'tests/ml2_real_arm.js'));
const R=path.join(W,'tests/ml2_eval/recorded');
const rows=[];
function row(name,recDir,cases,spans){ if(!fs.existsSync(recDir)) return; const recs=Sc.readRecords(recDir); const ids=Object.keys(recs);
  const rep=Sc.score(recs,{cases,spans,ids:cases?cases.map(c=>c.id).filter(i=>recs[i]):ids}); const t=rep.totals;
  const irr=Object.fromEntries(Object.entries(rep.irreversible).map(([k,v])=>[k,v.harmful]));
  rows.push({name,scored:rep.scored,malformed:rep.malformed,upgraded:rep.upgraded||0,P:+(100*t.p).toFixed(1),R:+(100*t.r).toFixed(1),item_exact:+(100*t.item_exact).toFixed(1),drops:t.dropped,vw:t.verified_wrong,harmful:t.harmful,irr});}
const evalC=null; // E.loadAll
row('986 · b1 run (x5 outputs) · b2 verifier+scorer (upgraded)',path.join(R,'gemini-3.5-flash.b1'),evalC,'equiv');
row('986 · b2 run (x6 prompt) · b2 verifier+scorer',path.join(R,'gemini-3.5-flash.b2'),evalC,'equiv');
row('986 · b2 run · strict spans',path.join(R,'gemini-3.5-flash.b2'),evalC,'strict');
const oldRef=RA.recCases(path.join(W,'tests/fixtures/ml2rec_x5'),'^r34_tour_'), newRef=RA.recCases(path.join(W,'tests/fixtures/ml2rec'),'^r34_tour_');
row('465 r34 · b1 run · x5 references (quarantined) · b2 verifier+scorer',path.join(R,'gemini-3.5-flash.r34'),oldRef,'equiv');
row('465 r34 · b2 run (x6 prompt, the same x5 contexts) · b2 verifier+scorer',path.join(R,'gemini-3.5-flash.r34b2'),oldRef,'equiv');
fs.writeFileSync(process.argv[2]||'compare.json',JSON.stringify(rows,null,1));
for(const r of rows) console.log(r.name.padEnd(72),'n',r.scored,'mal',r.malformed,'up',r.upgraded,'P',r.P,'R',r.R,'ie',r.item_exact,'drops',r.drops,'VW',r.vw,'H',r.harmful,JSON.stringify(r.irr));
