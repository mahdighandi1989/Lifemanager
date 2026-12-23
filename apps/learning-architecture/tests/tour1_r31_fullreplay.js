// تورِ پولیا، دستهٔ ۱، دورِ ۳۱ — C206 (۲)(۳): بازپخشِ کاملِ هر ۱۱۲ اجرای دورِ ۳۱ روی dist ِ کنونی، دامپِ نوبت‌به‌نوبت، و دیفِ دو دامپ (ابزار؛ آزمون نیست).
//  fixtureها: tests/fixtures/r31_tour/<G>_<sid>.json (ساختهٔ r31_pack.js؛ همان قالبِ tour1_r28_replay.js + flavour/st/rt/terr/pids) و مرجعِ هر نوبت
//  <G>_<sid>.ref.json.gz (خروجیِ صفحه در اجرای خودِ دونده).
//  هر گروه سازِ خودش را داشت (A: harness7.js، B: harness.js، C: h27c.js، D: run31.js)؛ این‌جا معنای هر گامِ هر ساز همان است — همان ترتیبِ کارها، همان
//  نقطهٔ برداشتِ وضع (A/B/C: ۵۰۰ ms پس از گام، پیش از settle؛ D: پس از settle)، همان میزبانِ برگه‌ها/درایو/نامه (درون‌حافظه، ماندگار در بارگذاریِ دوباره)،
//  همان ساعت (A: ساعتِ Playwright از clock0؛ B: ساعتِ واقعیِ آغازِ اجرا + لایهٔ Date با base روز؛ C: ساعتِ واقعیِ آغازِ اجرا + ساعتِ dev ِ خودِ صفحه؛
//  D: t0 ِ spec) و همان گذرِ زمان (st/rt: زمانِ ضبط‌شدهٔ هر گام و هر جواب ⇒ clock.fastForward تا همان‌جا؛ زمانِ دیواری کمتر از زمانِ دونده است).
//  صفحه با پیمانهٔ مشترکِ tests/lla_boot.js باز و دوباره بارگذاری می‌شود (C218)؛ فروشگاهی که پس از تلاش‌ها گم شود ⇒ «harness invalid» (هرگز دامپِ خاموش).
//
//  دامپِ هر نوبت (turn = هر گامِ ctl ِ دونده؛ گامِ درج‌شده «ins» نوبت نیست):
//    r   — همان شکلِ مرجع (A/B/C: e,err,v,a,s,m,t,rem,o,k,x,pe؛ D: e,err,n,v,a,x,pe) ⇒ «بازتولید» با مرجع سنجیده می‌شود (--ref)
//    d   — دامپِ غنی (فقط خواندنی؛ نوشتن به فروشگاه در لحظهٔ دامپ بسته است): 📜 (سطرهای پروندهٔ هر مسئلهٔ زنده)، 🧭 (ROUTE.model)، سطرهای تاریخ
//          (dueList = «امروز»، موعدها، برنامه‌های نشست)، 🎯 (preds/fcast)، نشانه‌های سطرِ گفت‌وگو (هر پیام با فیلدهایش جز متن)، سطرهای صفحه (sys).
//          به‌صورتِ دلتا: هر کلید فقط وقتی عوض شد نوشته می‌شود.
//
//  اجرا:
//    node tests/tour1_r31_fullreplay.js dump  --out DIR [--jobs N] [--only A_s01,B_s11] [--no-rich]
//    node tests/tour1_r31_fullreplay.js ref   --dump DIR [--report FILE.md] [--json FILE.json]   ⇒ هر نوبتی که مرجع را بازتولید نکرد، با علت
//    node tests/tour1_r31_fullreplay.js diff  DIR_BASE DIR_NEW [--exclude NONREPRO.json] [--report FILE.md]   ⇒ هر نوبتِ عوض‌شده (C206 (۲)، (۳))
//    node tests/tour1_r31_fullreplay.js nonrepro --ref REF.json --det DIFF_OF_TWO_BASE_DUMPS.json --out tests/fixtures/r31_tour/NONREPRO.json
//  LLA_FILE: صفحهٔ دیگری به جای dist (همان قراردادِ بازپخش‌های پیشین).
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const BOOT = require('./lla_boot.js');
const FX = process.env.LLA_FX_DIR ? path.resolve(process.env.LLA_FX_DIR) : path.join(__dirname, 'fixtures', 'r31_tour');   /* دورِ ۳۲: LLA_FX_DIR=tests/fixtures/r32_tour (با --only) */
const FILE = BOOT.FILE;
const wait = ms => new Promise(r => setTimeout(r, ms));
const PID = /pb_l_[a-z0-9]{6,}/g;
/* دورِ ۳۱: شناسه‌های زمان‌دارِ رکوردهای دیگر (pq_…، fc_…، achat_…) هم در کلید یکی می‌شوند — پرامپتِ «[سامانه: … باز شد]» شناسهٔ همین اجرا را دارد */
const nb = (t) => String(t).trim().replace(PID, 'PID').replace(/\b[a-z]{1,6}_m[a-z0-9]{9,}\b/g, 'RID').replace(/[\u{10000}-\u{10FFFF}]/gu, '');
const keyOf = (u) => { u = String(u || ''); return (u.indexOf('# نوبتِ تازه') >= 0 ? nb(u.split('# نوبتِ تازه').pop()).slice(0, 240) : 'RAW:' + nb(u).slice(0, 120)); };
/* دورِ ۳۲ (FIX32): نامِ «r32_tour/C_s22» ⇒ tests/fixtures/r32_tour/C_s22 (نامِ بی «/» همان r31_tour) */
const fxPath = (name) => { name = String(name).replace(/^\.\.\//, ''); return name.indexOf('/') >= 0 ? path.join(FX, '..', name) : path.join(FX, name); }; /* «../r32_tour/X» (ask32) و «r32_tour/X» (dates32) یکی‌اند */
const loadFx = (name) => JSON.parse(fs.readFileSync(fxPath(name) + '.json', 'utf8'));
const loadRef = (name) => JSON.parse(zlib.gunzipSync(fs.readFileSync(fxPath(name) + '.ref.json.gz')).toString('utf8'));
const allRuns = () => JSON.parse(fs.readFileSync(path.join(FX, 'INDEX.json'), 'utf8')).list.map(x => x.name);

/* نسخهٔ خراشِ قلمرو: هنگامِ تعریفِ window.SYS_TERR / SYS_TERR_LEDGER حوزه‌های افزوده را می‌گذارد (کلیدِ __terr31 در فروشگاه = نامِ نسخه؛ تعریف‌ها از fixture) */
const TERR_INIT = (defs, terr0) => '(function(){var D=' + JSON.stringify(defs || {}) + ';var nm=null;try{nm=localStorage.getItem("__terr31")}catch(e){}if(!nm)nm=' + JSON.stringify(terr0 || null) + ';var B=nm&&D[nm];if(!B)return;' +
  'var tv,lv;function ap(v){try{(B.ops||[]).forEach(function(o){var S=(v.systems||[]).filter(function(s){return s.id===o.sys})[0];if(!S)return;var G=(S.groups||[]).filter(function(g){return g.id===o.grp})[0];if(!G)return;' +
  'G.areas=G.areas||[];if(G.areas.some(function(a){return a.id===o.area.id}))return;var a=JSON.parse(JSON.stringify(o.area));if(o.at<0||o.at>=G.areas.length)G.areas.push(a);else G.areas.splice(o.at,0,a);})}catch(e){}return v}' +
  'function al(v){try{v.areas=v.areas||{};Object.keys(B.ledger||{}).forEach(function(k){v.areas[k]=B.ledger[k]})}catch(e){}return v}' +
  'Object.defineProperty(window,"SYS_TERR",{configurable:true,get:function(){return tv},set:function(v){tv=ap(v)}});' +
  'Object.defineProperty(window,"SYS_TERR_LEDGER",{configurable:true,get:function(){return lv},set:function(v){lv=al(v)}});})();';

/* دامپِ غنی — فقط خواندنی: S.put/S.del در لحظهٔ دامپ بسته (شمرده) */
const RICH = () => {
  /* بی اثر روی صفحه: رونوشتِ ژرفِ رکوردها جای S.recs در لحظهٔ دامپ (APP.dossier و هم‌خانواده‌ها رویدادها را در حافظه کامل می‌کنند — آزموده: بی رونوشت،
     بازپخش‌های A_aA3/B_nB1 از مرجع جدا می‌شدند)؛ نوشتن بسته؛ پس از دامپ همان رکوردهای واقعی برمی‌گردند */
  const o = {}, S = APP.S, put = S.put, del = S.del, real = S.recs; let blocked = 0; S.put = function () { blocked++; }; S.del = function () { blocked++; };
  try { S.recs = JSON.parse(JSON.stringify(real)); } catch (e) { o.cloneErr = String(e); }
  const cut = (t, n) => { t = String(t == null ? '' : t); return t.length > (n || 400) ? t.slice(0, n || 400) + '…' : t; };
  try {
    const sess = APP.ASSIST && APP.ASSIST.cur ? APP.ASSIST.cur() : null;
    o.msg = sess ? (sess.msgs || []).map(m => { const x = {}; Object.keys(m).forEach(k => { if (k === 'text' || k === 'role' || k === 'at' || k === 'id') return; x[k] = m[k]; });
      return m.role + ': ' + cut(m.text, 600) + (Object.keys(x).length ? ' ⟦' + cut(JSON.stringify(x), 400) + '⟧' : ''); }) : [];
    o.sys = sess ? (sess.msgs || []).filter(m => m.role === 'sys').length : 0;
    const live = APP.liveAll ? APP.liveAll() : [];
    o.log = {}; o.route = {};
    /* رویدادهای هم‌ثانیه به ترتیبِ متن (ترتیبِ زیرِ ثانیه‌ای میانِ دو کارِ ناهم‌زمانِ یک گام به زمانِ ماشین بسته است، نه به صفحه) */
    const evs = (E) => { const L = (E || []).map(e => ({ s: String(e.at || '').slice(0, 19), t: [e.k, cut(e.title, 200), (e.lines || []).map(l => cut(l, 300)).join(' ¦ ')].join(' | ') }));
      const out = []; let g = []; const flush = () => { g.sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0).forEach(x => out.push(x.t)); g = []; };
      L.forEach(x => { if (g.length && !(x.s && x.s === g[0].s)) flush(); g.push(x); }); flush(); return out; };
    live.forEach(r => { const id = r.p.id; try { const D = APP.dossier(id); o.log[id] = evs(D.events); } catch (e) { o.log[id] = ['ERR ' + e]; }
      try { const M = APP.ROUTE && APP.ROUTE.model ? APP.ROUTE.model(id) : null; o.route[id] = M ? ['«' + cut(M.title, 60) + '»', 'اکنون: ' + (M.nowFa || '—'), 'مانده: ' + (M.remain || '—'), 'مقصد: ' + cut(M.dest, 80)].join(' · ') : null; } catch (e) { o.route[id] = 'ERR ' + e; } });
    if (sess) try { const D = APP.dossier(sess.id); o.log.sess = evs(D.events); } catch (e) { }
    try { o.today = (APP.dueList() || []).map(x => cut(x.txt, 200) + (x.sub ? ' / ' + cut(x.sub, 200) : '')); } catch (e) { o.today = ['ERR ' + e]; }
    try { o.dates = S.all('deadline', x => 1).map(x => [x.what, x.date, x.done ? 'done' : '', x.src && x.src.quote ? cut(x.src.quote, 120) : ''].join(' | ')); } catch (e) { }
    if (sess) { const C = sess.coach || {};
      try { o.plans = (sess.plans || []).map(x => cut(JSON.stringify(x), 300)); } catch (e) { }
      try { o.fc = (C.preds || []).map(x => [cut(x.text, 160), x.p, x.due || x.duePend || '', x.out || '', x.dueAmb ? 'amb' : ''].join(' | ')); } catch (e) { } }
    try { o.fcast = S.all('fcast', x => 1).map(x => [cut(x.q || x.claim || x.text, 160), x.p, x.due || '', x.outcome || ''].join(' | ')); } catch (e) { }
  } catch (e) { o.err = String(e); }
  S.recs = real; S.put = put; S.del = del; o.blocked = blocked; return o;
};

/* ml2 S3: منبعِ خروجیِ استخراج‌گر برای یک اجرا (opt.ml2 یا LLA_ML2_REC) — null یعنی سایه خاموش و بازپخش همان پیشین */
/* ml2 S5: پروندهٔ ml2rec (design §6.1) — هر پوشه‌ای که t<NNN>.json دارد (…/<sid>/ml2rec/t001.json)، به ترتیبِ نوبت ⇒ همان قالبِ v1 (outputs: {text, msg_id, out | fail, model, by, ctx}) */
function ml2recFiles(dir) { const out = []; const walk = (d) => { let L = []; try { L = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
  L.forEach(x => { const f = path.join(d, x.name); if (x.isDirectory()) walk(f); else if (/^t\d{3,}\.json$/.test(x.name) && path.basename(d) === 'ml2rec') out.push(f); }); }; walk(dir);
  return out.map(f => JSON.parse(fs.readFileSync(f, 'utf8'))).sort((a, b) => (a.turn - b.turn) || String(a.sid).localeCompare(String(b.sid))); }
function ml2recLoad(dir, name) {
  const R = ml2recFiles(dir); if (!R.length) return null;
  return { v: 'ml2.rec.v1', run: name, from: 'ml2rec', outputs: R.map(r => Object.assign({ text: r.ctx && r.ctx.msg ? r.ctx.msg.text : null, msg_id: r.msg_id, model: r.model || '', by: r.by || '', ctx: r.ctx || null, turn: r.turn },
    r.ok && r.out ? { out: r.out } : { fail: true })) };
}
function ml2Of(name, opt) {
  if (opt && opt.ml2) return Object.assign({}, opt.ml2);
  const P = process.env.LLA_ML2_REC; if (!P) return null;
  const nm = String(name).replace(/[\\/]/g, '_'); let f = P, isDir = false; try { isDir = fs.statSync(P).isDirectory(); } catch (e) { }
  if (isDir) { const one = path.join(P, nm + '.json'), sub = path.join(P, nm);
    if (fs.existsSync(one)) f = one;
    else { const runDir = (d) => fs.existsSync(path.join(d, 'ml2rec')) || fs.readdirSync(d).some(x => fs.existsSync(path.join(d, x, 'ml2rec')));   /* <run>/<sid>/ml2rec ⇒ پوشهٔ یک اجرا */
      const rd = fs.existsSync(sub) ? sub : runDir(P) ? P : null, rec = rd ? ml2recLoad(rd, name) : null; if (rec) return { rec, recFile: rd }; f = one; } }
  let rec = { v: 'ml2.rec.v1', run: name, outputs: [] }; try { rec = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { }   /* فایلِ گم‌شده ⇒ هر نوبت ExtractFailed */
  return { rec, recFile: f };
}
function ml2Q31(ml2, q) { return ml2 && q.indexOf('ML2_SHADOW') < 0 ? q.concat(['ML2_SHADOW']) : q; }

/* یک اجرا. برمی‌گرداند {turns:[{c,i,r,d}], ...}. opt.rich=false ⇒ بی دامپِ غنی */
async function replayRunOnce(browser, name, opt) {
  opt = opt || {};
  const fx = loadFx(name), F = fx.flavour, rich = opt.rich !== false;
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 } });
  await ctx.addInitScript(BOOT.INIT);
  /* integrate31 (RULINGS_S10_2): opt.q31 = پرچم‌های قرنطینه‌ای که آزمون پیش از بارگذاری روشن می‌کند (APP.Q31؛ دامپ هرگز آن را نمی‌دهد) */
  /* ml2 S3 (shadow): opt.ml2 = {transport(ctx) ⇒ extractor output | text | null, rec: {outputs:[…]}} یا LLA_ML2_REC=<file.json | پوشه با <run>.json> ⇒ پرچمِ ML2_SHADOW روشن،
     خروجیِ ضبط‌شدهٔ استخراج‌گر برای هر نوبت (نبودنش ⇒ ExtractFailed)، سایه در بارگذاریِ دوباره نگه داشته می‌شود؛ LLA_ML2_DIFF=<dir> ⇒ <dir>/<run>.ml2diff.json. بی آن‌ها هیچ تغییری */
  const ml2 = ml2Of(name, opt);
  const q31 = ml2Q31(ml2, opt.q31 && opt.q31.length ? opt.q31 : process.env.LLA_Q31 ? process.env.LLA_Q31.split(',') : []);   /* LLA_Q31=T13,F3: آزمایشِ دستی */
  if (q31.length) await ctx.addInitScript('window.__llaQ31=' + JSON.stringify(Object.fromEntries(q31.map(f => [f, true]))) + ';');
  if (ml2 && ml2.rec) await ctx.addInitScript('window.__llaML2Rec=' + JSON.stringify(ml2.rec) + ';');
  if (fx.terr) await ctx.addInitScript(TERR_INIT(fx.terr, fx.terr0));   /* D: صفحهٔ خراش از نخستین سند (spec.html) */
  const p = await ctx.newPage(); BOOT.guardPage(p);
  const lost = []; let at = 0; const errors = [], log = [];
  p.on('pageerror', e => { log.push('pageerror: ' + e.message); errors.push(e.message); });
  p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_|net::/.test(m.text())) log.push('console: ' + m.text()); });
  p.on('dialog', d => { d.dismiss().catch(() => { }); });
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  /* زمان: نصبِ ساعت؛ گذرِ زمانِ دونده با fastForward (st گام‌ها، rt جواب‌ها) */
  const T0 = F === 'B' || F === 'C' ? new Date(fx.t0real) : new Date(fx.t0);
  await p.clock.install({ time: T0 }); const wall0 = Date.now(); let ff = 0;
  const flowTo = async (target) => { if (opt.flow === false || target == null) return; const need = target - (Date.now() - wall0) - ff; if (need > 50) { ff += need; await p.clock.fastForward(Math.round(need)).catch(() => { }); } };
  /* شناسه‌ها: i-امین شناسهٔ ضبط‌شده ⇐ i-امین مسئلهٔ زندهٔ ساخته‌شده */
  const pids = fx.pids || [], map = {};
  const sync = async () => { let cur = []; try { cur = await p.evaluate(() => (APP.liveAll ? APP.liveAll() : []).map(r => ({ id: r.p.id, at: r.created || r.at || '' })).map(x => x.id).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0))); } catch (e) { }   /* ترتیبِ ساخت = ترتیبِ شناسهٔ زمان‌دار */
    const known = Object.values(map); cur.filter(id => known.indexOf(id) < 0).forEach(id => { const o = pids.filter(x => !map[x])[0]; if (o) map[o] = id; }); };
  const sub = (t) => String(t).replace(PID, id => map[id] || id);
  /* جواب‌ها: با کلیدِ «نوبتِ تازه»؛ بی‌جفت ⇒ جوابِ خنثی (و شمرده) */
  const used = {}, unmatched = []; const holds = []; let held = 0, holdOff = false; const release = () => { while (holds.length) holds.shift()(); };
  const NEUTRAL = '{"reply":"باشه.","status":"related","memory":"m","actions":[]}';
  const calls = [];   /* دورِ ۳۱ (prior): پرامپت‌های فرستاده‌شده برای آزمون‌هایی که پرسشِ نوبت را می‌سنجند — فقط خواندنی */
  const ask = async (payload) => { calls.push({ at, user: String(payload.user || ''), task: payload.task }); const k = (F === 'D') ? keyOf(payload.user) : keyOf(payload.user); let t = null, j0 = -1;
    if (opt.onAsk) { try { opt.onAsk(payload, at); } catch (e) { } }   // دورِ ۳۱ (arith): شنودِ پرامپت برای آزمون‌های بازپخش — بی اثر بر بازپخش
    for (let j = 0; j < fx.replies.length; j++) if (!used[j] && fx.keys[j] === k) { used[j] = 1; t = fx.replies[j]; j0 = j; break; }
    if (opt.reply) { try { const o = opt.reply(payload, at, t); if (o != null) t = String(o); } catch (e) { } }   // پایلوتِ F8 (دورِ ۳۱): جوابِ تازهٔ یخ‌زدهٔ مدل به‌جای جوابِ ضبط‌شدهٔ همان نوبت (بی اثر بر دامپ)
    if (t == null) { unmatched.push({ at, key: k.slice(0, 120), task: payload.task }); t = NEUTRAL; }
    else { await flowTo(fx.rt && fx.rt[j0]);
      /* جوابی که در اجرای دونده پس از برداشتِ وضعِ همین گام رسید (کلیک/✏️/eval که فراخوانی می‌سازد و منتظرش نمی‌ماند) تا پس از برداشت نگه داشته می‌شود */
      /* برداشتِ وضع در سازِ A/B/C ۵۰۰ ms پس از کارهای گام است و کارِ گامِ بی‌پیام (کلیک، ✏️، eval) زیرِ یک ثانیه؛ جوابی که دیرتر از ۲ ثانیه پس از آغازِ گام
         رسید (دونده آن را زنده نوشت) پس از برداشت رسیده بود */
      const s0 = fx.st && fx.st[at - 1]; const cs = fx.steps[at - 1] || {};
      if (F !== 'D' && s0 != null && fx.rt[j0] - s0 > 2000 && !holdOff && cs.say == null && !cs.files && !/\.send\(|callAI|HOST\.ai/.test(String(cs.eval || '') + String(cs.eval0 || ''))) { held++; await Promise.race([new Promise(res => holds.push(res)), wait(15000)]); } }
    /* شناسه‌های فهرست/تمرین (itN_xxxx، prc_…) ⇒ همانی که پرامپتِ همین اجرا نشان می‌دهد (همان قاعدهٔ run31 ِ گروه D) */
    const U = String(payload.user || '');
    t = t.replace(/\b(it\d+_[a-z0-9]{4}|prc_[a-z0-9]+)\b/g, (id) => { if (U.indexOf(id) >= 0) return id; const pre = id.replace(/_.*$/, '_'); let lst = null;
      try { const m = t.match(new RegExp('"list"\\s*:\\s*"(\\w+)"[^}]*' + id)) || t.match(new RegExp(id + '[^}]*"list"\\s*:\\s*"(\\w+)"')); lst = m && m[1]; } catch (e) { }
      const cands = [...new Set((U.match(new RegExp('\\b' + pre + '[a-z0-9]+\\b', 'g')) || []))]; let pick = cands.length === 1 ? cands[0] : null;
      if (!pick && lst) { const c2 = cands.filter(c => new RegExp(c + '\\s*\\(' + lst + '\\)').test(U)); if (c2.length === 1) pick = c2[0]; } return pick || id; });
    await sync(); t = sub(t);
    /* شناسه‌های رکوردهای دیگر (pq_/fc_/prc_ … زمان‌دار): اگر در صفحهٔ این اجرا نیست، i-امینِ ضبط‌شده ⇐ i-امینِ ساخته‌شده با همان پیشوند */
    if (fx.rids) { const need = {}; t.replace(/\b([a-z]{1,6})_(m[a-z0-9]{9,})\b/g, (id, pf) => { if (fx.rids[pf]) need[pf] = 1; return id; });
      if (Object.keys(need).length) { const cur = await p.evaluate((pfs) => { const o = {}; pfs.forEach(pf => { o[pf] = Object.keys(APP.S.recs || {}).filter(k => k.indexOf(pf + '_m') === 0).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0)); });
          /* دورِ ۳۳ (fcast33): متنِ بریده‌شدهٔ هر 🎯 (همان clip(q, 60) ِ پرامپت) برای نگاشت با fx.ridq */
          o.__q = {}; (o.fc || []).forEach(k => { const r = APP.S.recs[k]; let x = String((r && r.q) || '').replace(/\s+/g, ' ').trim(); x = x.length > 60 ? x.slice(0, 59) + '…' : x; o.__q[k] = x.replace(/[«»]/g, ''); }); return o; }, Object.keys(need)).catch(() => ({}));
        t = t.replace(/\b([a-z]{1,6})_(m[a-z0-9]{9,})\b/g, (id, pf) => { const C = cur[pf] || [], O = fx.rids[pf] || []; if (C.indexOf(id) >= 0) return id;
          if (pf === 'fc' && fx.ridq && fx.ridq[id] && cur.__q) { const hit = C.filter(k => cur.__q[k] === fx.ridq[id]); if (hit.length === 1) return hit[0]; }
          const i = O.indexOf(id); return i >= 0 && C[i] ? C[i] : id; }); } }
    return t; };
  await p.exposeFunction('__ask31', ask);
  const ml2calls = [];   /* ml2 S3: هر بافتِ استخراج (فقط خواندنی) */
  if (ml2 && ml2.transport) await p.exposeFunction('__llaML2Transport', async (c) => { ml2calls.push(c); let o = null; try { o = await ml2.transport(c); } catch (e) { o = null; } return o == null ? '' : typeof o === 'string' ? o : JSON.stringify(o); });
  let ml2saved = null;
  /* ml2 S5: LLA_ML2_RECORD=<dir> ⇒ هر نوبتِ سایه یک پروندهٔ ml2rec در <dir>/<run>/<sid>/ml2rec/t<NNN>.json (design §6.1)، هر منبعی که خروجی داد */
  const ml2recDir = ml2 && (opt.ml2record || process.env.LLA_ML2_RECORD) ? path.join(opt.ml2record || process.env.LLA_ML2_RECORD, String(name).replace(/[\\/]/g, '_')) : null, ml2recs = [];
  if (ml2) await p.exposeFunction('__llaML2Record', async (r) => { ml2recs.push(r); if (ml2recDir && r && r.sid) { const d = path.join(ml2recDir, String(r.sid), 'ml2rec'); fs.mkdirSync(d, { recursive: true });
    if (ml2.label) Object.assign(r, ml2.label); fs.writeFileSync(path.join(d, 't' + String(r.turn).padStart(3, '0') + '.json'), JSON.stringify(r, null, 1)); } return true; });
  /* میزبان: برگه‌ها/درایو/نامه درون‌حافظه، ماندگار در بارگذاریِ دوباره (همان رفتارِ دیسکِ سازِ دونده) */
  const store = { sheets: {}, uploads: [], fid: 900, mails: 0 };
  await p.exposeFunction('__sheetSave', async (s) => { store.sheets[s.id] = JSON.parse(JSON.stringify(s)); return true; });
  await p.exposeFunction('__sheetLoad', async (id) => store.sheets[id] ? JSON.parse(JSON.stringify(store.sheets[id])) : null);
  await p.exposeFunction('__sheetList', async () => Object.values(store.sheets).map(s => JSON.parse(JSON.stringify(s))));
  await p.exposeFunction('__upload', async (rid, nm, mime, b64, meta) => { const id = ++store.fid; store.uploads.push({ id, rid, name: nm, mime, meta }); return { id, name: nm, mime, link: 'drive://' + id }; });
  await p.exposeFunction('__files', async (rid) => store.uploads.filter(x => x.rid === rid).map(x => ({ id: x.id, name: x.name, mime: x.mime, link: 'drive://' + x.id })));
  await p.exposeFunction('__mirror', async () => ({ ok: true }));
  await p.exposeFunction('__mail', async () => { store.mails++; return { status: 'sent' }; });
  await p.exposeFunction('__setPage', async (pg) => 'page.path=' + pg);
  /* گروه D و گام‌های درج‌شده (یادداشتِ روتین) با window.__sheets کار می‌کنند: همان مخزن */
  await ctx.addInitScript('(function(){window.__save28=function(){};})();');
  if (F === 'B' && fx.inject) await ctx.addInitScript(fx.inject + ';window.__off=window.__off||(' + (fx.base || 0) + '*864e5);');
  if (F === 'D' && fx.inject) await ctx.addInitScript(fx.inject + ';window.__off=window.__off||(' + (fx.base || 0) + '*864e5);');
  if (fx.terr0) await ctx.addInitScript('(function(){try{if(!localStorage.getItem("__terr31"))localStorage.setItem("__terr31",' + JSON.stringify(fx.terr0) + ')}catch(e){}})();');
  /* h27c (C) کتبِ log: «page: <مسیرِ صفحه>» در هر آغاز (مسیر در سنجش هنجار می‌شود) */
  let curTerr = fx.terr0 || null; const PAGE_C = () => curTerr ? 'SCRATCH:' + curTerr : 'DIST';
  const boot = async () => {
    if (F === 'D') await p.evaluate(() => { try { window.__save28 && window.__save28(); } catch (e) { } }).catch(() => { });
    if (F === 'C') log.push('page: ' + PAGE_C());
    if (ml2) ml2saved = (await p.evaluate(async () => { if (!window.APP || !APP.SH52) return null; await APP.SH52.idle(); return APP.SH52.export(); }).catch(() => null)) || ml2saved;   /* ml2 S3: سایه پیش از بارگذاریِ دوباره */
    const pre = await BOOT.before(p); await p.goto(FILE); await p.waitForSelector('.nav');
    if ((F === 'A' || F === 'B' || F === 'D') && fx.inject) await p.evaluate(fx.inject);
    const num0 = Math.max(100, ...Object.values(store.sheets).map(s => +s.number || 0));
    await p.evaluate(([F, NUM0, sheets]) => {
      APP.S.loaded = true; let num = NUM0;
      const ask = async (sys, user, opts) => { const t = await window.__ask31({ sys, user, task: (opts || {}).task || (F === 'D' ? '' : 'learning_architecture') }); return opts && opts.withMeta ? { text: t, files: [] } : t; };
      /* window.__sheets: نمای همگامِ همان مخزن (برای گام‌های eval ِ D و یادداشت‌های درج‌شده) */
      window.__sheets = sheets; const save = (s) => window.__sheetSave(s);
      window.__save28 = () => { Object.values(window.__sheets || {}).forEach(s => save(s)); };
      if (F === 'D') {
        APP.HOST = { ai: ask, files: async () => [], mirror: async () => ({ ok: true }), mirrorList: async () => [], mirrorSync: async () => ({ ok: true }),
          report: async (o) => { const id = 'sh' + (++num); __sheets[id] = { id, number: num, status: 'open', urgent: o.urgent, title: o.text.split('\n')[0], text: o.text, notes: [{ id: 'n0', by: 'owner', at: new Date().toISOString(), text: o.text }] }; window.__save28(); return { id, number: num }; },
          sheets: async () => Object.values(__sheets).map(s => ({ id: s.id, number: s.number, title: s.title, status: s.status, urgent: s.urgent })), sheet: async (id) => __sheets[id] || null,
          note: async (id, text) => { const s = __sheets[id]; if (s) { s.notes.push({ id: 'o' + Date.now(), by: 'owner', at: new Date().toISOString(), text }); if (s.status === 'answered' || s.status === 'approved') s.status = 'open'; } window.__save28(); return { ok: true }; },
          status: async (id, st) => { if (st !== 'open' && st !== 'approved') throw new Error('422'); if (__sheets[id]) __sheets[id].status = st; window.__save28(); return { ok: true }; },
          remind: async () => ({ ok: true }), unremind: async () => ({ ok: true }), mail: async () => ({ status: 'sent' }) };
      } else {
        const load = async (id) => { const s = await window.__sheetLoad(id); if (s) window.__sheets[id] = s; return s; };
        APP.HOST = {
          ai: ask,
          upload: async (rid, f, meta) => { const b = new Uint8Array(await f.arrayBuffer()); let bin = ''; for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return window.__upload(rid, f.name, f.type, btoa(bin), meta || null); },
          files: async (rid) => window.__files(rid),
          mirror: async (o) => window.__mirror(o), mirrorList: async () => [], mirrorSync: async () => ({ ok: true }),
          report: async (o) => { const id = 'sh' + (++num); const s = { id, number: num, status: 'open', urgent: o.urgent, title: o.text.split('\n')[0], text: o.text, spot: o.spot, notes: [{ id: 'n0', by: 'owner', at: new Date().toISOString(), text: o.text }] }; window.__sheets[id] = s; await save(s); return { id, number: num }; },
          sheets: async () => (await window.__sheetList()).map(s => ({ id: s.id, number: s.number, title: s.title, status: s.status, urgent: s.urgent })),
          sheet: async (id) => load(id),
          note: async (id, text) => { const s = await load(id); s.notes.push({ id: 'o' + Date.now(), by: 'owner', at: new Date().toISOString(), text }); if (s.status === 'answered' || s.status === 'approved') s.status = 'open'; await save(s); return { ok: true }; },
          remind: async (pl) => { (window.__rem = window.__rem || []).push(pl); return { ok: true }; }, unremind: async () => ({ ok: true }),
          mail: async (r) => window.__mail(r)
        };
      }
      APP.callAI = ask; APP.render();
    }, [F, num0, JSON.parse(JSON.stringify(store.sheets))]);
    await BOOT.after(p, pre, lost, at);
    if (ml2 && ml2saved) await p.evaluate((x) => { if (window.APP && APP.SH52) APP.SH52.import(x); }, ml2saved).catch(() => { });
  };
  /* گام‌های درج‌شده و eval ِ D با window.__sheets کار می‌کنند ⇒ پس از هر گام مخزن را از صفحه بخوان */
  const pullSheets = async () => { const s = await p.evaluate(() => JSON.parse(JSON.stringify(window.__sheets || {}))).catch(() => null); if (s) Object.keys(s).forEach(k => { store.sheets[k] = s[k]; }); };
  const busy = (ms) => p.waitForFunction(() => !(window.APP && APP.ASSIST && APP.ASSIST.busy && APP.ASSIST.busy()), null, { timeout: ms }).catch(() => { });
  const settleABC = async () => { await busy(8000); await p.evaluate(() => document.fonts && document.fonts.ready).catch(() => { });
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))).catch(() => { }); await wait(350); };
  const settleD = async () => { await busy(600000); await wait(150); };
  const panelOpen = () => p.evaluate(() => { const pn = document.querySelector('.as-panel'); return !!(pn && !pn.hidden); }).catch(() => false);
  const snapViews = async (tag) => {
    if (F === 'D') { let sv = null; try { sv = await p.evaluate(() => [APP.state.view, APP.state.arg]); } catch (e) { }
      for (const v of ['mind', 'maps', 'today']) { try { await p.evaluate((v) => { try { APP.ASSIST.toggle(false); } catch (e) { } APP.go(v); }, v); await wait(900); } catch (e) { } }
      if (fx.snapRestore && sv && sv[0]) { try { await p.evaluate((sv) => { APP.go(sv[0], sv[1]); }, sv); await wait(700); } catch (e) { } } return; }
    const st = await p.evaluate(() => ({ v: APP.state.view, a: APP.state.arg, s: APP.state.sub, open: !!(document.querySelector('.as-panel') && !document.querySelector('.as-panel').hidden) })).catch(() => null);
    try { if (st && st.open) await p.evaluate(() => APP.ASSIST.toggle(false)); } catch (e) { }
    for (const v of ['mind', 'maps', 'today']) { try { await p.evaluate((v) => APP.go(v), v); await settleABC(); await wait(400); } catch (e) { } }
    try { if (st) { await p.evaluate((st) => APP.go(st.v, st.a, st.s), st); if (st.open) await p.evaluate(() => APP.ASSIST.toggle(true)); await settleABC(); } } catch (e) { } };
  const stateABC = () => p.evaluate(() => { const s = APP.ASSIST.cur(); return { view: APP.state.view, arg: APP.state.arg, sub: APP.state.sub, msgs: s ? s.msgs.slice(-10).map(m => m.role + ': ' + m.text) : [], tour: s && s.tour ? APP.ASSIST.tourText(s) : null, rem: (window.__rem || []).length,
    overlay: (Array.from(document.querySelectorAll('.overlay, [role=dialog][aria-modal=true]')).filter(x => !x.closest('.as-root') && x.getClientRects().length)[0] || {}).innerText || '',
    marks: [...document.querySelectorAll('#main .as-hl, #main .as-filled')].map(x => (x.classList.contains('as-hl') ? 'HL ' : 'FILL ') + (x.getAttribute('aria-label') || x.name || x.id || x.tagName) + '=' + (x.value || x.textContent || '').slice(0, 60)),
    main: (document.getElementById('main') || {}).innerText ? document.getElementById('main').innerText.slice(0, 1500) : '' }; });
  const VALS = () => p.evaluate(() => [...document.querySelectorAll('#main input, #main textarea, #main select')].map((e, i) => [i, e.id || e.name || '', e.type === 'checkbox' || e.type === 'radio' ? String(e.checked) : String(e.value)]));
  const richDump = async () => rich ? p.evaluate(RICH).catch(e => ({ err: String(e && e.message || e).slice(0, 200) })) : undefined;

  await boot();
  if (F !== 'D') await snapViews('pre'); else await snapViews('pre');
  const turns = []; let prevN = 0, c = 0, nTurn = 0; const N = Math.min(opt.upto || fx.steps.length, fx.steps.length);
  const msgsAll = () => p.evaluate(() => { const s = APP.ASSIST.cur(); return s ? s.msgs.map(m => m.role + ': ' + m.text) : []; }).catch(() => []);
  for (let k = 0; k < N; k++) {
    const cmd = fx.steps[k] || {}; at = k + 1; const isTurn = !cmd.ins; if (isTurn) nTurn++;
    await flowTo(fx.st && fx.st[k]);
    await sync();
    if (F === 'D') {
      let r = '', err = '';
      try {
        if (cmd.clock) { const cur = await p.evaluate(() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
          if (cmd.clock > cur) { const off = await p.evaluate(() => Date.now() - (window.__R0 ? window.__R0.now() : Date.now())).catch(() => 0); await p.clock.setSystemTime(new Date(new Date(cmd.clock + 'T09:00:00Z').getTime() - off));
            if (cmd.reloadAfterClock === true) { const st = await p.evaluate(() => ({ v: APP.state.view, a: APP.state.arg, s: APP.state.sub })).catch(() => null); await boot(); await settleD(); if (st) await p.evaluate((st) => { APP.go(st.v, st.a, st.s); }, st).catch(() => { }); } } }
        if (cmd.eval0) await p.evaluate(sub(cmd.eval0));
        if (cmd.say != null) { await p.evaluate(async (t) => { const pn = document.querySelector('.as-panel'); if (!pn || pn.hidden) APP.ASSIST.toggle(true); await APP.ASSIST.send(t || ''); }, cmd.say); await settleD(); }
        if (cmd.eval) { r = await p.evaluate(sub(cmd.eval)); await settleD(); }
        if (cmd.click) { await p.click(cmd.click, { timeout: 8000 }); await wait(300); await settleD(); }
        if (cmd.fill) { await p.fill(cmd.fill[0], cmd.fill[1], { timeout: 8000 }); await wait(300); await settleD(); }
        if (cmd.reload && (k < fx.steps.length - 1 || cmd.reloadFinal)) { if (cmd.terr) { curTerr = cmd.terr; await p.evaluate((n) => localStorage.setItem('__terr31', n), cmd.terr); } await boot(); await settleD(); }
        if (cmd.snap) await snapViews(String(cmd.snap));
      } catch (e) { err = String(e.message || e).slice(0, 400); if (/harness invalid/.test(err)) throw e; }
      await pullSheets(); await sync();
      const M = await msgsAll(); const neu = M.slice(prevN); prevN = M.length;
      const st = await p.evaluate(() => ({ view: APP.state.view, arg: APP.state.arg, main: (document.getElementById('main') || {}).innerText ? document.getElementById('main').innerText.slice(0, 2500) : '' })).catch(() => ({}));
      const pe = log.splice(0).filter(x => /^pageerror/.test(x)).map(x => x.replace(/^pageerror: /, ''));
      turns.push({ c: nTurn, i: k, r: { e: typeof r === 'string' ? r.slice(0, 6000) : JSON.stringify(r).slice(0, 6000), err: err || undefined, n: neu, v: st.view, a: st.arg, x: st.main, pe: pe.length ? pe : undefined }, d: await richDump() });
      if (cmd.exit) break; continue;
    }
    /* A/B/C: سازِ harness7/harness/h27c */
    const res = {}; let before = null;
    if (cmd.bad) res.error = cmd.bad;
    try {
      if (cmd.clock && F === 'A') { const cur = await p.evaluate(() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
        if (cmd.clock > cur) { await p.clock.setSystemTime(new Date(cmd.clock + 'T09:00:00')); if (cmd.reloadAfterClock !== false) { const st = await p.evaluate(() => ({ v: APP.state.view, a: APP.state.arg, s: APP.state.sub, open: !!(document.querySelector('.as-panel') && !document.querySelector('.as-panel').hidden) })).catch(() => null);
          await boot(); await settleABC(); try { if (st) { await p.evaluate((st) => { APP.go(st.v, st.a, st.s); if (st.open) APP.ASSIST.toggle(true); }, st); await settleABC(); } } catch (e) { } } } }
      if (cmd.ins && cmd.eval) await p.evaluate((sh) => { window.__sheets = sh; }, JSON.parse(JSON.stringify(store.sheets)));   /* یادداشتِ درج‌شده روی تازه‌ترین مخزن */
      if (cmd.eval0) res.eval0 = await p.evaluate(sub(cmd.eval0));
      const fl = cmd.files || [];
      before = cmd.say == null ? await VALS().catch(() => []) : null;
      if (cmd.say != null || fl.length) { await p.evaluate(async ([t, fl]) => { const pn = document.querySelector('.as-panel'); if (!pn || pn.hidden) APP.ASSIST.toggle(true);
        const files = fl.map(f => { const bin = atob(f.b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new File([u], f.name, { type: f.type }); });
        await APP.ASSIST.send(t || '', files); }, [cmd.say, fl]); }
      if (cmd.eval) res.eval = await p.evaluate(sub(cmd.eval));
      if (cmd.click) { await p.click(cmd.click, { timeout: 8000 }); await wait(500); }
      if (cmd.fill) { await p.fill(cmd.fill[0], cmd.fill[1], { timeout: 8000 }); await wait(600); }
      if (cmd.ins && cmd.restart) { if (cmd.terr) { curTerr = cmd.terr; await p.evaluate((n) => localStorage.setItem('__terr31', n), cmd.terr); } await boot(); await settleABC(); }   /* B: hook + بازشروعِ ساز (PAGE = نسخهٔ خراش) */
      if (cmd.reload && F === 'A' || (cmd.reload && cmd.ins)) { if (cmd.terr) { curTerr = cmd.terr; await p.evaluate((n) => localStorage.setItem('__terr31', n), cmd.terr); } await boot(); await settleABC(); }
      if (cmd.shot && F === 'A') { const o = typeof cmd.shot === 'string' ? { name: cmd.shot } : cmd.shot; const was = await panelOpen();
        if (o.fold !== false && was) await p.evaluate(() => APP.ASSIST.toggle(false));
        if (o.sel) { try { await p.evaluate((s) => { const e = document.querySelector(s); if (e) e.scrollIntoView({ block: 'center' }); }, o.sel); } catch (e) { } }
        await settleABC(); if (o.fold !== false && was && !o.keep) await p.evaluate(() => APP.ASSIST.toggle(true)); }
      if (cmd.shot && F === 'C') { const o = cmd.shot; try { if (o.fold !== false) await p.evaluate(() => { const pn = document.querySelector('.as-panel'); if (pn && !pn.hidden) APP.ASSIST.toggle(false); });
          if (o.view) await p.evaluate((v) => APP.go(v[0], v[1], v[2]), o.view); await settleABC(); await wait(o.wait || 600);
          if (o.js) res.shotjs = await p.evaluate(sub(o.js)); await settleABC();
          if (o.scroll) await p.evaluate((s) => { const e = document.querySelector(s); if (e) e.scrollIntoView({ block: 'start' }); }, o.scroll);
          await wait(300); res.shot = o.name; } catch (e) { res.shotErr = String(e.message || e).slice(0, 300); } }
      if (cmd.snap) await snapViews(String(cmd.snap));
      if (cmd.exit) { await snapViews('post'); turns.push({ c: nTurn, i: k, r: { exit: true }, d: await richDump() });
        if (k === N - 1) break;
        /* سازِ A/B/C پس از «exit» بسته شد و دونده دوباره راهش انداخت (پروفایلِ ماندگار ⇒ همان فروشگاه): بارگذاریِ تازه؛ A ساعت را دوباره روی clock0 نصب می‌کرد */
        if (F === 'A') { await p.clock.setSystemTime(new Date(fx.t0restart || fx.t0)).catch(() => { }); }
        if (cmd.terr) { curTerr = cmd.terr; await p.evaluate((n) => localStorage.setItem('__terr31', n), cmd.terr).catch(() => { }); }
        await boot(); continue; }
    } catch (e) { res.error = String(e.message || e).slice(0, 600); if (/harness invalid/.test(res.error)) throw e; }
    await wait(500);
    let st = null; try { st = await stateABC(); } catch (e) { res.stateError = String(e.message || e); }
    release();
    const lg = log.splice(0);
    await settleABC();
    if (cmd.say == null && (cmd.eval || cmd.click || cmd.fill) && before) {
      try { const aft = await VALS(); const ch = aft.filter((x, i) => !before[i] || before[i][2] !== x[2]).map(x => x[0]);
        if (ch.length || cmd.click || cmd.fill || /\bC\(|\.click\(|APP\.go\(/.test(cmd.eval || '')) {
          const was = await panelOpen();
          const hit = await p.evaluate(([ch, sel]) => { const all = [...document.querySelectorAll('#main input, #main textarea, #main select')]; let el = ch.length ? all[ch[0]] : null;
            if (!el && sel) try { el = document.querySelector(sel); } catch (e) { } if (!el) el = document.querySelector('#main .as-filled, #main .as-hl, #main .ok, #main .bad'); if (!el) return false; el.scrollIntoView({ block: 'center' }); return true; }, [ch, cmd.click || (cmd.fill || [])[0] || '']);
          if (hit && was) { await p.evaluate(() => APP.ASSIST.toggle(false)); await wait(250); await p.evaluate(() => APP.ASSIST.toggle(true)); } } } catch (e) { }
    }
    if (cmd.ins) await pullSheets(); await sync();
    if (isTurn) { const s = st || {}; turns.push({ c: nTurn, i: k, r: { e: res.eval === undefined ? undefined : (typeof res.eval === 'string' ? res.eval : JSON.stringify(res.eval)), err: res.error, se: res.stateError,
      v: s.view, a: s.arg, s: s.sub, m: s.msgs, t: s.tour, rem: s.rem, o: s.overlay, k: s.marks, x: s.main, pe: lg.length ? lg : undefined, shotjs: res.shotjs === undefined ? undefined : String(res.shotjs) }, d: await richDump() }); }
  }
  holdOff = true; release(); await busy(45000);
  let ml2out = null;
  if (ml2) { ml2out = await p.evaluate(async () => { if (!window.APP || !APP.SH52) return null; await APP.SH52.idle(); return APP.SH52.export(); }).catch(e => ({ err: String(e && e.message || e) }));
    if (ml2out) { ml2out.calls = ml2calls; ml2out.recs = ml2recs; }
    /* ml2 S5: هر سطرِ دیف ردهٔ design §7.2 را می‌گیرد (tests/ml2_classify.js: قاعده‌های نام‌دار + جدولِ دستیِ همان اجرا) */
    if (ml2out && ml2out.diff && !opt.noClassify) { try { require('./ml2_classify.js').classifyLog(ml2out.diff, { run: name, recs: ml2recs }); } catch (e) { ml2out.classifyError = String(e && e.message || e); } }
    if ((opt.ml2diff || process.env.LLA_ML2_DIFF) && ml2out) { const dd = opt.ml2diff || process.env.LLA_ML2_DIFF; fs.mkdirSync(dd, { recursive: true }); fs.writeFileSync(path.join(dd, String(name).replace(/[\\/]/g, '_') + '.ml2diff.json'), JSON.stringify({ run: name, rec: ml2.recFile || null, diff: ml2out.diff, failed: Object.values(ml2out.sessions || {}).map(x => x.failed) }, null, 1)); } }
  /* دورِ ۳۱ (bind): p — صفحهٔ همان اجرا برای آزمونی که با opt.upto تا نوبتی بازپخش می‌کند و سپس وضع را می‌خواند (بی اثر بر دامپ/دیف) */
  return { held, name, flavour: F, turns, map, unmatched, harness: { lost, restored: lost.restored || [] }, errors, close: () => ctx.close(), page: p, p, calls, ml2: ml2out };   /* page/calls: افزوده در دورِ ۳۱ (prior) برای آزمون‌ها؛ دامپ آن‌ها را نمی‌نویسد */
}
const replayRun = BOOT.guarded(replayRunOnce);

/* ———— دامپ: دلتای d ———— */
function deltaTurns(turns) { let prev = {}; return turns.map(t => { const d = t.d || {}, o = {}; Object.keys(d).forEach(k => { const s = JSON.stringify(d[k]); if (s !== prev[k]) o[k] = d[k]; prev[k] = s; }); return Object.assign({}, t, { d: o }); }); }
function undelta(turns) { let cur = {}; return turns.map(t => { cur = Object.assign({}, cur, t.d || {}); return Object.assign({}, t, { d: cur }); }); }

/* ———— هنجارسازی برای سنجش: شناسه‌ها به ترتیبِ پیدایش، زمان‌ها ———— */
function normalizer() { const ids = {}; let n = 0; const lab = (id) => ids[id] || (ids[id] = 'PID' + (++n));
  return (v) => { if (v == null) return v; let s = typeof v === 'string' ? v : JSON.stringify(v);
    s = s.replace(PID, lab).replace(/\b([a-z]{1,6}_(?:[a-z]_)?)m[a-z0-9]{9,}\b/g, '$1#').replace(/\b(it\d+_)[a-z0-9]{4}\b/g, '$1#').replace(/\bprc_[a-z0-9]+\b/g, 'prc_#').replace(/\b(o|r|n)1[78]\d{11}\b/g, '$1#')
      .replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z?/g, 'ISO').replace(/\bachat_[a-z0-9]+\b/g, 'achat_#').replace(/copy:[a-z0-9]+/g, 'copy:#').replace(/\bca[0-9][0-9a-z]{3,}\b/g, 'ca#').replace(/[^"'\s«»=]*learning-architecture\.html/g, 'PAGEFILE').replace(/page: [^"\]]+/g, 'page: P').replace(/\b(ses|sess|s)_[a-z0-9]{6,}\b/g, '$1_#');
    /* ml2 S5 (ruling Q3): شناسه‌های زمان‌دارِ کوتاه — corr29 «c1_mvpauoq5» (میلی‌ثانیه به مبنای ۳۶، ۵ تا ۸ نویسه) و «past32_20261026170939872_0» (مُهرِ میلی‌ثانیه) —
       میانِ دو بازپخشِ همان ساخت فرق دارند (زمانِ دیواری درونِ یک گام) */
    if (!process.env.LLA_DIFF_NO_TIMEIDS) s = s.replace(/\b([a-z]{1,6}\d{0,3}_)m[0-9a-z]{5,8}\b/g, '$1#').replace(/\b([a-z]+\d*_)\d{17}(_\d+)\b/g, '$1#$2');   /* LLA_DIFF_NO_TIMEIDS: switched off (only for the proof in test_ml2_replay.js «norm») */
    s = s.replace(/(^|[^0-9۰-۹])[0-9۰-۹]{2}:[0-9۰-۹]{2}(?![0-9۰-۹:])/g, '$1HH:MM');   /* ساعت و دقیقهٔ روز (زمانِ دیواریِ دونده در هر گام فقط تا چند ثانیه بازسازی‌پذیر است) */
    return s; }; }
const FIELDS_ABC = ['e', 'err', 'v', 'a', 's', 'm', 't', 'rem', 'o', 'k', 'x', 'pe', 'shotjs'], FIELDS_D = ['e', 'err', 'n', 'v', 'a', 'x', 'pe'];

/* علتِ ناهمانیِ یک نوبت با مرجع (از شواهدِ خودِ نوبت؛ هر علت یک برچسبِ ثابت) */
const CAUSE = {
  order: 'ORDER — same content, different order (records or same-second events created by asynchronous work; the order follows sub-second timing of the original machine)',
  window: 'TIMING — the chat window at the 500 ms capture: a model reply or page line arrived before the capture in one run and after it in the other',
  unmatched: 'REPLY — the page sent a prompt whose recorded reply is not in the fixture (the original page sent a different prompt at this point)',
  restart: 'RESTART — the runner restarted the harness at a point it did not record (group B pids.txt lists more starts than the run has hooks)',
  rawprobe: 'PROBE — the runner\'s own probe prints a raw slice of the store that starts inside a timestamp or a random id',
  domattr: 'DOM — an empty attribute left by a highlight in the original run (style="")',
  carry: 'CARRY — follows from an earlier non-reproducing turn of the same run (same divergence still visible)',
};
const lines = (v) => String(v == null ? '' : v).split(/(?:⏎|\n|\\n| \/ |[\[\]{}",|¦·])+/).map(x => x.trim()).filter(Boolean);
/* علت‌های دیده‌شده با بررسیِ دستی (هر یک با شاهدش؛ فقط برای نوبتی که آشکارساز علتی نیافت) */
const MANUAL = {
  'A_s01#315': 'CARRY — the turn-284 TIMING divergence of this run put one more user line before this point, so her message ids are shifted by one (u23 ⇒ u24); text and records are the same',
  'A_s01#325': 'CARRY — same shift of message ids as turn 315 (u27 ⇒ u28)', 'A_s01#330': 'CARRY — same shift of message ids as turn 315 (u27 ⇒ u28)',
  'C_s22#29': CAUSE.rawprobe + ' (millisecond tail of a timestamp)', 'C_s22#39': CAUSE.rawprobe + ' (tail of a random record id)',
  'D_s35#50': CAUSE.rawprobe + ' (milliseconds of a timestamp)', 'D_s37#47': CAUSE.rawprobe, 'D_s37#49': CAUSE.rawprobe, 'D_s37#52': CAUSE.rawprobe, 'D_s37#55': CAUSE.rawprobe,
};
function cause(fx, k, rr, dr, unm, fl, nR, nD) {
  const cmd = fx.steps[k] || {}, why = [];
  if (unm && unm.length) why.push(CAUSE.unmatched + ' [' + unm.length + ' call(s)]');
  if (rr && rr.err && /bad ctl json/.test(rr.err)) why.push('runner control file was not valid JSON (no action in both)');
  const ord = fl && fl.length && fl.every(f => { const a = lines(nR(rr[f])).sort().join('\n'), b = lines(nD(dr[f])).sort().join('\n'); return a === b; });
  if (ord) why.push(CAUSE.order);
  if (!ord && fl && fl.indexOf('m') >= 0) { const a = (rr.m || []).map(x => nR(x)), b = (dr.m || []).map(x => nD(x)); const A = a.join('\u0001'), B = b.join('\u0001');
    const shifted = [1, 2, 3, 4].some(d => a.slice(d).join('\u0001') === b.slice(0, b.length - d).join('\u0001') || b.slice(d).join('\u0001') === a.slice(0, a.length - d).join('\u0001'));
    if (shifted || (A && B && (A.indexOf(b.slice(0, 3).join('\u0001')) >= 0 || B.indexOf(a.slice(0, 3).join('\u0001')) >= 0))) why.push(CAUSE.window); }
  if (fl && fl.length === 1 && fl[0] === 'e' && /style=""/.test(String(rr.e || '')) && String(rr.e).replace(/ style=""/g, '') === String(dr.e || '').replace(/ style=""/g, '')) why.push(CAUSE.domattr);
  return why.join('; ');
}

async function cmdDump(args) {
  const out = args.out; fs.mkdirSync(out, { recursive: true });
  const names = args.only ? args.only.split(',') : allRuns(); const jobs = +(args.jobs || process.env.LLA_BROWSER_JOBS || 1);
  const b = await BOOT.chromium.launch(); let i = 0; const fails = [];
  const one = async (name) => { const t0 = Date.now(); let r;
    try { r = await replayRun(b, name, { rich: !args['no-rich'] }); } catch (e) { fails.push(name + ': ' + e.message); fs.writeFileSync(path.join(out, name + '.dump.json'), JSON.stringify({ name, invalid: String(e.message) })); console.log('INVALID', name, e.message.slice(0, 200)); return; }
    const o = { name, flavour: r.flavour, held: r.held, dist: FILE, at: new Date().toISOString(), secs: Math.round((Date.now() - t0) / 1000), unmatched: r.unmatched, harness: r.harness, turns: deltaTurns(r.turns) };
    await r.close().catch(() => { }); fs.writeFileSync(path.join(out, name + '.dump.json'), JSON.stringify(o)); console.log('dumped', name, r.turns.length, 'turns', o.secs + 's', 'unmatched', r.unmatched.length); };
  const q = names.slice(); await Promise.all(Array.from({ length: Math.max(1, jobs) }, async () => { while (q.length) await one(q.shift()); }));
  await b.close(); if (fails.length) { console.log('FAILED:\n' + fails.join('\n')); process.exitCode = 1; }
}

/* بازتولید: دامپ ⇔ مرجعِ دورِ ۳۱ */
function cmdRef(args) {
  const dir = args.dump, names = args.only ? args.only.split(',') : allRuns(), rows = [], sum = { runs: 0, turns: 0, same: 0, diff: 0, invalid: 0, missing: 0 };
  for (const name of names) { const f = path.join(dir, name + '.dump.json'); if (!fs.existsSync(f)) { sum.missing++; rows.push({ name, missing: true }); continue; }
    const D = JSON.parse(fs.readFileSync(f, 'utf8')); sum.runs++; if (D.invalid) { sum.invalid++; rows.push({ name, invalid: D.invalid }); continue; }
    const fx = loadFx(name), R = loadRef(name).ref, FL = fx.flavour === 'D' ? FIELDS_D : FIELDS_ABC; const nR = normalizer(), nD = normalizer();
    const refTurns = []; R.forEach((x, k) => { if (!fx.steps[k] || fx.steps[k].ins) return; refTurns.push({ k, x }); });
    const byC = {}; D.turns.forEach(t => { byC[t.c] = t; });
    refTurns.forEach((rt, j) => { const c = j + 1, t = byC[c]; sum.turns++;
      if (!rt.x) { rows.push({ name, c, k: rt.k, fields: ['(no reference: the runner\'s harness wrote no out/sN.json for this control)'], why: 'no reference output for this control' }); sum.diff++; return; }
      if (rt.x.exit === undefined && JSON.stringify(rt.x) === '{}') { sum.same++; return; }
      if (!t) { rows.push({ name, c, k: rt.k, fields: ['(not reached in the replay)'], why: 'replay stopped before this turn' }); sum.diff++; return; }
      const bad = []; FL.forEach(fl => { const a = nR(rt.x[fl]), b = nD(t.r[fl]); if ((a == null ? '' : a) !== (b == null ? '' : b)) bad.push(fl); });
      const unm = (D.unmatched || []).filter(u => u.at === rt.k + 1);
      if (!bad.length) { sum.same++; return; } sum.diff++;
      const ex = bad.slice(0, 3).map(fl => { const a = String(nR(rt.x[fl]) || ''), b = String(nD(t.r[fl]) || ''); let i = 0; while (i < a.length && a[i] === b[i]) i++; return fl + ': ref «' + a.slice(Math.max(0, i - 40), i + 80) + '» ≠ replay «' + b.slice(Math.max(0, i - 40), i + 80) + '»'; });
      rows.push({ name, c, k: rt.k, fields: bad, ex, why: cause(fx, rt.k, rt.x, t.r, unm, bad, nR, nD) }); }); }
  /* بی علتِ خودش و پشتِ سرِ نوبتِ ناهمانِ همان اجرا با همان فیلدها ⇒ دنبالهٔ همان واگرایی */
  rows.forEach(r => { if (r.c && !r.why && MANUAL[r.name + '#' + r.c]) r.why = MANUAL[r.name + '#' + r.c]; });
  rows.forEach((r, i) => { const p = rows[i - 1]; if (r.c && !r.why && p && p.name === r.name && p.c === r.c - 1 && p.fields.some(f => r.fields.indexOf(f) >= 0)) r.why = CAUSE.carry + ' (from turn ' + (p.from || p.c) + ')', r.from = p.from || p.c; });
  const md = ['# C206 — reproduction of the round-31 page output on ' + (args.label || 'this dist'), '', '| | |', '|---|---|', ...Object.keys(sum).map(k => '| ' + k + ' | ' + sum[k] + ' |'), '',
    '## Every turn that did not reproduce', '', '| run | turn (ctl) | fields | cause | first difference |', '|---|---|---|---|---|',
    ...rows.filter(r => r.c).map(r => '| ' + r.name + ' | ' + r.c + ' | ' + r.fields.join(',') + ' | ' + (r.why || '?') + ' | ' + (r.ex || []).join(' ‖ ').replace(/\|/g, '¦').replace(/\n/g, '⏎').slice(0, 600) + ' |'),
    '', '## Runs that did not replay', '', ...rows.filter(r => !r.c).map(r => '- ' + r.name + ': ' + (r.invalid || 'missing dump'))];
  if (args.report) fs.writeFileSync(args.report, md.join('\n') + '\n');
  if (args.json) fs.writeFileSync(args.json, JSON.stringify({ sum, rows }, null, 1));
  console.log(JSON.stringify(sum));
  return { sum, rows };
}

/* سطرهای 📜، 🎯 ِ fcast، «امروز» و موعدها به‌صورتِ مجموعه سنجیده می‌شوند: ترتیبِ رکوردها و رویدادهایی که کارهای ناهم‌زمانِ یک گام می‌سازند به زمانِ ماشین
   بسته است (دو بازپخشِ همان ساخت در ۷۲۲ نوبتِ 📜 فقط در ترتیب جدا بودند)؛ هر سطرِ افزوده، کاسته یا عوض‌شده دیده می‌شود، جابه‌جاییِ ترتیب نه — ترتیبِ متنِ
   صفحه در r.x / r.e ِ همان نوبت‌ها هنوز سنجیده می‌شود */
const SETS = { log: 1, fcast: 1, today: 1, dates: 1 };
const canon = (k, v) => { if (!SETS[k] || v == null) return v; const srt = (a) => Array.isArray(a) ? a.slice().sort() : a;
  if (k === 'log' && typeof v === 'object' && !Array.isArray(v)) { const o = {}; Object.keys(v).sort().forEach(x => { o[x] = srt(v[x]); }); return o; } return srt(v); };
/* دیفِ دو دامپ، نوبت به نوبت (همهٔ فیلدهای r و d)؛ --exclude: نوبت‌هایی که بازتولید نمی‌شوند (به نام) */
function cmdDiff(args) {
  const [A, Bd] = args._; const ex = args.exclude ? JSON.parse(fs.readFileSync(args.exclude, 'utf8')) : null;
  const exSet = new Set(((ex && ex.rows) || ex || []).filter(r => r.c).map(r => r.name + '#' + r.c));
  const names = args.only ? args.only.split(',') : allRuns(), out = [], sum = { runs: 0, turns: 0, changed: 0, excluded: 0 };
  for (const name of names) { const fa = path.join(A, name + '.dump.json'), fb = path.join(Bd, name + '.dump.json'); if (!fs.existsSync(fa) || !fs.existsSync(fb)) { out.push({ name, note: 'missing dump' }); continue; }
    const a = JSON.parse(fs.readFileSync(fa, 'utf8')), b = JSON.parse(fs.readFileSync(fb, 'utf8')); sum.runs++;
    if (a.invalid || b.invalid) { out.push({ name, note: 'invalid: ' + (a.invalid || b.invalid) }); continue; }
    const ta = undelta(a.turns), tb = undelta(b.turns), n = Math.max(ta.length, tb.length), nA = normalizer(), nB = normalizer();
    for (let i = 0; i < n; i++) { const x = ta[i], y = tb[i]; const c = (x || y).c; sum.turns++;
      if (exSet.has(name + '#' + c)) { sum.excluded++; continue; }
      if (!x || !y) { out.push({ name, c, fields: ['(turn missing on one side)'] }); sum.changed++; continue; }
      const fields = [];
      Object.keys(Object.assign({}, x.r, y.r)).forEach(k => { if (nA(x.r[k]) !== nB(y.r[k])) fields.push({ f: 'r.' + k, a: nA(x.r[k]), b: nB(y.r[k]) }); });
      Object.keys(Object.assign({}, x.d, y.d)).forEach(k => { if (k === 'blocked') return; const a = nA(canon(k, x.d[k])), b = nB(canon(k, y.d[k])); if (a !== b) fields.push({ f: 'd.' + k, a, b }); });
      if (fields.length) { sum.changed++; out.push({ name, c, fields }); } } }
  const short = (s) => String(s == null ? '' : s).replace(/\n/g, '⏎').replace(/\|/g, '¦');
  const dpart = (f) => { const a = short(f.a), b = short(f.b); let i = 0; while (i < a.length && a[i] === b[i]) i++; return f.f + ': «' + a.slice(Math.max(0, i - 50), i + 120) + '» ⇒ «' + b.slice(Math.max(0, i - 50), i + 120) + '»'; };
  const md = ['# C206 whole-tour diff', '', 'base: ' + A, 'new: ' + Bd, '', JSON.stringify(sum), '', '| run | turn | changed fields | first difference per field |', '|---|---|---|---|',
    ...out.filter(r => r.c).map(r => '| ' + r.name + ' | ' + r.c + ' | ' + r.fields.map(f => f.f || f).join(', ') + ' | ' + r.fields.filter(f => f.f).map(dpart).join(' ‖ ').slice(0, 1500) + ' |'),
    '', ...out.filter(r => !r.c).map(r => '- ' + r.name + ': ' + r.note)];
  if (args.report) fs.writeFileSync(args.report, md.join('\n') + '\n');
  if (args.json) fs.writeFileSync(args.json, JSON.stringify({ sum, out }, null, 1));
  console.log(JSON.stringify(sum)); return { sum, out };
}

/* NONREPRO.json: نوبت‌هایی که بازتولید نمی‌شوند (ref) + نوبت‌هایی که دو بازپخشِ همان ساخت یکسان نمی‌دهند (diff ِ دو دامپِ BASE) — به نام، با علت */
function cmdNonrepro(args) {
  const R = JSON.parse(fs.readFileSync(args.ref, 'utf8')), Dd = args.det ? JSON.parse(fs.readFileSync(args.det, 'utf8')) : { out: [], sum: {} };
  const rows = [], seen = {};
  R.rows.filter(r => r.c).forEach(r => { const k = r.name + '#' + r.c; seen[k] = 1; rows.push({ name: r.name, c: r.c, fields: r.fields, kind: 'not reproduced', cause: r.why || 'UNEXPLAINED — first divergence of this run; root not identified (see the first-difference column of the report)' }); });
  (Dd.out || []).filter(r => r.c).forEach(r => { const k = r.name + '#' + r.c; const f = r.fields.map(x => x.f || x); if (seen[k]) { const x = rows.find(y => y.name + '#' + y.c === k); x.nondet = f; return; }
    rows.push({ name: r.name, c: r.c, fields: f, kind: 'nondeterministic', cause: 'NONDET — two replays of the same build differ here (asynchronous work finishing in a different order under machine load)' }); });
  rows.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : a.c - b.c);
  const o = { round: 31, base: args.label || '', rule: 'C206: these turns, and only these, are excluded BY NAME (run + turn) from every fixer\'s whole-tour diff (tour1_r31_fullreplay.js diff --exclude this file)',
    reproduction: R.sum, determinism: Dd.sum, count: rows.length, rows };
  fs.writeFileSync(args.out, JSON.stringify(o, null, 1)); console.log(JSON.stringify({ count: rows.length, notReproduced: rows.filter(r => r.kind !== 'nondeterministic').length, nondet: rows.filter(r => r.kind === 'nondeterministic').length }));
}
function parseArgs(a) { const o = { _: [] }; for (let i = 0; i < a.length; i++) { if (a[i].startsWith('--')) { const k = a[i].slice(2); if (i + 1 < a.length && !a[i + 1].startsWith('--')) o[k] = a[++i]; else o[k] = true; } else o._.push(a[i]); } return o; }
if (require.main === module) {
  const [cmd, ...rest] = process.argv.slice(2); const args = parseArgs(rest);
  (cmd === 'dump' ? cmdDump(args) : cmd === 'ref' ? Promise.resolve(cmdRef(args)) : cmd === 'diff' ? Promise.resolve(cmdDiff(args)) : cmd === 'nonrepro' ? Promise.resolve(cmdNonrepro(args)) : Promise.reject(new Error('usage: dump|ref|diff|nonrepro')))
    .catch(e => { console.error(e.stack || e); process.exit(2); });
}
module.exports = { ml2Of, replayRun, replayRunOnce, loadFx, loadRef, allRuns, cmdRef, cmdDiff, normalizer, FX };
