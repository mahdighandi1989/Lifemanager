// تورِ پولیا، دستهٔ ۱، دورِ ۳۶ — اصلاح‌گرِ «bind36» (خانوادهٔ «این پیام/رکورد مالِ کدام مسئله است»؛ نقشهٔ راه §10.2؛ فیلدِ تازهٔ مدل coach_state.prob).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۵ از fixtureهای یخ‌زدهٔ tests/fixtures/r35_tour (ساختهٔ r35_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. قراردادِ prob تازه است؛ پس جوابِ ضبط‌شدهٔ همان نوبت با همان فیلد (شناسه‌ای که پرامپتِ همین بازپخش نشان داد —
//  از خودِ متنِ پرامپت خوانده می‌شود، نه از صفحه) فرستاده می‌شود: همان کاری که مربیِ دونده در بازوی (m) کرد. هر شناسه: وارسیِ قرمز-پیش/سبز-پس، یک شبیه که باید
//  همان رفتارِ پیشین را بدهد (بی prob، یا prob ِ ناپیدا)، و دوسویگیِ پرچم: Q31.BN36_PROB روشن ⇒ رفتارِ پیشین برمی‌گردد. هیچ انتظاری به تاریخِ تقویم بسته نیست.
//  ONLY=xM,s30,… (برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r35_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

/* شناسهٔ مسئله‌ای که پرامپتِ همین نوبت نشان داد: «…عنوان…» → view=e_prob arg=pb_l_… یا «…» … [prob: …] */
const resolveP = (u, K) => { const re = /«([^»]*)»[^«\n]{0,60}?(?:→ view=e_prob arg=(pb_l_[a-z0-9]+)|\[prob: ([^\]]+)\])/g; let m; const c = [];
  while ((m = re.exec(u))) c.push([m[1], m[2] || m[3]]); for (const k of K) { const f = c.find(x => x[0].indexOf(k) >= 0); if (f) return f[1]; } return null; };
/* P = [{ m: تکه‌ای از پیامِ او, title: [واژهٔ عنوان…] | prob: شناسهٔ ضبط‌شده/ساختگی, act?, pid? }] */
const patcher = (P, log) => (payload, at, t) => { if (t == null) return null; const u = String(payload.user || ''), tail = u.split('# نوبتِ تازه').pop();
  for (const p of P) { if (tail.indexOf(p.m) < 0) continue; const o = JSON.parse(t); let v = p.prob;
    if (p.title) v = resolveP(u, [].concat(p.title)); if (log) log.push([p.m.slice(0, 24), v]);
    o.actions = o.actions || []; if (v != null && !p.noProb && !o.actions.some(x => x.do === 'coach_state')) o.actions.push({ do: 'coach_state' });   /* قرارداد: coach_state در هر نوبت */
    (o.actions || []).forEach(x => { if (x.do === 'coach_state' && v != null && !p.noProb) x.prob = v; if (p.ph && x.do === 'coach_state') x.ph = p.ph; if (p.act && x.do === p.act) { if (p.delPid) delete x.pid; else if (p.pid) x.pid = p.pid; } });
    return JSON.stringify(o); } return null; };

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').some(x => n.indexOf(x) === 0);
  const rp = async (tag, name, upto, P, fn, q31, extra) => { if (!want(tag)) return; let R = null; const log = [];
    try { R = await replayRun(b, name, Object.assign({ rich: false, upto, q31: q31 || [], reply: P && P.length ? patcher(P, log) : undefined }, extra || {})); await fn(R, log); ran.push(tag); }
    catch (e) { errors.push(tag + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  const DOS = (R) => R.page.evaluate(() => APP.liveAll().map(r => ({ t: r.p.title, ev: (APP.dossier(r.p.id).events || []).map(e => ((e.src && e.src.mid) || '-') + ' ' + (e.lines || []).join(' ¦ ')) })));
  const evOf = (D, tw) => (D.filter(x => x.t.indexOf(tw) >= 0)[0] || { ev: [] }).ev;
  const SYS = (R) => R.page.evaluate(() => (APP.ASSIST.cur().msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')));

  // ===== R34-D-15 (D xM p5, بازوی m): «راستی برای موکت، فروشنده گفت ۱۰ درصد … ۲۲ مترمربع» وقتی «رنگ» کانون بود ⇒ دادهٔ 📜 ِ «رنگ» =====
  const XM = [{ m: 'راستی برای موکت', title: ['موکت'] }], MK = /راستی برای موکت، فروشنده گفت/;
  await rp('xM', 'D_xM', 6, XM, async (R, log) => { const D = await DOS(R);
    chk(log.length === 1 && /^pb_l_/.test(log[0][1] || ''), 'R34-D-15 harness: the prompt showed the carpet problem id :: ' + JSON.stringify(log));
    chk(evOf(D, 'موکت').some(x => MK.test(x)), 'R34-D-15 (xM p5): with coach_state.prob = the carpet problem, her datum sits in the carpet 📜 :: ' + JSON.stringify(evOf(D, 'موکت').slice(-3)));
    chk(!evOf(D, 'رنگ').some(x => MK.test(x)), 'R34-D-15 (xM p5): … and not in the paint 📜 :: ' + JSON.stringify(evOf(D, 'رنگ').slice(-3))); });
  await rp('xM_BN36_PROB', 'D_xM', 6, XM, async (R) => { const D = await DOS(R);
    chk(evOf(D, 'رنگ').some(x => MK.test(x)), 'BN36_PROB on: the round-35 path (focus problem) comes back :: ' + JSON.stringify(evOf(D, 'رنگ').slice(-3))); }, ['BN36_PROB']);
  /* شبیه‌ها: بی prob همان رفتارِ پیشین (کانون)؛ prob ِ ناپیدا نسنجیدنی است ⇒ همان رفتار و هیچ پرسشِ تازه‌ای */
  await rp('xM_noprob', 'D_xM', 6, [], async (R) => { const D = await DOS(R);
    chk(evOf(D, 'رنگ').some(x => MK.test(x)), 'R34-D-15 look-alike: without prob nothing changes (focus problem) :: ' + JSON.stringify(evOf(D, 'رنگ').slice(-2))); });
  await rp('xM_badprob', 'D_xM', 6, [{ m: 'راستی برای موکت', prob: 'pb_l_zzzzzzzzzzzz' }], async (R) => { const D = await DOS(R), S0 = await SYS(R);
    const rec = await R.page.evaluate(() => ((APP.ASSIST.cur().coach || {}).prob36 || []).map(x => [x.raw, !!x.ok]));
    chk(evOf(D, 'رنگ').some(x => MK.test(x)) && !evOf(D, 'موکت').some(x => MK.test(x)), 'R34-D-15 look-alike: an id that is not on the list is not used (old behaviour) :: ' + JSON.stringify(evOf(D, 'موکت').slice(-2)));
    chk(rec.length === 1 && rec[0][1] === false, 'look-alike: the unverifiable report is recorded as not ok :: ' + JSON.stringify(rec));
    chk(!S0.some(x => /کدام مسئله/.test(x)), 'look-alike: no new closed question for an unverifiable prob :: ' + JSON.stringify(S0.slice(-3))); });

  // ===== R35-D-1 (D s30 p6): «مسئلهٔ دوم برگشت (تیکت‌های پشتیبانی) …» ⇒ صفحه به مربی: «فقط بپرس منظورت کدام است؟» میانِ چک‌لیست و گلوگاهِ بسته =====
  const S30 = [{ m: 'مسئلهٔ دوم برگشت', title: ['تیکت'] }];
  const askAt = (R) => R.page.evaluate(() => { const C = APP.ASSIST.cur().coach || {}; return { ask: C.ask26 ? [!!C.ask26.open, !!C.ask26.prob36] : null, fo: APP.STORY.focus26(APP.ASSIST.cur()), tk: (APP.liveAll().filter(r => /تیکت/.test(r.p.title))[0] || { p: {} }).p.id }; });
  { const PR = []; await rp('s30', 'D_s30', 52, S30, async (R, log) => { const o = await askAt(R);
      chk(log.length === 1 && log[0][1] === o.tk, 'R35-D-1 harness: the prompt listed the tickets problem with its id (from «مسئلهٔ من») :: ' + JSON.stringify([log, o.tk]));
      chk(o.ask && o.ask[0] === false && o.ask[1] === true, 'R35-D-1 (s30 p6): the verified prob closes the page\'s «کدام؟» for this message — no closed question to her :: ' + JSON.stringify(o));
      chk(o.fo === o.tk, 'R35-D-1: the turn is on the problem she named (tickets) :: ' + JSON.stringify(o));
      const p6 = PR.filter(u => u.indexOf('مسئلهٔ دوم برگشت') >= 0).pop() || '';
      chk(/\*\*این نوبت:\*\*/.test(p6) && /\[prob: /.test(p6) && !/\*\*پرسشِ این نوبت همین است:\*\* او مسئله‌ای را نام برد که به/.test(p6), 'R35-D-1 prompt: the page no longer forces «فقط بپرس منظورت کدام است؟» over its word guess; the coach may answer with prob :: ' + JSON.stringify((p6.match(/\*\*[^*]{0,20}\*\*[^\n]{0,160}/g) || []).slice(0, 3)));
      chk(/prob \\?"شناسه/.test(p6) || /prob "شناسه/.test(p6), 'contract: «# گزارشِ وضع» carries the prob field :: ' + (p6.match(/prob [^\n]{0,60}/) || [''])[0]); }, [], { onAsk: (p) => PR.push(String(p.user || '')) }); }
  await rp('s30_BN36_PROB', 'D_s30', 52, S30, async (R) => { const o = await askAt(R);
    chk(o.ask && o.ask[0] === true, 'BN36_PROB on: the round-35 ask stays open (prob not read) :: ' + JSON.stringify(o)); }, ['BN36_PROB']);
  await rp('s30_noprob', 'D_s30', 52, [], async (R) => { const o = await askAt(R);
    chk(o.ask && o.ask[0] === true, 'R35-D-1 look-alike: without prob the coach still asks (one closed question, as before) :: ' + JSON.stringify(o)); });

  // ===== R35-D-2 (D s37 p12→p13, s30 p9→p10): پروندهٔ تمرینِ «گندم» زیرِ «قیمت گوسفند» =====
  /* ریشه بیرون از صفحه: سازِ دونده (tools/run35.js، خطِ «note(t); await sync(); return sub(t)») شناسهٔ مسئله در جوابِ تازهٔ مربی را «شناسهٔ ضبط‌شده» گرفت و به نخستین
     مسئلهٔ ساخته‌شدهٔ همین اجرا نگاشت (out/harness.json: {"pb_l_mvdno3asyjd": "pb_l_mvdnnbkakgo"} — گندم ⇐ گوسفند؛ s30: انبار ⇐ گلوگاه). fixture همان جوابِ نگاشته را دارد. */
  const CASE = (R) => R.page.evaluate(() => APP.PR.cases().map(c => APP.PR.subjTitle(c.subj)));
  await rp('s37_harness', 'D_s37', 46, [], async (R) => { const c = await CASE(R);
    chk(c.length === 1 && /گوسفند/.test(c[0]), 'R35-D-2 proof (a): the reply the page received named the sheep problem (harness-mapped) and the page bound exactly that :: ' + JSON.stringify(c)); });
  await rp('s37_raw', 'D_s37', 46, [{ m: 'می‌خوام این روش رو روی بقیهٔ مدخل', noProb: true, act: 'start_practice', pid: 'pb_l_mvdno3asyjd' }], async (R) => { const c = await CASE(R);
    chk(c.length === 1 && /گندم/.test(c[0]), 'R35-D-2 proof (b): the reply as the coach wrote it (ai/r12.txt, pid of the wheat problem) binds the wheat problem :: ' + JSON.stringify(c)); });
  /* prob برای پرونده: start_practice ِ بی pid ⇒ مسئله‌ای که مدل در coach_state ِ همین پاسخ گفت (گوسفند)، نه مسئلهٔ بستهٔ سشن (گندم) */
  const S37 = [{ m: 'می‌خوام این روش رو روی بقیهٔ مدخل', title: ['گوسفند'], act: 'start_practice', delPid: true }];
  await rp('s37_prob', 'D_s37', 46, S37, async (R) => { const c = await CASE(R);
    chk(c.length === 1 && /گوسفند/.test(c[0]), 'prob → practice file: without a pid the case goes to the verified prob problem :: ' + JSON.stringify(c)); });
  await rp('s37_prob_BN36_PROB', 'D_s37', 46, S37, async (R) => { const c = await CASE(R);
    chk(c.length === 1 && /گندم/.test(c[0]), 'BN36_PROB on: the session problem as before :: ' + JSON.stringify(c)); }, ['BN36_PROB']);

  // ===== A34-28 (A oA1 post): 📜 ِ «جلسهٔ هفتگی» سطرهای تصمیمِ شغلی و دست‌دادن‌ها را داشت =====
  const JOB = ['ماندن', 'پیشنهاد'], HS = ['دست‌دادن', 'مهمونی'];
  const OA1 = [['یعنی می‌خوایم بشمریم', HS], ['با ۳ نفر: الف‌ب', HS], ['برای n نفر: n(n−1)/2', HS], ['ثبتش کن. در یک جمله', JOB], ['یعنی محصولی که ساختیم', JOB], ['مهم‌ترین داده: الان ۶ هزار', JOB],
    ['از ۸ ماهِ گذشته', JOB], ['موعد واقعیه، تمدید', JOB], ['یه نکته: تو نقشهٔ این تصمیم', JOB], ['دربارهٔ ثبات: می‌تونم', JOB], ['پیش‌بینیم: گزارشِ مالیشون', JOB], ['برگشتم. با هر دو نفر', JOB],
    ['گزینهٔ رفتن ضعیف شد', HS], ['آره: نفرِ دوم ۱ دست', HS], ['آخ، ۴۵ − ۳۰ = ۱۵', ['جلسه']], ['جمعه شد: دیروز مدیرم', JOB], ['فاصله‌ش این بود که مدیرم', JOB], ['برگردیم به مسئلهٔ «دست‌دادن', HS], ['الف‌ب، الف‌ج، الف‌د', HS]].map(([m, t]) => ({ m, title: t }));
  const JOBL = /۱۰ هزار کاربرِ فعال|۶ هزار کاربرِ فعال|از ۸ ماهِ گذشته|دربارهٔ ثبات|گزارشِ مالیشون باثباته/;
  await rp('oA1', 'A_oA1', 79, OA1, async (R, log) => { const D = await DOS(R), m = evOf(D, 'جلسه'), hs = evOf(D, 'دست‌دادن');
    chk(log.filter(x => x[1]).length >= 10, 'A34-28 harness: the prompts listed the problems with ids (≥ 10 turns reported) :: ' + JSON.stringify(log.filter(x => !x[1])));
    chk(!m.some(x => JOBL.test(x)), 'A34-28 (oA1): the meeting 📜 no longer carries the job-decision lines whose messages the model reported under the job problem :: ' + JSON.stringify(m.filter(x => JOBL.test(x)).map(x => x.slice(0, 60))));
    chk(!hs.some(x => /۶ هزار کاربرِ فعال|دربارهٔ ثبات|گزارشِ مالیشون/.test(x)), 'A34-28 (oA1): … nor the handshakes 📜 :: ' + JSON.stringify(hs.filter(x => JOBL.test(x)).map(x => x.slice(0, 60))));
    chk(evOf(D, 'ماندن').some(x => /۶ هزار کاربرِ فعال/.test(x)), 'A34-28: the job 📜 keeps its own data :: ' + JSON.stringify(evOf(D, 'ماندن').slice(0, 4).map(x => x.slice(0, 50)))); });
  await rp('oA1_BN36_PROB', 'A_oA1', 79, OA1, async (R) => { const D = await DOS(R);
    chk(evOf(D, 'جلسه').some(x => JOBL.test(x)), 'BN36_PROB on: the round-35 word/window binding comes back (job lines in the meeting 📜) :: ' + JSON.stringify(evOf(D, 'جلسه').slice(0, 3).map(x => x.slice(0, 50)))); }, ['BN36_PROB']);
  await rp('oA1_noprob', 'A_oA1', 79, [], async (R) => { const D = await DOS(R);
    chk(evOf(D, 'جلسه').some(x => JOBL.test(x)), 'A34-28 look-alike: without prob the binding is the old one (unchanged) :: ' + JSON.stringify(evOf(D, 'جلسه').slice(0, 3).map(x => x.slice(0, 50)))); });

  // ===== B34·D11 (B nB3 post): 🧭 «اکنون: بازنگری · مانده: فقط بازنگریِ خودت — حل به نتیجه رسید» برای بودجه‌ای که هنوز ۱۵۰ هزار کم دارد (مدل در همهٔ نوبت‌ها ph:"e") =====
  const BAR = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(); APP.go('route', s.id); const t = document.getElementById('main').innerText, i = t.indexOf('اکنون'); return [APP.STORY.phaseSess(s), t.slice(i, i + 200)]; });
  await rp('nB3', 'B_nB3', 30, [], async (R) => { const o = await BAR(R);
    chk(o[0] !== 'b' && !/حل به نتیجه رسید/.test(o[1]), 'B34·D11 (nB3 post): with the model reporting ph "e" on every turn, the page does not move the stage to review from her words :: ' + JSON.stringify(o)); });
  await rp('nB3_BN36_STAGE', 'B_nB3', 30, [], async (R) => { const o = await BAR(R);
    chk(o[0] === 'b' && /حل به نتیجه رسید/.test(o[1]), 'BN36_STAGE on: the round-35 word-evidence stage comes back :: ' + JSON.stringify(o)); }, ['BN36_STAGE']);
  /* شبیه: مدل خودش مرحله را «بازنگری» خواند (ph:"b") ⇒ نتیجهٔ کلِ همان پیام همان «بازنگری» است (صفحه وتو نمی‌کند، چون نشانهٔ میانی‌بودن نیست) */
  await rp('nB3_phb', 'B_nB3', 30, [{ m: 'برگردیم به مهمونی: با ۲۷ نفر', noProb: true, ph: 'b' }], async (R) => { const o = await BAR(R);
    chk(o[0] === 'b', 'B34·D11 look-alike: when the model itself reports ph "b" for her whole answer, the stage follows the model :: ' + JSON.stringify(o)); });

  // ===== C31-45 (C s25 p17): پرسشِ سامانه‌ایِ «این الگویی که موقعِ بازنگری ساختم، الان به‌عنوانِ یه مسئلهٔ واقعی ثبته …؟» مسئلهٔ گفت‌وگوییِ تازه و کانون شد =====
  const S25 = [{ m: 'این الگویی که موقعِ بازنگری ساختم', title: ['1·2·3'] }], PL = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(); return APP.STORY.probs26(s).map(x => x.kind + ':' + x.title); });
  await rp('s25', 'C_s25', 126, S25, async (R, log) => { const L = await PL(R);
    chk(log.length >= 1 && /^pb_l_/.test(log[0][1] || ''), 'C31-45 harness: the prompt listed the pattern problem with its id :: ' + JSON.stringify(log));
    chk(!L.some(x => /این الگویی/.test(x)), 'C31-45 (s25 p17): the chat problem the page made from her system question is dropped when the model reports the message is about the existing pattern problem :: ' + JSON.stringify(L)); });
  await rp('s25_BN36_PROB', 'C_s25', 126, S25, async (R) => { const L = await PL(R);
    chk(L.some(x => /این الگویی/.test(x)), 'BN36_PROB on: the round-35 chat problem stays :: ' + JSON.stringify(L)); }, ['BN36_PROB']);
  await rp('s25_noprob', 'C_s25', 126, [], async (R) => { const L = await PL(R);
    chk(L.some(x => /این الگویی/.test(x)), 'C31-45 look-alike: without prob nothing changes :: ' + JSON.stringify(L)); });

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('NO ERRORS');
})();
