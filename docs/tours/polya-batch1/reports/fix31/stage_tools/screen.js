// screen.js NEWDIR : runs whose strip says «نتیجه هنوز وارسی نشده» — her check-like messages (from fixture says)
const fs=require('fs'),path=require('path');
const R=require('/home/user/Lifemanager/.claude/worktrees/agent-acea12b889bc6b1ac/apps/learning-architecture/tests/tour1_r31_fullreplay.js');
const dir=process.argv[2];
const RE=/وارسی|چک|امتحان|نگاه\s*کردم|حساب\s*کردم|درست\s*(?:درآمد|درومد|دراومد|است|ه\b|بود)|جور\s*(?:درمیاد|در\s*میاد|شد)|می[‌\s]?خونه|ثابت|برقرار|واحد|درسته/;
for(const f of fs.readdirSync(dir)){ if(!f.endsWith('.dump.json'))continue; const s=fs.readFileSync(path.join(dir,f),'utf8'); if(s.indexOf('نتیجه هنوز وارسی نشده')<0)continue;
  const name=f.replace('.dump.json',''); const d=JSON.parse(s); const T=d.turns.filter(t=>JSON.stringify(t).indexOf('نتیجه هنوز وارسی نشده')>=0).map(t=>t.c);
  const fx=R.loadFx(name); let c=0; const L=[]; fx.steps.forEach(st=>{ if(st.ins)return; c++; if(st.say&&RE.test(st.say)) L.push('   T'+c+' '+st.say.replace(/\s+/g,' ').slice(0,230)); });
  console.log('## '+name+' unchecked-label turns: '+T.length+' (T'+T[0]+'…T'+T[T.length-1]+')'); console.log(L.join('\n')); }
