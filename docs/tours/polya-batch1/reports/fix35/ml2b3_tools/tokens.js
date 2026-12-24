// ml2-b3: real Gemini tokens of a recorded run — usageMetadata of the accepted call of each record (first attempts of retried records are not
// recorded with their usage, so they are NOT in these sums; the count of retried records is printed). usage: node tokens.js <dir>
const fs = require('fs'), path = require('path'), d = process.argv[2];
let n = 0, tot = 0, inp = 0, out = 0, th = 0, retried = 0, noUsage = 0;
for (const f of fs.readdirSync(d)) { if (!/\.json$/.test(f) || f[0] === '_') continue; const r = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); n++;
  if ((r.tries || []).length > 1) retried++; const u = r.usage; if (!u) { noUsage++; continue; }
  tot += u.totalTokenCount || 0; inp += u.promptTokenCount || 0; out += u.candidatesTokenCount || 0; th += u.thoughtsTokenCount || 0; }
console.log(JSON.stringify({ dir: path.basename(d), records: n, total: tot, in: inp, out, thoughts: th, retried_records: retried, no_usage: noUsage }));
