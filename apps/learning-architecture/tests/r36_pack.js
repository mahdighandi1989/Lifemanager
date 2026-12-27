// Pólya tour batch 1, round 36 (rebuild37) — the same r33_pack.js (with ridq) for T/round36{A,B,C,D} ⇒ tests/fixtures/r37_<family>/ via LLA_PACK_OUT
//  (default tests/fixtures/r36_tour). Only with LLA_PACK_ONLY; no shared INDEX — each rebuilder packs its own runs.
//  A wrapper, not a copy: r33_pack.js is read, only «round33 ⇒ round36» and «r33_tour ⇒ r36_tour» change, and it runs in this folder (one fixture format).
//  Run: LLA_PACK_ONLY=B_nB1,D_aD2 LLA_PACK_OUT=tests/fixtures/r37_date37 node r36_pack.js [T]
const fs = require('fs'), path = require('path'), Module = require('module');
const src = fs.readFileSync(path.join(__dirname, 'r33_pack.js'), 'utf8').replace(/round33/g, 'round36').replace(/r33_tour/g, 'r36_tour').replace(/r33_pack\.js/g, 'r36_pack.js').replace(/round: 33/g, 'round: 36')
  /* round-36 kits name attachments under T/round36A/ that the runner kept only in round35A (same file) ⇒ read that copy */
  .replace("fs.readFileSync(x.path).toString('base64')", "fs.readFileSync(fs.existsSync(x.path) ? x.path : x.path.replace('/round36', '/round35')).toString('base64')");
const m = new Module(path.join(__dirname, 'r36_pack_inner.js'), module); m.filename = path.join(__dirname, 'r36_pack_inner.js'); m.paths = module.paths;
m._compile(src, m.filename);
