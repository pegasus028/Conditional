/* The Map of Maybe — tensemap.js. The Time-Shift Board: one model for
   (1) conditional numbers, allowed paths and tenses, (2) real vs imagined (the form you write vs the time you mean),
   (3) time markers in each half. Built from T.Chris's tense grid plus a design review with Gemini and a second Fable pass.
   State = reality (R/I) + time of the IF half + time of the RESULT half (P past, N now/always, F future) + modal + markers. */
(function () {
  'use strict';
  var COL = { real: 'var(--real)', imag: 'var(--imag)', past: 'var(--past)', mix: 'var(--conn)' };
  /* every allowed route. i = if-clause [text before verb, verb, text after verb, markers]; r = result [before, verb phrase with {M}, after, markers] */
  var ROUTES = {
    'R-N-N': { chip: '0', name: 'Zero conditional', pat: 'If + present simple, present simple', always: true,
      i: ['If Bua ', 'brings', ' ice', ['every time', 'on fair days', 'every Saturday']], r: ['the desserts ', 'stay', ' cold', ['all day', 'for hours', 'until closing time']],
      truth: 'Always true. Nothing is imagined, so there is no “but actually” line.' },
    'R-F-F': { chip: '1', name: 'First conditional', pat: 'If + present simple, will + verb',
      i: ['If Bua ', 'brings', ' ice', ['tomorrow', 'on Sunday', 'later']], r: ['the desserts ', '{M} stay', ' cold', ['all day', 'until three', 'all afternoon']],
      truth: 'A real possibility ahead. No “but actually” line.' },
    'R-N-F': { chip: '1', name: 'First conditional · condition now, result later', pat: 'If + present, will + verb',
      i: ['If Bua ', 'is', ' on her way with the ice', ['now', 'right now', 'at the moment']], r: ['the desserts ', '{M} stay', ' cold', ['this afternoon', 'later', 'until closing time']],
      truth: 'Real: maybe she is on her way. No “but actually” line.' },
    'R-P-P': { chip: '', name: 'Real past · what used to happen', pat: 'If + past simple, past simple',
      i: ['If Bua ', 'brought', ' ice', ['at last year’s fairs', 'in those days', 'back then']], r: ['the desserts ', 'stayed', ' cold', ['all day', 'for hours', 'until the end']],
      truth: 'Real: it really happened, again and again. The past forms here mean past time, so nothing steps back.' },
    'R-P-N': { chip: '', name: 'Clue sentence · real past, result now', pat: 'If + past simple, present simple', c1: true,
      i: ['If Bua ', 'brought', ' ice', ['this morning', 'earlier', 'at nine']], r: ['the desserts ', 'are', ' still cold', ['now', 'right now', 'at the moment']],
      truth: 'Real: the speaker doesn’t know yet. Each half just uses the tense that is true.' },
    'R-P-F': { chip: '', name: 'Clue sentence · real past, result later', pat: 'If + past simple, will + verb', c1: true,
      i: ['If Bua ', 'brought', ' ice', ['this morning', 'earlier', 'at nine']], r: ['the desserts ', '{M} stay', ' cold', ['until three', 'this evening', 'all afternoon']],
      truth: 'Real: the speaker doesn’t know yet, and predicts from the clue.' },
    'I-N-N': { chip: '2', name: 'Second conditional', pat: 'If + past simple, would + verb',
      i: ['If we ', 'had', ' ice', ['right now', 'at this moment', 'now']], r: ['the desserts ', '{M} be', ' cold', ['', 'at the moment', 'this minute']],
      truth: 'But actually: we don’t have ice (now), so the desserts aren’t cold.' },
    'I-F-F': { chip: '2', name: 'Second conditional · an imagined future', pat: 'If + past simple, would + verb',
      i: ['If Bua ', 'brought', ' ice', ['tomorrow', 'on Sunday', 'next time']], r: ['the desserts ', '{M} stay', ' cold', ['all day', 'until three', 'all afternoon']],
      truth: 'I’m only imagining it. I don’t expect Bua to bring ice. (The same event with “brings … will” is a real plan.)' },
    'I-N-F': { chip: '2', name: 'Second conditional · condition now, result later', pat: 'If + past simple, would + verb',
      i: ['If we ', 'had', ' a cool box', ['', 'these days']], r: ['the desserts ', '{M} stay', ' cold', ['tomorrow', 'on Sunday', 'next week']],
      truth: 'But actually: we don’t have a cool box, so they probably won’t stay cold.' },
    'I-P-P': { chip: '3', name: 'Third conditional', pat: 'If + past perfect, would have + V3',
      i: ['If Bua ', 'had brought', ' ice', ['yesterday', 'last night', 'on Friday']], r: ['the desserts ', '{M} have stayed', ' cold', ['all day', 'until closing time', 'for hours']],
      truth: 'But actually: she didn’t bring ice, so the desserts didn’t stay cold.' },
    'I-P-N': { chip: 'm32', name: 'Mixed 3/2 · past condition, present result', pat: 'If + past perfect, would + verb',
      i: ['If Bua ', 'had brought', ' ice', ['this morning', 'yesterday', 'earlier']], r: ['the desserts ', '{M} still be', ' cold', ['now', 'right now', 'at the moment']],
      truth: 'But actually: she didn’t bring ice (then), so the desserts aren’t cold (now).' },
    'I-P-F': { chip: 'm32', name: 'Mixed 3/2 · past condition, future result', pat: 'If + past perfect, would + verb', c1: true,
      i: ['If Bua ', 'had ordered', ' ice', ['yesterday', 'last week', 'on Friday']], r: ['we ', '{M} have', ' cold desserts', ['tomorrow', 'on Sunday', 'next week']],
      truth: 'But actually: she didn’t order any, so we won’t have cold desserts.' },
    'I-N-P': { chip: 'm23', name: 'Mixed 2/3 · present condition, past result', pat: 'If + past simple, would have + V3', always: true,
      i: ['If we ', 'had', ' a cool box', ['', 'these days']], r: ['the desserts ', '{M} have stayed', ' cold', ['yesterday', 'last night', 'on Friday']],
      truth: 'But actually: we don’t have a cool box (always true), so the desserts didn’t stay cold (then).' }
  };
  var BLOCK = {
    'R-N-P': 'A real result can’t come before its cause.', 'R-F-N': 'A real result can’t come before its cause.', 'R-F-P': 'A real result can’t come before its cause.',
    'I-F-P': 'Not on this map: a future condition with a past result is very rare.', 'I-F-N': 'Not on this map: a future condition with a present result is very rare.'
  };
  var CANON = { '0': 'R-N-N', '1': 'R-F-F', '2': 'I-N-N', '3': 'I-P-P', 'm32': 'I-P-N', 'm23': 'I-N-P' };
  var CHIPS = [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['m32', 'Mixed 3/2'], ['m23', 'Mixed 2/3']];
  var MOD = { R: ['will', 'can', 'may'], I: ['would', 'could', 'might'] };
  var TNAME = { P: 'Past', N: 'Now · always', F: 'Future' };
  var MISSIONS = [
    ['The stall rule: ice → cold desserts. It works every time.', 'R-N-N'],
    ['Tomorrow is fair day and Bua may well bring ice. Make a real plan.', 'R-F-F'],
    ['Right now there is no ice, and the desserts are warm. Imagine the opposite.', 'I-N-N'],
    ['Yesterday Bua didn’t bring ice, and the desserts didn’t stay cold. Imagine the opposite.', 'I-P-P'],
    ['This morning Bua didn’t bring ice. The desserts are warm NOW. Imagine the opposite.', 'I-P-N'],
    ['The girls have no cool box (always true). Yesterday the desserts went warm. Imagine the opposite.', 'I-N-P'],
    ['Bua almost never brings ice. Tomorrow? Just imagine it.', 'I-F-F'],
    ['You don’t know whether Bua brought ice this morning. If she did, what is true now?', 'R-P-N']
  ];

  /* ── derive everything from the state ── */
  function key(s) { return s.re + '-' + s.it + '-' + s.rt; }
  function derive(s) {
    var k = key(s), ro = ROUTES[k]; if (!ro) return null;
    var im = s.re === 'I', d = { k: k, ro: ro, im: im };
    d.icol = !im ? 'real' : s.it === 'P' ? 'past' : 'imag'; d.rcol = !im ? 'real' : s.rt === 'P' ? 'past' : 'imag';
    d.col = !im ? 'real' : ro.chip.charAt(0) === 'm' ? 'mix' : d.icol;
    /* IF form: the stop it sits on (0 before the past, 1 past, 2 now) and why */
    d.istop = im ? (s.it === 'P' ? 0 : 1) : (s.it === 'P' ? 1 : 2);
    d.itense = ['past perfect', 'past simple', k === 'R-N-F' ? 'present (continuous)' : 'present simple'][d.istop];
    d.lock = s.it === 'F'; /* future meaning written with a present form */
    /* RESULT form: modal + shape */
    var hasM = ro.r[1].indexOf('{M}') >= 0; d.modal = hasM ? MOD[s.re][s.mo] : '';
    d.rverb = ro.r[1].replace('{M}', d.modal); d.shape = hasM ? ro.r[1].replace('{M} ', '') : ro.r[1];
    d.rtense = hasM ? d.modal + (/ have (stayed)/.test(ro.r[1]) ? ' + have + V3' : ' + verb') : (s.rt === 'P' ? 'past simple' : 'present simple');
    d.rform = hasM ? (im ? (/ have (stayed)/.test(ro.r[1]) ? 'wouldhave' : 'would') : 'will') : (s.rt === 'P' ? 'past' : 'pres');
    d.im_ = ro.i[3][s.im % ro.i[3].length]; d.rm_ = ro.r[3][s.rm % ro.r[3].length];
    var ic = { real: 'r', imag: 'a', past: 'p' }[d.icol], rc = { real: 'r', imag: 'a', past: 'p' }[d.rcol];
    d.html = ro.i[0] + '{' + ic + '|' + ro.i[1] + '}' + ro.i[2] + (d.im_ ? ' <u class="tmk">' + d.im_ + '</u>' : '') + ', ' + ro.r[0] + '{' + rc + '|' + d.rverb + '}' + ro.r[2] + (d.rm_ ? ' <u class="tmk">' + d.rm_ + '</u>' : '') + '.';
    d.plain = ro.i[0] + ro.i[1] + ro.i[2] + (d.im_ ? ' ' + d.im_ : '') + ', ' + ro.r[0] + d.rverb + ro.r[2] + (d.rm_ ? ' ' + d.rm_ : '') + '.';
    /* T.Chris's grid: which boxes and band light up */
    d.ib = im ? ['past', s.it === 'P' ? 0 : 2] : [s.it === 'P' ? 'past' : 'present', k === 'R-N-F' ? 3 : 2];
    d.rb = im ? ['present', s.rt === 'P' ? 0 : 2] : [s.rt === 'P' ? 'past' : s.rt === 'F' ? 'future' : 'present', 2];
    d.band = im ? 'mpast' : s.rt === 'F' ? 'mpres' : '';
    d.truth = ro.truth + (im && d.modal === 'might' ? ' (might = perhaps.)' : im && d.modal === 'could' ? ' (could = would be able to.)' : '');
    return d;
  }

  var ORDER = ['0', '1', '2', '3', 'm32', 'm23'];
  var ARROWS = { '0': { ib: ['present', 2], rb: ['present', 2], col: 'real' }, '1': { ib: ['present', 2], rb: ['future', 2], col: 'real' }, '2': { ib: ['past', 2], rb: ['present', 2], col: 'imag' },
    '3': { ib: ['past', 0], rb: ['present', 0], col: 'past' }, 'm32': { ib: ['past', 0], rb: ['present', 2], col: 'mix' }, 'm23': { ib: ['past', 2], rb: ['present', 0], col: 'mix' } };
  /* ── part 1: the tense grid ── */
  var ROWS = { past: 8, present: 132, future: 256 }, BX = [24, 118, 212, 306], BW = 90, BH = 58;
  var BOX = {
    past: [['Perfect', 'had + V3'], ['Perfect cont.', 'had been -ing'], ['Simple', 'V2 (-ed)'], ['Continuous', 'was/were -ing']],
    present: [['Perfect', 'have + V3'], ['Perfect cont.', 'have been -ing'], ['Simple', 'V1 (-s)'], ['Continuous', 'am/is/are -ing']],
    future: [['Perfect', 'will have + V3'], ['Perfect cont.', 'will have been -ing'], ['Simple', 'will + V1'], ['Continuous', 'will be -ing']]
  };
  var ROWCOL = { past: 'var(--past)', present: 'var(--conn)', future: 'var(--real)' };
  function cx(b) { return BX[b[1]] + BW / 2; }
  function grid(cur, sel) {
    var o = '<svg viewBox="0 0 400 322" role="img" aria-label="Tense grid: which tense goes with which conditional number">';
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
    ORDER.filter(function (k) { return k !== sel; }).concat(sel ? [sel] : []).forEach(function (k) {
      var c = ARROWS[k], on = k === sel, col = on ? COL[c.col] : 'var(--mute)', op = on ? 1 : .3, w = on ? 4 : 2, lab = k.length > 1 ? 'M' : k, bx, by;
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

  /* ── the two directions ── */
  /* tense → meaning: which routes fit a pair of forms (IF stop | RESULT form) */
  var FORMS = {};
  Object.keys(ROUTES).forEach(function (k) { var p = k.split('-'), d = derive({ re: p[0], it: p[1], rt: p[2], mo: 0, im: 0, rm: 0 }), f = d.istop + '|' + d.rform; (FORMS[f] = FORMS[f] || []).push(k); });
  var IFORM = [['2', 'present · V1'], ['1', 'past simple · V2'], ['0', 'past perfect · had + V3']];
  var RFORM = [['pres', 'present simple'], ['past', 'past simple'], ['will', 'will + verb'], ['would', 'would + verb'], ['wouldhave', 'would have + V3']];
  var PARTNER = { '2': 'will', '1': 'would', '0': 'wouldhave' };
  function whyNot(i, r) {
    if (i === '2' && (r === 'would' || r === 'wouldhave')) return 'A present if-verb says REAL, but would says IMAGINED. The two halves must agree.';
    if (i === '2' && r === 'past') return 'A real result can’t come before its cause.';
    if (i === '0') return 'Past perfect after if means an imagined past, so the result needs would, could or might.';
    return 'That pair of forms is not on the map.';
  }
  /* meaning → tense: T.Chris's decision tree, with the path for this sentence lit */
  function tree(s, d) {
    var pc = COL[d.col], im = d.im, k = d.k, rp = !im && s.it === 'P', cert = k === 'R-N-N', cp = im && s.it !== 'P', rnp = s.rt !== 'P', rk = s.rt === 'P' ? 'P' : 'N';
    var o = '<svg viewBox="0 0 400 338" role="img" aria-label="Decision tree: from meaning to conditional number"><g font-family="Nunito" font-weight="800">';
    function edge(key, path, on, lab, lx, ly) {
      var w = lab.length * 6 + 14, s2 = '<g class="tm-br" data-key="' + key + '" style="cursor:pointer"><path d="' + path + '" fill="none" stroke="' + (on ? pc : 'var(--line)') + '" stroke-width="' + (on ? 4 : 2.5) + '" stroke-linejoin="round" stroke-linecap="round"/>';
      if (lab.length > 3) s2 += '<rect x="' + (lx - w / 2) + '" y="' + (ly - 11) + '" width="' + w + '" height="22" rx="11" fill="' + (on ? pc : 'var(--card)') + '" stroke="' + (on ? pc : 'var(--line)') + '" stroke-width="1.5"/>';
      return s2 + '<text x="' + lx + '" y="' + (ly + 4) + '" text-anchor="middle" font-size="11.5" fill="' + (lab.length > 3 ? (on ? 'var(--card)' : 'var(--mute)') : (on ? pc : 'var(--mute)')) + '">' + lab + '</text></g>';
    }
    function node(x, y, w, a, b, on) {
      return '<rect x="' + (x - w / 2) + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="16" fill="' + (on ? 'var(--card)' : 'var(--soft)') + '" stroke="' + (on ? pc : 'var(--line)') + '" stroke-width="' + (on ? 3 : 1.5) + '"/>' +
        (a ? '<text x="' + x + '" y="' + (y - 3) + '" text-anchor="middle" font-size="10.5" fill="var(--mute)">' + a + '</text><text x="' + x + '" y="' + (y + 11) + '" text-anchor="middle" font-size="12.5" fill="' + (on ? 'var(--ink)' : 'var(--mute)') + '">' + b + '</text>'
           : '<text x="' + x + '" y="' + (y + 5.5) + '" text-anchor="middle" font-family="Baloo 2" font-size="16" fill="var(--ink)">' + b + '</text>');
    }
    function leaf(y, lab, on, key) {
      return '<g class="tm-br tm-leaf" data-key="' + key + '" style="cursor:pointer"><rect x="330" y="' + (y - 15) + '" width="68" height="30" rx="15" fill="' + (on ? pc : 'var(--card)') + '" stroke="' + (on ? pc : 'var(--line)') + '" stroke-width="2"/><text x="364" y="' + (y + 5) + '" text-anchor="middle" font-family="Baloo 2" font-size="13.5" fill="' + (on ? 'var(--card)' : 'var(--mute)') + '">' + lab + '</text></g>';
    }
    var yes = !im && !rp;
    o += edge(im ? 'R-F-F' : k, 'M44 153 V57 H90', !im, 'Yes · real', 44, 108) + edge(im ? k : 'I-N-N', 'M44 191 V230 H90', im, 'No · unreal', 46, 211);
    o += edge('R-F-F', 'M174 57 H222 V31 H330', yes && !cert, 'No · uncertain', 276, 31) + edge('R-N-N', 'M174 57 H222 V84 H330', cert, 'Yes · certain', 276, 84);
    o += edge('I-N-' + rk, 'M132 211 V172 H224', cp, 'Yes · present', 150, 190) + edge('I-P-' + rk, 'M132 249 V287 H224', im && !cp, 'No · past', 150, 270);
    o += edge('I-N-N', 'M312 172 H321 V146 H330', cp && rnp, 'Yes', 316, 138) + edge('I-N-P', 'M312 172 H321 V199 H330', cp && !rnp, 'No', 316, 214);
    o += edge('I-P-N', 'M312 287 H321 V260 H330', im && !cp && rnp, 'Yes', 316, 252) + edge('I-P-P', 'M312 287 H321 V314 H330', im && !cp && !rnp, 'No', 316, 330);
    o += node(44, 172, 72, '', 'Real?', true) + node(132, 57, 84, 'Result:', 'certain?', !im) + node(132, 230, 84, 'Cause:', 'present?', im) + node(268, 172, 88, 'Result:', 'now / future?', cp) + node(268, 287, 88, 'Result:', 'present?', im && !cp);
    o += leaf(31, '1st', yes && !cert, 'R-F-F') + leaf(84, '0', cert, 'R-N-N') + leaf(146, '2nd', cp && rnp, 'I-N-N') + leaf(199, 'Mixed 2/3', cp && !rnp, 'I-N-P') + leaf(260, 'Mixed 3/2', im && !cp && rnp, 'I-P-N') + leaf(314, '3rd', im && !cp && !rnp, 'I-P-P');
    return o + '</g></svg>';
  }

  /* ── the board ── */
  var CX = { B: 50, P: 150, N: 250, F: 350 }, STOPX = [50, 150, 250], YS = { stops: 20, iverb: 80, itok: 134, rtok: 182, rpill: 238, band: 294 };
  function head(x1, y1, x2, y2, col, s) { var a = Math.atan2(y2 - y1, x2 - x1), k = s || 7; return '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - k * Math.cos(a - .5)).toFixed(1) + ',' + (y2 - k * Math.sin(a - .5)).toFixed(1) + ' ' + (x2 - k * Math.cos(a + .5)).toFixed(1) + ',' + (y2 - k * Math.sin(a + .5)).toFixed(1) + '" fill="' + col + '"/>'; }
  function pw(t) { return Math.max(46, t.length * 7.3 + 22); }
  function clampX(x, w) { return Math.max(w / 2 + 3, Math.min(397 - w / 2, x)); }
  function pill(x, y, text, col, o) {
    o = o || {}; var w = pw(text); x = clampX(x, w);
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="26" rx="13" fill="' + (o.fill || 'var(--card)') + '" stroke="' + col + '" stroke-width="3"' + (o.dash ? ' stroke-dasharray="7 5"' : '') + '/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13.5" fill="' + (o.fill ? 'var(--card)' : col) + '">' + text + '</text>';
  }
  function token(x, y, lab, marker, cls) {
    var t = lab + ' · ' + (marker || 'no marker'), w = pw(t) + 8; x = clampX(x, w);
    return '<g class="' + cls + '" style="cursor:pointer"><rect x="' + (x - w / 2) + '" y="' + (y - 14) + '" width="' + w + '" height="28" rx="14" fill="var(--ink)"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13" fill="var(--bg)">' + lab + ' · <tspan fill="var(--card)" text-decoration="underline">' + (marker || 'no marker') + '</tspan> ↻</text></g>';
  }
  function parts(s, d) { /* tokens, forms and links for one state */
    var o = '', ix = CX[s.it], rx = CX[s.rt], sx = STOPX[d.istop], ic = COL[d.icol], rc = COL[d.rcol];
    /* IF: link from the time you mean up to the form you write */
    if (d.im) {
      if (d.lock) o += '<line x1="' + ix + '" y1="' + (YS.itok - 15) + '" x2="' + CX.N + '" y2="' + (YS.iverb + 26) + '" stroke="var(--real)" stroke-width="3" stroke-linecap="round"/><text x="' + (CX.N + 44) + '" y="' + (YS.iverb + 34) + '" font-size="10" fill="var(--real)">🔒 no will</text>';
      var fx = d.lock ? CX.N : ix, fy = d.lock ? YS.iverb + 26 : YS.itok - 15;
      o += '<line x1="' + fx + '" y1="' + fy + '" x2="' + (sx + 12) + '" y2="' + (YS.iverb + 17) + '" stroke="' + ic + '" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>' + head(fx, fy, sx + 8, YS.iverb + 15, ic, 9);
      o += '<text x="' + (sx + pw(d.ro.i[1]) / 2 + 6) + '" y="' + (YS.iverb + 4) + '" font-size="10.5" fill="' + ic + '">← one step back = imagined</text>';
    } else if (d.lock) {
      o += '<line x1="' + ix + '" y1="' + (YS.itok - 15) + '" x2="' + (sx + 12) + '" y2="' + (YS.iverb + 17) + '" stroke="var(--real)" stroke-width="3" stroke-linecap="round"/>' + head(ix, YS.itok - 15, sx + 8, YS.iverb + 15, 'var(--real)', 9);
      o += '<text x="' + (sx - pw(d.ro.i[1]) / 2 - 6) + '" y="' + (YS.iverb + 4) + '" text-anchor="end" font-size="10.5" fill="var(--real)">🔒 no will after if: present form</text>';
    } else {
      o += '<line x1="' + ix + '" y1="' + (YS.itok - 15) + '" x2="' + sx + '" y2="' + (YS.iverb + 14) + '" stroke="var(--real)" stroke-width="3" stroke-linecap="round"/><text x="' + (sx + pw(d.ro.i[1]) / 2 + 6) + '" y="' + (YS.iverb + 4) + '" font-size="10.5" fill="var(--real)">form = time</text>';
    }
    o += pill(sx, YS.iverb, d.ro.i[1], ic, { dash: d.im });
    /* RESULT: the shape stays under its own time; the step back is in the modal */
    o += '<line x1="' + rx + '" y1="' + (YS.rtok + 15) + '" x2="' + rx + '" y2="' + (YS.rpill - 14) + '" stroke="' + rc + '" stroke-width="3" stroke-linecap="round"' + (d.im ? ' stroke-dasharray="6 5"' : '') + '/>';
    o += pill(rx, YS.rpill, d.rverb, rc, { dash: d.im });
    var note = d.modal ? (d.im ? 'step back in the modal: ' + MOD.R[s.mo] + ' → ' + d.modal : d.modal + ' = present modal') + ' · ' + (s.rt === 'P' ? 'have + V3 = past' : 'verb = now / future') : 'form = time';
    o += '<text x="' + clampX(rx, note.length * 5.4) + '" y="' + (YS.rpill + 27) + '" text-anchor="middle" font-size="10.5" fill="' + rc + '">' + note + '</text>';
    return o;
  }
  function board(s, d, pin) {
    var o = '<svg viewBox="0 0 400 324" role="img" aria-label="Time-Shift Board"><g font-family="Nunito" font-weight="800">';
    /* columns */
    [['B', 'BEFORE THE PAST'], ['P', 'PAST'], ['N', 'NOW · ALWAYS'], ['F', 'FUTURE']].forEach(function (c) { o += '<text x="' + CX[c[0]] + '" y="11" text-anchor="middle" font-size="10" fill="var(--mute)">' + c[1] + '</text>'; });
    [100, 200, 300].forEach(function (x) { o += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="262" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 5"/>'; });
    /* lane 1: the IF form stops (T.Chris's tense boxes) */
    
    [['had + V3', 'past perfect'], ['V2', 'past simple'], ['V1', 'present']].forEach(function (b, i) { var on = i === d.istop;
      o += '<rect x="' + (STOPX[i] - 44) + '" y="' + YS.stops + '" width="88" height="32" rx="9" fill="' + (on ? 'var(--card)' : 'var(--soft)') + '" stroke="' + (on ? COL[d.icol] : 'var(--line)') + '" stroke-width="' + (on ? 2.5 : 1.5) + '"/><text x="' + STOPX[i] + '" y="' + (YS.stops + 14) + '" text-anchor="middle" font-size="11.5" fill="' + (on ? COL[d.icol] : 'var(--mute)') + '">' + b[0] + '</text><text x="' + STOPX[i] + '" y="' + (YS.stops + 26) + '" text-anchor="middle" font-size="9.5" fill="' + (on ? COL[d.icol] : 'var(--mute)') + '">' + b[1] + '</text>'; });
    o += '<text x="' + CX.F + '" y="' + (YS.stops + 14) + '" text-anchor="middle" font-size="10" fill="var(--mute)">🔒 no will</text><text x="' + CX.F + '" y="' + (YS.stops + 26) + '" text-anchor="middle" font-size="9.5" fill="var(--mute)">after if</text>';
    /* lane 2: the meaning rail */
    o += '<rect x="2" y="' + (YS.itok - 22) + '" width="396" height="' + (YS.rtok - YS.itok + 44) + '" rx="12" fill="var(--soft)" stroke="var(--line)" stroke-width="1.5"/>';
    o += '<rect x="4" y="' + (YS.itok - 20) + '" width="94" height="' + (YS.rtok - YS.itok + 40) + '" rx="10" fill="var(--line)" opacity=".45"/><text x="50" y="' + ((YS.itok + YS.rtok) / 2 - 2) + '" text-anchor="middle" font-size="9" fill="var(--mute)">forms only:</text><text x="50" y="' + ((YS.itok + YS.rtok) / 2 + 10) + '" text-anchor="middle" font-size="9" fill="var(--mute)">no time here</text>';
    o += '<text x="396" y="' + (YS.itok - 26) + '" text-anchor="end" font-size="9.5" fill="var(--mute)">THE TIME YOU MEAN</text>';
    /* where the RESULT may go from here */
    ['P', 'N', 'F'].forEach(function (t) { if (t === s.rt) return; var ok = ROUTES[s.re + '-' + s.it + '-' + t];
      o += '<g class="tm-slot" data-t="' + t + '" style="cursor:pointer"><circle cx="' + CX[t] + '" cy="' + YS.rtok + '" r="11" fill="var(--card)" stroke="var(--line)" stroke-width="2" stroke-dasharray="' + (ok ? '3 3' : '0') + '"/><text x="' + CX[t] + '" y="' + (YS.rtok + 4) + '" text-anchor="middle" font-size="10" fill="var(--mute)">' + (ok ? '+' : '🔒') + '</text></g>'; });
    /* pinned setting as a ghost */
    if (pin && pin.k !== d.k) o += '<g opacity=".28">' + parts(pin.s, pin.d).replace(/<text[^>]*font-size="10(\.5)?"[^>]*>[^<]*<\/text>/g, '') + '</g>';
    /* the path: IF → RESULT, with its number */
    var ix = CX[s.it], rx = CX[s.rt], pc = COL[d.col];
    o += '<line x1="' + ix + '" y1="' + (YS.itok + 15) + '" x2="' + rx + '" y2="' + (YS.rtok - 19) + '" stroke="' + pc + '" stroke-width="4" stroke-linecap="round"/>' + head(ix, YS.itok + 15, rx, YS.rtok - 15, pc, 10);
    var lab = d.ro.chip ? (d.ro.chip.charAt(0) === 'm' ? 'M' : d.ro.chip) : '•', bx = (ix + rx) / 2 + (ix === rx ? 22 : 0), by = (YS.itok + YS.rtok) / 2;
    o += '<circle cx="' + bx + '" cy="' + by + '" r="11" fill="' + pc + '"/><text x="' + bx + '" y="' + (by + 4.5) + '" text-anchor="middle" font-family="Baloo 2" font-size="13" fill="var(--card)">' + lab + '</text>';
    o += parts(s, d);
    o += token(ix, YS.itok, 'IF', d.ro.always && s.it === 'N' && !d.im_ ? 'always' : d.im_, 'tm-tok-i') + token(rx, YS.rtok, 'RESULT', d.rm_, 'tm-tok-r');
    /* lane 3: the modal band */
    o += '<text x="200" y="' + (YS.band - 7) + '" text-anchor="middle" font-size="9.5" fill="var(--mute)">RESULT HALF · THE MODAL</text>';
    [['R', 100, 'will · can · may'], ['I', 300, 'would · could · might']].forEach(function (b) { var on = d.modal && s.re === b[0], c = b[0] === 'I' ? COL[d.rcol] : 'var(--real)';
      o += '<rect x="' + (b[1] - 92) + '" y="' + YS.band + '" width="184" height="24" rx="12" fill="' + (on ? c : 'var(--soft)') + '" stroke="var(--line)" stroke-width="1.5"/><text x="' + b[1] + '" y="' + (YS.band + 16) + '" text-anchor="middle" font-size="10.5" fill="' + (on ? 'var(--card)' : 'var(--mute)') + '">' + (b[0] === 'R' ? 'present modal: ' : 'past modal: ') + b[2] + '</text>'; });
    o += '<path d="M193 ' + (YS.band + 12) + ' L203 ' + (YS.band + 12) + '" stroke="' + (d.im ? COL[d.rcol] : 'var(--line)') + '" stroke-width="2.5" stroke-dasharray="4 4"/>' + head(193, YS.band + 12, 208, YS.band + 12, d.im ? COL[d.rcol] : 'var(--line)', 7);
    return o + '</g></svg>';
  }

  function diffHtml(a, b, esc) { var A = a.replace(/[.,]/g, '').split(' '); return b.split(' ').map(function (w) { return A.indexOf(w.replace(/[.,]/g, '')) < 0 ? '<mark>' + esc(w) + '</mark>' : esc(w); }).join(' '); }
  function changed(p, s, d) {
    var c = [];
    if (p.s.re !== s.re) c.push((p.s.re === 'R' ? 'REAL → IMAGINED' : 'IMAGINED → REAL'));
    if (p.s.it !== s.it) c.push('IF time: ' + TNAME[p.s.it] + ' → ' + TNAME[s.it]);
    if (p.s.rt !== s.rt) c.push('RESULT time: ' + TNAME[p.s.rt] + ' → ' + TNAME[s.rt]);
    if (p.d.ro.i[1] !== d.ro.i[1]) c.push('if-verb: ' + p.d.ro.i[1] + ' → ' + d.ro.i[1]);
    if (p.d.rverb !== d.rverb) c.push('result: ' + p.d.rverb + ' → ' + d.rverb);
    return c.length ? c.join(' · ') : 'Nothing changed yet. Move one control.';
  }

  window.TenseMap = {
    routes: ROUTES, derive: derive,
    run: function (app, H, start) {
      var s = { re: 'I', it: 'N', rt: 'N', mo: 0, im: 0, rm: 0 }, pin = null, msg = '', mi = -1, solved = {}, dir = 'M';
      function setKey(k) { var p = k.split('-'); s.re = p[0]; s.it = p[1]; s.rt = p[2]; s.im = 0; s.rm = 0; }
      if (CANON[start]) setKey(CANON[start]);
      function tryMove(n) { /* n = partial state; refuse blocked routes with a reason */
        var t = { re: n.re || s.re, it: n.it || s.it, rt: n.rt || s.rt }, k = t.re + '-' + t.it + '-' + t.rt;
        if (!ROUTES[k]) {
          /* when reality or the IF time changes, keep going by moving the RESULT to the nearest allowed time */
          var alt = (n.rt ? [] : [t.it, 'F', 'N', 'P']).filter(function (r) { return ROUTES[t.re + '-' + t.it + '-' + r]; })[0];
          if (!alt) { msg = '🔒 ' + (BLOCK[k] || 'That route is not on the map.'); H.sfx('bad'); return draw(); }
          t.rt = alt; msg = 'The RESULT moved too: ' + (BLOCK[k] || 'that route is closed.');
        } else msg = '';
        s.re = t.re; s.it = t.it; s.rt = t.rt; s.im = 0; s.rm = 0; H.sfx('tap'); draw();
      }
      function draw() {
        var d = derive(s), seg = function (name, cur, opts) { return '<div class="seg" data-seg="' + name + '">' + opts.map(function (o) { return '<button class="' + (o[0] === cur ? 'on' : '') + (o[2] ? ' lock' : '') + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
        var times = function (which) { return ['P', 'N', 'F'].map(function (t) { var k = which === 'it' ? null : s.re + '-' + s.it + '-' + t; return [t, TNAME[t] + (k && !ROUTES[k] ? ' 🔒' : ''), k && !ROUTES[k]]; }); };
        var o = H.back('#/lab', 'Workshop') + '<div class="card tm"><div class="eyebrow">Numbers · tenses · real or imagined · time markers</div><h1>🗺️ Time-Shift Board</h1>' +
          '<div class="tm-dir" role="group" aria-label="Direction"><button class="' + (dir === 'M' ? 'on' : '') + '" data-dir="M"><b>Meaning → tense</b><small>I’m writing: I know what I mean</small></button><button class="' + (dir === 'T' ? 'on' : '') + '" data-dir="T"><b>Tense → meaning</b><small>I’m reading: I see the verbs</small></button></div>' +
          '<p>' + (dir === 'M' ? 'Answer the questions about your <b>meaning</b>. The tree gives the number, and the board shows the tenses to write.' : 'Choose the <b>verb forms</b> you can see. The board shows the number, and the time and reality they mean.') + '</p>';
        if (mi >= 0) o += '<div class="truthbox sit"><b>Mission ' + (mi + 1) + ' of ' + MISSIONS.length + '.</b> ' + H.esc(MISSIONS[mi][0]) + ' <span class="row" style="margin-top:6px"><button class="btn sm" id="tm-check">Check my board</button><button class="btn sec sm" id="tm-quit">Leave missions</button></span></div>';
        var chips = '<b>Number</b><div class="tm-pick" role="group" aria-label="Conditional number">' + CHIPS.map(function (c) { return '<button class="' + (d.ro.chip === c[0] ? 'on' : '') + '" data-k="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>';
        var modal = '<b>Modal</b>' + seg('mo', d.modal ? String(s.mo) : '-', MOD[s.re].map(function (m, i) { return [String(i), m]; }));
        if (dir === 'M') {
          o += '<div class="viz">' + tree(s, d) + '<div class="cap">Tap an answer or a number.' + (!d.im && s.it === 'P' ? ' <b>This sentence is a real past one, which is beyond the tree.</b>' : '') + '</div></div>' +
            '<div class="tm-ctl"><b>Real?</b>' + seg('re', s.re, [['R', 'Real'], ['I', 'Imagined']]) +
            '<b>Cause (IF): when?</b>' + seg('it', s.it, times('it')) + '<b>Result: when?</b>' + seg('rt', s.rt, times('rt')) + modal + '</div>';
        } else {
          var same = FORMS[d.istop + '|' + d.rform];
          o += '<div class="tm-ctl">' + chips + '<b>IF verb</b>' + seg('fi', String(d.istop), IFORM) + '<b>RESULT verb</b>' + seg('fr', d.rform, RFORM.map(function (r) { return [r[0], r[1].replace('will', MOD.R[s.mo]).replace('would', MOD.I[s.mo]), !FORMS[d.istop + '|' + r[0]]]; })) + modal + '</div>';
          o += '<div class="tm-means"><b>These forms mean:</b> <span class="pill">' + (d.im ? 'IMAGINED' : 'REAL') + '</span><span class="pill">cause: ' + TNAME[s.it].toLowerCase() + '</span><span class="pill">result: ' + TNAME[s.rt].toLowerCase() + '</span>' +
            (same.length > 1 ? '<div class="row" style="margin-top:6px"><small>The same forms fit ' + same.length + ' meanings. The <u class="tmk">time marker</u> decides:</small>' + same.map(function (k) { var p = k.split('-'); return '<button class="btn sec sm' + (k === d.k ? ' on' : '') + '" data-same="' + k + '">' + TNAME[p[1]].toLowerCase() + ' → ' + TNAME[p[2]].toLowerCase() + '</button>'; }).join('') + '</div>' : '') + '</div>';
        }
        if (msg) o += '<p class="tm-msg">' + H.esc(msg) + '</p>';
        o += '<h2 style="margin-top:10px"><span class="tm-badge" style="background:' + COL[d.col] + '">' + (d.ro.chip ? (d.ro.chip.charAt(0) === 'm' ? 'M' : d.ro.chip) : '•') + '</span> ' + H.esc(d.ro.name) + (d.ro.c1 ? ' <span class="pill">C1</span>' : '') + '</h2>';
        if (pin) o += '<div class="tm-cmp"><small>📌 Pinned</small><div class="sentence sm">' + H.fmt(pin.d.html) + '</div><small>Now</small></div>';
        o += '<div class="sentence">' + (pin ? diffHtml(pin.d.plain, d.plain, H.esc) : H.fmt(d.html)) + '</div>';
        if (pin) o += '<p class="tm-msg">Changed: ' + H.esc(changed(pin, s, d)) + '</p>';
        o += (dir === 'M' ? '<div class="row"><small>So you write:</small><span class="pill">' + H.esc(d.ro.pat) + '</span><span class="pill">if: ' + d.itense + '</span><span class="pill">result: ' + H.esc(d.rtense) + '</span></div>' : '') +
          '<div class="truthbox" style="margin-top:10px">' + H.esc(d.truth) + '</div>' +
          '<div class="viz">' + board(s, d, pin) + '<div class="cap">Tap a token to change its <u class="tmk">time marker</u>. Tap <b>+</b> to move the RESULT. The <b>IF</b> verb steps back by sliding one stop left. The <b>RESULT</b> steps back inside its modal (will → would).</div></div>' +
          '<div class="pager"><button class="btn sec" id="tm-pin">' + (pin ? '📌 Unpin' : '📌 Pin to compare') + '</button><button class="btn sec" id="tm-mis">🎯 Missions</button></div>' +
          '<div class="row" style="margin-top:8px"><small>Try a pair:</small><button class="btn sec sm" data-pair="R-F-F|I-F-F">1 ↔ 2</button><button class="btn sec sm" data-pair="I-P-P|I-P-N">3 ↔ Mixed 3/2</button><button class="btn sec sm" data-pair="I-N-N|I-P-P">2 ↔ 3</button><button class="btn sec sm" data-pair="R-P-P|I-F-F">Real past ↔ 2</button></div>' +
          '<details class="tm-grid"><summary>T.Chris’s tense grid for this sentence</summary><div class="viz">' + grid(d, d.ro.chip) + '<div class="cap">Tense of the IF half → modal band → shape of the RESULT half.</div></div></details></div>';
        app.innerHTML = o;
        var $$ = function (q) { return Array.prototype.slice.call(app.querySelectorAll(q)); };
        $$('.tm-pick button, .tm-arrow').forEach(function (b) { b.onclick = function () { setKey(CANON[b.getAttribute('data-k')]); msg = ''; H.sfx('tap'); draw(); }; });
        $$('[data-seg] button').forEach(function (b) { b.onclick = function () { var n = b.parentNode.getAttribute('data-seg'), v = b.getAttribute('data-v'), m = {}; if (n === 'fi' || n === 'fr') {
            var fi = n === 'fi' ? v : String(d.istop), fr = n === 'fr' ? v : d.rform, list = FORMS[fi + '|' + fr];
            if (!list && n === 'fi') { msg = 'The RESULT moved too: ' + whyNot(fi, fr); fr = PARTNER[fi]; list = FORMS[fi + '|' + fr]; }
            else if (!list) { msg = '🔒 ' + whyNot(fi, fr); H.sfx('bad'); return draw(); } else msg = '';
            var keep = list.filter(function (x) { return x.split('-')[1] === s.it; })[0] || list[0]; setKey(keep); H.sfx('tap'); return draw();
          }
          if (n === 'mo') { if (!d.modal) { msg = 'This result has no modal: it is a plain ' + d.rtense + '.'; return draw(); } s.mo = +v; msg = ''; H.sfx('tap'); return draw(); } m[n] = v; tryMove(m); }; });
        $$('.tm-dir button').forEach(function (b) { b.onclick = function () { dir = b.getAttribute('data-dir'); msg = ''; H.sfx('tap'); draw(); }; });
        $$('.tm-br, [data-same]').forEach(function (g) { g.onclick = function () { setKey(g.getAttribute('data-key') || g.getAttribute('data-same')); msg = ''; H.sfx('tap'); draw(); }; });
        $$('.tm-slot').forEach(function (g) { g.onclick = function () { tryMove({ rt: g.getAttribute('data-t') }); }; });
        $$('.tm-tok-i').forEach(function (g) { g.onclick = function () { s.im++; H.sfx('tap'); draw(); }; });
        $$('.tm-tok-r').forEach(function (g) { g.onclick = function () { s.rm++; H.sfx('tap'); draw(); }; });
        $$('[data-pair]').forEach(function (b) { b.onclick = function () { var p = b.getAttribute('data-pair').split('|'); setKey(p[0]); pin = { s: JSON.parse(JSON.stringify(s)), d: derive(s), k: p[0] }; setKey(p[1]); msg = ''; H.sfx('tap'); draw(); }; });
        app.querySelector('#tm-pin').onclick = function () { pin = pin ? null : { s: JSON.parse(JSON.stringify(s)), d: d, k: d.k }; msg = pin ? 'Pinned. Now change ONE control and read what changed.' : ''; draw(); };
        app.querySelector('#tm-mis').onclick = function () { mi = mi < 0 ? 0 : (mi + 1) % MISSIONS.length; pin = null; msg = ''; draw(); };
        if (mi >= 0) {
          app.querySelector('#tm-quit').onclick = function () { mi = -1; msg = ''; draw(); };
          app.querySelector('#tm-check').onclick = function () {
            if (d.k === MISSIONS[mi][1]) { H.sfx('good'); if (!solved[mi]) { solved[mi] = 1; H.xp(5); } msg = '✅ Yes: ' + d.ro.name + '. ' + (Object.keys(solved).length === MISSIONS.length ? 'All missions done!' : 'Tap Missions for the next one.'); if (Object.keys(solved).length === MISSIONS.length && H.done) H.done(); }
            else { H.sfx('bad'); var t = MISSIONS[mi][1].split('-'); msg = '✗ Not yet. ' + (t[0] !== s.re ? 'Is it real, or only imagined?' : t[1] !== s.it ? 'Check WHEN the IF half is.' : 'Check WHEN the RESULT is.'); }
            draw();
          };
        }
      }
      draw();
    }
  };
})();
