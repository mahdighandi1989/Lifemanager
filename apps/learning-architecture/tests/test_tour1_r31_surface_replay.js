// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «surface») — C137 + C206: بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۱ از fixtureهای یخ‌زده (tests/fixtures/r31_tour) روی ساختِ تازه
//  و وارسیِ همان چیزی که دونده دید.
//  B s12 p8 (F22 B31·D1: گشایشِ سشنِ تازه ⇒ lla_coach) و پسا-اجرا (B30·D1: نوارِ 🧭 «فقط بازنگریِ خودت» برای کاربرِ «شما» در نخستین نمای پس از بارگذاری) ·
//  B aB3 پسا-اجرا (B29·D3: «🔭 برگرد به مسئله» کنارِ «↩ برگردید») · D aD3 (D26-40: متنِ ایستای «امروز» پس از کارتِ سنِ ۶۷ ساله «تو» می‌ماند).
//  «پسا-اجرا» همان کارِ ابزارِ دونده است (round31B/tools/post21.js): بارگذاریِ دوباره، رفتن به پروندهٔ هر مسئلهٔ زنده، خواندنِ #main پس از settle.
//  ساعت: همان ساعتِ fixture؛ هیچ تاریخِ تقویمی در انتظارها نیست. LLA_FILE = ساختِ دیگر (قرمزِ نخست روی BASE31)؛ ONLY=B_s12,…
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const res = {};
  const chk = (c, m) => { if (!c) errors.push(m); };
  const turnOf = (u) => String(u || '').split('# نوبتِ تازه').pop();
  const J = (x) => JSON.stringify(x).slice(0, 1500);
  const run = async (name, fn) => { if (process.env.ONLY && !process.env.ONLY.split(',').includes(name)) return; const calls = []; let R = null;
    try { R = await replayRun(b, name, { onAsk: (pl) => calls.push({ task: pl.task, user: String(pl.user || '') }) });
      await fn({ R, p: R.page, calls, callFor: (re) => calls.filter(c => re.test(turnOf(c.user))) }); res[name] = 'ran ' + calls.length; }
    catch (e) { errors.push(name + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R && R.close) await R.close().catch(() => { }); };
  /* همان کارِ post21.js: بارگذاریِ دوباره و بلافاصله پرونده (نخستین نقشِ پس از بارگذاری) */
  const postDossier = async (p) => { await p.reload(); await p.waitForSelector('.nav');
    const ids = await p.evaluate(() => APP.liveAll().map(r => r.p.id)); const out = [];
    for (const id of ids) { await p.evaluate((id) => { try { APP.ASSIST.toggle(false); } catch (e) { } APP.go('dossier', id); }, id);
      await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.waitForTimeout(700);
      out.push(await p.evaluate(() => document.getElementById('main').innerText)); }
    return out; };

  await run('B_s12', async ({ p, callFor }) => {
    const c = callFor(/^\s*صبح بخیر\. جدول امروز: «پایتخت کشوری/);
    chk(c.length && c.every(x => x.task === 'lla_coach'), 'B_s12 p8 (B31·D1): the opening of the fresh session goes to lla_coach :: ' + J(c.map(x => x.task)));
    const D = await postDossier(p);
    /* integrate31: پس از ادغامِ stage (F20/C209) «مانده» ِ نتیجهٔ وارسی‌نشده «وارسیِ نتیجه و بازنگری — نتیجه هنوز وارسی نشده» است (بی ضمیر)؛ قاعدهٔ B30·D1 همان می‌ماند: هیچ «خودت» */
    chk(D.length && D.every(t => !/بازنگریِ خودت(?![آ-ی‌])/.test(t)) && D.some(t => /بازنگریِ خودتان/.test(t) || /مانده: وارسیِ نتیجه و بازنگری — نتیجه هنوز وارسی نشده/.test(t)), 'B_s12 post (B30·D1): the 🧭 strip speaks «شما» in the first view after reload :: ' + J(D.map(t => (t.match(/مانده:[^\n]{0,60}/) || [''])[0])));
  });
  await run('B_aB3', async ({ p }) => {
    const D = await postDossier(p);
    chk(D.length && D.every(t => !/🔭 برگرد به مسئله/.test(t) && !/طرحت[\s(]/.test(t)) && D.some(t => /🔭 برگردید به مسئله/.test(t)), 'B_aB3 post (B29·D3): «🔭 برگردید به مسئله» in the first view after reload :: ' + J(D.map(t => (t.match(/🧭[^\n]{0,200}\n[^\n]*/) || [''])[0])));
  });
  await run('D_aD3', async ({ R }) => {
    /* نوبت ۲: کارتِ سن (۶۷ ⇒ گروهِ سالمند ⇒ «شما»)؛ از نوبتِ ۳ به بعد متنِ ایستای «امروز» دیگر «تو» نیست */
    const T = (R.turns || []).filter(t => t.c >= 3 && t.r && typeof t.r.x === 'string' && /از کجا شروع/.test(t.r.x));
    const bad = T.filter(t => /نمی‌دانی از کجا شروع کنی/.test(t.r.x)).map(t => t.c);
    chk(T.length && !bad.length, 'D_aD3 (D26-40): after the age card the open «امروز» view is «شما» :: turns still «تو»: ' + J(bad) + ' of ' + T.length);
  });

  await b.close();
  console.log(JSON.stringify(res));
  if (errors.length) { console.log('FAILED:\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r31_surface_replay');
})();
