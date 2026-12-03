/* The Map of Maybe — tensemap.js. The Tense Map: T.Chris's tense grid (which tense goes with which conditional number)
   joined to two timelines for each half: what the verb form SAYS and the time you really MEAN. */
(function () {
  'use strict';
  /* says / mean: pp = before the past · past · now · future · always */
  var C = {
    '0': { chip: '0', name: 'Zero conditional', col: 'real', pat: 'If + present simple, present simple',
      s: 'If Mint {r|has} time, she {r|helps} Yai.', truth: 'Always true. Nothing is imagined, so there is no “but actually” line.',
      ib: ['present', 2], rb: ['present', 2], band: '',
      i: { f: 'has', tense: 'present simple', says: 'now', mean: 'always', when: 'every time' },
      r: { f: 'helps', tense: 'present simple', says: 'now', mean: 'always', when: 'every time' },
      why: 'Form and meaning match. Present forms, and it is true every time.' },
    '1': { chip: '1', name: 'First conditional', col: 'real', pat: 'If + present simple, will + verb',
      s: 'If Mint {r|has} time tomorrow, she{r|’ll help} Yai.', truth: 'A real possibility ahead. No “but actually” line.',
      ib: ['present', 2], rb: ['future', 2], band: 'mpres',
      i: { f: 'has', tense: 'present simple', says: 'now', mean: 'future', when: 'tomorrow' },
      r: { f: '’ll help', tense: 'will + verb', says: 'future', mean: 'future', when: 'tomorrow' },
      why: 'The real road. One surprise only: after if, a present form points to the future. IF takes a photo, WILL makes the promise.' },
    '2': { chip: '2', name: 'Second conditional', col: 'imag', pat: 'If + past simple, would + verb',
      s: 'If Mint {a|had} time now, she{a|’d help} Yai.', truth: 'But actually: she doesn’t have time (now), so she isn’t helping.',
      ib: ['past', 2], rb: ['present', 2], band: 'mpast',
      i: { f: 'had', tense: 'past simple', says: 'past', mean: 'now', when: 'now' },
      r: { f: '’d help', tense: 'would + verb (would = past of will)', says: 'past', mean: 'now', when: 'now' },
      why: 'Both forms sit one step back from the time you mean. That step is the signal: imagined, not real.' },
    '3': { chip: '3', name: 'Third conditional', col: 'past', pat: 'If + past perfect, would have + V3',
      s: 'If Mint {p|had had} time yesterday, she {p|would have helped} Yai.', truth: 'But actually: she didn’t have time (yesterday), so she didn’t help.',
      ib: ['past', 0], rb: ['present', 0], band: 'mpast',
      i: { f: 'had had', tense: 'past perfect', says: 'pp', mean: 'past', when: 'yesterday' },
      r: { f: 'would have helped', tense: 'would + have + V3', says: 'pp', mean: 'past', when: 'yesterday' },
      why: 'You mean the past, and it is imagined, so each form steps back once more: past → past perfect. From “has” that is two steps.' },
    'm32': { chip: 'Mixed 3/2', name: 'Mixed 3/2 · past condition, present result', col: 'mix', pat: 'If + past perfect, would + verb',
      s: 'If Mint {p|had finished} her homework last night, she {a|would be} free now.', truth: 'But actually: she didn’t finish (last night), so she isn’t free (now).',
      ib: ['past', 0], rb: ['present', 2], band: 'mpast',
      i: { f: 'had finished', tense: 'past perfect', says: 'pp', mean: 'past', when: 'last night' },
      r: { f: 'would be', tense: 'would + verb', says: 'past', mean: 'now', when: 'now' },
      why: 'Two different times, so build each half on its own. Each one still sits one step back from the time you mean.' },
    'm23': { chip: 'Mixed 2/3', name: 'Mixed 2/3 · present condition, past result', col: 'mix', pat: 'If + past simple, would have + V3',
      s: 'If Mint {a|were} more organised, she {p|would have finished} her homework last night.', truth: 'But actually: she isn’t very organised (always), so she didn’t finish (last night).',
      ib: ['past', 2], rb: ['present', 0], band: 'mpast',
      i: { f: 'were', tense: 'past simple', says: 'past', mean: 'now', when: 'now and always' },
      r: { f: 'would have finished', tense: 'would + have + V3', says: 'pp', mean: 'past', when: 'last night' },
      why: 'The condition is true all the time (now), the result was last night. Each half sits one step back from its own time.' }
  };
  var ORDER = ['0', '1', '2', '3', 'm32', 'm23'];
  var COL = { real: 'var(--real)', imag: 'var(--imag)', past: 'var(--past)', mix: 'var(--conn)' };

  /* ── part 1: the tense grid ── */
  var ROWS = { past: 8, present: 132, future: 256 }, BX = [24, 118, 212, 306], BW = 90, BH = 58;
  var BOX = {
    past: [['Perfect', 'had + V3'], ['Perfect cont.', 'had been -ing'], ['Simple', 'V2 (-ed)'], ['Continuous', 'was/were -ing']],
    present: [['Perfect', 'have + V3'], ['Perfect cont.', 'have been -ing'], ['Simple', 'V1 (-s)'], ['Continuous', 'am/is/are -ing']],
    future: [['Perfect', 'will have + V3'], ['Perfect cont.', 'will have been -ing'], ['Simple', 'will + V1'], ['Continuous', 'will be -ing']]
  };
  var ROWCOL = { past: 'var(--past)', present: 'var(--conn)', future: 'var(--real)' };
  function cx(b) { return BX[b[1]] + BW / 2; }
  function head(x1, y1, x2, y2, col, s) { var a = Math.atan2(y2 - y1, x2 - x1), k = s || 7; return '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - k * Math.cos(a - .5)).toFixed(1) + ',' + (y2 - k * Math.sin(a - .5)).toFixed(1) + ' ' + (x2 - k * Math.cos(a + .5)).toFixed(1) + ',' + (y2 - k * Math.sin(a + .5)).toFixed(1) + '" fill="' + col + '"/>'; }
  function grid(sel) {
    var cur = C[sel], o = '<svg viewBox="0 0 400 322" role="img" aria-label="Tense grid: which tense goes with which conditional number">';
    o += '<g font-family="Nunito" font-weight="800">';
    Object.keys(ROWS).forEach(function (row) {
      var y = ROWS[row];
      o += '<text transform="translate(15 ' + (y + BH / 2) + ') rotate(-90)" text-anchor="middle" font-size="11" fill="' + ROWCOL[row] + '">' + row.toUpperCase() + '</text>';
      BOX[row].forEach(function (b, i) {
        var isI = cur.ib[0] === row && cur.ib[1] === i, isR = cur.rb[0] === row && cur.rb[1] === i, on = isI || isR, grey = row === 'future' && i < 2;
        o += '<rect x="' + BX[i] + '" y="' + y + '" width="' + BW + '" height="' + BH + '" rx="9" fill="' + (on ? 'var(--card)' : 'var(--soft)') + '" stroke="' + (on ? COL[cur.col] : 'var(--line)') + '" stroke-width="' + (on ? 3.5 : 1.5) + '" opacity="' + (grey ? .45 : 1) + '"/>';
        o += '<text x="' + (BX[i] + BW / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="12" fill="' + ROWCOL[row] + '" opacity="' + (on ? 1 : grey ? .4 : .8) + '">' + b[0] + '</text>';
        o += '<text x="' + (BX[i] + BW / 2) + '" y="' + (y + 37) + '" text-anchor="middle" font-size="' + (b[1].length > 15 ? 8.8 : 11) + '" font-weight="700" fill="var(--ink)" opacity="' + (on ? 1 : grey ? .35 : .6) + '">' + b[1] + '</text>';
        if (on) { var tag = isI && isR ? 'IF + RESULT' : isI ? 'IF half' : 'RESULT half'; o += '<rect x="' + (BX[i] + BW / 2 - 34) + '" y="' + (y + 43) + '" width="68" height="14" rx="7" fill="' + COL[cur.col] + '"/><text x="' + (BX[i] + BW / 2) + '" y="' + (y + 53.5) + '" text-anchor="middle" font-size="9.5" fill="var(--card)">' + tag + '</text>'; }
      });
    });
    /* modal bands between the rows */
    [['mpast', 86, 'PAST MODAL: would · could · might +'], ['mpres', 210, 'PRESENT MODAL: will · can · may +']].forEach(function (b) {
      var on = cur.band === b[0];
      o += '<rect x="24" y="' + b[1] + '" width="372" height="26" rx="13" fill="' + (on ? COL[cur.col] : 'var(--soft)') + '" stroke="var(--line)" stroke-width="1.5" opacity="' + (on ? 1 : .8) + '"/><text x="210" y="' + (b[1] + 17.5) + '" text-anchor="middle" font-size="11.5" fill="' + (on ? 'var(--card)' : 'var(--mute)') + '">' + b[2] + '</text>';
    });
    /* arrows: IF box → through the modal band → RESULT box, numbered as on T.Chris's map */
    ORDER.filter(function (k) { return k !== sel; }).concat([sel]).forEach(function (k) {
      var c = C[k], on = k === sel, col = on ? COL[c.col] : 'var(--mute)', op = on ? 1 : .3, w = on ? 4 : 2, lab = k.length > 1 ? 'M' : k, bx, by;
      o += '<g class="tm-arrow" data-k="' + k + '" opacity="' + op + '" style="cursor:pointer">';
      if (k === '0') { var x = BX[2] + BW - 4, y = ROWS.present + 8; o += '<circle cx="' + x + '" cy="' + y + '" r="11" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-dasharray="52 17"/>' + head(x + 2, y - 11, x + 9, y - 6.5, col, 6); bx = x; by = y; }
      else {
        var x1 = cx(c.ib) + (k === '3' || k === 'm32' ? -18 : 18) * (k === 'm32' || k === 'm23' ? -1 : 1), y1 = ROWS[c.ib[0]] + BH, x2 = cx(c.rb) + (k === 'm32' ? 20 : k === 'm23' ? -20 : x1 - cx(c.ib)), y2 = ROWS[c.rb[0]] - 2;
        if (k === '1' || k === '2' || k === '3') x2 = x1;
        o += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + (y2 - 4) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>' + head(x1, y1, x2, y2, col, on ? 9 : 7);
        var t = 11 / (y2 - y1); bx = x1 + (x2 - x1) * t; by = y1 + 11;
      }
      o += '<circle cx="' + bx + '" cy="' + by + '" r="10" fill="var(--card)" stroke="' + col + '" stroke-width="2.5"/><text x="' + bx + '" y="' + (by + 4) + '" text-anchor="middle" font-family="Baloo 2" font-size="12" fill="' + col + '">' + lab + '</text></g>';
    });
    return o + '</g></svg>';
  }

  /* ── part 2: two timelines for each half ── */
  var TX = { pp: 62, past: 158, now: 252, future: 344, always: 252 };
  function pill(x, y, text, col, dash, fill) {
    var w = Math.max(46, text.length * 7.4 + 20); x = Math.max(w / 2 + 3, Math.min(397 - w / 2, x));
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="26" rx="13" fill="' + (fill || 'var(--card)') + '" stroke="' + col + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13.5" fill="' + (fill ? 'var(--card)' : col) + '">' + text + '</text>';
  }
  function half(title, h, y0, imagined, colKey) {
    var col = COL[colKey], ya = y0 + 44, yb = y0 + 104, xs = TX[h.says], xm = TX[h.mean], o = '';
    o += '<text x="4" y="' + (y0 + 12) + '" font-family="Baloo 2" font-weight="800" font-size="14" fill="var(--ink)">' + title + '</text>';
    o += '<text x="396" y="' + (y0 + 12) + '" text-anchor="end" font-family="Nunito" font-weight="800" font-size="10.5" fill="var(--mute)">' + h.tense + '</text>';
    o += '<text x="4" y="' + (ya - 18) + '" font-family="Nunito" font-weight="800" font-size="9.5" fill="var(--mute)">THE FORM SAYS</text><line x1="4" y1="' + ya + '" x2="396" y2="' + ya + '" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>';
    o += '<text x="4" y="' + (yb + 26) + '" font-family="Nunito" font-weight="800" font-size="9.5" fill="var(--mute)">THE TIME YOU MEAN</text><line x1="4" y1="' + yb + '" x2="396" y2="' + yb + '" stroke="' + (h.mean === 'always' ? 'var(--real)' : 'var(--line)') + '" stroke-width="5" stroke-linecap="round"/>';
    /* link from the time you mean up to the form */
    var moved = xs !== xm, lc = imagined ? col : 'var(--real)';
    o += '<line x1="' + xm + '" y1="' + (yb - 14) + '" x2="' + (xs + (moved ? (xm - xs) * .12 : 0)) + '" y2="' + (ya + 20) + '" stroke="' + lc + '" stroke-width="3" stroke-linecap="round"' + (imagined ? ' stroke-dasharray="6 5"' : '') + '/>' + head(xm, yb - 14, xs + (moved ? (xm - xs) * .1 : 0), ya + 15, lc, 9);
    var note = imagined ? '← one step back = imagined' : moved ? '← photo rule: present form after if' : 'same place: form = time';
    var mid = (xs + xm) / 2, right = mid < 215;
    o += '<text x="' + (right ? mid + 14 : mid - 14) + '" y="' + ((ya + yb) / 2 + 6) + '" text-anchor="' + (right ? 'start' : 'end') + '" font-family="Nunito" font-weight="800" font-size="10.5" fill="' + lc + '">' + note + '</text>';
    o += pill(xs, ya, h.f, imagined ? col : 'var(--real)', imagined);
    o += pill(xm, yb, h.when, 'var(--ink)', false);
    return o;
  }
  function lines(sel) {
    var c = C[sel], imag = c.col !== 'real', o = '<svg viewBox="0 0 400 312" role="img" aria-label="Timelines: the form and the time you mean">';
    o += '<g font-family="Nunito" font-weight="800" font-size="10" fill="var(--mute)" text-anchor="middle"><text x="62" y="11">BEFORE THE PAST</text><text x="158" y="11">PAST</text><text x="252" y="11">NOW</text><text x="344" y="11">FUTURE</text></g>';
    [110, 205, 298].forEach(function (x) { o += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="308" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 5"/>'; });
    var ci = sel === 'm32' ? 'past' : sel === 'm23' ? 'imag' : c.col, cr = sel === 'm32' ? 'imag' : sel === 'm23' ? 'past' : c.col;
    o += half('IF half', c.i, 18, imag, ci) + half('RESULT half', c.r, 166, imag, cr);
    return o + '</svg>';
  }

  window.TenseMap = {
    keys: ORDER,
    run: function (app, H, start) {
      var sel = C[start] ? start : '2';
      function draw() {
        var c = C[sel];
        app.innerHTML = H.back('#/lab', 'Workshop') + '<div class="card tm"><div class="eyebrow">Tenses and conditional numbers on one map</div><h1>🗺️ Tense Map</h1>' +
          '<p>Choose a conditional number. The grid shows <b>which tenses it uses</b>. The timelines show <b>what the form says</b> and <b>the time you really mean</b>.</p>' +
          '<div class="tm-pick" role="group" aria-label="Conditional number">' + ORDER.map(function (k) { return '<button class="' + (k === sel ? 'on' : '') + '" data-k="' + k + '">' + C[k].chip + '</button>'; }).join('') + '</div>' +
          '<h2 style="margin-top:12px">' + H.esc(c.name) + '</h2><div class="sentence">' + H.fmt(c.s) + '</div><div class="row"><span class="pill">' + H.esc(c.pat) + '</span></div>' +
          '<div class="truthbox" style="margin-top:10px">' + H.esc(c.truth) + '</div>' +
          '<div class="tm-two"><div><h3>1 · Which tenses?</h3><div class="viz">' + grid(sel) + '<div class="cap">Follow the arrow: tense of the IF half → modal → shape of the RESULT half. Tap a number on the grid to change it.</div></div></div>' +
          '<div><h3>2 · What time do you mean?</h3><div class="viz">' + lines(sel) + '<div class="cap">' + H.esc(c.why) + '</div></div></div></div>' +
          '<div class="pager"><a class="btn sec" href="#/dials">🎛️ Two Dials Machine</a><button class="btn" id="tm-next">Next number →</button></div></div>';
        var pick = function (k) { sel = k; H.sfx('tap'); draw(); };
        Array.prototype.forEach.call(app.querySelectorAll('.tm-pick button, .tm-arrow'), function (b) { b.onclick = function () { pick(b.getAttribute('data-k')); }; });
        app.querySelector('#tm-next').onclick = function () { pick(ORDER[(ORDER.indexOf(sel) + 1) % ORDER.length]); };
      }
      draw();
    }
  };
})();
