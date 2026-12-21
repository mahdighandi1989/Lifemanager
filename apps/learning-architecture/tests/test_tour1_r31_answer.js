// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «answer») — C208 داورِ پاسخ (a47_answer.js) + C221 + C222، با بازپخشِ صفحه‌ایِ اجراهای خودِ دونده‌ها
//  (C137/C206: tests/fixtures/r31_tour/، همان بازپخشِ tour1_r31_fullreplay.js؛ مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود). جمله‌ها همان جمله‌های دونده‌هاست.
//  هیچ تاریخِ تقویمی در انتظارها نیست. بخشِ ۱: خواننده‌های پایه و تصمیمِ داور روی سشنِ ساختگی (C136: هر سازوکار با هم‌ریختش).
//  بخشِ ۲: بازپخش‌ها — B31·D24 (B pwB1)، C31-11 (C tC1)، C221/C31-9 (C pC2)، C222/A31-40 (A tA1) و C202 (A oA1)، A31-38 (A oA1)، A31-2 (A s01).
//  LLA_R31_ANSWER_ONLY=K1,K2 فقط همان‌ها را می‌راند.
const { chromium } = require('./lla_boot.js');
const R31 = require('./tour1_r31_fullreplay.js');
const FILE = require('./lla_boot.js').FILE;

(async () => {
  const b = await chromium.launch(); const errors = []; const info = { n: 0, ok: 0 }; const J = (x) => JSON.stringify(x); const K = {};
  const ONLY = (process.env.LLA_R31_ANSWER_ONLY || '').split(',').filter(Boolean);
  /* بازپخش با شنودِ پرامپت‌ها و ارزیابیِ پایانی روی همان صفحه (پیش از بستن) */
  const run = async (name, upto, fin, q31) => {
    const taps = []; let page = null;
    const nc = b.newContext.bind(b);
    b.newContext = async (...a) => { const c = await nc(...a); const np = c.newPage.bind(c); c.newPage = async (...x) => { const p = await np(...x); page = p; const ef = p.exposeFunction.bind(p);
      p.exposeFunction = async (n, f) => ef(n, n === '__ask31' ? async (pl) => { const t = await f(pl); taps.push({ task: pl.task, user: String(pl.user || '') }); return t; } : f); return p; }; return c; };
    let r = null, x = null;
    try { r = await R31.replayRunOnce(b, name, { upto, rich: false, q31: q31 || [] }); if (fin && page) x = await page.evaluate(fin).catch(e => ({ err: String(e) })); }
    finally { b.newContext = nc; if (r) await r.close().catch(() => { }); }
    return { r, taps, x, msgs: r ? r.turns.map(t => t.r.m || t.r.n || []) : [] };
  };
  const lastMsgs = (R) => R.r.turns.length ? (R.r.turns[R.r.turns.length - 1].r.m || []) : [];
  const after = (R, needle) => { const T = R.r.turns; for (let i = 0; i < T.length; i++) { const M = T[i].r.m || []; const j = M.findIndex(m => m.indexOf(needle) >= 0); if (j >= 0) return M.slice(j + 1); } return null; };

  /* ---------- بخشِ ۱: خواننده‌های پایه ---------- */
  K.unit_readers = async () => {
    const p = await b.newPage(); await p.goto(FILE); await p.waitForSelector('.nav');
    const x = await p.evaluate(() => { const A = APP.ARB; if (!A) return { missing: true };
      const S = (t) => [A.bare(t), A.lead(A.cut(t)), A.stuck(A.cut(t))];
      return {
        bare: ['آره', 'باشه', 'نه ممنون', 'شد', 'نشد', 'آره، درسته', 'نه، گامِ ۲ درسته. کیلو یعنی هزار؛ ۲۹۴٫۳ کیلوژول میشه ۰٫۲۹ کیلووات‌ساعت دیگه. چرا میگی غلطه؟'].map(A.bare),
        lead: ['آره همینه، با همین می‌رم جلو', 'نه، گامِ ۲ درسته.', 'آهان، کیلووات‌ساعت یعنی ۱۰۰۰ وات ضربدر ۳۶۰۰ ثانیه. پس 294300 ÷ 3600000 = 0.082 کیلووات‌ساعت.', 'آره، ثبتش کن', 'آره درسته. اگه ۶ ردیف ۷تایی نقطه بذارم، ۶ × ۷ = ۴۲، از ۵۰ نقطه ۷ تا می‌مونه.', 'آره. نمرهٔ آزمونِ دوره اومد: ۷ شد.', 'ثبتش کن. در یک جمله: بین «بمونم …» و «برم …» انتخاب می‌کنم.'].map(t => A.lead(t)),
        stuck: ['فهم رو ثبت کردم. طرحم همونه دیگه: همه رو در هم ضرب کنم. ولی جوابش ۲۷۰ میلیون میشه که غلطه. گیر کردم.', 'نمی‌فهمم چی می‌خواد', 'نمی‌دونم', 'فکر کنم ۱۲ باشه', 'نمی‌دونم، فکر کنم ۱۲ باشه', 'یعنی ۱۵۰۰ تومن برای یه کیلووات؟ اینو نمی‌فهمم.'].map(t => A.stuck(t)),
        cut: A.cut('دیدم روتین برای همون برگهٔ #۱۰۲ این بار «خلاقیت» رو ساخته. اگه این به کارم نمیاد، صبر می‌کنم تا ابزارِ درستش بیاد.').indexOf('به کارم نمیاد') < 0 };
    }); await p.close();
    const ok = !x.missing && J(x.bare) === J(['yes', 'ok', 'no', 'done', 'notdone', 'yes', '']) && J(x.lead) === J(['yes', '', '', 'yes', 'yes', 'yes', ''])
      && J(x.stuck) === J([true, true, true, false, false, false])   /* «یعنی …؟» ِ پرسشی تلاش است (C186 tC1 p5) */ && x.cut === true;
    return [ok, J(x)];
  };
  /* تصمیمِ داور روی سشنِ ساختگی: (a) نام/خالی، (b) موضوعِ دیگر، (d) دو گونه ⇒ «کدام؟» */
  K.unit_decide = async () => {
    const p = await b.newPage(); await p.goto(FILE); await p.waitForSelector('.nav');
    const x = await p.evaluate(() => { const A = APP.ARB; if (!A) return { missing: true };
      const mk = (reply, extra) => Object.assign({ id: 'arbtest_' + Math.random().toString(36).slice(2), seq: 2, msgs: [{ role: 'user', text: 'گامِ ۴: P = 294300 ÷ 1200 = 245 وات', at: '2026-01-01T10:00:00.000Z' }, { role: 'ai', text: '…', at: '2026-01-01T10:00:05.000Z' }, { role: 'user', text: reply, at: '2026-01-01T10:01:00.000Z' }],
        coach: { arithAsk: [{ seq: 1, expr: '294300 / 1200', said: '245', saidT: '245', kind: 'round', text: '' }] } }, extra || {});
      const ans = (reply, extra) => { const s = mk(reply, extra); return [A.answers(s, reply, 'round'), A.which(s, reply).map(q => q.kind).join('+')]; };
      return { d24: ans('نه، گامِ ۲ درسته. کیلو یعنی هزار؛ ۲۹۴٫۳ کیلوژول میشه ۰٫۲۹ کیلووات‌ساعت دیگه. چرا میگی غلطه؟'), named: ans('آره، گرد کردم'), num: ans('آره ۲۴۵ رو گرد کردم'), bare: ans('نه'),
        hypo: ans('اگه گرد کرده باشم، فرقی می‌کنه؟'),
        two: ans('آره', { predAsk: { kind: 'res', msg: '2026-01-01T10:00:00.000Z', sent: 'فردا بارون میاد', state: 'open' } }) };
    }); await p.close();
    const ok = !x.missing && J(x.d24) === J([false, '']) && J(x.named) === J([true, '']) && J(x.num) === J([true, '']) && J(x.bare) === J([true, '']) && J(x.hypo) === J([false, '']) && J(x.two) === J([false, 'round+settle']);
    return [ok, J(x)];
  };

  /* ---------- بخشِ ۲: بازپخش‌ها ---------- */
  /* S1 B31·D24 (B pwB1 p2): «نه، گامِ ۲ درسته…» پرسشِ «… گرد کرده؟» را باز می‌گذارد و به مربی «۲۴۵ ✗» نمی‌گوید */
  K.S1_B31_D24_B_pwB1 = async () => { const R = await run('B_pwB1', 8, () => { const s = APP.ASSIST.cur(); return ((s.coach || {}).arithAsk || []).map(a => [a.expr, !!a.re]); });
    const p2 = R.taps.filter(t => /نه، گامِ ۲ درسته/.test(t.user.split('# نوبتِ تازه').pop()))[0];
    const ok = !!p2 && !/گرد نکرده بود/.test(p2.user) && !/جوابِ او به «؟» ِ صفحه/.test(p2.user) && (R.x || []).some(a => /294300/.test(a[0]) && a[1] === false);
    return [ok, J({ p2: !!p2, ask: R.x })]; };
  /* S1 C31-11 (C tC1 p16): «اگه این به کارم نمیاد، صبر می‌کنم» ⇒ نه «ابزارِ لازم آمد»، ❓ باز می‌ماند */
  /* دورِ ۳۲ (ask32، C32-3): دوسویه — ASK32_HYPO روشن ⇒ رفتارِ دورِ ۳۱ (پرسشِ «خلاقیت» باز می‌ماند)؛ خاموش ⇒ fit:false ِ وارسی‌شدهٔ مدل پذیرفته می‌شود (پرسش بسته، گام منتظر)
     — در هر دو هرگز «🛎 ابزارِ لازم آمد» (S1 ِ C31-11) */
  K.S1_C31_11_C_tC1 = async () => { const fin = () => APP.PRE.sysAll().map(x => [x.e.number, x.e.state, !!x.e.ask, (x.e.ask || {}).fa || '']);
    const R = await run('C_tC1', 76, fin, ['ASK32_HYPO']), R0 = await run('C_tC1', 76, fin);
    const A = after(R, 'اگه این به کارم نمیاد') || [], A0 = after(R0, 'اگه این به کارم نمیاد') || [];
    const on = A.length > 0 && !A.some(m => /🛎 ابزارِ لازم آمد/.test(m)) && (R.x || []).some(e => e[1] === 'wait' && e[2] && /خلاقیت/.test(e[3]));
    const off = A0.length > 0 && !A0.some(m => /🛎 ابزارِ لازم آمد/.test(m)) && !(R0.x || []).some(e => e[1] === 'wait' && e[2] && /خلاقیت/.test(e[3])) && A0.some(m => /جواب نداد \(گفتی همان نیست\)/.test(m));
    return [on && off, J({ on: { after: A.map(m => m.slice(0, 90)), sys: R.x }, off: { after: A0.map(m => m.slice(0, 90)), sys: R0.x } })]; };
  /* C221 / C31-9 (C pC2 p3→p4): گزارشِ گیر جوابِ پرسشِ تشخیصی نیست — پرامپتِ p4 نمی‌گوید «پیش‌تر جواب داد («فهم رو ثبت کردم…»)» */
  K.C221_C31_9_C_pC2 = async () => { const R = await run('C_pC2', 7);
    const p4 = R.taps.filter(t => /آره همه رو آوردم/.test(t.user.split('# نوبتِ تازه').pop()))[0];
    const ok = !!p4 && !/پیش‌تر جواب داد \(«فهم رو ثبت کردم/.test(p4.user);
    return [ok, J({ p4: !!p4, line: p4 ? (p4.user.match(/[^\n]*پرسشِ تشخیصی[^\n]*/) || [''])[0].slice(0, 300) : '' })]; };
  /* C222 / A31-40 (A tA1 p10): پیامِ اصلاحِ «۱٫۶ لیتر شد، نه ۲. پس روزی حدودِ ۱۷ دقیقه. بقیه‌ش هنوز جور درمیاد» خودش بازوارسی است ⇒ «پرسشِ این نوبت»
     هرگز «با مقدارِ اصلاح‌شده … دوباره وارسی» نمی‌شود */
  K.C222_A31_40_A_tA1 = async () => { const R = await run('A_tA1', 40);
    const bad = R.taps.filter(t => /\*\*پرسشِ این نوبت همین است:\*\* با مقدارِ اصلاح‌شده/.test(t.user)).length;
    return [R.taps.length > 8 && bad === 0, J({ prompts: R.taps.length, turnQ: bad })]; };
  /* C202 (هم‌ریخت، A oA1 p7–p16): اصلاحِ بی بازوارسی («۱۲ نفره بود، نه ۱۰») ⇒ یک بار پرسشِ نوبت، یک بار سطرِ «باز» (پارک)، نه هر نوبت؛ A31-38 (p5): «ثبتش کن. در یک جمله: …»
     پرسشِ تاریخِ «تا پنج‌شنبه» را ثبت نمی‌کند */
  K.C202_A31_38_A_oA1 = async () => { const R = await run('A_oA1', 40, () => APP.S.all('deadline', x => 1).map(x => [x.what, !!(x.src && x.src.quote && /ثبتش کن/.test(x.src.quote))]));
    /* شمارشِ پیام‌ها، نه پرامپت‌ها: یک پیام شاید دو پرامپت بسازد (مسیریابی + مربی) */
    const per = (re) => new Set(R.taps.filter(t => re.test(t.user)).map(t => t.user.split('# نوبتِ تازه').pop().trim().split('\n')[0])).size;
    const tq = per(/\*\*پرسشِ این نوبت همین است:\*\* با مقدارِ اصلاح‌شده/), park = per(/پارک‌شده، C202/);
    const M = [].concat(...R.msgs); const booked = M.some(m => /ثبتش کن/.test(m) && false) || M.some(m => /^sys: .*به گفتهٔ خودت ثبت شد/.test(m) && /پنج/.test(m));
    return [tq <= 1 && park <= 1 && !booked, J({ turnQ: tq, parked: park, booked, dl: R.x, pm: R.taps.filter(t => /پارک‌شده، C202/.test(t.user)).map(t => t.user.split('# نوبتِ تازه').pop().trim().slice(0, 60) + ' || ' + (t.user.match(/پارک‌شده[^\n]*\n[^\n]*/) || [''])[0].slice(0, 160)) })]; };
  /* A31-2 (A s01 p22→p23) + هم‌ریخت T37: «آره» ِ تنها به پرسشِ تاریخِ کلید ⇒ تاریخ (تنها پرسشِ نوبتِ پیشین) و نه «تأییدِ تو ✓» روی گام‌های کارِ پیشین */
  K.A31_2_A_s01 = async () => { const R = await run('A_s01', 277, () => { const out = []; APP.liveAll().forEach(r => { try { const pr = APP.STORY.priorFor(null, r.p.id); if (pr) out.push(pr.steps.map(x => [x.n, x.her || '', x.herAt || ''])); } catch (e) { } });
      try { const s = APP.ASSIST.cur(); const pr = APP.STORY.priorFor(s, ''); if (pr) out.push(pr.steps.map(x => [x.n, x.her || '', x.herAt || ''])); } catch (e) { }
      const U = APP.ASSIST.cur().msgs.filter(m => m.role === 'user'); const ya = (U.filter(m => String(m.text).trim() === 'آره').pop() || {}).at || '';
      return { ya, steps: out, pl: (APP.ASSIST.cur().plans || []).map(x => x.text + ' | ' + x.when) }; });
    const ya = R.x && R.x.ya; const bad = (R.x && R.x.steps || []).some(L => L.some(x => x[1] === 'ok' && ya && x[2] === ya));
    const key = (R.x && R.x.pl || []).some(d => /کلید/.test(d) && !/next-session/.test(d));
    return [!!ya && !bad && key, J(R.x)]; };

  for (const k of Object.keys(K)) {
    if (ONLY.length && ONLY.indexOf(k) < 0) continue; info.n++;
    try { const [ok, d] = await K[k](); if (ok) { info.ok++; console.log('ok  ', k); } else { errors.push(k + ': ' + d); console.log('FAIL', k, String(d).slice(0, 900)); } }
    catch (e) { errors.push(k + ': ' + (e && e.message)); console.log('ERR ', k, String(e && e.stack || e).slice(0, 600)); }
  }
  await b.close();
  console.log(info.ok + '/' + info.n);
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); } else console.log('NO ERRORS');
})().catch(e => { console.error(e); process.exit(1); });
