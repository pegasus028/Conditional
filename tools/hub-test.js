/* node tools/hub-test.js — loads the hub, walks into the first portal, checks the card and takes screenshots. */
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:8110/', OUT = process.env.OUT || '/tmp';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const errs = [];
  for (const [name, vp] of [['hub', { width: 1280, height: 760 }], ['hub-m', { width: 390, height: 800 }]]) {
    const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(URL + 'hub/'); await p.waitForTimeout(2500);
    const ok = await p.evaluate(() => !!window.__hub); console.log(name, 'webgl', ok);
    await p.screenshot({ path: OUT + '/' + name + '.png' });
    if (ok && name === 'hub') {
      await p.keyboard.down('KeyW'); await p.waitForTimeout(3600); await p.keyboard.up('KeyW');
      console.log('pos', await p.evaluate(() => [window.__hub.pos.x, window.__hub.pos.y, window.__hub.pos.z].map(v => +v.toFixed(1))), 'card', await p.evaluate(() => !document.querySelector('#card').hidden && document.querySelector('#cn').textContent), 'coins', await p.innerText('#coins'));
      await p.screenshot({ path: OUT + '/hub2.png' });
      await p.keyboard.press('Space'); await p.waitForTimeout(250); console.log('jump y', await p.evaluate(() => +window.__hub.pos.y.toFixed(2)));
    }
    await p.close();
  }
  console.log('errors', errs.length, errs.slice(0, 4)); await b.close();
})();
