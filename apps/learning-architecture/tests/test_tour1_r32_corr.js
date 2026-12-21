// تورِ پولیا، دستهٔ ۱، دورِ ۳۲ — اصلاح‌گرِ «corr32» (خانوادهٔ F8 پس از پایلوت: اعمال، بازحساب، پس‌گرفتن، کیفیتِ پرسشِ بسته؛ نقشهٔ راه §10.2).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۲ از fixtureهای یخ‌زدهٔ tests/fixtures/r32_tour (ساختهٔ r32_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: یک وارسی که پیش از رفع قرمز است و پس از آن سبز، و یک شبیه که باید کار کند.
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). ONLY=A_s08,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r32_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* سطرهای sys ِ گفت‌وگوی جاری، سطرهای دفترِ یک‌داستانِ سشن، و رویدادهای 📜 ِ همهٔ پرونده‌ها */
  const SNAP = (R) => R.page.evaluate(() => { const o = { sys: [], items: [], ev: [] }; const s = APP.ASSIST.cur();
    (s && s.msgs || []).forEach(m => { if (m.role === 'sys') o.sys.push(String(m.text || '')); });
    APP.S.all('achat').forEach(se => { const T = (se.coach || {}).story || {}; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => o.items.push([x.k, x.t]))); });
    const ids = (APP.liveAll ? APP.liveAll() : []).map(r => r.p.id); if (s) ids.push(s.id);
    ids.forEach(id => { try { (APP.dossier(id).events || []).forEach(e => o.ev.push((e.lines || []).join(' ¦ '))); } catch (e) { } });
    return o; });

  // ===== S1 A32-5 — A s08 p14 «نه، جوابم عوض شد: معمای خودم با ساعت‌های ۵ و ۹ نمیشه ۱۳، میشه ۱۴ دقیقه، چون ۹ + ۵ = ۱۴.» =====
  //  مدل: retract {msg:«۹+۴=۱۳», key:"ans", fix:«۱۴ دقیقه», old:«۱۳», rests:[verdict, solved]}. حسابِ درستِ او («۹+۴=۱۳» ✓) نباید «۹+۴=۱۴» ✗ شود (C88).
  await rp('A_s08', 182, async (R) => {
    const o = await SNAP(R), j = JSON.stringify(o);
    chk(!/۹\s*\+\s*۴\s*=\s*۱۴/.test(j), 'A32-5 (A s08 p14): her correct «۹+۴=۱۳» is never rewritten to «۹+۴=۱۴» (sys / story items / 📜) :: ' + JSON.stringify(o.sys.slice(-2)) + ' ' + JSON.stringify(o.ev.filter(l => /۹\s*\+\s*۴/.test(l))));
    chk(o.items.some(x => /۹\s*\+\s*۴\s*=\s*۱۳/.test(x[1])) || o.ev.some(l => /۹\s*\+\s*۴\s*=\s*۱۳/.test(l) && !/✗/.test(l)), 'A32-5: her line «۹+۴=۱۳» stays with her words and its ✓ :: ' + JSON.stringify(o.items.filter(x => /۹/.test(x[1]))));
    chk(/همان ماند/.test(o.sys[o.sys.length - 1] || '') && !/ثبت نشده بود/.test(o.sys[o.sys.length - 1] || ''), 'A32-5: the page line says her line was kept (truthful), never «nothing was recorded» :: ' + JSON.stringify(o.sys.slice(-1)));
    /* شبیه در همان اجرا: ✓ ِ «۹ + ۵ = ۱۴» ِ پیامِ تازه سرِ جایش است */
    chk(o.ev.some(l => /۹ \+ ۵ = ۱۴/.test(l)) || o.items.some(x => /۹ \+ ۵ = ۱۴/.test(x[1])), 'A32-5 look-alike: her new line «۹ + ۵ = ۱۴» is recorded :: ' + JSON.stringify(o.items.slice(-3)));
  });

  /* وضعِ مسئله‌های زنده: حکم، وضعِ «حل شد»، و سطرهای sys ِ آخر */
  const LIVE = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), o = { sys: (s.msgs || []).filter(m => m.role === 'sys').slice(-2).map(m => String(m.text || '')), P: [], asks: (s.copyAsk || []).map(q => [q.state, q.label, String(q.old || ''), String(q.new || '')]) };
    APP.liveAll().forEach(r => { const pg = APP.S.get('eprog_' + r.p.id), so = (pg && pg.solve) || {}, b = (so.b || [])[1] || {}, L = so.live || {}; o.P.push({ t: r.p.title, verdict: b.verdict || '', chkBy: b.chkBy || '', state: L.state || '', hist: (L.stateHist || []).length }); });
    const T = (s.coach || {}).story || {}; o.items = []; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => o.items.push([x.k, x.mid, x.t]))); return o; });

  // ===== S1 B32·D14 — B s14 p8 «نه، جوابم عوض شد: ۰.۱۹ است، جدول z رو اشتباه خونده بودم.» (retract ans، rests [verdict, solved]) =====
  await rp('B_s14', 9, async (R) => {   /* شبیه: p7 «… ۳ می‌شد نه ۰.۵ …» اصلاح نیست — حکم و «حل شد» سرِ جایشان */
    const o = await LIVE(R), P = o.P.filter(x => /۳۶ دانشجو/.test(x.t))[0];
    chk(P && P.verdict === 'verified' && P.state === 'solved', 'B32·D14 look-alike (B s14 p7): a two-number comparison is not a take-back — «وارسی شد» and «حل شد» stay :: ' + JSON.stringify(o.P));
  }, 'B_s14_p7');
  await rp('B_s14', 10, async (R) => {
    const o = await LIVE(R), P = o.P.filter(x => /۳۶ دانشجو/.test(x.t))[0];
    chk(P && P.verdict !== 'verified' && P.chkBy === 'superseded', 'B32·D14 (B s14 p8): the take-back of the checked answer withdraws «وارسی شد» (the verdict sat on the result from that message) :: ' + JSON.stringify(o.P));
    chk(P && P.state !== 'solved' && P.hist > 0, 'B32·D14: «حل شد» is set aside too (model rests ∋ solved; kept in stateHist) :: ' + JSON.stringify(o.P));
    chk(/«حل شد» ِ «میانگینِ ۳۶ دانشجو» کنار رفت/.test(o.sys.join(' ')) && /نتیجه‌ای که وارسی شده بود/.test(o.sys.join(' ')), 'B32·D14: her line says what was set aside :: ' + JSON.stringify(o.sys.slice(-1)));
  });
  // ===== oB1 B26·D31 (S2) — p26 «… پس ۴ روز از ۷ بوده، نه ۵» (retract said، rests [solved, verdict]) =====
  await rp('B_oB1', 28, async (R) => {
    const o = await LIVE(R), P = o.P.filter(x => /بیداری/.test(x.t))[0];
    chk(P && P.verdict !== 'verified' && P.state !== 'solved', 'B26·D31 (oB1 p26): after her correction of the checked count, «حل شد» does not stay (model rests ∋ solved, verdict withdrawn here) :: ' + JSON.stringify(o.P));
    /* شبیه در همان اجرا: مسئلهٔ دیگرِ همان سشن («شامِ دیروقت») دست نمی‌خورد */
    const P2 = o.P.filter(x => /شام/.test(x.t))[0]; chk(P2 && P2.hist === 0, 'B26·D31 look-alike: the other problem of the session is untouched :: ' + JSON.stringify(P2));
  });
  // ===== B32·D22 — nB3 p9 «ببخشید باز اصلاح: ۲۷ هم نمیشه، ۲۸ نفر میشه.» (اصلاحِ دوم روی همان داده) =====
  await rp('B_nB3', 9, async (R) => {
    const o = await LIVE(R), row = o.items.filter(x => /مهمون‌ها \S+ نفرن/.test(x[2]))[0];
    chk(row && /مهمون‌ها ۲۸ نفرن/.test(row[2]), 'B32·D22 (nB3 p9): the second correction reaches the «داده (از گفت‌وگو)» row the first correction already rewrote (same datum, records chain) :: ' + JSON.stringify(row));
    chk(!o.asks.some(q => q[0] === 'open' && /مهمون‌ها ۲۷ نفرن/.test(q[2])), 'B32·D22: no «این‌جا هم عوض شود؟» about the just-corrected datum :: ' + JSON.stringify(o.asks));
    /* شبیه: حسابِ درستِ خودش در پیامِ دیگر («۱۸ + ۷ = ۲۵ نفر») بازنویسی نمی‌شود */
    chk(o.items.some(x => /۱۸ \+ ۷ = ۲۵ نفر/.test(x[2])), 'B32·D22 look-alike: her own sum «۱۸ + ۷ = ۲۵ نفر» (another message) stays :: ' + JSON.stringify(o.items.filter(x => /۱۸/.test(x[2]))));
  });

  // ===== S2 R32-D-14 — D tD1 p26 «قیمتِ قرنیز متری ۱۶۰ نیست، ۱۷۰ ـه.» (retract «متری ۱۶۰ هزار» ⇒ «۱۷۰ هزار») =====
  await rp('D_tD1', 50, async (R) => {
    const o = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), ev = []; APP.liveAll().forEach(r => { const pg = APP.S.get('eprog_' + r.p.id), L = ((pg && pg.solve) || {}).live || {}; (L.evlog || []).forEach(e => { if (/قرنیز/.test((e.lines || []).join(' '))) ev.push(e.lines); }); });
      return { sys: (s.msgs || []).filter(m => m.role === 'sys').slice(-1).map(m => String(m.text || '')), ev }; });
    const last = o.sys[0] || '';
    chk(!/ثبت نشده بود/.test(last) && /قرنیز/.test(last) && /⟳ کهنه/.test(last), 'R32-D-14 (tD1 p26): the page line names the record that got the stale mark — never «nothing was recorded» :: ' + JSON.stringify(o.sys));
    /* شبیه: سطرِ خودش با واژه‌های خودش می‌ماند (C88) و نشانِ کهنه دارد */
    chk(o.ev.some(L => /متری ۱۶۰ هزار، پس ۱۸ × ۱۶۰ = ۲ میلیون و ۸۸۰/.test(L[0]) && L.some(l => /^⟳ کهنه/.test(l))), 'R32-D-14 look-alike: her line keeps her words and carries «⟳ کهنه» :: ' + JSON.stringify(o.ev));
  });

  // ===== S2 A32-18 — A s01 p72 «۱۸ میلیون و ۵۰۰ هم نیست؛ ۱۹ میلیونه» ⇒ p73 «همون ۱۸ میلیون درست بود» (صورتِ گفت‌وگو) =====
  const STMT = (R) => R.page.evaluate(() => String(((APP.ASSIST.cur() || {}).coach || {}).stmt || ''));
  await rp('A_s01', 362, async (R) => { const st = await STMT(R);
    chk(/کردم: ۱۹ میلیون، با/.test(st) && !/۱۹ میلیون و ۵۰۰/.test(st), 'A32-18 look-alike (A s01 p72): the second correction replaces the whole amount «۱۸ میلیون و ۵۰۰» ⇒ «۱۹ میلیون» (never «۱۹ میلیون و ۵۰۰») :: ' + st.slice(80, 200)); }, 'A_s01_p72');
  await rp('A_s01', 365, async (R) => { const st = await STMT(R);
    chk(/کردم: ۱۸ میلیون، با/.test(st) && !/۱۹ میلیون/.test(st), 'A32-18 (A s01 p73): after «همون ۱۸ میلیون درست بود» the chat statement says ۱۸ میلیون again :: ' + st.slice(80, 200)); });

  // ===== S2 C32-12 — C s23 p20 «آره، همون ۳٫۷۵ درسته.» پس از «۸ ⇒ ۱۰» (p19) =====
  const SYS2 = (R) => R.page.evaluate(() => (APP.ASSIST.cur().msgs || []).filter(m => m.role === 'sys').slice(-2).map(m => String(m.text || '')));
  await rp('C_s23', 166, async (R) => { const y = await SYS2(R);   /* شبیه: p18 «آره، همون ۳۰ درسته» — پیشنهادِ جاری پذیرفته می‌شود */
    chk(/پیشنهادِ صفحه را پذیرفتی — گامِ ۱: «گام ۱: ۱۵ × ۲ = ۳۰ تیکه»/.test(y.join(' ')), 'C32-12 look-alike (C s23 p18): accepting the current proposal «۳۰» still rewrites step 1 :: ' + JSON.stringify(y)); }, 'C_s23_p18');
  await rp('C_s23', 168, async (R) => { const y = await SYS2(R);
    chk(!/پذیرفتی — گامِ ۲: «[^»]*۳٫۷۵/.test(y.join(' ')) && /بر «۸» بنا بود که بعداً «۱۰/.test(y.join(' ')), 'C32-12 (C s23 p20): a proposal built on «۸» is not accepted after «۸ ⇒ ۱۰»; the page names the base :: ' + JSON.stringify(y)); });

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('FAIL ' + errors.length + '\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('OK test_tour1_r32_corr (' + ran.length + ' runs)');
})();
