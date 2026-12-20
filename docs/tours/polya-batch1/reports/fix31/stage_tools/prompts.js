// prompts.js RUN REGEX  -> for each prompt: turn tail (60) + head lines matching REGEX
const path='/home/user/Lifemanager/.claude/worktrees/agent-acea12b889bc6b1ac/apps/learning-architecture/tests/';
const { chromium } = require(path+'lla_boot.js'); const { replayRun } = require(path+'tour1_r31_fullreplay.js');
(async()=>{ const [name,re]=process.argv.slice(2); const R0=new RegExp(re); const b=await chromium.launch();
 const R=await replayRun(b,name,{rich:false});
 (R.calls||[]).forEach((c,i)=>{ const u=String(c.user||''); const parts=u.split('# نوبتِ تازه'); const head=parts[0], tail=parts.length>1?parts.pop():'';
   const L=head.split('\n').filter(l=>R0.test(l)); if(L.length) console.log('#'+i, tail.replace(/\s+/g,' ').slice(0,90),'\n   '+L.map(l=>l.slice(0,260)).join('\n   ')); });
 await R.close(); await b.close(); })();
