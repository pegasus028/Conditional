/* XP rules, test marking and two-device sync against a pretend backend. Needs a local server on port 8110. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), users = {}; let fails = 0; const fail = m => { fails++; console.log('FAIL', m); };
  const mk = async () => { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); p.on('pageerror', e => fail('page error ' + e.message));
    await p.route('**/config.js*', r => r.fulfill({ contentType: 'text/javascript', body: "window.MM_API='http://localhost:8110/api';" }));
    await p.route('**/api', r => { const d = JSON.parse(r.request().postData()); let o; const u = users[d.nick];
      if (d.a === 'register') o = u ? { ok: false, error: 'taken' } : (users[d.nick] = { ph: d.ph, name: d.name, state: '' }, { ok: true, name: d.name, token: 't-' + d.nick, state: '' });
      else if (d.a === 'login') o = !u ? { ok: false, error: 'nouser' } : u.ph !== d.ph ? { ok: false, error: 'badpw' } : { ok: true, name: u.name, token: 't-' + d.nick, state: u.state };
      else if (d.token !== 't-' + d.nick) o = { ok: false, error: 'auth' };
      else if (d.a === 'save') { u.state = d.state; u.xp = d.xp; o = { ok: true }; } else o = { ok: true, state: u.state };
      r.fulfill({ contentType: 'application/json', body: JSON.stringify(o) }); });
    return p; };
  const xp = p => p.evaluate(() => +document.querySelector('#c-xp').textContent);
  const quiz = async (p, id) => { await p.goto('http://localhost:8110/#/me'); await p.goto('http://localhost:8110/#/quiz/' + id); await p.waitForSelector('#stk'); const n = await p.evaluate(id => window.LESSONS[id].items.length, id);
    for (let i = 0; i < n; i++) { const it = await p.evaluate(a => { const x = window.LESSONS[a[0]].items[a[1]]; return { t: x.t, a: x.acc && x.acc[0] }; }, [id, i]);
      if (it.t === 'mc') await p.click('.opt[data-k="0"]'); else { await p.fill('#ti', it.a); await p.click('#tf button'); } await p.click('#next'); } };
  let p = await mk(); await p.goto('http://localhost:8110/'); await p.click('[data-m="register"]'); await p.fill('#g-n', 'Bua'); await p.fill('#g-p', 'mango1'); await p.click('#g-b'); await p.waitForSelector('.map-node');
  const x0 = await xp(p); await quiz(p, 'L1'); const x1 = await xp(p); await quiz(p, 'L1'); const x2 = await xp(p);
  if (x1 - x0 < 80) fail('first run should pay full XP: ' + (x1 - x0)); if (x2 - x1 > 20) fail('replay should pay little XP: ' + (x2 - x1));
  /* game replay pays a quarter */
  const game = async () => { await p.goto('http://localhost:8110/#/me'); await p.goto('http://localhost:8110/#/game/G5'); const n = await p.evaluate(() => window.GAMES.G5.rounds.length); for (let i = 0; i < n; i++) { await p.click('.tok[data-bad="1"]'); await p.click('.bucket[data-ok="1"]'); await p.click('#g-next'); } };
  const g0 = await xp(p); await game(); const g1 = await xp(p); if (!(await p.$('#nextch'))) fail('no Next Chapter on game result'); await game(); const g2 = await xp(p);
  if (g2 - g1 >= (g1 - g0) / 2) fail('game replay XP too high: ' + (g1 - g0) + ' then ' + (g2 - g1));
  /* test mode: the chosen option must not look correct; XP only for a better score */
  await p.goto('http://localhost:8110/#/test/T2'); await p.click('.opt[data-k="1"]'); if (await p.$('.opt.good')) fail('test shows a green option'); if (!(await p.$('.opt.sel'))) fail('test does not mark the choice');
  /* typed answers: contractions and curly apostrophes */
  const ok = await p.evaluate(() => [window.MM_typedOK('wouldn’t drink', ["wouldn't drink"]), window.MM_typedOK("Would not drink.", ["wouldn't drink"]), window.MM_typedOK("I’d have gone", ["i would have gone"]), window.MM_typedOK("would of gone", ["would have gone"])]);
  if (ok.join() !== 'true,true,true,false') fail('typed checker ' + ok);
  /* guide names I wish / If only */
  await p.goto('http://localhost:8110/#/guide'); if (!/I wish · If only/.test(await p.innerText('#app'))) fail('guide lacks I wish / If only');
  /* second device: newer progress on the server wins when this tab comes back, and nothing stale is saved over it */
  await p.goto('http://localhost:8110/#/'); await p.waitForTimeout(4600);
  const st = JSON.parse(users.bua.state); st.xp = 9999; st.upd = Date.now() + 60000; users.bua.state = JSON.stringify(st);
  await p.reload(); await p.waitForSelector('.map-node'); await p.waitForTimeout(800); if ((await xp(p)) !== 9999) fail('newer server progress not adopted: ' + (await xp(p)));
  await p.waitForTimeout(4600); if (JSON.parse(users.bua.state).xp < 9999) fail('stale progress saved over the server copy');
  console.log(fails ? 'RULES FAILED ' + fails : 'RULES OK'); await b.close(); process.exit(fails ? 1 : 0);
})();
