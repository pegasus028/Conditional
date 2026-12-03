/* The Map of Maybe — lab.js: the visual workshop engines. Content comes from data/games.js.
   Lab.run(game, stageElement, helpers, done) → done({correct, total}) */
(function () {
  'use strict';
  var Lab = {};
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function head(i, n) { return '<div class="qhead"><div class="bar grow"><i style="width:' + (i / n * 100) + '%"></i></div><small>' + (i + 1) + ' / ' + n + '</small></div>'; }
  function nextBtn(i, n) { return '<div class="pager"><span></span><button class="btn" id="g-next">' + (i === n - 1 ? 'Finish' : 'Next →') + '</button></div>'; }

  /* ── sort: one card, several buckets ── */
  Lab.sort = function (g, st, H, done) {
    var deck = H.shuffle(g.cards).slice(0, Math.min(12, g.cards.length)), i = 0, ok = 0;
    (function show() {
      var c = deck[i];
      st.innerHTML = head(i, deck.length) + '<div class="gcard">' + H.esc(c.s).replace(/___/g, '<span class="q"><span class="gapx"></span></span>') + (c.q ? '<span class="qq">' + H.esc(c.q) + '</span>' : '') + '</div><div class="buckets">' +
        g.buckets.map(function (b) { return '<button class="bucket ' + b.cls + '" data-b="' + b.id + '">' + b.label + (b.sub ? '<small>' + b.sub + '</small>' : '') + '</button>'; }).join('') + '</div><div id="g-fb"></div>';
      Array.prototype.forEach.call(st.querySelectorAll('.bucket'), function (b) { b.onclick = function () {
        var right = b.getAttribute('data-b') === c.b; if (right) { ok++; H.xp(6); } H.sfx(right ? 'good' : 'bad');
        Array.prototype.forEach.call(st.querySelectorAll('.bucket'), function (x) { x.disabled = true; if (x.getAttribute('data-b') === c.b) x.classList.add('good'); }); if (!right) b.classList.add('bad');
        st.querySelector('#g-fb').innerHTML = '<div class="fb ' + (right ? 'good' : 'bad') + '">' + (right ? '✓ ' : '✗ ') + (c.a ? '<b>' + H.esc(c.a) + '</b> · ' : '') + H.esc(c.w) + '</div>' + nextBtn(i, deck.length);
        var nb = st.querySelector('#g-next'); nb.focus(); nb.onclick = function () { i++; if (i < deck.length) show(); else done({ correct: ok, total: deck.length }); }; }; });
    })();
  };

  /* ── build: put the tiles in order (first tile fixed) ── */
  Lab.build = function (g, st, H, done) {
    var R = g.rounds, i = 0, ok = 0;
    (function show() {
      var t = R[i].t, pool = H.shuffle(t.slice(1).map(function (w, k) { return { w: w, k: k + 1 }; })), line = [], tries = 0;
      if (pool.length > 1 && pool.every(function (p, k) { return p.k === k + 1; })) pool.reverse();
      function draw(msg) {
        st.innerHTML = head(i, R.length) + '<div class="tiles line" id="g-line"><span class="tile fixed">' + H.esc(t[0]) + '</span>' + line.map(function (p, n) { return '<button class="tile" data-n="' + n + '">' + H.esc(p.w) + '</button>'; }).join('') + '</div>' +
          '<div class="tiles" id="g-pool">' + pool.map(function (p, n) { return '<button class="tile" data-n="' + n + '">' + H.esc(p.w) + '</button>'; }).join('') + '</div><div id="g-fb">' + (msg || '') + '</div><div class="pager"><span></span><button class="btn" id="g-check"' + (pool.length ? ' disabled' : '') + '>Check</button></div>';
        Array.prototype.forEach.call(st.querySelectorAll('#g-pool .tile'), function (b) { b.onclick = function () { line.push(pool.splice(+b.getAttribute('data-n'), 1)[0]); H.sfx('tap'); draw(); }; });
        Array.prototype.forEach.call(st.querySelectorAll('#g-line button.tile'), function (b) { b.onclick = function () { pool.push(line.splice(+b.getAttribute('data-n'), 1)[0]); draw(); }; });
        st.querySelector('#g-check').onclick = function () {
          var good = line.every(function (p, n) { return p.w === t[n + 1]; }); tries++;
          if (good) { if (tries === 1) { ok++; H.xp(8); } H.sfx('good'); fin('<div class="fb good">✓ ' + H.esc(t.join(' ')) + '</div>'); }
          else if (tries < 2) { H.sfx('bad'); st.querySelector('#g-line').classList.add('shake'); st.querySelector('#g-fb').innerHTML = '<div class="fb hint">💡 Not yet. Find the condition half and the result half. Tap a tile to take it back.</div>'; }
          else { H.sfx('bad'); fin('<div class="fb bad">The order is: <b>' + H.esc(t.join(' ')) + '</b></div>'); }
        };
      }
      function fin(msg) { st.innerHTML = head(i, R.length) + '<div class="sentence">' + H.esc(t.join(' ')) + '</div>' + msg + nextBtn(i, R.length); var nb = st.querySelector('#g-next'); nb.focus(); nb.onclick = function () { i++; if (i < R.length) show(); else done({ correct: ok, total: R.length }); }; }
      draw();
    })();
  };

  /* ── fix: tap the broken word, then choose the repair ── */
  Lab.fix = function (g, st, H, done) {
    var R = H.shuffle(g.rounds), i = 0, score = 0;
    (function show() {
      var r = R[i], m = r.s.match(/^(.*)\[(.+)\](.*)$/), miss = 0;
      var toks = []; m[1].trim().split(/\s+/).forEach(function (w) { if (w) toks.push([w, 0]); }); m[2].split(/\s+/).forEach(function (w) { toks.push([w, 1]); }); m[3].trim().split(/\s+/).forEach(function (w) { if (w) toks.push([w, 0]); });
      st.innerHTML = head(i, R.length) + '<p class="eyebrow">Step 1 · tap the broken word</p><div class="gcard" id="g-s">' + toks.map(function (t, n) { return '<button class="tok" data-bad="' + t[1] + '">' + H.esc(t[0]) + '</button>'; }).join(' ') + '</div><div id="g-fb"></div>';
      Array.prototype.forEach.call(st.querySelectorAll('.tok'), function (b) { b.onclick = function () {
        if (b.getAttribute('data-bad') === '1') { H.sfx('good'); Array.prototype.forEach.call(st.querySelectorAll('.tok'), function (x) { x.disabled = true; if (x.getAttribute('data-bad') === '1') x.classList.add('hit'); }); step2(); }
        else { miss++; H.sfx('bad'); b.disabled = true; b.style.opacity = .4; st.querySelector('#g-fb').innerHTML = '<div class="fb hint">💡 That word is fine. Scan again: which word breaks the rule?</div>'; } }; });
      function step2() {
        var opts = H.shuffle(r.fix.map(function (f, k) { return [f, k === 0]; })), miss2 = 0;
        st.querySelector('#g-fb').innerHTML = '<p class="eyebrow">Step 2 · choose the repair</p><div class="buckets">' + opts.map(function (o, n) { return '<button class="bucket" data-ok="' + (o[1] ? 1 : 0) + '">' + H.esc(o[0]) + '</button>'; }).join('') + '</div><div id="g-fb2"></div>';
        Array.prototype.forEach.call(st.querySelectorAll('#g-fb .bucket'), function (b) { b.onclick = function () {
          if (b.getAttribute('data-ok') === '1') { b.classList.add('good'); H.sfx('good'); var pts = miss + miss2 === 0 ? 1 : miss + miss2 === 1 ? .5 : 0; score += pts; if (pts === 1) H.xp(8);
            Array.prototype.forEach.call(st.querySelectorAll('#g-fb .bucket'), function (x) { x.disabled = true; });
            st.querySelector('#g-s').innerHTML = H.esc(m[1]) + '<span class="tok fixed">' + H.esc(r.fix[0]) + '</span>' + H.esc(m[3]);
            st.querySelector('#g-fb2').innerHTML = '<div class="fb good">✓ ' + H.esc(r.w) + '</div>' + nextBtn(i, R.length); var nb = st.querySelector('#g-next'); nb.focus(); nb.onclick = function () { i++; if (i < R.length) show(); else done({ correct: score, total: R.length }); }; }
          else { miss2++; b.classList.add('bad'); b.disabled = true; H.sfx('bad'); } }; });
      }
    })();
  };

  /* ── stairs: move each verb brick to the right step ── */
  Lab.stairs = function (g, st, H, done) {
    var R = g.rounds, i = 0, ok = 0, LAB = [['Real', 'r'], ['Imagined now', 'a'], ['Imagined past', 'p']];
    (function show() {
      var r = R[i], verbs = r.parts.filter(function (p) { return typeof p !== 'string'; }), lv = verbs.map(function () { return r.lvl === 0 ? 1 : 0; }), tries = 0, locked = false;
      function sentence() { var k = 0; return r.parts.map(function (p) { if (typeof p === 'string') return H.esc(p); var s = '<span class="' + LAB[lv[k]][1] + '">' + H.esc(p[lv[k]]) + '</span>'; k++; return s; }).join(''); }
      function draw(msg) {
        var o = head(i, R.length) + '<div class="truthbox sit">' + H.esc(r.cue) + '</div><div class="sentence">' + sentence() + '</div><div class="stairgrid" style="--n:' + verbs.length + '">';
        for (var L = 0; L < 3; L++) { o += '<div class="stairrow"><span class="lab ' + LAB[L][1] + '">' + (L === 0 ? '' : L === 1 ? '↘ ' : '↘↘ ') + LAB[L][0] + '</span>' + verbs.map(function (v, k) { return '<button class="step l' + L + (lv[k] === L ? ' on' : '') + '" data-k="' + k + '" data-l="' + L + '"' + (locked ? ' disabled' : '') + '>' + H.esc(v[L]) + '</button>'; }).join('') + '</div>'; }
        o += '</div><div id="g-fb">' + (msg || '') + '</div>' + (locked ? nextBtn(i, R.length) : '<div class="pager"><span></span><button class="btn" id="g-check">Check</button></div>');
        st.innerHTML = o;
        Array.prototype.forEach.call(st.querySelectorAll('.step'), function (b) { b.onclick = function () { lv[+b.getAttribute('data-k')] = +b.getAttribute('data-l'); H.sfx('tap'); draw(); }; });
        var ck = st.querySelector('#g-check'); if (ck) ck.onclick = function () {
          tries++; var good = lv.every(function (x) { return x === r.lvl; });
          if (good) { if (tries === 1) { ok++; H.xp(8); } H.sfx('good'); locked = true; draw('<div class="fb good">✓ ' + (r.lvl === 0 ? 'Real road: no step back.' : r.lvl === 1 ? 'Imagined now: every verb takes one step back.' : 'Imagined past: every verb takes two steps back.') + '</div>'); }
          else if (tries < 2) { H.sfx('bad'); draw('<div class="fb hint">💡 ' + (lv[0] !== lv[1] ? 'Both halves step together here. ' : '') + 'Read the situation: is it real, imagined now, or imagined in the past?</div>'); }
          else { H.sfx('bad'); lv = verbs.map(function () { return r.lvl; }); locked = true; draw('<div class="fb bad">Here is the answer. ' + (r.lvl === 0 ? 'It is real, so no step back.' : r.lvl === 1 ? 'Not real now → one step back.' : 'Not real, and in the past → two steps back.') + '</div>'); }
        };
        var nb = st.querySelector('#g-next'); if (nb) { nb.focus(); nb.onclick = function () { i++; if (i < R.length) show(); else done({ correct: ok, total: R.length }); }; }
      }
      draw();
    })();
  };

  /* ── bricks: modal + past ticket + verb ── */
  Lab.bricks = function (g, st, H, done) {
    var R = g.rounds, i = 0, ok = 0, MOD = ['will', 'would', 'could', 'might'];
    (function show() {
      var r = R[i], pick = { m: null, h: null, v: null }, tries = 0, locked = false;
      function built() { return (pick.m || '…') + (pick.h ? ' have' : '') + ' ' + (pick.v === null ? '…' : r.v[pick.v]); }
      function judge() {
        if (pick.m === 'will') return 'will belongs to the real road. This result is imagined, so step back.';
        if (r.have && !pick.h) return 'No past ticket. Without have, the result is about now.';
        if (!r.have && pick.h) return 'The result is about now, so it needs no past ticket.';
        if (pick.h && pick.v !== 2) return 'After have, use V3 (the past participle).';
        if (!pick.h && pick.v !== 0) return 'After the modal, use the base verb.';
        if (r.modal.indexOf(pick.m) < 0) return 'The form is fine, but read the situation again. Maybe → might. Ability → could. Sure result → would.';
        return '';
      }
      function draw(msg) {
        var slot = function (title, key, opts) { return '<div class="slot"><h3>' + title + '</h3>' + opts.map(function (o) { return '<button class="' + ((key === 'h' ? (pick.h !== null && pick.h === (o[0] === '1')) : pick[key] === o[0]) ? 'on' : '') + '" data-key="' + key + '" data-v="' + o[0] + '"' + (locked ? ' disabled' : '') + '>' + o[1] + '</button>'; }).join('') + '</div>'; };
        st.innerHTML = head(i, R.length) + '<div class="truthbox sit">' + H.esc(r.cue) + '</div><div class="sentence">' + H.esc(r.pre) + ' <span class="' + (r.have ? 'p' : 'a') + '">' + H.esc(built()) + '</span> ' + H.esc(r.post) + '</div><div class="slots">' +
          slot('1 · Modal', 'm', MOD.map(function (m) { return [m, m]; })) + slot('2 · Past ticket?', 'h', [['', 'no ticket'], ['1', '🎟️ have']]) + slot('3 · Verb', 'v', r.v.map(function (v, k) { return [k, v + ' <small>' + ['base', 'V2', 'V3'][k] + '</small>']; })) +
          '</div><div id="g-fb">' + (msg || '') + '</div>' + (locked ? nextBtn(i, R.length) : '<div class="pager"><span></span><button class="btn" id="g-check"' + (pick.m && pick.h !== null && pick.v !== null ? '' : ' disabled') + '>Check</button></div>');
        Array.prototype.forEach.call(st.querySelectorAll('.slot button'), function (b) { b.onclick = function () { var k = b.getAttribute('data-key'), v = b.getAttribute('data-v'); pick[k] = k === 'v' ? +v : k === 'h' ? (v === '1') : v; H.sfx('tap'); draw(); }; });
        var ck = st.querySelector('#g-check'); if (ck) ck.onclick = function () {
          tries++; var why = judge();
          if (!why) { if (tries === 1) { ok++; H.xp(8); } H.sfx('good'); locked = true; draw('<div class="fb good">✓ ' + (r.have ? 'Modal + past ticket + V3: the result travels to the past.' : 'Modal + base verb: the result is about now, so no ticket.') + '</div>'); }
          else if (tries < 2) { H.sfx('bad'); draw('<div class="fb hint">💡 ' + why + '</div>'); }
          else { H.sfx('bad'); pick = { m: r.modal[0], h: r.have, v: r.have ? 2 : 0 }; locked = true; draw('<div class="fb bad">' + why + ' The answer is shown above.</div>'); }
        };
        var nb = st.querySelector('#g-next'); if (nb) { nb.focus(); nb.onclick = function () { i++; if (i < R.length) show(); else done({ correct: ok, total: R.length }); }; }
      }
      draw();
    })();
  };

  /* ── pins: when is each half? ── */
  Lab.pins = function (g, st, H, done) {
    var R = H.shuffle(g.rounds), i = 0, ok = 0, NAME = { 'now-now': 'Second conditional', 'past-past': 'Third conditional', 'past-now': 'Mixed 3/2 (past condition, result now)', 'now-past': 'Mixed 2/3 (condition now, past result)' };
    (function show() {
      var r = R[i], pick = { c: null, r: null }, locked = false;
      function draw(msg) {
        var seg = function (key) { return '<div class="seg">' + [['past', 'Past'], ['now', 'Now']].map(function (o) { return '<button class="' + (pick[key] === o[0] ? 'on' : '') + '" data-key="' + key + '" data-v="' + o[0] + '"' + (locked ? ' disabled' : '') + '>' + o[1] + '</button>'; }).join('') + '</div>'; };
        var pins = []; if (pick.c) pins.push({ l: 'IF', t: pick.c, lane: 'i' }); if (pick.r) pins.push({ l: 'RESULT', t: pick.r, lane: 'i' });
        st.innerHTML = head(i, R.length) + '<div class="sentence">' + H.esc(r.s[0]) + ' ' + H.esc(r.s[1]) + '</div>' + H.road(pins) +
          '<div class="dialrow"><b>IF-half</b>' + seg('c') + '<b>RESULT</b>' + seg('r') + '</div><div id="g-fb">' + (msg || '') + '</div>' + (locked ? nextBtn(i, R.length) : '<div class="pager"><span></span><button class="btn" id="g-check"' + (pick.c && pick.r ? '' : ' disabled') + '>Check</button></div>');
        Array.prototype.forEach.call(st.querySelectorAll('.seg button'), function (b) { b.onclick = function () { pick[b.getAttribute('data-key')] = b.getAttribute('data-v'); H.sfx('tap'); draw(); }; });
        var ck = st.querySelector('#g-check'); if (ck) ck.onclick = function () {
          var good = pick.c === r.c && pick.r === r.r; if (good) { ok++; H.xp(8); } H.sfx(good ? 'good' : 'bad'); pick = { c: r.c, r: r.r }; locked = true;
          draw('<div class="fb ' + (good ? 'good' : 'bad') + '">' + (good ? '✓ ' : 'Look at the verbs: ') + '<b>' + NAME[r.c + '-' + r.r] + '</b>. ' + (r.c === 'past' ? 'had + V3 = past.' : 'A past form alone = imagined now.') + ' ' + (r.r === 'past' ? 'would have + V3 = past result.' : 'would + verb = result now.') + '</div>');
        };
        var nb = st.querySelector('#g-next'); if (nb) { nb.focus(); nb.onclick = function () { i++; if (i < R.length) show(); else done({ correct: ok, total: R.length }); }; }
      }
      draw();
    })();
  };

  Lab.run = function (g, st, H, done) { Lab[g.kind](g, st, H, done); };
  window.Lab = Lab;
})();
