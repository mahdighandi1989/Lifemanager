// تورِ پولیا، دستهٔ ۱، دورِ ۳۲ — بسته‌بندیِ اجراهای دورِ ۳۲ (ابزار؛ آزمون نیست). همان r31_pack.js، با round32 و tests/fixtures/r32_tour/.
//  فقط با LLA_PACK_ONLY (یک فایل برای هر اجرا، بی INDEX ِ مشترک — چند fixer هم‌زمان می‌بندند): LLA_PACK_ONLY=B_s19,D_s31 node tests/r32_pack.js [T]
//  بازپخش: tour1_r31_fullreplay.js نامِ «../r32_tour/<G>_<sid>» را می‌خواند (FX/../r32_tour).
const fs = require('fs'), path = require('path');
if (!process.env.LLA_PACK_ONLY) { console.error('r32_pack: set LLA_PACK_ONLY=<G>_<sid>,… (no shared INDEX in r32_tour)'); process.exit(2); }
process.env.LLA_PACK_OUT = process.env.LLA_PACK_OUT || path.join(__dirname, 'fixtures', 'r32_tour');
const src = fs.readFileSync(path.join(__dirname, 'r31_pack.js'), 'utf8').replace(/round31/g, 'round32');
new Function('require', '__dirname', '__filename', 'process', 'module', src)(require, __dirname, path.join(__dirname, 'r31_pack.js'), process, module);
