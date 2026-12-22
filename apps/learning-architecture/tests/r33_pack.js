// تورِ پولیا، دستهٔ ۱، دورِ ۳۳ — همان r32_pack.js برای T/round33{A,B,C,D} ⇒ tests/fixtures/r33_tour/ (فقط با LLA_PACK_ONLY؛ بی INDEX ِ مشترک — FIX33).
//  یک منطق، یک تعریف: متنِ r32_pack.js خوانده و فقط نامِ دور (round32 ⇒ round33، r32_tour ⇒ r33_tour) عوض می‌شود؛ قالبِ fixture همان است.
//  اجرا: LLA_PACK_ONLY=A_s08,B_s14 node tests/r33_pack.js [T]
const fs = require('fs'), path = require('path'), Module = require('module');
const src = fs.readFileSync(path.join(__dirname, 'r32_pack.js'), 'utf8').replace(/round32/g, 'round33').replace(/r32_tour/g, 'r33_tour').replace(/round: 32/g, 'round: 33');
const f = path.join(__dirname, 'r32_pack.js'), m = new Module(f, module); m.filename = f; m.paths = Module._nodeModulePaths(__dirname); m._compile(src, f);
