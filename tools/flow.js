/* Browser flow test: node tools/flow.js  (needs: python3 -m http.server 8110 in the repo root)
   Answers every lesson question, game round and test item with its key in a real browser, then checks phone width. */
const { chromium } = require('playwright');
const path = require('path');
global.window = global;
['lessons', 'games', 'story', 'tests'].forEach(f => require(path.join(__dirname, '..', 'data', f + '.js')));
const URL = process.env.URL || 'http://127.0.0.1:8110/', OUT = process.env.OUT || '/tmp';
const errs = []; let fails = 0;
const fail = m => { fails++; console.log('FAIL', m); };
const KEY = 'mapofmaybe.v1';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } });
  const noLogin = c => c.route('**/config.js*', r => r.fulfill({ contentType: 'text/javascript', body: "window.MM_API='';" })); await noLogin(ctx); /* the flow runs without the login screen; tools/auth-test.js covers accounts */
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const go = async h => { await p.goto(URL + h); await p.waitForTimeout(120); };
  const shot = n => p.screenshot({ path: OUT + '/' + n + '.png', fullPage: true });
  const state = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
  async function quizWithKeys(items, wrongFirst) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (wrongFirst && i === 0 && it.t === 'mc') { await p.click('.opt[data-k="1"]'); await p.waitForSelector('.fb.hint'); }
      if (it.t === 'mc') await p.click('.opt[data-k="0"]'); else { await p.fill('#ti', it.acc[it.acc.length - 1]); await p.click('#tf button'); }
      await p.waitForSelector('#next:not([hidden])'); await p.click('#next');
    }
  }
  await go('#/'); await shot('home');
  if (!(await p.$('.map-node'))) fail('no map');
  await go('#/stop/2'); if (!(await p.$$('.trail')).length) fail('stop 2 should be open');
  await go('#/tmap/3'); if (!(await p.$$('.tm svg')).length) fail('tense map did not draw'); await p.$eval('.tm-leaf[data-key="I-N-P"]', e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }))); if (!(await p.innerText('.tm h2')).includes('Mixed 2/3')) fail('tense map selector'); await p.click('[data-seg="re"] button[data-v="R"]'); await p.click('[data-seg="it"] button[data-v="F"]'); if (!(await p.innerText('.tm h2')).includes('First conditional')) fail('board real future'); await p.click('[data-seg="rt"] button[data-v="P"]'); if (!(await p.innerText('.tm-msg')).includes('cause')) fail('blocked route message'); await p.click('#tm-pin'); await p.click('[data-seg="re"] button[data-v="I"]'); if (!(await p.$('.tm .sentence mark'))) fail('pin diff'); await p.click('.tm-dir button[data-dir="T"]'); await p.click('.tm-pick button[data-k="3"]'); await p.click('[data-seg="fr"] button[data-v="would"]'); if (!(await p.innerText('.tm h2')).includes('Mixed 3/2')) fail('tense to meaning'); await p.click('[data-seg="fi"] button[data-v="2"]'); if (!(await p.innerText('.tm h2')).includes('First conditional')) fail('form partner move'); if ((await p.$$('.tm-leaf')).length !== 0) fail('tree shown in tense mode'); await p.click('.tm-dir button[data-dir="M"]'); if ((await p.$$('.tm-leaf')).length !== 13) fail('tree should have 13 leaves'); await p.click('[data-seg="st"] button[data-v="only"]'); await p.click('[data-seg="wt"] button[data-v="P"]'); if ((await p.innerText('.tm .sentence:not(.sm)')).indexOf('If only Bua had brought ice') !== 0) fail('if only sentence'); await p.click('[data-seg="st"] button[data-v="if"]'); if (!(await p.innerText('.tm h2')).includes('Mixed 3/2')) fail('back to if');
  for (let i = 0; i < STORY.chapters[0].pages.length; i++) { await go('#/story/1/' + i); const t = await p.$$('.tapline'); if (!t.length) fail('no taplines'); await t[0].click(); if (!(await p.$('.pop'))) fail('no popover'); if (i === 0) await shot('story'); }
  await go('#/lesson/L1'); await shot('lesson');
  await go('#/quiz/L1'); await shot('quiz'); await quizWithKeys(LESSONS.L1.items, true); await shot('result');
  let txt = await p.innerText('#app'); if (!/7\.5 \/ 8/.test(txt)) fail('L1 score expected 7.5/8: ' + txt.slice(0, 80));
  await go('#/stop/2'); if (!(await p.$$('.trail')).length) fail('stop 2 should be open');
  await p.evaluate(k => { const s = JSON.parse(localStorage.getItem(k)); s.set.open = true; localStorage.setItem(k, JSON.stringify(s)); }, KEY); await p.reload();
  for (const id of Object.keys(LESSONS)) { await go('#/lesson/' + id); await go('#/quiz/' + id); await quizWithKeys(LESSONS[id].items); txt = await p.innerText('#app'); const n = LESSONS[id].items.length; if (!new RegExp('\\b' + n + ' / ' + n).test(txt)) fail(id + ' not full marks: ' + txt.slice(0, 60)); }
  for (const s of STORY.chapters) for (let i = 0; i < s.pages.length; i++) await go('#/story/' + s.n + '/' + i);
  const nx = async () => { await p.click('#g-next'); };
  const cardText = () => p.evaluate(() => { const c = document.querySelector('.gcard').cloneNode(true); const q = c.querySelector('.qq'); if (q) c.removeChild(q); return c.textContent.replace(/\s+/g, ' ').trim(); });
  for (const id of Object.keys(GAMES)) {
    const g = GAMES[id]; await go('#/game/' + id); if (['G4', 'G6', 'G7', 'G2', 'G5'].includes(id)) await shot('game-' + id);
    if (g.kind === 'sort') { const n = Math.min(12, g.cards.length); for (let i = 0; i < n; i++) { const s = await cardText(); const card = g.cards.find(c => c.s.replace(/___/g, '').replace(/\s+/g, ' ').trim() === s); if (!card) { fail(id + ' card not found: ' + s); break; } await p.click('.bucket[data-b="' + card.b + '"]'); await nx(); } }
    if (g.kind === 'build') for (const r of g.rounds) { for (const w of r.t.slice(1)) { const bs = await p.$$('#g-pool .tile'); for (const x of bs) if ((await x.innerText()) === w) { await x.click(); break; } } await p.click('#g-check'); await nx(); }
    if (g.kind === 'fix') for (let i = 0; i < g.rounds.length; i++) { await p.click('.tok[data-bad="1"]'); await p.click('.bucket[data-ok="1"]'); await nx(); }
    if (g.kind === 'stairs') for (const r of g.rounds) { const n = r.parts.filter(x => typeof x !== 'string').length; for (let k = 0; k < n; k++) await p.click('.step[data-k="' + k + '"][data-l="' + r.lvl + '"]'); await p.click('#g-check'); await nx(); }
    if (g.kind === 'bricks') for (const r of g.rounds) { await p.click('.slot button[data-key="m"][data-v="' + r.modal[0] + '"]'); await p.click('.slot button[data-key="h"][data-v="' + (r.have ? '1' : '') + '"]'); await p.click('.slot button[data-key="v"][data-v="' + (r.have ? 2 : 0) + '"]'); await p.click('#g-check'); await nx(); }
    if (g.kind === 'pins') for (let i = 0; i < g.rounds.length; i++) { const s = (await p.innerText('.sentence')).replace(/\s+/g, ' ').trim(); const r = g.rounds.find(x => (x.s[0] + ' ' + x.s[1]) === s); if (!r) { fail('pins round not found ' + s); break; } await p.click('.seg button[data-key="c"][data-v="' + r.c + '"]'); await p.click('.seg button[data-key="r"][data-v="' + r.r + '"]'); await p.click('#g-check'); await nx(); }
    const st = (await state()).games[id]; if (!st || st.stars !== 3) fail(id + ' not 3 stars: ' + JSON.stringify(st));
  }
  await go('#/tree'); await shot('tree'); for (const ex of TREE.examples) { for (const v of ex.path) await p.click('.treeq.lit .chipbtn[data-v="' + v + '"]'); await p.click('#nx'); }
  const tr = (await state()).games.TREE; if (!tr || tr.stars !== 3) fail('tree ' + JSON.stringify(tr));
  await go('#/dials'); for (const t of ['past', 'now', 'future']) for (const r of ['real', 'imag']) { await p.click('[data-seg="t"] button[data-v="' + t + '"]'); await p.click('[data-seg="re"] button[data-v="' + r + '"]'); } await p.click('#nx'); await shot('dials');
  for (const id of Object.keys(TESTS)) { const items = []; TESTS[id].parts.forEach(pt => pt.items.forEach(it => items.push(it))); await go('#/test/' + id); await quizWithKeys(items); txt = await p.innerText('#app'); if (!/20 \/ 20/.test(txt)) fail(id + ' not 20/20: ' + txt.slice(0, 80)); if (id === 'T1') await shot('test-review'); }
  for (const w of WRITING) { await go('#/write/' + w.id); await p.fill('#wt', w.model); await p.click('#wr'); txt = await p.innerText('#wo'); if (!/found nothing/.test(txt)) fail('radar flags model ' + w.id + ': ' + txt); }
  await p.fill('#wt', 'If it will rain tomorrow we will stay home and I wish I have a tent. Unless you don’t hurry, we will be late. If I would have known, I would have went.'); await p.click('#wr'); txt = await p.innerText('#wo'); if (!/[3-9] things to check/.test(txt)) fail('radar missed errors: ' + txt.slice(0, 100)); await shot('write');
  for (const r of ['guide', 'me', 'lab', 'tests', 'story', 'detours', 'stop/4', '']) { await go('#/' + r); await shot('v-' + (r.replace('/', '-') || 'home-done')); }
  const m = await b.newContext({ viewport: { width: 390, height: 800 }, colorScheme: 'dark', storageState: await ctx.storageState() }); await noLogin(m); const q = await m.newPage(); q.on('pageerror', e => errs.push(String(e)));
  for (const r of ['', 'stop/4', 'story/6/0', 'lesson/L5', 'lesson/L9', 'quiz/L3', 'lab', 'game/G4', 'game/G6', 'game/G7', 'game/G3', 'dials', 'tree', 'guide', 'tests', 'me', 'write/W3']) { await q.goto(URL + '#/' + r); await q.waitForTimeout(150); const ov = await q.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (ov > 1) fail('overflow ' + ov + 'px at ' + r); if (['', 'lesson/L5', 'game/G4', 'game/G6', 'story/6/0', 'guide'].includes(r)) await q.screenshot({ path: OUT + '/m-' + (r.replace(/\//g, '-') || 'home') + '.png', fullPage: r !== '' }); }
  await b.close();
  console.log('page errors:', errs.length, errs.slice(0, 5)); console.log(fails ? fails + ' FAILS' : 'ALL OK'); process.exit(fails || errs.length ? 1 : 0);
})();
