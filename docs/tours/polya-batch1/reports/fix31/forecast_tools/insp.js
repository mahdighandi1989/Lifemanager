// usage: node insp.js RUN "pat1|pat2" [upto]  — replays on current dist (or LLA_FILE), prints sys lines after each user msg matching a pattern + final fcast
const L = '/home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2/apps/learning-architecture/tests/';
const { chromium } = require(L + 'lla_boot.js'); const { replayRun } = require(L + 'tour1_r31_fullreplay.js');
(async () => { const b = await chromium.launch(); const [name, pats, upto] = process.argv.slice(2); const R = await replayRun(b, name, { rich: false, upto: upto ? +upto : undefined });
  const out = await R.page.evaluate((pats) => { const re = new RegExp(pats); const o = [];
    APP.S.all('achat').forEach(se => { const M = se.msgs || []; M.forEach((m, i) => { if (m.role !== 'user' || !re.test(m.text)) return; o.push('USER[' + se.id.slice(-4) + ']: ' + m.text.slice(0, 300));
      for (let j = i + 1; j < M.length && M[j].role !== 'user'; j++) o.push('   ' + M[j].role + ': ' + String(M[j].text).slice(0, 400)); }); });
    o.push('FCAST: ' + JSON.stringify(APP.S.all('fcast').filter(x => !x.sample).map(x => [x.q, x.p, x.due || '', x.outcome || ''])));
    return o; }, pats);
  console.log(out.join('\n')); await R.close(); await b.close(); })();
