// probe.js RUN UPTO 'js expression evaluated in page (returns JSON)'
const path='/home/user/Lifemanager/.claude/worktrees/agent-acea12b889bc6b1ac/apps/learning-architecture/tests/';
const { chromium } = require(path+'lla_boot.js'); const { replayRun } = require(path+'tour1_r31_fullreplay.js');
(async()=>{ const [name,upto,expr]=process.argv.slice(2); const b=await chromium.launch();
 const R=await replayRun(b,name,{upto:+upto,rich:false});
 const v=await R.page.evaluate(new Function('return ('+expr+')')).catch(e=>'ERR '+e);
 console.log(typeof v==='string'?v:JSON.stringify(v,null,1)); await R.close(); await b.close(); })();
