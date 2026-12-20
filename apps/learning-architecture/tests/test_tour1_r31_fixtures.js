// C206 (۱) (تورِ پولیا، دورِ ۳۱، «harness») — fixtureهای یخ‌زدهٔ هر ۱۱۲ اجرای دورِ ۳۱ در گیت سالم‌اند (بی مرورگر؛ سریع).
//  هر اجرا: <G>_<sid>.json (قالبِ tour1_r28_replay.js + flavour/st/rt/pids/terr) و <G>_<sid>.ref.json.gz (خروجیِ صفحه در اجرای دونده، نوبت به نوبت).
//  وارسی: ۱۱۲ اجرا (A ۲۱، B ۳۴، C ۲۱، D ۳۶) همان که DECISIONS_R31 «Results» می‌شمارد؛ هر پرونده خوانا؛ طولِ آرایه‌ها هم‌خوان؛ هر نسخهٔ خراشِ قلمرو تعریف‌شده؛
//  هیچ نشانیِ ایمیل (هیچ گونه) و هیچ پیوندِ نمادین؛ و ابزارِ tour1_r31_fullreplay.js بار می‌شود و هنجارسازی‌اش شناسه/زمان/مسیر را یکی می‌کند.
//  بدل (C136): متنی با «@» که ایمیل نیست («۲ @ ۳») گیر نمی‌دهد؛ «x@y.co» گیر می‌دهد.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const DIR = path.join(__dirname, 'fixtures', 'r31_tour');
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const errors = [], info = {};
const chk = (c, m) => { if (!c) errors.push(m); };
try {
  chk(EMAIL.test('x@y.co') && !EMAIL.test('۲ @ ۳') && !EMAIL.test('@dev'), 'e-mail detector and its look-alikes');
  const idx = JSON.parse(fs.readFileSync(path.join(DIR, 'INDEX.json'), 'utf8'));
  const by = { A: 0, B: 0, C: 0, D: 0 }; idx.list.forEach(x => by[x.flavour]++);
  info.runs = idx.list.length; info.by = by;
  chk(idx.list.length === 112 && by.A === 21 && by.B === 34 && by.C === 21 && by.D === 36, 'all 112 round-31 runs are packed (A 21, B 34, C 21, D 36): ' + JSON.stringify(by));
  let turns = 0, bytes = 0;
  fs.readdirSync(DIR).forEach(f => { const st = fs.lstatSync(path.join(DIR, f)); chk(!st.isSymbolicLink(), 'no symlink in the fixtures: ' + f); bytes += st.size;
    const raw = f.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(path.join(DIR, f))).toString('utf8') : fs.readFileSync(path.join(DIR, f), 'utf8');
    const m = EMAIL.exec(raw); chk(!m, 'no e-mail address in ' + f + (m ? ' (' + m[0].replace(/@.*/, '@…') + ')' : '')); });
  idx.list.forEach(x => {
    const fx = JSON.parse(fs.readFileSync(path.join(DIR, x.name + '.json'), 'utf8'));
    const ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(DIR, x.name + '.ref.json.gz'))).toString('utf8'));
    chk(fx.flavour === x.flavour && Array.isArray(fx.steps) && fx.steps.length === x.steps, x.name + ': steps');
    chk(fx.replies.length === fx.keys.length && fx.rt.length === fx.replies.length, x.name + ': replies/keys/rt aligned');
    chk(fx.st.length === fx.steps.length && ref.ref.length === fx.steps.length, x.name + ': st/ref aligned with steps');
    chk(fx.t0 && (fx.flavour === 'A' || fx.flavour === 'D' || fx.t0real), x.name + ': clock');
    const tn = fx.steps.filter(s => s.terr).map(s => s.terr).concat(fx.terr0 ? [fx.terr0] : []);
    tn.forEach(n => chk(fx.terr && fx.terr[n] && fx.terr[n].ops.length, x.name + ': scratch build ' + n + ' defined'));
    const nt = ref.ref.filter((r, k) => r && !fx.steps[k].ins).length; turns += nt;
    chk(nt === x.turns, x.name + ': turn count ' + nt + ' vs index ' + x.turns);
  });
  info.turns = turns; info.mb = +(bytes / 1048576).toFixed(1);
  const R = require('./tour1_r31_fullreplay.js'), n = R.normalizer();
  const a = n('pb_l_abc1234 2026-12-18T15:16:00.000Z achat_x1y2z3 ca1itv file:///x/dist/learning-architecture.html'), b = R.normalizer()('pb_l_zzz9999 2026-12-18T09:00:00.000Z achat_q9 ca15l6 /tmp/s/round31C/tC1_build/learning-architecture.html');
  chk(a === b, 'normalizer: ids, ISO times, chat ids, copy-ask ids and page paths ' + a + ' ≠ ' + b);
} catch (e) { errors.push('exception: ' + (e.stack || e)); }
console.log(JSON.stringify(info));
if (errors.length) { console.log('FAIL:\n' + errors.slice(0, 40).join('\n')); process.exit(1); } else console.log('NO ERRORS');
