// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «arith») — DECISIONS_R31: S1 D31-8 (C215)، A31-11/A31-21 (C180، C244)، C214 (F2-034)، C216 (C31-44)، B31·D23 (C13/C16)،
//   دمِ arith: U26، D31-30، B30·D10 (F2-029)، A31-36، D31-29 (📜 ِ جوابِ گرد کردن) و پرسش‌گرِ تمیز برای داورِ C208 (ST.arithAskPending / ST.arithAskApply)
//  جمله‌ها همه از متنِ خودِ دونده‌ها (fixtures/r31_tour) یا ورودی‌های حکم‌دارِ CORPUS_R31_F2؛ هر سازوکار با هم‌شکلِ C136 ِ خودش.
//  قرمزِ نخست: LLA_FILE=ساختِ BASE31 ⇒ همهٔ بخش‌ها جز هم‌شکل‌ها قرمز. هیچ انتظاری به تاریخ بسته نیست. ONLY=s1,a3111,c214,c216,b23,tail,api
const { chromium } = require('./lla_boot.js');
const path = require('path');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));

(async () => {
  const b = await chromium.launch(); const errors = []; const info = {};
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_|net::/.test(m.text())) errors.push('console: ' + m.text()); });
  p.on('dialog', d => { errors.push('dialog ' + d.message()); d.dismiss(); });
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  const chk = (c, m) => { if (!c) errors.push(m); };
  const section = async (name, fn) => { if (process.env.ONLY && !process.env.ONLY.split(',').includes(name)) return; try { await fn(); } catch (e) { errors.push(name + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); } };
  await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(250);
  await p.evaluate(() => {
    APP.S.loaded = true; window.__noNav = true;
    window.__wipe = () => { ['achat', 'eprog', 'eprob', 'kcase', 'pr', 'card', 'deadline', 'fcast', 'prereq', 'topic', 'wchain', 'case', 'practice', 'prc'].forEach(t => APP.S.all(t).forEach(r => APP.S.del(r.id))); localStorage.removeItem('lla.assist.cur'); };
    window.__ctx = (o) => { __wipe(); APP.go('home'); const s = APP.ASSIST.newSession(); s.coach = s.coach || {};
      if (o && o.stmt) { s.coach.stmt = o.stmt; s.coach.pk = o.pk || 'c:1'; }
      if (o && o.live) { const pid = APP.liveCreate('مسئلهٔ آزمون', o.live, 'find', { by: 'user', sess: s.id }).p.id; APP.liveBindSession(pid, APP.ASSIST.cur(), { force: true }); }
      return s.id; };
    window.__ac = (t) => { const ck = APP.STORY.arithChk(t); const K = APP.STORY.arithClauses(t);
      return { lines: APP.STORY.arithLines(ck), cl: K.clauses.filter(x => x.claim).map(x => ({ t: x.t, mark: x.mark })), ask: ck.filter(c => c.ask).map(c => ({ kind: c.kind, ch13: c.ch13 || null })) }; };
  });
  const CTX = (o) => p.evaluate((o) => __ctx(o), o || {});
  const AC = (t) => p.evaluate((t) => __ac(t), t);
  const J = (r) => JSON.stringify(r.lines) + ' clauses=' + JSON.stringify(r.cl.map(x => [x.mark, x.t]));
  const clMark = (r, re) => { const x = r.cl.filter(c => re.test(c.t)); return x.length ? x.map(c => c.mark).join('+') : 'NONE'; };
  const has = (r, re) => r.lines.some(l => re.test(l));

  // ================= s1 — S1 D31-8 (C215): باقیِ پخش =================
  await section('s1', async () => {
    await CTX({});
    // tD3 p31 (جملهٔ خودِ دوندهٔ D): ✗ «۱۳ − ۶» بود ⇒ ✓ «۱۳ − ۶ × ۲»
    let r = await AC('۴۲ تا جیب لازمه، ۴۲ تا بریدم، هیچی نمی‌مونه. ۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم هر کدوم ۲ تا، یکی می‌مونه.');
    chk(clMark(r, /^یکی می‌مونه$/) === 'ok' && has(r, /^✓ «۱۳ − ۶ × ۲ = یکی می‌مونه»/) && !has(r, /۱۳ − ۶»/) && clMark(r, /هیچی نمی‌مونه/) === 'ok', 'S1 D31-8 tD3 p31: 13 − 6 × 2 = 1 ✓ (never «۱۳ − ۶») :: ' + J(r));
    // با سهم، نادرست ⇒ ✗ با مقدارِ صفحه
    r = await AC('۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم هر کدوم ۲ تا، دو تا می‌مونه.');
    chk(clMark(r, /دو تا می‌مونه/) === 'bad' && has(r, /^✗ «۱۳ − ۶ × ۲» را «دو تا می‌مونه» نوشته — حسابِ صفحه: ۱$/), 'C215 with a share, wrong remainder ⇒ ✗ 1 :: ' + J(r));
    // بی سهم: بخش‌پذیر و r < N ⇒ ✓؛ بخش‌ناپذیر ⇒ ✗؛ r ≥ N ⇒ «؟ نسنجیده» (ورودی‌های حکم‌دارِ F2R31-C215-02/03/04)
    r = await AC('۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم، یکی می‌مونه.');
    chk(clMark(r, /یکی می‌مونه/) === 'ok' && !has(r, /۱۳ − ۶»/), 'C215-02 no share, divisible ⇒ ✓ :: ' + J(r));
    r = await AC('۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم، دو تا می‌مونه.');
    chk(clMark(r, /دو تا می‌مونه/) === 'bad', 'C215-03 no share, 11 not divisible by 6 ⇒ ✗ :: ' + J(r));
    r = await AC('۱۹ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم، ۷ تا می‌مونه.');
    chk(clMark(r, /۷ تا می‌مونه/) === 'unread' && !has(r, /^✗/), 'C215-04 no share, r ≥ N ⇒ «؟ نسنجیده», never ✗ :: ' + J(r));
    // هم‌شکل‌های C136: تفریق (C180) همان می‌ماند؛ A30-9 (A s01 p62) ✓؛ «دو تا» بی پخش مثلِ پیش بی سطر (C s28 p9)
    r = await AC('از ۱۳ تا ۶ تا دادم، ۷ تا می‌مونه.');
    chk(clMark(r, /۷ تا می‌مونه/) === 'ok' && has(r, /^✓ «۱۳ − ۶ = ۷ تا می‌مونه»/), 'C215-L1: «از ۱۳ تا ۶ تا دادم» is a subtraction ✓ :: ' + J(r));
    r = await AC('اگه ماهی ۶۰ میلیون بیاد و ۱۸ اجاره و ۱۲ قسط و ۳۰ خرجِ خونه بدیم، هیچی نمی‌مونه. ۷ تا کارتن داریم، برای ۳ اتاق هر کدوم ۲ تا، پس ۶ تا میره و یکی می‌مونه. ۱۰ تا کارتن رو امروز ۶ تاش رو می‌برم، ۴ تا هم برای فردا می‌مونه.');
    chk(clMark(r, /یکی می‌مونه/) === 'ok' && clMark(r, /۴ تا هم برای فردا می‌مونه/) === 'ok', 'C215-L2 / A30-9 (A s01 p62): 7 − 3 × 2 = 1 ✓, 10 − 6 = 4 ✓ :: ' + J(r));
    r = await AC('فهرست کردم: پپ، پد، دپ، دد. با حداقل یه پسر سه تا می‌مونه: پپ، پد، دپ.');
    chk(!r.lines.length, 'C136 C s28 p9: a word-number remainder outside a distribution stays as before (no line) :: ' + J(r));
    r = await AC('۲۵ تا تیله رو بین ۴ نفر پخش کردیم: ۲۵ ÷ ۴ = ۶، ۱ تا می‌مونه. ۲۹ تا رو هم بین ۴ نفر: ۲۹ ÷ ۴ = ۶، ۳ تا می‌مونه.');
    chk(has(r, /^✓ «۲۵ \/ ۴ = ۶ و باقی‌ماندهٔ ۱»/) && has(r, /^✗ «۲۹ \/ ۴» را «۶ و باقی‌ماندهٔ ۳» نوشته/), 'C136 C aC1 p24: a written division with remainder keeps its reader :: ' + J(r));
  });

  // ================= a3111 — A31-11 (C180: پایه از همان جمله؛ C244: دو خوانشِ عددِ اعشاری)، A31-21 =================
  await section('a3111', async () => {
    await CTX({});
    let r = await AC('حساب کردم: بعد از اجاره و ۱۲ میلیون قسط، ۶۰ − ۱۸ − ۱۲ = ۳۰ میلیون می‌مونه. اگه اجاره ۲۱٫۹۶ بشه، از ۶۰ میلیون ۴۰ میلیون می‌مونه. برای خونه‌ی ۱۵۰۰ میلیونی هم هنوز ۶۰۰ میلیون کم دارم.');
    chk(!has(r, /^✗ «۶۰ − ۱۸ − ۱۲»/) && has(r, /^✗ «۶۰ میلیون − ۲۱.۹۶» را «۴۰ میلیون می‌مونه» نوشته — حسابِ صفحه: با «۲۱٫۹۶ هزار» ۵۹ میلیون و ۹۷۸ هزار و ۴۰؛ با «۲۱٫۹۶ میلیون» ۳۸ میلیون و ۴۰ هزار/), 'A31-11 s01 p61: judged against its own sentence, both readings named (38.04 M; 59,978.04 thousand) — never the «۳۰» of the other sentence :: ' + J(r));
    chk(clMark(r, /۶۰ − ۱۸ − ۱۲ = ۳۰ میلیون/) === 'ok', 'A31-11: the first sentence stays ✓ :: ' + J(r));
    chk(clMark(r, /۶۰۰ میلیون کم دارم/) === 'unread' && has(r, /^— حسابِ «۶۰۰ میلیون کم دارم» را صفحه نسنجیده/), 'A31-21: «هنوز ۶۰۰ میلیون کم دارم» gets «؟ نسنجیده» (never silent «داده») :: ' + J(r));
    r = await AC('اگه اجاره ۲۱٫۹۶ بشه، از ۶۰ میلیون ۳۸٫۰۴ میلیون می‌مونه.');
    chk(clMark(r, /۳۸٫۰۴ میلیون می‌مونه/) === 'ok' && has(r, /یعنی «۲۱.۹۶ میلیون»/), 'C244 (b): right only under the neighbour scale ⇒ ✓ naming that reading :: ' + J(r));
    // هم‌شکل‌های C136
    r = await AC('نه! ۵ و ۵ و ۵ میشه ۱۵ دیگه، دوباره شمردم. ۳ تا هم از ۱۸ می‌مونه.');
    chk(clMark(r, /۳ تا هم از ۱۸ می‌مونه/) === 'ok', 'C136 round28 pwA2 p11: «۳ تا هم از ۱۸ می‌مونه» keeps the calc of the sentence before (no own number) :: ' + J(r));
    r = await AC('کیک: ۶ میز، هر میز ۷ برش، ۶ × ۷ = ۴۲ تا برش؛ کیک ۵۰ برش داره، پس از ۵۰ تا ۷ تا می‌مونه.');
    chk(clMark(r, /از ۵۰ تا ۷ تا می‌مونه/) === 'bad' && has(r, /^✗ «۵۰ − ۴۲» را «۷ تا می‌مونه» نوشته — حسابِ صفحه: ۸/), 'C136 F2-026 (B nB3 p2): restating the same total keeps ✗ 8 :: ' + J(r));
    r = await AC('سرها همون ۳۵ می‌مونه ولی پاها ۲ تا کم میشه.');
    chk(!r.lines.some(l => /^[✓✗]/.test(l)), 'C192 look-alike: «همون ۳۵ می‌مونه» is not a remainder (no verdict) :: ' + J(r));
  });

  // ================= c214 — C214 (F2-034, B nB3 p19) =================
  await section('c214', async () => {
    const PARTY = 'سلام. ۴۱ سالمه. برای تولدِ ۶۰ سالگیِ مامانم یه مهمونی می‌گیرم؛ بودجه‌م ۱۲ میلیونه و می‌خوام ببینم برای کیک و گل پول می‌مونه یا نه. تا اینجا خودم حساب کردم: مهمون‌ها ۲۵ نفرن، غذا نفری ۳۲۰ هزار: ۲۵ × ۳۲۰ هزار = ۸ میلیون. سالن ۲ میلیون و ۴۰۰ ـه. پس ۸ میلیون + ۲ میلیون و ۴۰۰ = ۱۰ میلیون و ۴۰۰. ۱۲ میلیون منهای ۱۰ میلیون و ۴۰۰ میشه ۲ میلیون و ۶۰۰ برای کیک و گل.';
    await CTX({ live: PARTY });
    let r = await AC('برگردیم به مهمونی: با ۲۷ نفر و نفری ۳۵۰ هزار، ۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰، یعنی ۱۵۰ هزار کم دارم. پس کیک رو کوچیک‌تر می‌گیرم.');
    chk(clMark(r, /۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰$/) === 'ok' && clMark(r, /با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰/) === 'ok' && clMark(r, /۱۵۰ هزار کم دارم/) === 'ok'
      && has(r, /^✓ «۱۲ میلیون و ۱۵۰ هزار − ۱۲ میلیون = ۱۵۰ هزار کم دارم»/), 'C214 nB3 p19: 9,450 ✓; 9,450 + 2,700 = 12,150 ✓ (its own clause); 12,150 − budget 12 M = 150 ✓ :: ' + J(r));
    await CTX({});
    r = await AC('با سالنِ بزرگ‌تر میشه ۱۵۰ نفر دعوت کرد.');
    chk(!r.lines.some(l => /^[✓✗؟]/.test(l)), 'C214-L1: no amount X ⇒ no sum :: ' + J(r));
    r = await AC('۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با سالنِ ۲ میلیون و ۷۰۰ هم میشه گرفت.');
    chk(r.lines.length === 1 && /^✓ «۲۷ × ۳۵۰ هزار/.test(r.lines[0]), 'C214-L2: no Y ⇒ no sum :: ' + J(r));
    r = await AC('۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با تخفیفِ ۱۰٪ میشه ۸ میلیون و ۵۰۵.');
    chk(!has(r, /۴۵۰ با ۱۰/) && !r.lines.some(l => /^✗/.test(l)), 'C214-L3: a percent X is never added :: ' + J(r));
    r = await AC('با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰.');
    chk(clMark(r, /با سالنِ/) === 'unread', 'C214-L4: no earlier result ⇒ «؟ نسنجیده» :: ' + J(r));
    r = await AC('اگه شعاع ۲ باشه، با شعاعِ ۲ میشه ۱۲٫۵۶.');
    chk(!has(r, /۲ با ۲/), 'C136 «با شعاعِ ۲» (no scale word) is still not a running sum :: ' + J(r));
  });

  // ================= c216 — C216 (C31-44, C s25 p13/p18): دو خوانشِ «/» =================
  await section('c216', async () => {
    await CTX({});
    let r = await AC('یه جای دیگه هم نوشتم ۱/۶ + ۱/۱۲ = ۱/۳، با ۱/۲۰ میشه ۲/۵. راستی ۷ ≡ ۲ (mod ۵) و اگه ۳x + ۲ = ۱۱ باشه x = ۳.');
    chk(has(r, /^— حسابِ «با ۱\/۲۰ میشه ۲\/۵» را صفحه نسنجیده \(دو خوانش دارد \(کسر یا ممیز؟\) — به‌صورتِ کسر «۱\/۳ با ۱\/۲۰» ۲۳\/۶۰ ≈ ۰٫۳۸۳ است و «۲\/۵» ۰٫۴ \(نمی‌خواند\)؛ با «\/» ِ ممیز «۱\/۳ با ۱\/۲۰» ۲٫۵ است و «۲\/۵» ۲٫۵ \(می‌خواند\)/),
      'C216 s25 p18: the readings disagree (1.3 + 1.2 = 2.5 under the decimal «/») ⇒ «؟ نسنجیده» naming BOTH values (C191) :: ' + J(r));
    chk(has(r, /^✗ «۱\/۶ \+ ۱\/۱۲» را «۱\/۳» نوشته — حسابِ صفحه: ۱\/۴ — .*در هیچ خوانش نمی‌خواند/), 'C216: «۱/۶ + ۱/۱۲ = ۱/۳» wrong under both readings ⇒ ✗ naming both :: ' + J(r));
    r = await AC('۱/۲ + ۱/۳ = ۲/۶');
    chk(clMark(r, /۱\/۲ \+ ۱\/۳ = ۲\/۶/) === 'bad' && has(r, /به‌صورتِ کسر «۱\/۲ \+ ۱\/۳» ۵\/۶ ≈ ۰٫۸۳۳ است؛ با «\/» ِ ممیز «۱\/۲ \+ ۱\/۳» ۲٫۵ است و «۲\/۶» ۲٫۶ — در هیچ خوانش نمی‌خواند/), 'C216: every reading ✗ ⇒ ✗ with both readings named :: ' + J(r));
    // هم‌شکل‌های C136: درست بی دنباله؛ «۱۳/۱۲ = ۱» (نتیجهٔ بی «/») همان ✗ ِ پیشین بی دنبالهٔ تازه
    r = await AC('۱/۲ + ۱/۳ = ۵/۶');
    chk(clMark(r, /۵\/۶/) === 'ok', 'C136: a right fraction sum stays ✓ :: ' + J(r));
    r = await AC('سه تا حسابِ دیگه برای نوه‌م: ۲۶ ÷ ۴ = ۶٫۵، ۱۰۰ تقسیم بر ۷ = ۱۴، و ۱۳/۱۲ = ۱.');
    chk(has(r, /^✗ .*«۱۳\/۱۲» را «۱» نوشته — حسابِ صفحه: ۱۳\/۱۲$/), 'C136 C s25 p17: «۱۳/۱۲ = ۱» keeps its ✗ line unchanged (the claim «۱» is not a «/» notation) :: ' + J(r));
  });

  // ================= b23 — B31·D23 (C13/C16): زنجیرهٔ گرد کردن =================
  await section('b23', async () => {
    await CTX({});
    let r = await AC('گامِ ۲: انرژی: E = mgh = 2000 × 9.81 × 15 = 294300 ژول = ۲۹۴٫۳ کیلوژول، یعنی حدودِ ۰٫۲۹ کیلووات‌ساعت.\nگامِ ۳: با بازده ۵۰٪، انرژیِ برقیِ روزانه = ۰٫۲۹ ÷ ۰٫۵ = ۰٫۵۹ کیلووات‌ساعت.');
    chk(clMark(r, /۰٫۲۹ ÷ ۰٫۵ = ۰٫۵۹/) === 'ask' && has(r, /^؟ «۰.۲۹ \/ ۰.۵» با همان «۰.۲۹» ِ نوشته‌اش دقیقاً ۰٫۵۸ می‌شود/) && r.ask.some(a => a.kind === 'round' && a.ch13), 'B31·D23 pwB1 p1: 0.59 fits only through her rounded 0.29 ⇒ «؟» (a rounding ask), never ✓ never ✗ :: ' + J(r));
    // هم‌شکل‌های C136: مقدارِ پیش از گرد کردنِ خودش می‌خواند ⇒ ✓ (D aD3 p7)؛ عددِ گردشده با نتیجهٔ دقیق ⇒ ✓
    r = await AC('قدرت خریدش هر سال 1.2/1.3 ≈ 0.92 برابر میشه؛ یعنی بعد از ۵ سال حدود 0.92^5 ≈ 0.67، یعنی یک‌سوم قدرت خریدش رو از دست میده.');
    chk(clMark(r, /0\.92\^5 ≈ 0\.67/) === 'ok', 'C136 D aD3 p7: (12/13)^5 ≈ 0.67 from her unrounded source ⇒ ✓ (C13) :: ' + J(r));
    r = await AC('یعنی حدودِ ۰٫۲۹ کیلووات‌ساعت. ۰٫۲۹ ÷ ۰٫۵ = ۰٫۵۸');
    chk(clMark(r, /۰٫۵۸/) === 'ok', 'C136: exact with her rounded number ⇒ ✓ :: ' + J(r));
  });

  // ================= tail — U26، D31-30، B30·D10، A31-36 =================
  await section('tail', async () => {
    await CTX({});
    let r = await AC('دو تا حسابِ دیگه کردم: اگه ۲۰ درصدِ ۳۰۰ میلیون رو بذارم طلا، میشه ۶۰ میلیون. سودِ سپرده ۵۷٫۵ تقسیم بر ۱۲ = ۵ میلیون در ماه.');
    chk(has(r, /^✓ «۲۰٪ × ۳۰۰ میلیون = ۶۰ میلیون»/), 'U26 B aB3 p13: «X رو بذارم طلا، میشه Y» ⇒ ✓ :: ' + J(r));
    r = await AC('۷ تا سرور داریم، اگه ۲ × ۳ رو داداشم حساب کرد، میشه ۷.');
    chk(!has(r, /^[✓✗] «۲ × ۳/), 'C136 U26: another person\'s verb in the gap stays «نسنجیده» (no verdict) :: ' + J(r));
    r = await AC('دوباره حساب کردم: ۱۲ × ۳۰ همون ۳۵۰ میشه و ۵۰۰ − ۳۵۰ هم ۱۶۰. حسابِ من که درسته!');
    chk(has(r, /^✗ «۱۲ × ۳۰» را «۳۵۰» نوشته — حسابِ صفحه: ۳۶۰/) && has(r, /^✗ «۵۰۰ − ۳۵۰» را «۱۶۰» نوشته — حسابِ صفحه: ۱۵۰/) && !r.lines.some(l => /همون ۳۵۰ میشه و ۵۰۰/.test(l)), 'D31-30 arD1 p8: «A همون B میشه و C هم D» ⇒ two ✗, never a garbled «نسنجیده» :: ' + J(r));
    r = await AC('وارسیم هم اینه: با واحدِ دقیقه هم حساب کردم، ۲۸٫۵ به‌علاوهٔ ۳۳ همون ۶۱٫۵ میشه، و یه روز هم امتحانش می‌کنم.');
    chk(has(r, /^✓ «۲۸.۵ \+ ۳۳ = ۶۱.۵»/), 'C136 D pwD1 p32: «A همون B میشه» right ⇒ ✓ :: ' + J(r));
    const PARTY = 'بودجه‌م ۱۲ میلیونه. مهمون‌ها ۲۵ نفرن، غذا نفری ۳۲۰ هزار. سالن ۲ میلیون و ۴۰۰ ـه.';
    await CTX({ live: PARTY });
    r = await AC('شیرینی ۲ کیلو × ۴۸۰ هزار = ۹۶۰ هزار، نصفش میشه ۴۸۰ هزار که خاله‌م میده. سالن هم گفتن نصفش رو الان بدین، میشه ۱ میلیون و ۳۰۰.');
    chk(clMark(r, /سالن هم گفتن نصفش/) === 'bad' && has(r, /^✗ «نصفِ «سالن ۲ میلیون و ۴۰۰» ِ صورتِ ثبت‌شده» را «۱ میلیون و ۳۰۰» نوشته — حسابِ صفحه: ۱ میلیون و ۲۰۰ هزار/) && clMark(r, /نصفش میشه ۴۸۰ هزار/) === 'ok', 'B30·D10 F2-029: «نصفش» of the hall in the recorded statement ⇒ ✗ 1,200 :: ' + J(r));
    await CTX({});
    r = await AC('سالن هم گفتن نصفش رو الان بدین، میشه ۱ میلیون و ۳۰۰.');
    chk(clMark(r, /نصفش/) === 'unread' && has(r, /^— حسابِ «نصفش رو الان بدین، میشه ۱ میلیون و ۳۰۰» را صفحه نسنجیده/), 'C157 look-alike: no antecedent anywhere ⇒ «؟ نسنجیده», never silent :: ' + J(r));
    r = await AC('کشیدم! هر کدوم ۶ تا شد یکی هم موند. یاد گرفتم همه‌ی عددای سوال رو بنویسم.');
    chk(has(r, /حسابِ «۶ تا شد یکی هم موند»/) && !has(r, /میشه یکی هم موند/), 'A31-36 aA1 p10: the «نسنجیده» label quotes her own verb («شد»), never «میشه» :: ' + J(r));
  });

  // ================= api — پرسش‌گرِ تمیز برای داورِ C208 و 📜 ِ جواب (D31-29) =================
  await section('api', async () => {
    const o = await p.evaluate(() => {
      __wipe(); APP.go('home'); const s = APP.ASSIST.newSession(); s.coach = s.coach || {}; s.seq = 1;
      const msg = 'قیمتِ هر وات: ۱۰۰ ÷ ۷ = ۱۴ تومن.'; s.msgs.push({ role: 'user', text: msg, at: new Date().toISOString() });
      const hooks = APP.ASSIST.promptHooks || []; hooks.forEach(h => { try { h(s, msg); } catch (e) { } });
      const pend = APP.STORY.arithAskPending(s).map(x => ({ id: x.id, kind: x.kind, expr: x.expr, said: x.said, obj: x.obj }));
      s.seq = 2; const ans = 'آره، اون ۱۴ رو گرد کردم.'; s.msgs.push({ role: 'user', text: ans, at: new Date().toISOString() });
      const out = APP.STORY.arithAnswer(s, ans);
      const ev = (APP.EVLOG && APP.EVLOG.of ? APP.EVLOG.of({ sess: s.id }) : []).filter(e => /پاسخِ تو به «؟» ِ صفحه/.test(e.title || '')).map(e => (e.lines || []).join(' '));
      const after = APP.STORY.arithAskPending(s).length;
      // noX (C208 f): «نه» به‌تنهایی ✗ نمی‌سازد
      s.seq = 3; const m3 = '۲۹۴۳۰۰ ÷ ۱۲۰۰ = ۲۴۵ وات.'; s.msgs.push({ role: 'user', text: m3 }); hooks.forEach(h => { try { h(s, m3); } catch (e) { } });
      const p3 = APP.STORY.arithAskPending(s); const bad0 = (s.coach.arithBad || []).length;
      const o3 = p3.length ? APP.STORY.arithAskApply(s, p3[0], 'no', 'نه گرد نکردم', { noX: true }) : null;
      return { pend, lines: out ? out.lines : null, ev, after, p3: p3.length, bad: (s.coach.arithBad || []).length - bad0, l3: o3 ? o3.lines : null };
    });
    chk(o.pend.length === 1 && o.pend[0].kind === 'round' && o.pend[0].obj === 'line' && /^ar:1:/.test(o.pend[0].id), 'C208 asker: one pending rounding ask with its object (line) :: ' + JSON.stringify(o));
    chk(o.lines && o.lines.some(l => /^✓ به گفتهٔ خودش گرد کرده بود/.test(l)) && o.after === 0, 'D31-29: «آره، اون ۱۴ رو گرد کردم» closes the ask :: ' + JSON.stringify(o));
    chk(o.ev.length === 1 && /به گفتهٔ خودت گرد کرده بودی ⇒ ✓/.test(o.ev[0]), 'D31-29 arD1 p14: the answer reaches 📜 (one event) :: ' + JSON.stringify(o));
    chk(o.p3 === 1 && o.bad === 0 && o.l3 && /^؟ به گفتهٔ خودش گرد نکرده بود/.test(o.l3[0]), 'C208 (f) through noX: «نه» alone never makes ✗ :: ' + JSON.stringify(o));
  });

  console.log(errors.length ? 'ERRORS (' + errors.length + '):\n' + errors.join('\n') : 'NO ERRORS');
  if (Object.keys(info).length) console.log('info: ' + JSON.stringify(info));
  await b.close(); process.exit(errors.length ? 1 : 0);
})();
