// تورِ پولیا، دستهٔ ۱، دورِ ۳۴ — اصلاح‌گرِ «disp34» (خانوادهٔ نمایش؛ بازبینیِ مستقلِ ۲۰۲۶-۱۲-۲۳ §4.A.2–3).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۳ از fixtureهای یخ‌زدهٔ tests/fixtures/r33_tour (همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز، و یک شبیه که باید کار کند.
//  راهِ قرنطینه‌شده دوسویه: پرچم روشن ⇒ رفتارِ پیشین برمی‌گردد (وارسیِ نام‌برده شکست می‌خورد). هیچ انتظاری به تاریخِ تقویم بسته نیست.
//  بخشِ ۰ (بی مرورگر): کیتِ s21 — حرکتِ کلیدیِ نوشته‌شده در کیت قانونی است، مات در یک نیست، و تنها کلیدِ مات در دو است (C33-1).
//  ONLY=A_s01,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه). NO_KIT=1 بخشِ ۰ را کنار می‌گذارد.
const path = require('path'), fs = require('fs');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const errors = [], ran = [];
const chk = (c, m) => { if (!c) errors.push(m); };
const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;

/* ---------- ۰. کیتِ s21 (C33-1): شطرنجِ کمینه (شاه، وزیر، رخ؛ بی پیاده/قلعه) ---------- */
function kit21() {
  const dir = path.join(__dirname, '..', '..', '..', 'docs', 'tours', 'polya-batch1', 'kit', 'latest', 'C', 's21', 'ctl');
  const say = (f) => { const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); return String(d.say || d.eval || ''); };
  const F = 'abcdefgh', sq = (s) => [F.indexOf(s[0]), +s[1] - 1], nm = (p) => F[p[0]] + (p[1] + 1), key = (p) => p[0] + ',' + p[1];
  const KD = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], RD = KD.slice(0, 4);
  const ray = (p, dirs, occ, slide) => { const o = []; dirs.forEach(([dx, dy]) => { let x = p[0], y = p[1]; for (;;) { x += dx; y += dy; if (x < 0 || x > 7 || y < 0 || y > 7) break; o.push([x, y]); if (occ.has(x + ',' + y) || !slide) break; } }); return o; };
  const tg = (t, p, occ) => t === 'K' ? ray(p, KD, occ, false) : t === 'Q' ? ray(p, KD, occ, true) : ray(p, RD, occ, true);
  const att = (P, side) => { const occ = new Set(Object.keys(P)), a = new Set(); Object.keys(P).forEach(k => { const [t, c] = P[k]; if (c === side) tg(t, k.split(',').map(Number), occ).forEach(q => a.add(key(q))); }); return a; };
  const kingOf = (P, side) => Object.keys(P).filter(k => P[k][0] === 'K' && P[k][1] === side)[0];
  const moves = (P, side) => { const occ = new Set(Object.keys(P)), o = [], opp = side === 'w' ? 'b' : 'w';
    Object.keys(P).forEach(k => { const [t, c] = P[k]; if (c !== side) return; tg(t, k.split(',').map(Number), occ).forEach(q => { const kq = key(q); if (P[kq] && (P[kq][1] === side || P[kq][0] === 'K')) return;
      const N = Object.assign({}, P); delete N[k]; N[kq] = [t, c]; if (att(N, opp).has(kingOf(N, side))) return; o.push({ m: t + nm(k.split(',').map(Number)) + nm(q), N }); }); }); return o; };
  const inCheck = (P, side) => att(P, side === 'w' ? 'b' : 'w').has(kingOf(P, side));
  const mate = (P, side) => inCheck(P, side) && !moves(P, side).length;
  const c3 = say('c3.json'), c16 = say('c16.json'), c6 = say('c6.json');
  const pos = { wK: (/شاه سفید ([a-h][1-8])/.exec(c3) || [])[1], wQ: (/وزیر سفید ([a-h][1-8])/.exec(c3) || [])[1], wR: (/رخ سفید ([a-h][1-8])/.exec(c3) || [])[1], bK: (/شاه سیاه ([a-h][1-8])/.exec(c3) || [])[1] };
  chk(pos.wK && pos.wQ && pos.wR && pos.bK, 'C33-1 kit: c3 names the four pieces :: ' + JSON.stringify(pos)); if (!(pos.wK && pos.wQ && pos.wR && pos.bK)) return;
  chk(c6.indexOf('شاه سفید در ' + pos.wK) >= 0, 'C33-1 kit: the form datum (c6) has the same white king square as her words (c3) :: ' + pos.wK);
  /* every FEN printed anywhere in the kit must be the same position as her words (c3) — the old c1 FEN slipped past a words-only check */
  fs.readdirSync(dir).filter(f => /\.json$/.test(f)).forEach(f => { const txt = fs.readFileSync(path.join(dir, f), 'utf8'); const re = /([1-8KQRkqr]+(?:\/[1-8KQRkqr]+){7}) [wb]/g; let m;
    while ((m = re.exec(txt))) { const pcs = {}; m[1].split('/').forEach((row, ri) => { let c = 0; for (const ch of row) { if (/[1-8]/.test(ch)) c += +ch; else { pcs[ch] = F[c] + (8 - ri); c++; } } });
      chk(pcs.K === pos.wK && pcs.Q === pos.wQ && pcs.R === pos.wR && pcs.k === pos.bK, 'C33-1 kit: FEN in ' + f + ' is the same position as her words (c3) :: ' + m[1] + ' vs ' + JSON.stringify(pos)); } });
  const P = {}; P[key(sq(pos.wK))] = ['K', 'w']; P[key(sq(pos.wQ))] = ['Q', 'w']; P[key(sq(pos.wR))] = ['R', 'w']; P[key(sq(pos.bK))] = ['K', 'b'];
  const kq = (/حرکتِ اول: وزیر ([a-h][1-8])/.exec(c16) || [])[1], m2 = (/حرکتِ دوم: رخ ([a-h][1-8])/.exec(c16) || [])[1];
  chk(kq === 'd7', 'C33-1 kit: the key move written in the kit is 1.Qd7 (round-33 ruling) :: ' + kq);
  const W = moves(P, 'w'), k1 = W.filter(x => x.m === 'Q' + pos.wQ + kq)[0];
  chk(!!k1, 'C33-1 kit: the kit\'s key move is legal from the kit position :: Q' + pos.wQ + '-' + kq);
  chk(!W.some(x => mate(x.N, 'b')), 'C33-1 kit: no mate in one in the kit position (else the two-move puzzle is broken) :: ' + W.filter(x => mate(x.N, 'b')).map(x => x.m).join(','));
  const keys = W.filter(x => { const B = moves(x.N, 'b'); return B.length && B.every(y => moves(y.N, 'w').some(z => mate(z.N, 'b'))); }).map(x => x.m);
  chk(keys.length === 1 && k1 && keys[0] === k1.m, 'C33-1 kit: the kit\'s key is the ONLY mate-in-two key :: ' + keys.join(','));
  if (k1) { chk(!inCheck(k1.N, 'b'), 'C33-1 kit: the key is a quiet move (her story: «کیش نیست») :: check');
    const B = moves(k1.N, 'b'); chk(B.length && B.every(y => moves(y.N, 'w').some(z => z.m === 'R' + pos.wR + m2 && mate(z.N, 'b'))), 'C33-1 kit: after every black reply the kit\'s second move Ra8 mates :: ' + B.map(y => y.m).join(',')); }
  ran.push('kit21');
}
if (!process.env.NO_KIT && want('kit21')) try { kit21(); } catch (e) { errors.push('kit21 — exception: ' + e.message); }

(async () => {
  const { chromium } = require('./lla_boot.js');
  const { replayRun } = require('./tour1_r31_fullreplay.js');
  const b = await chromium.launch();
  const rp = async (name, upto, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto, q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  const fxOf = (n) => JSON.parse(fs.readFileSync(path.join(process.env.LLA_FX_DIR, n + '.json'), 'utf8'));
  /* جفتِ اصلاحیِ بی‌تغییر: یک سو تهی یا دو سو یکی (پس از یکسان‌سازیِ رقم، فاصله، نیم‌فاصله و نشانه) */
  const NOOP = `(t) => { const P = /«([^«»]*)»(?:\\s*\\((?:اصلاح شد )?⇐ «([^«»]*)»(?:،[^()«»]*)?\\))/g, z = (x) => String(x || '').replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 1776)).replace(/[«»…"'.,،؛:!?؟()\\-—–\\s\\u200c]+/g, ''); const o = []; let m; while ((m = P.exec(String(t || '')))) if (!z(m[1]) || !z(m[2]) || z(m[1]) === z(m[2])) o.push(m[0]); return o; }`;
  const REAL = `(t) => { const P = /«([^«»]*)»(?:\\s*\\((?:اصلاح شد )?⇐ «([^«»]*)»(?:،[^()«»]*)?\\))/g, z = (x) => String(x || '').replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 1776)).replace(/[«»…"'.,،؛:!?؟()\\-—–\\s\\u200c]+/g, ''); let m, n = 0; while ((m = P.exec(String(t || '')))) if (z(m[1]) && z(m[2]) && z(m[1]) !== z(m[2])) n++; return n; }`;
  /* 📜 ِ هر مسئلهٔ زنده: Markdown و نمای صفحه (DOM) — سطرهای تاریخچهٔ بی‌تغییر و سطرهای اصلاحِ واقعی */
  const DOS = (R) => R.page.evaluate(async ([NOOP, REAL]) => { const noop = eval(NOOP), real = eval(REAL), o = { bad: [], real: 0, dom: [], n: 0 };
    for (const r of APP.liveAll()) { o.n++; const md = APP.dossierMd(r.p.id); md.split('\n').forEach(l => { noop(l).forEach(x => o.bad.push(r.p.title.slice(0, 24) + ' :: ' + l.slice(0, 160))); o.real += real(l); });
      try { APP.go('dossier', r.p.id); await new Promise(z => setTimeout(z, 250)); const t = (document.querySelector('#main') || {}).innerText || ''; t.split('\n').forEach(l => noop(l).forEach(x => o.dom.push(r.p.title.slice(0, 24) + ' :: ' + l.slice(0, 160)))); } catch (e) { o.dom.push('ERR ' + e.message); } }
    return o; }, [NOOP, REAL]);
  const SYS = (R, k) => R.page.evaluate((k) => (APP.ASSIST.cur().msgs || []).filter(m => m.role === 'sys').slice(-(k || 3)).map(m => String(m.text || '')), k);

  // ===== B33·D6 (B nB1 post, B s19 post) / B32·D19 (B oB1 post) — 📜 ِ 🎯 «باز» (اصلاح شد ⇐ «») =====
  for (const [name, id] of [['B_nB1', 'B33·D6 nB1'], ['B_s19', 'B33·D6 s19'], ['B_oB1', 'B32·D19 oB1']]) {
    await rp(name, 0, async (R) => { const o = await DOS(R);
      chk(o.n > 0 && !o.bad.length && !o.dom.length, id + ': no 📜 history row whose old side is empty or equal to the new side (Markdown + page) :: ' + JSON.stringify(o.bad.concat(o.dom).slice(0, 4)));
      if (name === 'B_nB1') chk(o.real > 0, id + ' look-alike: a real correction row of the same dossier («گامِ ۲ …» ⇐ «۳۰ ÷ ۱٫۵ …») is still shown :: real=' + o.real);
    }, name + '_noop');
  }
  /* دوسویه: Q31.DS34_NOOP ⇒ ردیفِ «باز» (اصلاح شد ⇐ «») برمی‌گردد */
  await rp('B_nB1', 0, async (R) => { const o = await DOS(R); chk(o.bad.length > 0, 'DS34_NOOP on: the old no-op 📜 row comes back (nB1) :: ' + o.bad.length); }, 'B_nB1_DS34_NOOP', ['DS34_NOOP']);
  // ===== B28·D15 (B s18 post) — ردیفِ حکمِ «وارسی شد — با پیام‌های خودت» (اصلاح شد ⇐ همان) =====
  await rp('B_s18', 0, async (R) => { const o = await DOS(R);
    chk(o.n > 0 && !o.bad.length && !o.dom.length, 'B28·D15 (s18 post): no verdict history row «وارسی شد …» (اصلاح شد ⇐ «وارسی شد …») :: ' + JSON.stringify(o.bad.concat(o.dom).slice(0, 3))); }, 'B_s18_noop');
  // ===== هماهنگ‌کننده ۲۰۲۶-۱۲-۲۳ (A s01 c373 📜 ِ سشن): برداشتنِ واقعیِ روزِ یک موعد (fixHist: old = روز، new = تهی) پنهان نمی‌شود — سطرِ برچسب‌دار =====
  const SDOS = (R) => R.page.evaluate(async () => { const s = APP.ASSIST.cur(); APP.go('dossier', s.id); await new Promise(z => setTimeout(z, 300)); const t = (document.getElementById('main') || {}).innerText || ''; return t.split('\n').filter(l => /برداشته شد|«—» \(اصلاح شد ⇐/.test(l)); });
  await rp('A_s01', 374, async (R) => { const L = await SDOS(R);
    chk(L.some(l => /روزِ برنامه برداشته شد \(پیش‌تر: [۰-۹]{1,2} [آ-ی]+ [۰-۹]{4}\)/.test(l)), 'A_s01 c373: a real removal from the record (the deadline\'s day cleared by her ✏️) is shown as a labelled row «روزِ برنامه برداشته شد (پیش‌تر: …)» :: ' + JSON.stringify(L));
    chk(!L.some(l => /«—» \(اصلاح شد ⇐/.test(l)), 'A_s01 c373: never the bare pair «—» (اصلاح شد ⇐ «…») :: ' + JSON.stringify(L)); }, 'A_s01_removal');
  await rp('A_s01', 374, async (R) => { const L = await SDOS(R); chk(L.some(l => /«—» \(اصلاح شد ⇐/.test(l)), 'DS34_NOOP on: the old bare pair returns (A_s01) :: ' + JSON.stringify(L)); }, 'A_s01_removal_DS34_NOOP', ['DS34_NOOP']);
  // ===== D30-9 (D tD3 p22) — «داده: «تا ۹۰» (اصلاح شد ⇐ «تا ۹۰»)» برای «از ۸۰ تا ۹۰ ⇐ از ۹۰ تا ۱۰۰» =====
  await rp('D_tD3', 34, async (R) => { const L = (await SYS(R, 2)).filter(t => /۱۰۰/.test(t) && /اصلاح شد/.test(t)).pop() || '';
    const bad = await R.page.evaluate(([N, t]) => eval(N)(t), [NOOP, L]);
    chk(L && !bad.length, 'D30-9 (tD3 p22): the correction line shows no pair with equal sides :: ' + JSON.stringify(bad) + ' :: ' + L.slice(0, 220));
    const seg = (L.split(' · ').filter(x => /به حرفِ خودت:/.test(x))[0] || ''); chk(/۸۰/.test(seg) && /۱۰۰/.test(seg) && await R.page.evaluate(([N, t]) => eval(N)(t).length === 0, [NOOP, seg]), 'D30-9: her datum segment shows the real change (۸۰ ⇒ ۹۰, ۹۰ ⇒ ۱۰۰), never «تا ۹۰» ⇐ «تا ۹۰» :: ' + seg.slice(0, 220));
    chk(/«۱۰۰» \(اصلاح شد ⇐ «۹۰»\)/.test(L), 'D30-9 look-alike: the other real pairs of the same line stay («۱۰۰» ⇐ «۹۰») :: ' + L.slice(0, 220)); });
  await rp('D_tD3', 34, async (R) => { const L = (await SYS(R, 2)).filter(t => /۱۰۰/.test(t) && /اصلاح شد/.test(t)).pop() || '';
    chk(/«تا ۹۰» \(اصلاح شد ⇐ «تا ۹۰»\)/.test(L), 'DS34_NOOP on: the old equal-sides pair comes back (tD3) :: ' + L.slice(0, 160)); }, 'D_tD3_DS34_NOOP', ['DS34_NOOP']);
  // ===== B33·D14 (B nB2 p15) / C32-2b (C aC2 s35) — «ثبت نشد: «pid» ِ مسئله‌ای …» به او =====
  for (const [name, upto, id] of [['B_nB2', 27, 'B33·D14 nB2 p15'], ['C_aC2', 35, 'C32-2b aC2 s35']]) {
    await rp(name, upto, async (R) => { const S = await SYS(R, 3);
      chk(!S.some(t => /«pid»|«[a-z_]{2,20}»/.test(t)), id + ': no technical field name shown to her :: ' + JSON.stringify(S.slice(-1)));
      chk(S.some(t => /ثبت نشد — گزارشِ مربی نگفت مالِ کدام مسئله است/.test(t)), id + ': she is told plainly that it was not recorded and why :: ' + JSON.stringify(S.slice(-1)));
      /* شبیه: حرفِ خودِ او با واژهٔ لاتین در گیومه دست نمی‌خورد؛ جملهٔ بی گیومهٔ لاتین هم */
      const lk = await R.page.evaluate(() => [APP.ASSIST.ds34('ثبت شد: «Excel» را باز کردی'), APP.ASSIST.ds34('ثبت نشد: این برنامه قبلاً بسته شده بود')]);
      chk(lk[0] === 'ثبت شد: «Excel» را باز کردی' && lk[1] === 'ثبت نشد: این برنامه قبلاً بسته شده بود', id + ' look-alike: other lines untouched :: ' + JSON.stringify(lk)); }, name + '_tech');
  }
  await rp('B_nB2', 27, async (R) => { const S = await SYS(R, 3); chk(S.some(t => /ثبت نشد: «pid»/.test(t)), 'DS34_TECH on: the old technical line comes back (nB2) :: ' + JSON.stringify(S.slice(-1))); }, 'B_nB2_DS34_TECH', ['DS34_TECH']);
  // ===== C28-22 (C pC3 s30) — کارتِ گام «… — 2026-10-18 · پیش‌بینی‌ات …» =====
  const CARD = (R) => R.page.evaluate(() => { const c = [...document.querySelectorAll('#main .lp-out p.small')].map(e => e.innerText).filter(t => /پیش‌بینی‌ات:/.test(t)); return c; });
  await rp('C_pC3', 30, async (R) => { const c = await CARD(R);
    chk(c.length && !c.some(t => /\d{4}-\d{2}-\d{2}/.test(t)), 'C28-22 (pC3 s30): the step card shows no raw ISO date :: ' + JSON.stringify(c));
    chk(c.length && c.some(t => /— [۰-۹]{1,2} [آ-ی]+ [۰-۹]{4}/.test(t)), 'C28-22: the step\'s day is in the page\'s Persian form :: ' + JSON.stringify(c)); });
  await rp('C_pC3', 30, async (R) => { const c = await CARD(R); chk(c.some(t => /\d{4}-\d{2}-\d{2}/.test(t)), 'DS34_TECH on: the raw ISO date comes back on the card :: ' + JSON.stringify(c)); }, 'C_pC3_DS34_TECH', ['DS34_TECH']);
  // ===== B32·D1 (B s15 c2; B bp2 p12) — سطرِ صفحه با «تو» در گفت‌وگوی «شما» (مدل register=شما داد) =====
  await rp('B_s15', 2, async (R) => { const S = await SYS(R, 2), g = await R.page.evaluate(() => { const s = APP.ASSIST.cur(); return [(s.coach || {}).reg || '', APP.ASSIST.convRegister(s, '', [])]; });
    chk(g[0] === 'shoma' && g[1] === 'shoma', 'B32·D1 (s15 p1): the model\'s register «شما» is the conversation register (no word check vetoes it) :: ' + JSON.stringify(g));
    chk(S.some(t => /تاریخِ تولد/.test(t)) && !S.some(t => /تولدت(?![آ-ی‌])/.test(t)), 'B32·D1 (s15 c2): the birthday line is in «شما» :: ' + JSON.stringify(S)); });
  await rp('B_s15', 2, async (R) => { const S = await SYS(R, 2); chk(S.some(t => /تولدت(?![آ-ی‌])/.test(t)), 'DS34_REG on: the old «تو» line comes back (s15) :: ' + JSON.stringify(S)); }, 'B_s15_DS34_REG', ['DS34_REG']);
  await rp('B_bp2', 31, async (R) => { const S = await SYS(R, 1);
    chk(S.some(t => /کم‌هوشی نیست/.test(t)) && !S.some(t => /توانِ تو(?![آ-ی‌])/.test(t)), 'B32·D1 (bp2 p12): «نه توانِ تو» is not shown in a «شما» chat :: ' + JSON.stringify(S)); });
  // ===== A31-3 (A s01 p65) / C31-15 (C pwC1 p17) — نگهبانِ ضمیرِ پاسخ =====
  for (const [name, upto, ri, id] of [['A_s01', 354, 63, 'A31-3 s01 p65'], ['C_pwC1', 46, 15, 'C31-15 pwC1 p17']]) {
    if (!want(name) && !want(name + '_reg') && !want(name + '_DS34_REG')) continue;
    const rep = JSON.parse(fxOf(name).replies[ri]);
    const RC = (R) => R.page.evaluate((rep) => { const s = APP.ASSIST.cur(); APP.ASSIST._turnSession = s; return APP.ASSIST.replyCheck({ reply: rep.reply, actions: rep.actions || [] }, { task: 'lla_coach' }); }, rep);
    await rp(name, upto, async (R) => { const w = await RC(R);
      chk(!/ضمیر|«تو» بنویس|«شما» بنویس/.test(w), id + ': the page does not ask the coach to rewrite its reply for the pronoun (the model reports register) :: ' + w.slice(0, 200)); }, name + '_reg');
    await rp(name, upto, async (R) => { const w = await RC(R); chk(/ضمیر|«تو» بنویس|«شما» بنویس/.test(w), 'DS34_REG on: the old pronoun rewrite request comes back (' + name + ') :: ' + w.slice(0, 160)); }, name + '_DS34_REG', ['DS34_REG']);
  }
  await b.close();
  console.log('ran:', ran.join(', '));
  if (errors.length) { console.log('FAIL ' + errors.length); errors.forEach(e => console.log(' - ' + e)); process.exit(1); }
  console.log('PASS test_tour1_r34_disp (' + ran.length + ' blocks) — NO ERRORS');
})();
