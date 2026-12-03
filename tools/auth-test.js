/* Login, sync and polish checks against a pretend backend. Needs a local server on port 8110. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), users = {}; let fails = 0; const fail = m => { fails++; console.log('FAIL', m); };
  const SHOT = process.env.SHOTS;
  const mk = async () => { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); p.on('pageerror', e => fail('page error ' + e.message));
    await p.route('**/config.js*', r => r.fulfill({ contentType: 'text/javascript', body: "window.MM_API='http://localhost:8110/api';" }));
    await p.route('**/api', r => { const d = JSON.parse(r.request().postData()); let o; const u = users[d.nick];
      if (d.a === 'register') o = u ? { ok: false, error: 'taken' } : (users[d.nick] = { ph: d.ph, name: d.name, state: '' }, { ok: true, name: d.name, token: 't-' + d.nick, state: '' });
      else if (d.a === 'login') o = !u ? { ok: false, error: 'nouser' } : u.ph !== d.ph ? { ok: false, error: 'badpw' } : { ok: true, name: u.name, token: 't-' + d.nick, state: u.state };
      else if (d.token !== 't-' + d.nick) o = { ok: false, error: 'auth' };
      else if (d.a === 'save') { u.state = d.state; u.xp = d.xp; o = { ok: true }; } else o = { ok: true, state: u.state };
      r.fulfill({ contentType: 'application/json', body: JSON.stringify(o) }); });
    return p; };
  let p = await mk(); await p.goto('http://localhost:8110/');
  if (!(await p.$('.gatecard'))) fail('no landing screen'); if (await p.isVisible('#nav')) fail('nav visible on landing');
  if (SHOT) await p.screenshot({ path: SHOT + '/gate.png' });
  await p.fill('#g-n', 'Mi kii'); await p.fill('#g-p', 'abcd'); await p.click('#g-b'); if (!(await p.isVisible('#g-e'))) fail('bad nickname accepted');
  await p.fill('#g-n', 'Mikii'); await p.fill('#g-p', 'ab'); await p.click('#g-b'); if (!(await p.innerText('#g-e')).includes('4 or more')) fail('short password accepted');
  await p.fill('#g-p', 'mango1'); await p.click('#g-b'); await p.waitForSelector('.map-node');
  if (!users.mikii || /mango1/.test(JSON.stringify(users))) fail('account not made, or password sent in clear');
  /* a lesson quiz: thumbs up, streak bar, next chapter */
  await p.goto('http://localhost:8110/#/quiz/L1'); await p.waitForSelector('#stk');
  const total = await p.evaluate(() => window.LESSONS.L1.items.length);
  for (let i = 0; i < total; i++) {
    const it = await p.evaluate(i => { const x = window.LESSONS.L1.items[i]; return { t: x.t, a: x.t === 'mc' ? x.o[0] : x.acc[0] }; }, i);
    if (i === 1) { /* one wrong answer resets the streak */
      if (it.t === 'mc') await p.click('.opt:not(:has-text("' + it.a.replace(/"/g, '\\"') + '"))'); else { await p.fill('#ti', 'zzz'); await p.click('#tf button'); }
      if ((await p.innerText('#stk b')) !== '0' || !(await p.$('#stk b.blink.down'))) fail('streak did not reset and blink'); }
    if (it.t === 'mc') await p.locator('.opt span', { hasText: new RegExp('^' + it.a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); else { await p.fill('#ti', it.a); await p.click('#tf button'); }
    if (i === 0) { if (!(await p.$('.thumb'))) fail('no thumbs up'); if ((await p.innerText('#stk b')) !== '1' || !(await p.$('#stk b.blink.up'))) fail('streak did not rise and blink'); if (SHOT) await p.screenshot({ path: SHOT + '/quiz.png' }); }
    await p.click('#next'); }
  if (!(await p.$('#nextch'))) fail('no Next Chapter button'); if (SHOT) await p.screenshot({ path: SHOT + '/result.png' });
  await p.click('#nextch'); await p.waitForSelector('[data-listen]'); if (!(await p.innerText('#app .card .eyebrow')).includes('CHAPTER 2') || !/story\/2\/0/.test(p.url())) fail('Next Chapter did not open chapter 2: ' + p.url());
  /* listen button turns into pause */
  await p.click('[data-listen]'); await p.waitForFunction(() => document.querySelector('[data-listen]').textContent.includes('Pause'), null, { timeout: 8000 }).catch(() => fail('listen did not become pause'));
  await p.click('[data-listen]'); await p.waitForFunction(() => document.querySelector('[data-listen]').textContent.includes('Play'), null, { timeout: 4000 }).catch(() => fail('pause did not become play'));
  if (SHOT) await p.screenshot({ path: SHOT + '/listen.png' });
  /* road picture */
  await p.goto('http://localhost:8110/#/lesson/L2'); const xs = await p.$$eval('.viz svg g text', t => t.filter(x => /^(IF|RESULT)$/.test(x.textContent)).map(x => +x.getAttribute('x'))); if (!(xs[0] === 280 && xs[1] === 460)) fail('road: IF not in NOW ' + xs);
  /* sync, then a second device */
  const xp = await p.evaluate(() => +document.querySelector('#c-xp').textContent); await p.waitForTimeout(4600);
  if (!users.mikii.state || JSON.parse(users.mikii.state).xp !== xp) fail('progress not synced');
  const p2 = await mk(); await p2.goto('http://localhost:8110/'); await p2.click('[data-m="login"]'); await p2.fill('#g-n', 'mikii'); await p2.fill('#g-p', 'wrong'); await p2.click('#g-b'); await p2.waitForFunction(() => !document.querySelector('#g-e').hidden); if (!(await p2.innerText('#g-e')).includes('not right')) fail('wrong password message');
  await p2.fill('#g-p', 'mango1'); await p2.click('#g-b'); await p2.waitForSelector('.map-node'); if (+(await p2.innerText('#c-xp')) !== xp) fail('second device did not get progress');
  await p2.goto('http://localhost:8110/#/me'); await p2.click('#lo'); await p2.waitForSelector('.gatecard'); if ((await p2.inputValue('#g-n')) !== 'Mikii') fail('nickname not remembered after log out');
  await b.close(); console.log(fails ? fails + ' FAILED' : 'AUTH OK'); process.exit(fails ? 1 : 0);
})();
