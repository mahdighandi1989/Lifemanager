// تورِ پولیا، دستهٔ ۱، دورِ ۳۵ — همان r33_pack.js (با ridq) برای T/round35{A,B,C,D} ⇒ tests/fixtures/r35_tour/ (فقط با LLA_PACK_ONLY؛ بی INDEX ِ مشترک — هر fixer اجراهای خودش را می‌بندد).
//  پوشش، نه رونوشت: متنِ r33_pack.js خوانده می‌شود، فقط «round33 ⇒ round35» و «r33_tour ⇒ r35_tour» عوض می‌شود و در همین پوشه اجرا می‌شود (یک تعریف برای قالبِ fixture).
//  اجرا: LLA_PACK_ONLY=C_aC3,B_dB1 node r35_pack.js [T]
const fs = require('fs'), path = require('path'), Module = require('module');
const src = fs.readFileSync(path.join(__dirname, 'r33_pack.js'), 'utf8').replace(/round33/g, 'round35').replace(/r33_tour/g, 'r35_tour').replace(/r33_pack\.js/g, 'r35_pack.js').replace(/round: 33/g, 'round: 35');
const m = new Module(path.join(__dirname, 'r35_pack_inner.js'), module); m.filename = path.join(__dirname, 'r35_pack_inner.js'); m.paths = module.paths;
m._compile(src, m.filename);
