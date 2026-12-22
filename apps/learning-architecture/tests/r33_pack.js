// تورِ پولیا، دستهٔ ۱، دورِ ۳۲ — همان r31_pack.js برای T/round33{A,B,C,D} ⇒ tests/fixtures/r33_tour/ (فقط با LLA_PACK_ONLY؛ بی INDEX ِ مشترک — هر fixer اجراهای خودش را می‌بندد).
//  ورودی (فقط خواندن): T/round33{A,B,C,D}/<sid>/ — ctl/cN.json (گام‌های دونده؛ D: out/sN.json «plan» + fixtureِ همان زمان)، ai/pN.json + rN.txt
//  (پرامپت و جوابِ مدل)، clock0 / base.txt / inject.js، sheets/ (یادداشتِ روتینِ بیرون از گام‌ها)، out/sN.json (خروجیِ صفحه در همان اجرا = مرجع).
//  خروجی برای هر اجرا:
//   <G>_<sid>.json        — همان قالبی که tour1_r28_replay.js می‌خواند (from, t0, base, inject, steps, replies, keys) + flavour (سازِ گروه)،
//                            st (زمانِ آغازِ هر گام، میلی‌ثانیه از آغازِ اجرا)، rt (زمانِ هر جواب)، terr (نسخهٔ خراشِ قلمرو، از نو ساخته از ابزارِ خودِ دونده).
//   <G>_<sid>.ref.json.gz — خروجیِ صفحه در همان اجرا، گام به گام (مرجعِ بازتولید؛ tour1_r31_fullreplay.js --ref).
//  فقط آنچه بازپخش می‌خواند؛ نه عکس، نه ایمیل، نه پروفایلِ مرورگر. هر نشانیِ ایمیل (اگر بود) پیش از نوشتن شمرده و رد می‌شود (pack خطا می‌دهد).
//  اجرا: node r31_pack.js [T]   (پیش‌فرض T = $LLA_T یا scratchpad/tour1_polya)
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const T = process.argv[2] || process.env.LLA_T || '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya';
const OUT = process.env.LLA_PACK_OUT || path.join(__dirname, 'fixtures', 'r33_tour');
const FXROOT = path.join(__dirname, 'fixtures');
fs.mkdirSync(OUT, { recursive: true });
const PID = /pb_l_[a-z0-9]{6,}/g;
/* همان کلیدِ tour1_r26/r28_replay و run31 ِ گروه D (یک تعریف) */
/* دورِ ۳۱: شناسه‌های زمان‌دارِ رکوردهای دیگر (pq_…، fc_…، achat_…) هم در کلید یکی می‌شوند — پرامپتِ «[سامانه: … باز شد]» شناسهٔ همین اجرا را دارد */
const nb = (t) => String(t).trim().replace(PID, 'PID').replace(/\b[a-z]{1,6}_m[a-z0-9]{9,}\b/g, 'RID').replace(/[\u{10000}-\u{10FFFF}]/gu, '');
const keyOf = (u) => { u = String(u || ''); return (u.indexOf('# نوبتِ تازه') >= 0 ? nb(u.split('# نوبتِ تازه').pop()).slice(0, 240) : 'RAW:' + nb(u).slice(0, 120)); };
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const num = (f) => +(path.basename(f).match(/\d+/) || [0])[0];
const ls = (d, re) => fs.existsSync(d) ? fs.readdirSync(d).filter(f => re.test(f)).sort((a, b) => num(a) - num(b)) : [];
const mt = (f) => fs.existsSync(f) ? fs.statSync(f).mtimeMs : null;
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/* نسخه‌های خراشِ قلمرو (صفحه با حوزه‌های افزوده) — از نو، از ابزارِ خودِ دونده‌ها (A tools/mkpage.py، C tools/mkbuild*.py، D tools/mkbuild.py):
   ops = [{sys, grp, at (اندیس پس از افزودن؛ -1 = ته), area}], ledger = {id: rec}. بازپخش آن‌ها را هنگامِ تعریفِ window.SYS_TERR / SYS_TERR_LEDGER می‌افزاید. */
function terrBuilds() {
  const B = {};
  const mkA = (ids) => { const A = {
    pr_market_scan: ['بررسیِ بازار و رقیبان', 'Market and competitor scan', 'شناختنِ رقیبان، قیمت‌ها و سهمِ بازار برای جایگاه‌یابیِ یک ایدهٔ محصول: چه کسی چه می‌فروشد، به چه قیمتی و به کدام مشتری.', ['رقیبانِ اصلی چه کسانی‌اند و چه قیمتی می‌فروشند؟', 'جایگاهِ ایدهٔ من میانِ آن‌ها کجاست؟']],
    pr_prior_art: ['جستجوی پیشینهٔ اختراع', 'Prior-art search', 'یافتنِ این‌که پیش‌تر کسی همین را ساخته یا ثبتِ اختراع کرده است: جستجوی گام‌به‌گام در پایگاه‌های ثبتِ اختراع، محصول‌های موجود و مقاله‌ها با واژه‌های کارکردِ دستگاه، و ثبتِ یافته‌ها با تاریخ.', ['قبلاً کسی همین را ساخته یا ثبتِ اختراع کرده است؟', 'با کدام واژه‌ها و در کدام پایگاه‌ها باید گشت؟']],
    pr_iran_patents: ['بانکِ ثبت‌های اختراعِ ایران', 'Iran patent registry', 'گشتن در ثبت‌های اختراع تا معلوم شود کسی همین را ساخته یا ثبتِ اختراع کرده است — در ثبت‌های اختراعِ ایران.', ['کسی همین را ساخته یا ثبتِ اختراع کرده است؟']],
    pr_world_patents: ['بانکِ ثبت‌های اختراعِ جهانی', 'World patent registry', 'گشتن در ثبت‌های اختراع تا معلوم شود کسی همین را ساخته یا ثبتِ اختراع کرده است — در ثبت‌های اختراعِ جهانی.', ['کسی همین را ساخته یا ثبتِ اختراع کرده است؟']] };
    /* mkpage.py: همه پیش از pr_representation (اندیسِ ۰ ِ گروهِ نخستِ s_problem)، به ترتیبِ argv */
    return { ops: ids.map((i, k) => ({ sys: 's_problem', grp: 'g_problem_structure', at: k, area: { claims: [{ fa: A[i][2], kind: 'empirical', basis_fa: 'افزودهٔ آزمایشیِ تور (رونوشتِ خراشی)', src: ['polya1945'] }], desc_fa: A[i][2], en: A[i][1], fa: A[i][0], gap_fa: '', id: i, key_questions_fa: A[i][3], src: ['polya1945'], tools: ['view:e_prob'] } })), ledger: {} }; };
  B.A_tA1_build = mkA(['pr_prior_art', 'pr_market_scan']);
  B.A_tA1_build3 = mkA(['pr_prior_art', 'pr_market_scan', 'pr_iran_patents', 'pr_world_patents']);
  /* C mkbuild.py / mkbuild3.py: رونوشتِ نخستین حوزهٔ s_decision.groups[0] با claims=[]، gap_fa='' */
  const dist = fs.readFileSync(path.join(__dirname, '..', 'dist', 'learning-architecture.html'), 'utf8');
  const k = 'window.SYS_TERR = ', i = dist.indexOf(k) + k.length; let depth = 0, e = i; for (; e < dist.length; e++) { const ch = dist[e]; if (ch === '"') { e++; while (dist[e] !== '"') { if (dist[e] === '\\') e++; e++; } continue; } if (ch === '{') depth++; else if (ch === '}') { depth--; if (!depth) break; } }
  const TERR = JSON.parse(dist.slice(i, e + 1));
  const sysd = TERR.systems.filter(s => s.id === 's_decision')[0], g0 = sysd.groups[0], a0 = g0.areas[0];
  const cv = Object.assign(JSON.parse(JSON.stringify(a0)), { id: 'dc_customer_validation', fa: 'اعتبارسنجیِ ایده با مشتری: رفتارِ گذشته، نه نظر', en: 'Customer validation of an idea: past behaviour, not opinion', desc_fa: 'چطور پیش از ساختن بفهمیم مشتری واقعاً مسئله دارد و پول می‌دهد: پرسیدن از رفتارِ گذشته به‌جای نظر دربارهٔ ایده؛ پیش‌فروش و تعهدِ کوچک به‌عنوانِ نشانه.', key_questions_fa: ['آخرین باری که این مشکل را داشتی کِی بود و چه کردی؟', 'برای حلش تا حالا چقدر خرج کرده‌ای؟', 'حاضری الان پیش‌پرداختِ کوچکی بدهی؟'], claims: [], gap_fa: '' });
  const ms = Object.assign(JSON.parse(JSON.stringify(cv)), { id: 'dc_market_sizing', fa: 'تخمینِ اندازهٔ بازار از بالا به پایین', en: 'Top-down market sizing', desc_fa: 'تخمینِ شمارِ مشتریانِ بالقوه و درآمدِ کل از آمارِ کلان (جمعیت × سهم × قیمت)، پیش از ساختن.', key_questions_fa: ['کلِ بازار چند نفر است؟', 'چه سهمی واقع‌بینانه است؟', 'درآمدِ سالانه چقدر می‌شود؟'] });
  const tw = Object.assign(JSON.parse(JSON.stringify(cv)), { id: 'dc_customer_validation_b', fa: 'اعتبارسنجیِ ایده با مشتری (کارگاهی): رفتارِ گذشته، نه نظر', en: 'Customer validation workshop' });
  B.C_tC1_build = { ops: [{ sys: 's_decision', grp: g0.id, at: -1, area: cv }, { sys: 's_decision', grp: g0.id, at: 0, area: ms }], ledger: {} };
  B.C_tC1_build3 = { ops: B.C_tC1_build.ops.concat([{ sys: 's_decision', grp: g0.id, at: -1, area: tw }]), ledger: {} };
  /* D tools/mkbuild.py vN keys: به گروهِ نخستِ s_problem افزوده + ردیفِ دفترِ قلمرو. نگاشتِ v ⇒ کلیدها از یادداشت‌های روتینِ tools/mkoD1.py */
  const DA = { change: { id: 'pr_change_detection', fa: 'آشکارسازیِ تغییرِ ماندگار (پله) در دادهٔ نویزیِ حسگر', en: 'Change-point (step) detection in noisy sensor data', desc_fa: 'پنجرهٔ پایداری برای جدا کردنِ پلهٔ ماندگار از جهشِ گذرا، خط‌مبنای متحرک برای لغزش، و آستانه با سنجشِ هشدارِ نادرست', key_questions_fa: ['این پله ماندگار است یا جهشِ گذرا؟'] },
    smooth: { id: 'pr_noise_smoothing', fa: 'هموارسازیِ نویزِ اندازه‌گیری', en: 'Measurement noise smoothing', desc_fa: 'میانگینِ متحرک روی یک پنجره تا هر عدد آرام شود', key_questions_fa: ['پنجره چند نمونه باشد تا نویز کم شود؟'] },
    frame: { id: 'pr_idea_place', fa: 'جایگاهِ ایده و برگه‌های کمبودِ سامانه', en: 'Idea placement and system-gap sheets', desc_fa: 'نمای «💡 جایگاهِ ایده» و برگهٔ فوریِ دستیار برای کمبودِ سامانه در نظارت و سرکشی؛ نقشهٔ مسیرِ مسئله و گامِ منتظر', key_questions_fa: ['این ایده کجای نقشهٔ سامانه می‌نشیند؟'] },
    step2: { id: 'pr_step_detection', fa: 'تشخیصِ پلهٔ ماندگار در دادهٔ نویزیِ حسگر', en: 'Persistent step detection in noisy sensor data', desc_fa: 'پنجرهٔ پایداری برای جدا کردنِ پلهٔ ماندگار از جهشِ گذرا، خط‌مبنای متحرک برای لغزش، و آستانه با سنجشِ هشدارِ نادرست', key_questions_fa: ['این پله ماندگار است یا جهشِ گذرا؟'] } };
  const sp = TERR.systems.filter(s => s.id === 's_problem')[0], tpl = sp.groups[0].areas[0];
  const mkD = (keys) => ({ ops: keys.map(k => ({ sys: 's_problem', grp: sp.groups[0].id, at: -1, area: Object.assign({}, DA[k], { src: tpl.src.slice(0, 1), tools: ['move:mv_measure'], gap_fa: '', claims: tpl.claims.slice(0, 1) }) })),
    ledger: Object.fromEntries(keys.map(k => [DA[k].id, { history: [{ at: '2026-10-18', by: 'ساختِ آزمایشیِ تور (نسخهٔ خراش)', stage: 3, what: 'ساخته شد' }], stage: 3, system: 's_problem' }])) });
  B.D_v2 = mkD(['change']); B.D_v3 = mkD(['change', 'smooth']); B.D_v4 = mkD(['smooth']); B.D_v5 = mkD(['frame']); B.D_v6 = mkD(['change', 'step2']);
  return B;
}
const TB = terrBuilds();
/* SYS_TERR ِ یک صفحه */
function terrOfHtml(file) { const t = fs.readFileSync(file, 'utf8'), k = 'window.SYS_TERR = ', i = t.indexOf(k) + k.length; let depth = 0, e = i;
  for (; e < t.length; e++) { const ch = t[e]; if (ch === '"') { e++; while (t[e] !== '"') { if (t[e] === '\\') e++; e++; } continue; } if (ch === '{') depth++; else if (ch === '}') { depth--; if (!depth) break; } }
  return JSON.parse(t.slice(i, e + 1)); }
const DISTTERR = terrOfHtml(path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
/* نسخهٔ خراشِ موجود (B: <sid>/page_*.html) ⇒ همان ops: حوزه‌هایی که در dist نیستند، با جایشان در گروه */
function terrFromPage(file) { const T2 = terrOfHtml(file), ops = [];
  T2.systems.forEach(S2 => { const S1 = DISTTERR.systems.filter(x => x.id === S2.id)[0]; (S2.groups || []).forEach(G2 => { const G1 = S1 && (S1.groups || []).filter(g => g.id === G2.id)[0];
    const have = new Set(((G1 && G1.areas) || []).map(a => a.id)); (G2.areas || []).forEach((a, ix) => { if (!have.has(a.id)) ops.push({ sys: S2.id, grp: G2.id, at: ix, area: a }); }); }); });
  return { ops, ledger: {} }; }
const terrOfUrl = (u) => { u = String(u || ''); let m;
  if ((m = /round33A\/(tA1_build3?)\//.exec(u))) return 'A_' + m[1];
  if ((m = /round33C\/(tC1_build3?)\//.exec(u))) return 'C_' + m[1];
  if ((m = /round33D\/build\/lla_(v\d)\.html/.exec(u))) return 'D_' + m[1];
  return null; };

/* مرجعِ هر گام: خروجیِ صفحه در اجرای دونده (A/B/C: سازِ harness7/h27c؛ D: run31) */
const refABC = (o) => { const s = o.state || {}; return { e: o.eval === undefined ? undefined : (typeof o.eval === 'string' ? o.eval : JSON.stringify(o.eval)), err: o.error, se: o.stateError,
  v: s.view, a: s.arg, s: s.sub, m: s.msgs, t: s.tour, rem: s.rem, o: s.overlay, k: s.marks, x: s.main, pe: (o.log || []).length ? o.log : undefined, shotjs: o.shotjs === undefined ? undefined : String(o.shotjs) }; };
const refD = (o) => { const s = o.state || {}; return { e: o.r, err: o.err || undefined, n: o.newMsgs, v: s.view, a: s.arg, x: s.main, pe: (o.errors || []).length ? o.errors : undefined }; };

function startOf(R, outs) { /* آغازِ اجرا = نخستین عکسِ «pre» (پس از boot) یا ۵ ثانیه پیش از نخستین گام */
  const pre = ['view_pre_mind.png', 'view_pre_maps.png', 'view_pre_today.png'].map(f => mt(path.join(R, 'out', f))).filter(x => x);
  const s1 = outs.length ? mt(outs[0]) : Date.now(); return pre.length ? Math.min(...pre) - 1500 : s1 - 5000; }

function replies(R, D) { const ps = ls(path.join(R, 'ai'), /^p\d+\.json$/), keys = [], reps = [], rt = [], task = [], users = [];
  ps.forEach(f => { const i = num(f), p = J(path.join(R, 'ai', f)), rf = path.join(R, 'ai', 'r' + i + '.txt');
    keys.push(keyOf(p.user)); task.push(p.task || ''); users.push(String(p.user || ''));
    reps.push(fs.existsSync(rf) ? fs.readFileSync(rf, 'utf8') : '{"reply":"(stopped)","status":"related","actions":[]}');
    rt.push(mt(rf) || mt(path.join(R, 'ai', f))); });
  return { keys, reps, rt, task, users }; }

function packABC(G, sid) {
  const R = path.join(T, 'round33' + G, sid), cs = ls(path.join(R, 'ctl'), /^c\d+\.json$/), outs = ls(path.join(R, 'out'), /^s\d+\.json$/).map(f => path.join(R, 'out', f));
  const S = startOf(R, outs), steps = [], st = [], ref = [], ot = [];   /* ot: زمانِ نوشتنِ out/sN.json (پس از برداشتِ وضعِ همان گام) */
  const notesInCtl = cs.map(f => fs.readFileSync(path.join(R, 'ctl', f), 'utf8')).join('\n');
  /* B: seq.json ِ tools/run.py — هر آیتمِ hook پیش از ctl ِ همان شماره اجرا شد (note.py، page.txt) و اگر restart داشت ساز کشته و دوباره راه افتاد */
  const seqF = path.join(R, 'seq.json'), SEQ = (G === 'B' && fs.existsSync(seqF)) ? J(seqF) : null, hookAt = {};
  if (SEQ) SEQ.forEach((it, i) => { if (!it.hook) return; const h = String(it.hook), o = { restart: !!it.restart, notes: [], terr: null };
    const pg = /echo (\S+\.html) > /.exec(h); if (pg) { const nm = 'B_' + sid + '_' + path.basename(pg[1], '.html'); if (!TB[nm]) TB[nm] = terrFromPage(pg[1]); o.terr = nm; }
    const re = /note\.py (\S+) (\d+) ([-\d.]+) '((?:[^']|'\\'')*)'/g; let m; const done = mt(path.join(R, 'hook_' + i + '.done'));
    while ((m = re.exec(h))) o.notes.push({ sh: 'sh' + m[2], d: +m[3], text: m[4].replace(/'\\''/g, "'"), at: done ? new Date(done + (+m[3]) * 864e5).toISOString().replace(/\.\d+Z$/, '.000Z') : null });
    hookAt[i + 1] = o; });
  /* یادداشت‌های روتینِ بیرون از گام‌ها (A tools/note.py روی sheets/<id>.json) ⇒ گامِ درج‌شده (ins) پیش از نخستین گامی که پس از آن اجرا شد */
  const ext = []; ls(path.join(R, 'sheets'), /^sh\d+\.json$/).forEach(f => { const sh = J(path.join(R, 'sheets', f)); const rn = sh.notes.filter(n => n.by !== 'owner');
    rn.forEach((n, j) => { const probe = JSON.stringify(n.text).slice(1, 40); if (notesInCtl.indexOf(probe) >= 0 || SEQ) return;
      ext.push({ at: Date.parse(n.at), id: sh.id, note: n, status: j === rn.length - 1 && sh.status !== 'open' ? sh.status : 'answered' }); }); });
  ext.sort((a, b) => a.at - b.at);
  const outT = (k) => mt(path.join(R, 'out', 's' + k + '.json'));
  let terrNext = null;
  cs.forEach((f, idx) => { const k = num(f); let cmd; const raw = fs.readFileSync(path.join(R, 'ctl', f), 'utf8');
    try { cmd = JSON.parse(raw); } catch (e) { cmd = { bad: 'bad ctl json: ' + e.message }; }
    /* آغازِ گام: زمانِ نوشتنِ ctl ِ آن اگر میانِ پایانِ گامِ پیش و پایانِ همین گام است (دونده آن را همان‌جا نوشت)، وگرنه پایانِ گامِ پیش
       (ctlها گاهی پس از اجرا دوباره نوشته شده‌اند — C tC1: همه ۱۵:۲۷، اجرا ۱۵:۱۶) */
    const cm = mt(path.join(R, 'ctl', f)), o0 = outT(k - 1) || S, o1 = outT(k);
    const tStart = (cm && cm >= o0 && (!o1 || cm <= o1)) ? cm : o0;
    while (ext.length && ext[0].at <= tStart) { const x = ext.shift();
      /* B: tools/note.py + بازشروعِ ساز (pids.txt ِ گروه B چند آغاز برای همین اجراها دارد؛ نمای «start» پس از یادداشت = سندِ تازه) ⇒ restart */
      steps.push({ ins: 'routine note (tools/note.py, out of the ctl sequence; ' + x.note.at + ')', eval: '(()=>{const S=window.__sheets||{};const s=S[' + JSON.stringify(x.id) + '];if(!s)return "NO SHEET";s.notes.push(' + JSON.stringify(x.note) + ');s.status=' + JSON.stringify(x.status) + ';window.__save28&&window.__save28();return "routine note on #"+s.number})()' });
      st.push(Math.max(0, x.at - S)); ot.push(null); ref.push(null); }
    if (cmd.files) cmd.files = cmd.files.map(x => ({ name: x.name || path.basename(x.path), type: x.type || 'application/octet-stream', b64: fs.readFileSync(x.path).toString('base64') }));
    if (typeof cmd.reload === 'string' && cmd.reload) { const tn = terrOfUrl(cmd.reload); if (!tn) throw new Error(sid + ' c' + k + ': unknown reload url ' + cmd.reload); cmd.reload = true; cmd.terr = tn; }
    if (hookAt[k]) { const h = hookAt[k];
      h.notes.forEach(x => { const note = { id: 'r', by: 'routine', at: x.at, text: x.text };
        steps.push({ ins: 'routine note (seq.json hook before c' + k + ', tools/note.py)', eval: '(()=>{const S=window.__sheets||{};const s=S[' + JSON.stringify(x.sh) + '];if(!s)return "NO SHEET";const n=' + JSON.stringify(note) + ';n.id="r"+s.notes.length;s.notes.push(n);s.status="answered";window.__save28&&window.__save28();return "routine note on #"+s.number})()' });
        st.push(Math.max(0, tStart - S - 2)); ot.push(null); ref.push(null); });
      if (h.restart) { steps.push({ ins: 'harness killed and restarted (seq.json hook before c' + k + (h.terr ? ', PAGE = scratch build' : '') + ')', restart: true, terr: h.terr || undefined }); st.push(Math.max(0, tStart - S - 1)); ot.push(null); ref.push(null); } }
    if (terrNext && cmd.exit) { /* C: __setPage می‌نویسد page.path؛ سازِ h27c آن را در آغازِ بعدی (پس از همین exit) می‌خواند */ cmd.terr = terrNext; terrNext = null; }
    const sp = /__setPage\('([^']+)'\)/.exec(cmd.eval || cmd.eval0 || ''); if (sp) terrNext = terrOfUrl(sp[1]);
    steps.push(cmd); st.push(Math.max(0, tStart - S)); ot.push(o1 ? Math.max(0, o1 - S) : null);
    const of = path.join(R, 'out', 's' + k + '.json'); ref.push(fs.existsSync(of) ? refABC(J(of)) : null); });
  const rp = replies(R, false);
  let t0, base = 0, inject = '';
  let t0restart;
  if (G === 'A') { /* clock0 ِ کنونی برای بازشروع پس از exit نوشته شده بود (tools/start.sh پیش‌فرض: 2026-10-16T09:00:00)؛ اگر گامِ ساعتی پیش از نخستین exit روزی پیش از آن دارد، آغاز همان پیش‌فرض بود */
    const c0 = fs.existsSync(path.join(R, 'clock0')) ? fs.readFileSync(path.join(R, 'clock0'), 'utf8').trim() : '2026-10-16T09:00:00';
    let early = false, seenExit = false; steps.forEach(x => { if (x.exit) seenExit = true; if (!seenExit && x.clock && x.clock < c0.slice(0, 10)) early = true; });
    t0 = early ? '2026-10-16T09:00:00' : c0; t0restart = c0; }
  else t0 = new Date(S).toISOString();
  if (fs.existsSync(path.join(R, 'inject.js'))) inject = fs.readFileSync(path.join(R, 'inject.js'), 'utf8');
  if (G === 'B' && fs.existsSync(path.join(R, 'base.txt'))) base = +fs.readFileSync(path.join(R, 'base.txt'), 'utf8');
  return { fx: { from: 'round33' + G + '/' + sid + ' (ctl ' + cs.length + ', ai ' + rp.reps.length + ')', flavour: G, t0, t0restart, t0real: new Date(S).toISOString(), base, inject, steps, replies: rp.reps, keys: rp.keys, st, ot, rt: rp.rt.map(x => Math.max(0, x - S)), terr: pickTerr(steps) }, ref, prompts: rp.users };
}
function pickTerr(steps, extra) { const o = {}; steps.forEach(s => { if (s.terr) o[s.terr] = TB[s.terr]; }); if (extra) o[extra] = TB[extra]; return Object.keys(o).length ? o : undefined; }

function packD(sid) {
  const R = path.join(T, 'round33D', sid), spec = J(path.join(T, 'round33D', 'specs', sid + '.json'));
  const outs = ls(path.join(R, 'out'), /^s\d+\.json$/).map(f => path.join(R, 'out', f));
  const fxp = spec.fx ? path.join(FXROOT, spec.fx.split('/tests/fixtures/')[1]) : null, fx = fxp ? J(fxp) : { steps: [] };
  const S = startOf(R, outs), steps = [], st = [], ref = [];
  outs.forEach((of, idx) => { const o = J(of), pl = o.plan || {}; let cmd = pl.fx != null ? fx.steps[pl.fx] : pl.step;
    if (!cmd) throw new Error(sid + ' ' + of + ': no step for plan ' + JSON.stringify(pl));
    /* run31 ِ نسخه‌های پیشین بارگذاریِ پایانی را هم انجام می‌داد: خروجیِ همان گام نمای تازهٔ «start» است ⇒ انجام شد */
    if (cmd.reload && idx === outs.length - 1 && o.state && o.state.view === 'start') { cmd = Object.assign({}, cmd, { reloadFinal: true }); }
    steps.push(cmd); st.push(Math.max(0, (idx ? mt(outs[idx - 1]) : S) - S)); ref.push(refD(o)); });
  const fin = path.join(R, 'out', 'final.json');
  const rp = replies(R, true), tn = spec.html ? terrOfUrl(spec.html) : null;
  const rl = path.join(R, 'run.log'), snapRestore = fs.existsSync(rl) && /snap restored view/.test(fs.readFileSync(rl, 'utf8'));   /* run31.js پس از run31.js.bak_snap: بازگشت به نما پس از عکسِ نماها */
  return { fx: { snapRestore, from: 'round33D/' + sid + ' (run31 plan of ' + steps.length + ' steps from ' + (spec.fx ? 'tests/fixtures/' + spec.fx.split('/tests/fixtures/')[1] : 'its own spec') + '; ai ' + rp.reps.length + ')', flavour: 'D', t0: spec.t0 || fx.t0,
    t0real: new Date(S).toISOString(), base: spec.base != null ? spec.base : (fx.base || 0), inject: spec.inject !== undefined ? (spec.inject || '') : (fx.inject || ''), terr0: tn || undefined, steps, replies: rp.reps, keys: rp.keys, st, rt: rp.rt.map(x => Math.max(0, x - S)), terr: pickTerr(steps, tn) },
    ref, prompts: rp.users, fin: fs.existsSync(fin) ? J(fin) : null };
}

const RUNS = { A: [], B: [], C: [], D: [] };
['A', 'B', 'C'].forEach(G => { fs.readdirSync(path.join(T, 'round33' + G)).forEach(s => { const R = path.join(T, 'round33' + G, s);
  if (/_run\d|\.|^tools$|^src$/.test(s) || !fs.existsSync(path.join(R, 'ctl')) || !fs.existsSync(path.join(R, 'ai'))) return; RUNS[G].push(s); }); });
fs.readdirSync(path.join(T, 'round33D', 'specs')).forEach(f => { const s = f.replace(/\.json$/, ''); if (/^probe/.test(s)) return; if (fs.existsSync(path.join(T, 'round33D', s, 'out'))) RUNS.D.push(s); });
const only = process.env.LLA_PACK_ONLY ? process.env.LLA_PACK_ONLY.split(',') : null;
if (!only) throw new Error('r33_pack.js: set LLA_PACK_ONLY=<G_sid,...> (one file per scenario, no shared index — FIX32)');
const index = []; let bytes = 0;
for (const G of ['A', 'B', 'C', 'D']) for (const sid of RUNS[G].sort()) {
  const name = G + '_' + sid; if (only && only.indexOf(name) < 0) continue;
  const r = G === 'D' ? packD(sid) : packABC(G, sid);
  /* شناسه‌های مسئله (pb_l_…) یک فضای نام: D ⇒ شناسه‌های ضبط‌شدهٔ fixtureِ دورِ ۳۰ به شناسه‌های همین اجرا (out/harness.json map)؛
     ترتیبِ ساخت: D ⇐ out/final.json (APP.liveAll)، A/B/C ⇐ نخستین پیدایش در خروجیِ صفحه (ref) — بازپخش i-امین را به i-امین مسئلهٔ ساخته‌شده می‌نگارد */
  if (G === 'D') { const hj = path.join(T, 'round33D', sid, 'out', 'harness.json'), M = fs.existsSync(hj) ? (J(hj).map || {}) : {};
    Object.keys(M).forEach(o => { const re = new RegExp(o, 'g'); r.fx.steps = JSON.parse(JSON.stringify(r.fx.steps).replace(re, M[o])); r.fx.replies = r.fx.replies.map(t => t.replace(re, M[o])); }); }
  { const seen = []; const add = (t) => (String(t || '').match(PID) || []).forEach(id => { if (seen.indexOf(id) < 0) seen.push(id); });
    if (r.fin && r.fin.probs) r.fin.probs.forEach(x => add(x.id)); r.ref.forEach(x => add(JSON.stringify(x))); add(JSON.stringify(r.fx.steps)); r.fx.replies.forEach(add);
    /* شناسه = 'pb_l_' + زمانِ ساخت به مبنای ۳۶ (+ تصادفی) ⇒ ترتیبِ الفباییِ هم‌طول = ترتیبِ ساخت (nB1: دو مسئله در یک پیام) */
    r.fx.pids = seen.slice().sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
    /* شناسه‌های دیگرِ رکوردها که مدل در جوابش نام برد (pq_…، fc_…، prc_… — همه زمان‌دار): هر پیشوند جدا، به ترتیبِ ساخت */
    const RID = /\b([a-z]{1,6})_(m[a-z0-9]{9,})\b/g, rids = {}; const addR = (t) => { let m; RID.lastIndex = 0; while ((m = RID.exec(String(t || '')))) { (rids[m[1]] = rids[m[1]] || new Set()).add(m[0]); } };
    /* فقط شناسه‌هایی که صفحهٔ اجرای دونده واقعاً داشت (در پرامپت‌ها یا خروجیِ صفحه) — شناسهٔ ساختگیِ مدل (B oB1: achat ِ ناموجود) دست نمی‌خورد */
    const inReply = {}; r.fx.replies.forEach(t => { let m; RID.lastIndex = 0; while ((m = RID.exec(String(t || '')))) inReply[m[1]] = 1; });
    if (Object.keys(inReply).length) { (r.prompts || []).forEach(addR); r.ref.forEach(x => addR(JSON.stringify(x)));
      Object.keys(rids).forEach(k => { if (!inReply[k]) delete rids[k]; });
      r.fx.rids = Object.fromEntries(Object.entries(rids).map(([k, v]) => [k, [...v].sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0))]));
      /* دورِ ۳۳ (fcast33): متنِ هر 🎯 که پرامپت کنارِ شناسه‌اش نشان داد («fc_… «متن»») — بازپخش شناسه را با همین متن به رکوردِ همان 🎯 می‌برد، نه با ترتیبِ ساخت */
      const RQ = /\b(fc_m[a-z0-9]{9,}) «([^«»]{1,80})»/g, ridq = {}; (r.prompts || []).forEach(t => { let m; RQ.lastIndex = 0; while ((m = RQ.exec(String(t || '')))) if (!ridq[m[1]]) ridq[m[1]] = m[2]; });
      if (Object.keys(ridq).length) r.fx.ridq = ridq; } }
  const fxs = JSON.stringify(r.fx), refs = JSON.stringify({ name, ref: r.ref });
  const em = EMAIL.exec(fxs) || EMAIL.exec(refs); if (em) throw new Error(name + ': e-mail-like text in the fixture: ' + em[0].replace(/@.*/, '@…'));
  fs.writeFileSync(path.join(OUT, name + '.json'), fxs);
  const gz = zlib.gzipSync(Buffer.from(refs), { level: 9 }); fs.writeFileSync(path.join(OUT, name + '.ref.json.gz'), gz);
  bytes += fxs.length + gz.length;
  index.push({ name, flavour: r.fx.flavour, steps: r.fx.steps.length, turns: r.ref.filter(x => x).length, replies: r.fx.replies.length, terr: Object.keys(r.fx.terr || {}) });
}
if (!only) fs.writeFileSync(path.join(OUT, 'INDEX.json'), JSON.stringify({ round: 33, packed_from: 'T/round33{A,B,C,D} (read-only)', runs: index.length, list: index }, null, 1));
console.log('packed', index.length, 'runs;', (bytes / 1048576).toFixed(1), 'MB');
const tot = { A: 0, B: 0, C: 0, D: 0 }; index.forEach(x => tot[x.flavour]++); console.log(JSON.stringify(tot));
