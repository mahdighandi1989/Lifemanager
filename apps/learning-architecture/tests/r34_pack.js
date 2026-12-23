// تورِ پولیا، دستهٔ ۱، دورِ ۳۴ — همان r33_pack.js (با ridq) برای T/round34{A,B,C,D} ⇒ tests/fixtures/r34_tour/ (فقط با LLA_PACK_ONLY؛ بی INDEX ِ مشترک).
//  پوسته است، نه رونوشت: متنِ r33_pack.js خوانده می‌شود، «round33» ⇒ «round34» و «r33_tour» ⇒ «r34_tour»، و همان کد با همین __dirname اجرا می‌شود.
//  اجرا: LLA_PACK_ONLY=A_s09,B_nB3 node r34_pack.js [T]
const fs = require('fs'), path = require('path'), Module = require('module');
const SRC = fs.readFileSync(path.join(__dirname, 'r33_pack.js'), 'utf8').replace(/round33/g, 'round34').replace(/r33_tour/g, 'r34_tour').replace(/round: 33/g, 'round: 34');
const m = new Module(path.join(__dirname, 'r34_pack.js'), module); m.filename = path.join(__dirname, 'r34_pack.js'); m.paths = Module._nodeModulePaths(__dirname);
m._compile(SRC, m.filename);
