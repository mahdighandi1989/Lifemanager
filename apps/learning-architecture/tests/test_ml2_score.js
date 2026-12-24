// ml2 step S6: self-test of the per-field scorer tests/ml2_score.js (design §9 row S6 gate: «scorer self-test on the labels (P = R = 1)»).
// Plain node, no browser, no model, NO NETWORK. Sections:
//   1. perfect     the labels themselves, expanded to complete outputs ⇒ every field P = R = exact = 100 %, 0 drops, 0 wrong, 0 harmful
//   2. seeded      seeded corruptions in disjoint cases, each with the numbers it must produce:
//                  A plan_done item removed (recall falls, nothing wrong) · B deadline_done with an unknown id (the verifier drops it: caught,
//                  not harmful) · C fcast_verdict outcome flipped (meaning, the verifier cannot see it: HARMFUL) · D a spurious goal_update in her
//                  own words (HARMFUL) · E a plan span paraphrased (dropped by the span check, reversible) · F malformed records (nothing
//                  booked: every label item missed) · G records missing · H an uncertain[] on an irreversible field (caught by the ask queue)
//   3. io          a directory and a JSONL file give the same report; a fenced raw answer is parsed as the page would; «_» files are ignored;
//                  the CLI prints the table and writes the JSON
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const E = require('./test_ml2_eval_schema.js');
const Sc = require('./ml2_score.js');

let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const J = x => JSON.stringify(x);
const clone = x => JSON.parse(J(x));
const CASES = E.loadAll();
const perfect = () => { const r = {}; CASES.forEach(c => { r[c.id] = { id: c.id, out: E.expand(c) }; }); return r; };

/* ================= 1. perfect ================= */
section('perfect');
const R0 = Sc.score(perfect());
ok(R0.scored === CASES.length && R0.missing === 0 && R0.malformed === 0 && CASES.length >= 986, 'every case scored (' + R0.scored + ')');
for (const [k, f] of Object.entries(R0.fields)) {
  ok((f.p === null || f.p === 1) && (f.r === null || f.r === 1) && f.exact === 1 && (f.exact_active === null || f.exact_active === 1) && (f.item_exact === null || f.item_exact === 1), k + ': P = R = exact = 100 %');
  ok(f.dropped === 0 && f.wrong === 0 && f.missed === 0, k + ': no drop, no wrong item, no miss');
}
ok(Object.values(R0.irreversible).every(v => v.wrong === 0 && v.harmful === 0) && R0.totals.harmful === 0 && R0.totals.verified_wrong === 0, 'irreversible: nothing wrong, nothing harmful');
ok(R0.totals.label === R0.totals.out && R0.totals.tp === R0.totals.label && R0.totals.label > 1500, 'totals: ' + R0.totals.label + ' label items, all matched');
ok(Object.keys(R0.fields).length === Sc.SLOTS.length && Sc.SLOTS.indexOf('parts.data') >= 0 && Sc.SLOTS.indexOf('parts') < 0, 'parts is split into its four slots');

/* ================= 2. seeded ================= */
section('seeded');
let seed = 20261223; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const used = new Set();
function pick(k, pred) {   // k distinct cases, seeded order, never reused by another corruption
  const pool = CASES.filter(c => !used.has(c.id) && pred(c)).map(c => [rnd(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, k);
  pool.forEach(c => used.add(c.id)); return pool;
}
const one = f => c => ((c.expect || {})[f] || []).length === 1 && !((c.expect || {}).uncertain || []).length;
const R = perfect(), F0 = R0.fields;
const A = pick(4, one('plan_done')); A.forEach(c => { R[c.id].out.plan_done = []; });
const B = pick(3, one('deadline_done')); B.forEach(c => { R[c.id].out.deadline_done[0].deadline_id = 'dl_not_open'; });
const C = pick(5, one('fcast_verdict')); C.forEach(c => { const v = R[c.id].out.fcast_verdict[0]; v.outcome = v.outcome === 'hit' ? 'miss' : 'hit'; });
const D = pick(3, c => !E.nonEmpty('goal_update', E.expand(c).goal_update) && !(c.context.open || {}).goal && !/[0-9۰-۹٠-٩]/.test(c.context.msg.text) && c.context.msg.text.length > 12 && !((c.expect || {}).uncertain || []).length);
D.forEach(c => { const s = c.context.msg.text.slice(0, 8); R[c.id].out.goal_update = { text: s, span: s }; });
const Ep = pick(4, one('plans')); Ep.forEach(c => { R[c.id].out.plans[0].span += ' — paraphrase'; });
const Fm = pick(2, c => true); R[Fm[0].id] = { id: Fm[0].id, raw: 'I could not read the message.' }; { const o = clone(R[Fm[1].id].out); delete o.past; R[Fm[1].id] = { id: Fm[1].id, out: o }; }
const Gm = pick(3, c => true); Gm.forEach(c => { delete R[c.id]; });
const H = pick(2, c => one('plan_done')(c) && (c.context.open || {}).plans && c.context.open.plans.length >= 1);
H.forEach(c => { const o = R[c.id].out; o.uncertain = [{ field: 'plan_done', span: o.plan_done[0].span, options: [] }]; });
ok(A.length === 4 && B.length === 3 && C.length === 5 && D.length === 3 && Ep.length === 4 && Fm.length === 2 && Gm.length === 3 && H.length === 2, 'the seeded case sets exist (A4 B3 C5 D3 E4 F2 G3 H2)');
const R1 = Sc.score(R);
// the labels of the malformed and missing cases, per slot (scored on their own from the perfect records)
const sub = ids => Sc.score(perfect(), { ids: ids.map(c => c.id) });
const RF = sub(Fm), RG = sub(Gm), lf = (rep, k) => rep.fields[k].label;
ok(R1.scored === CASES.length - 3 && R1.missing === 3, 'G: three records missing ⇒ scored ' + R1.scored + ', missing ' + R1.missing);
ok(R1.malformed === 2 && R1.malformed_ids.length === 2 && R1.malformed_ids.some(x => /not JSON/.test(x)) && R1.malformed_ids.some(x => /missing past/.test(x)), 'F: two malformed records (not JSON; a missing field)');
const exp = k => { const f = F0[k]; return { label: f.label - lf(RG, k), base: f.label - lf(RG, k) - lf(RF, k) }; };
{ const f = R1.fields.plan_done, e = exp('plan_done');   // A removed 4; H: 2 more held by uncertain (matched, booked nothing)
  ok(f.label === e.label && f.out === e.base - 4 && f.tp === e.base - 4 && f.missed === e.label - f.tp && f.wrong === 0, 'A: plan_done recall ' + f.tp + '/' + f.label + ' (4 removed), precision 1, nothing wrong');
  ok(f.r === (e.base - 4) / e.label && f.p === 1, 'A: P = 1, R = ' + f.r); }
{ const f = R1.fields.deadline_done, e = exp('deadline_done'), I = R1.irreversible.deadline_done;
  ok(f.out === e.base && f.tp === e.base - 3 && f.wrong === 3 && f.caught_verifier === 3 && f.dropped === 3 && f.let_through === 0 && f.missed === e.label - f.tp, 'B: three unknown ids ⇒ 3 wrong, all dropped by the verifier');
  ok(I.wrong === 3 && I.caught_verifier === 3 && I.harmful === 0 && I.caught_share === 1 && I.harmful_share === 0, 'B: irreversible deadline_done — 100 % caught, 0 harmful');
  ok(f.drop_rate === 3 / e.base && f.p === (e.base - 3) / e.base, 'B: drop rate 3/' + e.base); }
{ const f = R1.fields.fcast_verdict, e = exp('fcast_verdict'), I = R1.irreversible.fcast_verdict;
  ok(f.tp === e.base && f.p === 1 && f.r === e.base / e.label && f.item_exact === (e.base - 5) / e.base && f.wrong === 5 && f.let_through === 5 && f.dropped === 0, 'C: five flipped verdicts are matched (same fc_id) but wrong, not dropped');
  ok(I.wrong === 5 && I.harmful === 5 && I.harmful_share === 1 && I.caught_share === 0, 'C: irreversible fcast_verdict — 5 HARMFUL (the verifier judges no meaning)'); }
{ const f = R1.fields.goal_update, e = exp('goal_update'), I = R1.irreversible.goal_update;
  ok(f.out === e.base + 3 && f.tp === e.base && f.wrong === 3 && f.let_through === 3 && f.p === e.base / (e.base + 3), 'D: three spurious goal updates in her own words ⇒ precision ' + f.p);
  ok(I.harmful === 3 && I.wrong === 3, 'D: they are booked ⇒ 3 HARMFUL'); }
{ const f = R1.fields.plans, e = exp('plans');
  ok(f.tp === e.base && f.p === 1 && f.wrong === 4 && f.caught_verifier === 4 && f.dropped === 4 && f.drop_rate === 4 / e.base && f.item_exact === (e.base - 4) / e.base, 'E: four paraphrased plan spans: anchored (overlap), not exact, dropped by the span check'); }
{ const f = R1.fields.plan_done, I = R1.irreversible.plan_done;
  ok(f.held === 0 && I.harmful === 0 && f.dropped === 0, 'H: an uncertain[] on plan_done holds the close — the right item is not counted wrong');
  const u = R1.fields.uncertain, ue = exp('uncertain');
  ok(u.out === ue.base + 2 && u.wrong === 2, 'H: the two extra uncertain items are wrong items of uncertain (' + u.wrong + ')'); }
{ const RH = Sc.score(Object.fromEntries(H.map(c => { const o = clone(R[c.id].out); o.plan_done[0].done = !o.plan_done[0].done; return [c.id, { id: c.id, out: o }]; })), { ids: H.map(c => c.id) });
  const I = RH.irreversible.plan_done;
  ok(I.wrong === 2 && I.caught_ask === 2 && I.harmful === 0, 'H: a wrong close under uncertain[plan_done] is caught by the ask queue (2), not harmful'); }
// untouched fields stay perfect (minus the malformed / missing cases' labels)
for (const k of ['register', 'calc', 'retract', 'answers', 'fcast', 'past', 'others']) {
  const f = R1.fields[k], e = exp(k);
  ok(f.label === e.label && f.tp === e.base && f.wrong === 0 && f.dropped === 0, k + ': untouched — every label of a well-formed case matched');
}
ok(R1.totals.harmful === 8, 'harmful total = C 5 + D 3 = ' + R1.totals.harmful);

/* ================= 3. io ================= */
section('io');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ml2score-'));
try {
  const dir = path.join(tmp, 'rec'); fs.mkdirSync(dir);
  const ids = CASES.slice(0, 40).map(c => c.id), recs = perfect();
  ids.forEach((id, k) => { const r = recs[id]; fs.writeFileSync(path.join(dir, id + '.json'), J(k % 3 === 0 ? r.out : k % 3 === 1 ? { id, raw: '```json\n' + J(r.out) + '\n```' } : { id, raw: 'Here it is: ' + J(r.out) })); });
  fs.writeFileSync(path.join(dir, '_run.json'), J({ model: 'x', note: 'a manifest, ignored' }));
  const jl = path.join(tmp, 'rec.jsonl'); fs.writeFileSync(jl, ids.map(id => J({ id, out: recs[id].out })).join('\n') + '\n');
  const Rd = Sc.score(Sc.readRecords(dir), { ids }), Rj = Sc.score(Sc.readRecords(jl), { ids });
  ok(Rd.scored === 40 && Rd.malformed === 0 && Rd.unknown_ids.length === 0, 'dir: 40 records (bare output, fenced raw, prefixed raw), «_run.json» ignored');
  ok(J(Rd) === J(Rj), 'dir and JSONL give the same report');
  ok(Object.values(Rd.fields).every(f => f.wrong === 0 && f.missed === 0), 'the parsed raw answers score perfect');
  const outJ = path.join(tmp, 'rep.json');
  const res = cp.spawnSync(process.execPath, [path.join(__dirname, 'ml2_score.js'), dir, '--json', outJ], { encoding: 'utf8' });
  const rep = fs.existsSync(outJ) ? JSON.parse(fs.readFileSync(outJ, 'utf8')) : null;
  ok(res.status === 0 && /ml2 scorer — contract ml2\.x6/.test(res.stdout) && /irreversible/.test(res.stdout) && rep && rep.scored === 40 && rep.missing === CASES.length - 40, 'CLI: table on stdout, JSON written (scored 40, the rest missing)');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }

/* ---------- ml2-b1 item 4: span equivalence (same meaning span; boundary particles / punctuation at the ends differ) ---------- */
section('spans');
{ const eqS = Sc.spanEq || (() => false);
  const EQ = [['مامانم میگه ۹۰ درصد قبول میشی.', 'مامانم میگه ۹۰ درصد قبول میشی'], ['پس فقط ۱۵ دقیقه بحث می‌مونه', 'فقط ۱۵ دقیقه بحث می‌مونه'], ['که شکل خیلی مهمه', 'شکل خیلی مهمه'],
    ['«از یک شبیه‌ساز استفاده کنید».', 'از یک شبیه‌ساز استفاده کنید'], ['قیمتش رو هم', 'قیمتش'], ['ولی نمی‌دونم چرا!', 'نمی‌دونم چرا']];
  const NEQ = [['x = ۷', 'x = ۷ درمیاد'], ['امتحانِ برادرم فرداست، خیلی استرس داره', 'امتحانِ برادرم فرداست'], ['مسئله‌ی امروز اینه: ۲x+۳=۱۱', '۲x+۳=۱۱'],
    ['۱۶۰', '۱۷۰'], ['نه، ۱۷۰', '۱۷۰'], ['که', 'را'], ['۷۰ درصد', '۷۰'], ['کلِ مسئله: دو دارو', 'دو دارو']];
  EQ.forEach(([a, b]) => ok(eqS(a, b) && eqS(b, a), 'equal spans: «' + a + '» ~ «' + b + '»'));
  NEQ.forEach(([a, b]) => ok(!eqS(a, b) && !eqS(b, a), 'NOT equal: «' + a + '» vs «' + b + '» (a content word, a number, a negation or a frame differs)'));
  /* the score: a span that differs only by its final «.» is exact under equivalence, wrong under --strict-spans (the S6 rule kept) */
  const c = CASES.find(x => ((x.expect || {}).others || []).length === 1 && !/[.!؟?]$/.test(x.expect.others[0].span)), r1 = perfect();
  r1[c.id].out.others[0].span = r1[c.id].out.others[0].span + '.';
  const ctxText = c.context.msg.text, inMsg = ctxText.indexOf(r1[c.id].out.others[0].span) >= 0;
  const Se = Sc.score(r1, { ids: [c.id] }), Ss = Sc.score(r1, { ids: [c.id], spans: 'strict' });
  ok(Se.fields.others.wrong === 0 && Se.fields.others.exact === 1 && Ss.fields.others.wrong === 1 && Se.spans === 'equiv' && Ss.spans === 'strict', 'a trailing «.» (' + c.id + (inMsg ? '' : ', not in her text') + '): exact under equivalence, wrong under strict');
  const r2 = perfect(); r2[c.id].out.others[0].span = r2[c.id].out.others[0].span + ' و خیلی بیشتر';
  ok(Sc.score(r2, { ids: [c.id] }).fields.others.wrong === 1, 'a span with extra content words stays wrong under equivalence');
  ok(J(Sc.score(perfect(), {}).totals) === J(Sc.score(perfect(), { spans: 'strict' }).totals), 'the labels themselves score the same either way'); }

/* ---------- report ---------- */
for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(10) + String(s.pass).padStart(6) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.slice(0, 80).join('\n')); process.exitCode = 1; }
else console.log('NO ERRORS');
