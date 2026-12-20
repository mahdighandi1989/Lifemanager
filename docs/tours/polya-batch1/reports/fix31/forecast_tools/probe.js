// تورِ پولیا (دستهٔ ۱، دورِ ۳۰، سهمِ «forecast»: خانوادهٔ F4؛ DECISIONS_R30 + C170، C120، C90، C91، C132/C152) — قرمزِ نخست با جمله‌های خودِ دونده‌های
// هر چهار گروه (ctl/ai ِ T/round30X)، هر مثبت با بدلِ منفیِ خودش از همان رونوشت‌ها و از پیکرهٔ C178 (CORPUS_R30_F6/F2/F8؛ C136). روی ساختِ BASE30 (5c7ce364) قرمز.
//  ساعتِ صفحه روی «دوشنبهٔ بعد از امروزِ خودِ اجرا، ۹ صبح» ثابت است؛ هیچ تاریخِ تقویمی در انتظارها نیست.  LLA_FILE = ساختِ دیگر؛ ONLY=<نامِ بخش‌ها با ویرگول>.
const { chromium } = require('/home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2/apps/learning-architecture/tests/lla_boot.js');
const path = require('path');
const FILE = 'file://' + (process.env.LLA_FILE || '/home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2/apps/learning-architecture/dist/learning-architecture.html');
const D0 = (() => { const d = new Date(); d.setHours(9, 0, 0, 0); do { d.setDate(d.getDate() + 1); } while (d.getDay() !== 1); return d; })();

(async () => {
  const b = await chromium.launch(); const errors = []; const info = { n: 0, ok: 0 };
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  p.on('dialog', d => { d.dismiss(); });
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  await p.clock.install({ time: D0 });
  await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(250);
  await p.evaluate(() => {
    APP.S.loaded = true; window.__q = []; window.__noNav = true;
    APP.HOST = { report: async () => ({ id: 'sh1', number: 1 }), sheets: async () => [], sheet: async () => null, note: async () => ({ ok: true }), remind: async () => ({ ok: true }), unremind: async () => ({ ok: true }), mail: async () => ({ status: 'sent' }) };
    APP.callAI = async (sys, user, opts) => { let r = __q.shift(); const t = r === undefined ? { reply: 'باشه.', status: 'related', memory: 'm', actions: [] } : r; const text = typeof t === 'string' ? t : JSON.stringify(t); return opts && opts.withMeta ? { text, files: [] } : text; };
    window.__turn = async (text, acts) => { __q.push({ reply: 'خوب.', status: 'related', memory: 'm', actions: acts || [] }); await APP.ASSIST.send(text); __q.length = 0; };
    window.__live = () => { ['achat', 'eprog', 'eprob', 'kcase', 'pr', 'card', 'deadline', 'fcast', 'prereq', 'topic', 'wchain', 'case', 'practice', 'prc', 'ex'].forEach(t => APP.S.all(t).forEach(r => APP.S.del(r.id))); localStorage.removeItem('lla.assist.cur');
      APP.go('home'); APP.ASSIST.newSession(); const pid = APP.liveCreate('مسئلهٔ آزمون', 'یه مسئلهٔ واقعی دارم که باید حلش کنم و ببینم چی میشه.', 'find', { by: 'user', sess: APP.ASSIST.cur().id }).p.id; APP.liveBindSession(pid, APP.ASSIST.cur(), { force: true }); return pid; };
    window.__st = () => { const s = APP.ASSIST.cur(); let dq = []; try { dq = (APP.dueList() || []).filter(x => x.k === 'dq').map(x => x.txt); } catch (e) { dq = ['ERR ' + e.message]; }
      return { fc: APP.S.all('fcast').filter(x => !x.sample).map(x => ({ q: x.q, p: x.p, due: x.due || '', out: x.outcome || '' })), sys: s.msgs.filter(m => m.role === 'sys').map(m => m.text), dq }; };
  });
  const newSys=(A,i)=>A[i].sys.slice(i?A[i-1].sys.length:0);
  const run = async (turns) => { await p.evaluate(() => __live()); const out = []; for (const t of turns) { if (t && t.clock) { await p.clock.runFor(t.clock); continue; } const [x, a, r] = Array.isArray(t) ? t : (t && t.u ? [t.u, t.a || null, t.ai] : [t, null]); await p.evaluate(([x, a, r]) => { if (r) { __q.push({ reply: r, status: 'related', memory: 'm', actions: a || [] }); return APP.ASSIST.send(x).then(() => { __q.length = 0; }); } return __turn(x, a); }, [x, a, r || null]); out.push(await p.evaluate(() => __st())); } return out; };
  const CASES = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
  for (const c of CASES) { const A = await run(c.turns || c); console.log('### ' + (c.name || '')); A.forEach((s, i) => { const prev = i ? A[i - 1].sys.length : 0; console.log('-- t' + i + ' fc=' + JSON.stringify(s.fc)); s.sys.slice(prev).forEach(x => console.log('   sys: ' + x.slice(0, 400))); if (s.dq.length) console.log('   dq: ' + JSON.stringify(s.dq)); }); }
  console.log(errors.join('\n')); await b.close();
})();
