// ml2 step S5 (docs/decisions/2026-12-23-ml2-design.md §6.1, §7.2, §9 row S5): REPLAY WITH THE NEW PATH. The round-33 replays
// (tests/fixtures/r33_tour) run with LLA_ML2_REC = a run directory of recorded extractor outputs (tests/fixtures/ml2rec/<run>/<sid>/ml2rec/
// t<NNN>.json, written code-blind by the runner from the X48 prompt of each turn, «by: runner-opus» — model-side evidence, never real-model
// data). The coach is recorded, the page really runs with APP.Q31.ML2_SHADOW, the extractor output of every turn comes from the recording.
// Sections:
//   rec       every turn of hers took its recorded output (transport «recording», ok, by runner-opus) — no ExtractFailed, no turn without one
//   events    the shadow's events of every turn equal the recorded events (the page's time-based ids and clock times normalized)
//   stable    the classified shadow diff log equals the run's expected log (tests/fixtures/ml2rec/<run>/DIFF.json, normalized): a change of
//             the page, the extractor path or the classifier shows here, entry by entry
//   classes   every entry carries a class among intended / side-effect / environment / unexplained, a rule and a why; none
//             «unclassified»; unexplained = 0 on these runs; an entry with harm is never «intended»
//   twice     one run replayed twice gives the same diff log (determinism of the replay with the new path)
//   norm      the replay tool's `diff` normalizes the short time-derived ids (corr29 «c1_…», «past30/32_<ms>_0»): two flag-OFF dumps of one
//             run (round-31 A_s01, 330 steps — the only fixture whose rich dump holds such ids) diff to 0 changed turns (NONREPRO excluded by
//             name, C206), and the normalizer maps every such id of the dump to its «#» form (LLA_DIFF_NO_TIMEIDS switches it off: the ids stay)
// BLESS=1 rewrites the expected DIFF.json files from this build (only after the differences were read and classified). ONLY=rec,… runs some
// sections. LLA_FILE = another build (red-first: the build before S5 fails rec / events / stable / classes).
// No expectation is tied to a calendar date (the clock is the fixture's). Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const { chromium } = require('./lla_boot.js');
const RP = require('./tour1_r31_fullreplay.js');
const { loadRecs, BY } = require('./ml2_rec.js');
const CL = require('./ml2_classify.js');
const REC = path.join(__dirname, 'fixtures', 'ml2rec');
const RUNS = (process.env.ML2_REPLAY_RUNS || 'B_s20,B_s17,D_s31,D_s32').split(',');
const J = x => JSON.stringify(x);
let pass = 0; const fails = []; let cur = '';
const ok = (c, m) => { if (c) pass++; else fails.push('[' + cur + '] ' + m); };
const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;

/* the page's time-based ids (pb_l_…, achat_…, other *_m… ids) by order of first appearance; clock times */
function normer() { const ids = {}; let n = 0; const lab = (id) => ids[id] || (ids[id] = 'P' + (++n));
  return (v) => { let s = typeof v === 'string' ? v : J(v); if (s == null) return s;
    s = s.replace(/pb_l_[a-z0-9]{6,}/g, lab).replace(/\b(achat|ses|sess|s)_[a-z0-9]{6,}\b/g, '$1_#').replace(/\b([a-z]{1,6}_)m[a-z0-9]{9,}\b/g, '$1#')
      .replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z?/g, 'ISO');
    return s; }; }
/* the comparable view of a classified diff log */
function view(diff) {
  const nz = normer();
  return ((diff && diff.entries) || []).map(e => nz({ turn: e.turn, msg: e.msg_id, f: e.family, k: e.kind, key: e.key, old: e.old, ml2: e.ml2, sup: e.sup || 0, fu: e.followup || 0,
    class: e.class, rule: e.rule, harm: e.harm || '' }));
}
const keyOf = (r) => r.ctx.msg.text + '|' + r.turn;

(async () => {
  const b = await chromium.launch(); const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ml2s5-'));
  const replay = async (run, extra) => {
    const out = path.join(tmp, run + '_' + Math.random().toString(36).slice(2, 7)); process.env.LLA_ML2_REC = path.join(REC, run); process.env.LLA_ML2_DIFF = out;
    let R; try { R = await RP.replayRun(b, run, Object.assign({ rich: false }, extra || {})); } finally { delete process.env.LLA_ML2_REC; delete process.env.LLA_ML2_DIFF; }
    const X = R.ml2 || {}; await R.close(); return X;
  };
  try {
    for (const run of RUNS) {
      if (!(want('rec') || want('events') || want('stable') || want('classes') || want('twice'))) break;
      const recorded = loadRecs(path.join(REC, run)), X = await replay(run), recs = X.recs || [], D = X.diff || {}, TT = D.turns || [];
      /* ---------- rec ---------- */
      cur = 'rec ' + run;
      ok(recorded.length > 0 && recorded.every(r => r.by === BY && r.v === 'ml2rec.v1' && r.ok), 'the recording: ' + recorded.length + ' ml2rec records, every one ok and by ' + BY);
      const main = TT.filter(t => !t.followup);
      ok(main.length === recorded.length, 'one shadow turn per recorded turn (' + main.length + ' / ' + recorded.length + ')');
      ok(main.every(t => t.ok && t.transport === 'recording'), 'every turn took its recorded output (transport recording, ok) :: ' + J(main.filter(t => !(t.ok && t.transport === 'recording')).map(t => [t.msg_id, t.ok, t.transport, t.failed]).slice(0, 4)));
      ok(!(D.entries || []).some(e => e.kind === 'extract_failed'), 'no ExtractFailed entry');
      ok(recs.length === recorded.length && recs.every(r => r.model === BY && r.by === BY), 'the page wrote one ml2rec record per turn (§6.1 shape), labelled with the recording\'s model');
      ok(recs.every(r => ['sid', 'turn', 'msg_id', 'at', 'model', 'v', 'ctx', 'tries', 'ok', 'out', 'events', 'dropped', 'asks', 'skipped', 'ms', 'usage'].every(k => k in r)), 'every record carries the §6.1 fields');
      /* ---------- events ---------- */
      if (want('events')) { cur = 'events ' + run;
        const nzA = normer(), nzB = normer(), A = {}, B = {};
        recorded.forEach(r => { A[keyOf(r)] = nzA(r.events); }); recs.forEach(r => { B[keyOf(r)] = nzB(r.events); });
        const bad = Object.keys(A).filter(k => A[k] !== B[k]);
        ok(Object.keys(A).length === Object.keys(B).length && !bad.length, 'the shadow\'s events equal the recorded events on every turn (' + Object.keys(A).length + ' turns)' + (bad.length ? ' :: ' + bad[0].slice(0, 60) + ' :: ' + String(A[bad[0]]).slice(0, 300) + ' ≠ ' + String(B[bad[0]]).slice(0, 300) : ''));
        ok(recs.every(r => !(r.dropped || []).length), 'no verifier drop on the recorded outputs');
        ok(recs.every(r => (r.ctx.open.problems || []).every(p => /^pb_l_|#/.test(p.id))), 'one id space: every problem in the context is a page id (pb_l_…) or a shadow id of this run (t<N>#new:k)');
      }
      /* ---------- classes ---------- */
      if (want('classes')) { cur = 'classes ' + run;
        const E = D.entries || [], T = CL.tally(D);
        ok(E.length > 0, 'the replay produced a diff log (' + E.length + ' entries)');
        ok(E.every(e => CL.CLASSES.indexOf(e.class) >= 0 && e.rule != null && e.why), 'every entry has a class among ' + CL.CLASSES.join(' / ') + ', a rule and a why :: ' + J(E.filter(e => CL.CLASSES.indexOf(e.class) < 0).slice(0, 2)));
        ok(T.classes.unclassified === 0, 'no unclassified entry');
        ok(T.classes.unexplained === 0, 'unexplained = 0 :: ' + J(E.filter(e => e.class === 'unexplained').map(e => [e.turn, e.family, e.kind, e.key]).slice(0, 4)));
        ok(E.every(e => !e.harm || e.class !== 'intended'), 'a harmful entry is never «intended»');
      }
      /* ---------- stable ---------- */
      if (want('stable')) { cur = 'stable ' + run;
        const f = path.join(REC, run, 'DIFF.json'), V = view(D);
        if (process.env.BLESS) fs.writeFileSync(f, JSON.stringify({ v: 'ml2.replaydiff.v1', run, note: 'the classified shadow diff log of this recorded run (normalized ids and times); rewritten only with BLESS=1 after reading every difference', tally: CL.tally(D), entries: V }, null, 1));
        const W = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
        const bad = W ? V.map((x, i) => x === W.entries[i] ? -1 : i).filter(i => i >= 0) : [0];
        ok(W && W.entries.length === V.length && !bad.length, 'the classified diff log equals the expected log (' + V.length + ' entries)' + (W && bad.length ? ' :: #' + bad[0] + ' ' + String(V[bad[0]]).slice(0, 260) + ' ≠ ' + String(W.entries[bad[0]]).slice(0, 260) : W ? '' : ' :: no DIFF.json'));
      }
      /* ---------- twice ---------- */
      if (want('twice') && run === RUNS[0]) { cur = 'twice ' + run;
        const Y = await replay(run); ok(J(view(Y.diff)) === J(view(D)), 'a second replay of the same run gives the same classified diff log');
      }
    }
    /* ---------- norm ---------- */
    if (want('norm')) {
      cur = 'norm';
      /* the round-31 A_s01 replay: its 📜 lines carry «past30_<ms>_0» ids from turn 315 on (the only fixture whose rich dump holds them) */
      const run = process.env.ML2_NORM_RUN || '../r31_tour/A_s01', upto = +(process.env.ML2_NORM_UPTO || 330), dirs = [], base = path.basename(run);
      for (let i = 0; i < 2; i++) {
        const R = await RP.replayRun(b, run, { rich: true, upto }); const d = path.join(tmp, 'norm' + i); fs.mkdirSync(d, { recursive: true });
        const deltas = (() => { let prev = {}; return R.turns.map(t => { const dd = t.d || {}, o = {}; Object.keys(dd).forEach(k => { const s = J(dd[k]); if (s !== prev[k]) o[k] = dd[k]; prev[k] = s; }); return Object.assign({}, t, { d: o }); }); })();
        fs.writeFileSync(path.join(d, base + '.dump.json'), J({ name: run, flavour: R.flavour, turns: deltas, unmatched: R.unmatched })); await R.close(); dirs.push(d);
      }
      const raw = JSON.parse(fs.readFileSync(path.join(dirs[0], base + '.dump.json'), 'utf8')), txt = J(raw);
      const hasIds = /\bc\d_m[0-9a-z]{5,8}\b|past3\d_\d{17}_\d/.test(txt);
      ok(hasIds, 'the dump carries the time-derived ids the normalizer is for (corr29 c1_…, past32_<ms>_0)');
      const quiet = (f) => { const l = console.log; console.log = () => { }; try { return f(); } finally { console.log = l; } };
      /* C206: the turns NONREPRO.json names (not reproduced / nondeterministic for reasons of their own) are excluded BY NAME, as in every fixer's diff */
      const exclude = path.join(__dirname, 'fixtures', 'r31_tour', 'NONREPRO.json');
      const on = quiet(() => RP.cmdDiff({ _: dirs, only: base, exclude }));
      ok(on.sum.turns > 0 && on.sum.changed === 0, 'two flag-off dumps of ' + run + ' diff to 0 changed turns with the replay\'s normalizer, NONREPRO excluded by name (' + J(on.sum) + ')' + (on.out[0] ? ' :: ' + J(on.out[0]).slice(0, 300) : ''));
      /* the normalizer maps every time-derived id of the dump to its «#» form (the same text without it keeps them) */
      const found = [...new Set(txt.match(/\bc\d_m[0-9a-z]{5,8}\b|\bpast3\d_\d{17}_\d+\b/g) || [])].slice(0, 20), nz = RP.normalizer();
      process.env.LLA_DIFF_NO_TIMEIDS = '1'; let off, raw0; try { off = quiet(() => RP.cmdDiff({ _: dirs, only: base, exclude })); raw0 = RP.normalizer()(found.join(' ')); } finally { delete process.env.LLA_DIFF_NO_TIMEIDS; }
      const mapped = nz(found.join(' '));
      ok(found.length > 0 && !/\bc\d_m[0-9a-z]{5,8}\b|\bpast3\d_\d{17}_\d+\b/.test(mapped) && /#/.test(mapped) && raw0 === found.join(' '),
        'the normalizer maps the dump\'s ' + found.length + ' time-derived ids to «#» (' + found.slice(0, 3).join(', ') + ' ⇒ ' + mapped.split(' ').slice(0, 3).join(', ') + '); without it they stay — in this pair of dumps the Playwright clock gave both the same ids, so the flag-off diff without it is ' + J(off.sum) + ' (the ids differ between two replays when a step\'s wall time differs, S3 finding)');
    }
  } catch (e) { fails.push('[' + cur + '] exception: ' + String(e && e.stack || e).split('\n').slice(0, 4).join(' | ')); }
  await b.close(); try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { }
  console.log('test_ml2_replay: ' + pass + ' checks passed');
  if (fails.length) { console.log('ERRORS (' + fails.length + '):\n - ' + fails.join('\n - ')); process.exit(1); }
  console.log('NO ERRORS');
})();
