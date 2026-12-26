// تورِ پولیا، دستهٔ ۱، دورِ ۳۶ — همان r33_pack.js (با ridq) برای T/round36{A,B,C,D} ⇒ tests/fixtures/r36_tour/ (فقط با LLA_PACK_ONLY؛ بی INDEX ِ مشترک — هر fixer اجراهای خودش را می‌بندد).
//  پوشش، نه رونوشت: متنِ r33_pack.js خوانده می‌شود، فقط «round33 ⇒ round36» و «r33_tour ⇒ r36_tour» عوض می‌شود و در همین پوشه اجرا می‌شود (یک تعریف برای قالبِ fixture).
//  اجرا: LLA_PACK_ONLY=C_aC3,B_dB1 node r36_pack.js [T]
const fs = require('fs'), path = require('path'), Module = require('module');
const src = fs.readFileSync(path.join(__dirname, 'r33_pack.js'), 'utf8').replace(/round33/g, 'round36').replace(/r33_tour/g, 'r36_tour').replace(/r33_pack\.js/g, 'r36_pack.js').replace(/round: 33/g, 'round: 36')
  /* round-36 kits name attachments under T/round36A/ that the runner kept only in round35A (same file) ⇒ read that copy */
  .replace("fs.readFileSync(x.path).toString('base64')", "fs.readFileSync(fs.existsSync(x.path) ? x.path : x.path.replace('/round36', '/round35')).toString('base64')");
const m = new Module(path.join(__dirname, 'r36_pack_inner.js'), module); m.filename = path.join(__dirname, 'r36_pack_inner.js'); m.paths = module.paths;
m._compile(src, m.filename);
