// Pólya tour batch 1, rebuild37 · dossier37 — the same r33_pack.js (with ridq) for T/round36{A,B,C,D} ⇒ tests/fixtures/r37_dossier37/ (LLA_PACK_OUT overrides).
//  A wrapper, not a copy: r33_pack.js is read, only «round33 ⇒ round36» changes; attachments the round-36 kits name under T/round36X/ that the runner
//  kept only in round35X are read from that copy (same file). Only with LLA_PACK_ONLY; no shared INDEX.
//  Run: LLA_PACK_ONLY=C_s25,A_oA1 node tests/r37_dossier37_pack.js [T]
const fs = require('fs'), path = require('path'), Module = require('module');
process.env.LLA_PACK_OUT = process.env.LLA_PACK_OUT || path.join(__dirname, 'fixtures', 'r37_dossier37');
const src = fs.readFileSync(path.join(__dirname, 'r33_pack.js'), 'utf8').replace(/round33/g, 'round36').replace(/r33_tour/g, 'r37_dossier37').replace(/r33_pack\.js/g, 'r37_dossier37_pack.js').replace(/round: 33/g, 'round: 36')
  .replace("fs.readFileSync(x.path).toString('base64')", "fs.readFileSync(fs.existsSync(x.path) ? x.path : x.path.replace('/round36', '/round35')).toString('base64')")
  /* the round-36 C kit opened the tool scratch build kept under round35C (page.path) ⇒ the same territory build names */
  .replace("/round36C\\/(tC1_build3?)\\//", "/round3[56]C\\/(tC1_build3?)\\//");
const m = new Module(path.join(__dirname, 'r37_dossier37_pack_inner.js'), module); m.filename = path.join(__dirname, 'r37_dossier37_pack_inner.js'); m.paths = module.paths;
m._compile(src, m.filename);
