/* The Map of Maybe — deck.js
   Everything that comes straight from T.Chris's slide deck "Conditional Sentences: Tense is Distance" (v6, 4 Dec 2026):
   the circled type labels, the PAST · NOW · FUTURE timeline, the decision tree, the staircase, inversion tiles,
   the modal tables, the identifier map, the master matrix and the six-question Deck Check.
   Deck rules kept here: past = left, present = middle, future = right; type numbers in circles; one tree for every example. */
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function m(s) { return String(s).replace(/\{([rapc])\|([^}]*)\}/g, '<span class="$1">$2</span>'); }

  /* ───────── the six types, exactly as the deck defines them ───────── */
  var TYPES = {
    '0': { b: '0', name: 'Zero', title: 'Zero: real and always true', tr: 'real, always', ifh: ['present', 'r'], res: ['present', 'r'],
      ex: 'If you {r|leave} ice cream in the sun, it {r|melts}.', mean: '<b>Meaning:</b> every time the cause happens, the result follows. The result is certain, so here <b>if = when</b>.',
      note: 'Also for habits and rules: <i>If I {r|drink} bubble tea at night, I {r|can’t sleep}.</i>', route: ['Real? YES', 'Result: certain? YES: always'], exit: 'real-always' },
    '1': { b: '1', name: 'First', title: 'First: real and possible', tr: 'real, future', ifh: ['present', 'r'], res: ['will + verb', 'r'],
      ex: 'If it {r|rains} this afternoon, we {r|will cancel} badminton practice.', mean: '<b>Meaning:</b> one possible future cause and its predicted result. Nothing is denied, so nothing steps back.',
      note: '✗ <s>If it will rain …</s> The if-half takes a <b>photo</b> (present). Only the result makes the <b>promise</b> (will).', route: ['Real? YES', 'Result: certain? NO: possible, not certain'], exit: 'real-future' },
    '2': { b: '2', name: 'Second', title: 'Second: unreal now or in the future', tr: 'unreal, now or future', ifh: ['past', 'a'], res: ['would + verb', 'a'],
      ex: 'If I {a|had} a cat, I {a|would call} her Mochi.', mean: '<b>Hidden fact:</b> I don’t have a cat (now). The past form means <b>not real</b>. It does not mean yesterday.',
      note: '<i>If I {a|were} you, I {a|would apologise}.</i> Use <b>were</b> for every person in careful English.', route: ['Real? NO: unreal', 'Cause: present? YES', 'Result: now or future? YES'], exit: 'imag-cnow-rnow' },
    '3': { b: '3', name: 'Third', title: 'Third: unreal past', tr: 'unreal, past', ifh: ['had + V3', 'p'], res: ['would have + V3', 'p'],
      ex: 'If I {p|had set} two alarms, I {p|wouldn’t have missed} the bus.', mean: '<b>Hidden facts:</b> I didn’t set two alarms, and I missed the bus (this morning). Both halves are finished.',
      note: '<b>have</b> is the past ticket of the result. ✗ <s>I would missed</s> ✗ <s>If I would have set …</s>', route: ['Real? NO: unreal', 'Cause: present? NO: past', 'Result: present? NO: past'], exit: 'imag-cpast-rpast' },
    'm32': { b: 'M 3/2', name: 'Mixed 3/2', title: 'Mixed 3/2: an unreal past still felt now', tr: 'unreal past → unreal now', ifh: ['had + V3', 'p'], res: ['would + verb', 'a'],
      ex: 'If I {p|had slept} earlier, I {a|wouldn’t be} so tired now.', mean: '<b>Two hidden facts, two dates:</b> I went to sleep late (last night). I am tired (now).',
      note: 'The if-half looks like type 3. The result looks like type 2. Signal words: <b>now, still, today</b>.', route: ['Real? NO: unreal', 'Cause: present? NO: past', 'Result: present? YES'], exit: 'imag-cpast-rnow' },
    'm23': { b: 'M 2/3', name: 'Mixed 2/3', title: 'Mixed 2/3: a lasting state explains the past', tr: 'unreal now → unreal past', ifh: ['past', 'a'], res: ['would have + V3', 'p'],
      ex: 'If I {a|were} you, I {p|would have apologised}.', mean: '<b>Two hidden facts:</b> I am not you (always true). You didn’t apologise (yesterday). The chance is closed.',
      note: '<i>If I {a|weren’t} so shy, I {p|would have asked} the singer for a photo.</i>', route: ['Real? NO: unreal', 'Cause: present? YES', 'Result: now or future? NO: past'], exit: 'imag-cnow-rpast' }
  };
  var ORDER = ['0', '1', '2', '3', 'm32', 'm23'];
  var EXIT2TYPE = {}; ORDER.forEach(function (k) { EXIT2TYPE[TYPES[k].exit] = k; });
  var LEG = '<div class="legend dk-leg"><span class="r">■ real: no step back</span><span class="a">■ unreal now: one step back</span><span class="p">■ unreal past: two steps back</span></div>';

  /* circled type label: 0 1 2 3, or M over 3/2 */
  function badge(k, big) { var b = (TYPES[k] || { b: k }).b, mm = /^M /.test(b); return '<span class="dk-badge' + (mm ? ' mx' : '') + (big ? ' big' : '') + '" aria-label="type ' + esc(b) + '">' + (mm ? '<i>M</i><b>' + b.slice(2) + '</b>' : b) + '</span>'; }
  function tiles(k) { var t = TYPES[k]; return '<div class="pattern dk-tiles"><span class="dk-if">If</span><span class="' + t.ifh[1] + '">' + t.ifh[0] + '</span><span class="n">,</span><span class="' + t.res[1] + '">' + t.res[0] + '</span></div>'; }

  /* timeline: PAST left, NOW middle, FUTURE right. Each box sits where its verb form points. */
  var COL = { r: ['var(--real)', 'var(--real-bg)'], a: ['var(--imag)', 'var(--imag-bg)'], p: ['var(--past)', 'var(--past-bg)'] };
  var TL = { '1': [180, 298], '2': [62, 180], '3': [62, 136], 'm32': [62, 180], 'm23': [62, 136] };
  function timeline(k) {
    var t = TYPES[k], o = '<svg viewBox="0 0 360 92" role="img" aria-label="Timeline for ' + esc(t.name) + ': past on the left, now in the middle, future on the right">';
    function box(x, w, lab, c) { return '<rect x="' + (x - w / 2) + '" y="10" width="' + w + '" height="28" rx="7" fill="' + COL[c][1] + '" stroke="' + COL[c][0] + '" stroke-width="2.2"/><text x="' + x + '" y="29" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13.5" fill="' + COL[c][0] + '">' + lab + '</text>'; }
    if (k === '0') o += box(180, 300, 'cause and result: any time, every time', 'r');
    else { var x = TL[k], w = 60, c2 = t.res[1];
      o += '<line x1="' + (x[0] + w / 2) + '" y1="24" x2="' + (x[1] - w / 2 - 7) + '" y2="24" stroke="' + COL[c2][0] + '" stroke-width="2.2"/><path d="M' + (x[1] - w / 2 - 9) + ' 19 l8 5 l-8 5 z" fill="' + COL[c2][0] + '"/>';
      o += box(x[0], w, 'cause', t.ifh[1]) + box(x[1], w, 'result', c2); }
    o += '<line x1="10" y1="54" x2="342" y2="54" stroke="var(--ink)" stroke-width="2"/><path d="M342 48 l10 6 l-10 6 z" fill="var(--ink)"/>';
    [[62, 'PAST'], [180, 'NOW'], [298, 'FUTURE']].forEach(function (p) { o += '<line x1="' + p[0] + '" y1="47" x2="' + p[0] + '" y2="61" stroke="var(--ink)" stroke-width="2"/><text x="' + p[0] + '" y="80" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="var(--mute)">' + p[1] + '</text>'; });
    return '<div class="viz dk-tl">' + o + '</svg></div>';
  }
  function typeCard(k, opt) {
    var t = TYPES[k]; opt = opt || {};
    return '<div class="dk-type" id="type-' + k + '"><div class="dk-head">' + badge(k, 1) + '<div><div class="eyebrow">' + (k.charAt(0) === 'm' ? esc(t.b.replace('M ', 'Mixed ')) + ' · ' + (k === 'm32' ? 'past cause, present result' : 'present cause, past result') : 'Type ' + t.b + ' · ' + t.name + ' conditional') + '</div><h3>' + esc(t.title) + '</h3></div></div>' +
      '<div class="sentence dk-ex">' + m(t.ex) + '</div>' + tiles(k) + timeline(k) +
      '<div class="dk-mean">' + m(t.mean) + '</div><div class="dk-note">' + m(t.note) + '</div>' +
      '<div class="dk-route"><b>On the tree:</b> ' + t.route.map(esc).join(' <span class="ar">→</span> ') + ' <span class="ar">→</span> ' + badge(k) + '</div>' +
      (opt.link ? '<p><a class="btn sec sm" href="#/lesson/' + opt.link + '">Open the lesson →</a></p>' : '') + '</div>';
  }

  /* ───────── the decision tree (slide 16). lit = {q1:1,q2:1,q3:1,q4a:1,q4b:1, exit:'imag-cpast-rnow', edges:{...}} ───────── */
  var EXITS = [['real-future', 46], ['real-always', 100], ['imag-cnow-rnow', 176], ['imag-cnow-rpast', 230], ['imag-cpast-rnow', 300], ['imag-cpast-rpast', 354]];
  function tree(lit) {
    lit = lit || {}; var o = '<svg viewBox="0 0 820 400" role="img" aria-label="Decision tree: which conditional is it?">';
    var Q = { q1: [10, 196, 86, 'Real?'], q2: [150, 68, 150, 'Result: certain?'], q3: [150, 262, 150, 'Cause: present?'], q4a: [372, 198, 176, 'Result: now or future?'], q4b: [372, 322, 176, 'Result: present?'] };
    function line(pts, on) { return '<polyline points="' + pts + '" fill="none" stroke="' + (on ? 'var(--dk-lit)' : 'var(--ink)') + '" stroke-width="' + (on ? 4 : 1.8) + '" stroke-linejoin="round"/>'; }
    function lab(x, y, t, anc) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anc || 'start') + '" font-family="Nunito" font-weight="800" font-size="12.5" fill="var(--ink)">' + t + '</text>'; }
    var E = lit.exit || '', L = function (id) { return !!lit[id]; };
    /* edges */
    o += line('96,212 122,212 122,84 150,84', L('q2')) + line('96,212 122,212 122,278 150,278', L('q3'));
    o += line('300,76 330,76 330,46 580,46', E === 'real-future') + line('300,92 330,92 330,100 580,100', E === 'real-always');
    o += line('300,270 340,270 340,214 372,214', L('q4a')) + line('300,286 340,286 340,338 372,338', L('q4b'));
    o += line('548,206 564,206 564,176 580,176', E === 'imag-cnow-rnow') + line('548,222 564,222 564,230 580,230', E === 'imag-cnow-rpast');
    o += line('548,330 564,330 564,300 580,300', E === 'imag-cpast-rnow') + line('548,346 564,346 564,354 580,354', E === 'imag-cpast-rpast');
    o += lab(118, 150, 'YES: real', 'end') + lab(118, 250, 'NO: unreal', 'end') + lab(338, 38, 'NO: possible, not certain') + lab(338, 118, 'YES: always') +
      lab(336, 236, 'YES', 'end') + lab(336, 318, 'NO: past', 'end') + lab(560, 166, 'YES', 'end') + lab(560, 248, 'NO: past', 'end') + lab(560, 290, 'YES', 'end') + lab(560, 372, 'NO: past', 'end');
    /* question boxes */
    Object.keys(Q).forEach(function (id) { var q = Q[id], on = L(id);
      o += '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="32" rx="5" fill="var(--dk-q)" stroke="' + (on ? 'var(--dk-lit)' : 'var(--dk-qs)') + '" stroke-width="' + (on ? 5 : 2) + '"/><text x="' + (q[0] + q[2] / 2) + '" y="' + (q[1] + 21) + '" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="14" fill="#1b2a3a">' + q[3] + '</text>'; });
    /* exits: circle = type, left tile = the if-half, right tile = the result, one equal dark-blue frame */
    EXITS.forEach(function (e) { var k = EXIT2TYPE[e[0]], t = TYPES[k], y = e[1], on = E === e[0], mm = /^M /.test(t.b);
      o += '<rect x="602" y="' + (y - 17) + '" width="212" height="34" rx="6" fill="var(--card)" stroke="' + (on ? 'var(--dk-lit)' : 'var(--dk-navy)') + '" stroke-width="' + (on ? 6 : 3.5) + '"/>';
      [[606, 86, t.ifh], [694, 116, t.res]].forEach(function (b) { var c = COL[b[2][1]]; o += '<rect x="' + b[0] + '" y="' + (y - 13) + '" width="' + b[1] + '" height="26" rx="4" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="1.5"/><text x="' + (b[0] + b[1] / 2) + '" y="' + (y + 5) + '" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12.5" fill="' + c[0] + '">' + b[2][0] + '</text>'; });
      o += '<circle cx="590" cy="' + y + '" r="17" fill="var(--card)" stroke="' + (on ? 'var(--dk-lit)' : 'var(--dk-navy)') + '" stroke-width="' + (on ? 4 : 2.5) + '"/>' +
        (mm ? '<text x="590" y="' + (y - 3) + '" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="10" fill="var(--ink)">M</text><text x="590" y="' + (y + 9) + '" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="11" fill="var(--ink)">' + t.b.slice(2) + '</text>'
          : '<text x="590" y="' + (y + 6) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="18" fill="var(--ink)">' + t.b + '</text>'); });
    o += '<path d="M0 206 l8 6 l-8 6 z" fill="var(--conn)"/>';
    return '<div class="viz dk-tree"><div class="scroll"><div class="dk-treein">' + o + '</svg></div></div><div class="cap">circle = type · left tile = the if-half · right tile = the result<span class="dk-swipe"> · swipe sideways to see the whole tree</span></div></div>';
  }

  /* ───────── Part 1 blocks ───────── */
  function distance() {
    return '<div class="dk-eq"><span class="dk-x">Tense = Time</span><span class="dk-ok">Tense = Distance</span></div>' +
      '<div class="dk-rows">' + [['I {r|walked} to school yesterday.', 'far in', 'TIME'], ['If I {a|walked} to school, I {a|would be} late.', 'far from', 'REALITY'], ['{a|Could} you help me, please?', 'far from being', 'DIRECT']].map(function (r) { return '<div class="dk-row"><span class="s">' + m(r[0]) + '</span><span class="d">' + r[1] + ' <b>' + r[2] + '</b></span></div>'; }).join('') + '</div>' +
      '<div class="dk-green">A past form with no past time = <b>one step away from reality</b>.</div>';
  }
  function halves() {
    return '<div class="dk-halves"><div><div class="pattern dk-tiles"><span class="dk-if">If</span><span class="c">Mum agrees</span><span class="n">,</span><span class="r">I’ll go to the concert</span><span class="n">.</span></div><div class="dk-under"><span><small>IDENTIFIER</small></span><span><small>CONDITION = the cause</small></span><span><small>RESULT = the effect</small></span></div></div>' +
      '<div class="pattern dk-tiles"><span class="r">I’ll go to the concert</span><span class="dk-if">if</span><span class="c">Mum agrees</span><span class="n">.</span></div><p class="mute">Same words, different order: result first, so no comma.</p>' +
      '<div class="pattern"><span class="n"><b>identifier</b> + subject + verb <b>,</b> subject + modal + verb</span></div></div>' +
      '<div class="dk-green">Condition = cause.<br>Result = effect.<br>Comma only when the condition comes first.</div>';
  }
  function twoQ() {
    return '<div class="scroll"><div class="dk-grid2"><div></div><div class="hd a">1&nbsp; Or UNREAL (it is not true)?</div><div class="hd r">1&nbsp; Is it REAL (it can happen)?</div>' +
      '<div class="q">2&nbsp; WHEN?<br><b>now or future</b></div><div class="cell a"><b>past tense</b><i>If I had a cat,<br>&nbsp;&nbsp;I would call her Mochi.</i><em>second</em></div><div class="cell r"><b>present tense</b><i>If it rains, we cancel practice.<br>If it rains, we will get wet.</i><em>zero · first</em></div>' +
      '<div class="q">2&nbsp; WHEN?<br><b>past</b></div><div class="cell p"><b>past perfect (had + V3)</b><i>If I had set two alarms,<br>&nbsp;&nbsp;I wouldn’t have missed the bus.</i><em>third</em></div><div class="cell r"><b>past tense</b><i>If it rained, we stayed inside.</i><em>a real past habit</em></div></div></div>' +
      '<p class="dk-mid"><span class="c">MIXED: half from each row</span> <span class="mute">The arrow from real to unreal is always <b>one step back</b>.</span></p><div class="dk-green">Unreal = the same time, one tense back.</div>';
  }
  function stairsTimeline() {
    var o = '<svg viewBox="0 0 600 236" role="img" aria-label="Three sentences on a timeline: each step back moves one place to the left">';
    o += '<line x1="130" y1="30" x2="580" y2="30" stroke="var(--ink)" stroke-width="2.5"/><path d="M580 23 l12 7 l-12 7 z" fill="var(--ink)"/>';
    [[205, 'PAST'], [355, 'NOW'], [505, 'FUTURE']].forEach(function (p) { o += '<text x="' + p[0] + '" y="16" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13" fill="var(--mute)">' + p[1] + '</text><line x1="' + p[0] + '" y1="22" x2="' + p[0] + '" y2="226" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 5"/>'; });
    function row(y, x, c, a, b, lab, lx, anc) { var C = COL[c];
      return '<rect x="' + x + '" y="' + y + '" width="300" height="52" rx="8" fill="' + C[1] + '" stroke="' + C[0] + '" stroke-width="2.5"/>' +
        '<text x="' + (x + 75) + '" y="' + (y + 22) + '" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="14" fill="var(--ink)">' + a[0] + '</text><text x="' + (x + 75) + '" y="' + (y + 41) + '" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="14" fill="var(--ink)">' + a[1] + '</text>' +
        '<text x="' + (x + 225) + '" y="' + (y + 22) + '" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="14" fill="var(--ink)">' + b[0] + '</text><text x="' + (x + 225) + '" y="' + (y + 41) + '" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="14" fill="var(--ink)">' + b[1] + '</text>' +
        '<text x="' + lx + '" y="' + (y + 22) + '" text-anchor="' + anc + '" font-family="Nunito" font-weight="800" font-size="12" fill="' + C[0] + '">' + lab[0] + '</text><text x="' + lx + '" y="' + (y + 38) + '" text-anchor="' + anc + '" font-family="Nunito" font-weight="800" font-size="12" fill="' + C[0] + '">' + lab[1] + '</text>'; }
    function b(t, c) { return '<tspan font-weight="800" fill="' + COL[c][0] + '">' + t + '</tspan>'; }
    o += row(40, 280, 'r', ['If I ' + b('have', 'r'), '45 baht,'], ['I ' + b('will buy', 'r'), 'bubble tea.'], ['REAL:', 'it can happen'], 272, 'end');
    o += row(104, 130, 'a', ['If I ' + b('had', 'a'), '45 baht,'], ['I ' + b('would buy', 'a'), 'bubble tea.'], ['ONE STEP BACK:', 'unreal now'], 438, 'start');
    o += row(168, 4, 'p', ['If I ' + b('had had', 'p'), '45 baht,'], ['I ' + b('would have', 'p'), b('bought', 'p') + ' bubble tea.'], ['TWO STEPS BACK:', 'unreal past'], 312, 'start');
    return '<div class="viz"><div class="scroll"><div class="dk-stin">' + o + '</svg></div></div></div><div class="dk-green">past perfect <span class="ar">←</span> past <span class="ar">←</span> present<br>would have <span class="ar">←</span> would <span class="ar">←</span> will</div>';
  }
  function staircase() {
    var rows = [['had gone', 'went', 'go / goes'], ['had been', 'were', 'am / is / are'], ['would have gone', 'would go', 'will go'], ['could have gone', 'could go', 'can go'], ['might have gone', 'might go', 'may go'], ['would’ve had to go', 'would have to go', 'must go']];
    return '<div class="scroll"><table class="g dk-st"><tr><th><span class="p">TWO STEPS BACK</span></th><th><span class="a">ONE STEP BACK</span></th><th><span class="r">REAL</span></th></tr>' + rows.map(function (r) { return '<tr><td><span class="p">' + r[0] + '</span></td><td><span class="a">' + r[1] + '</span></td><td><span class="r">' + r[2] + '</span></td></tr>'; }).join('') + '</table></div>' +
      '<div class="dk-green">would, could and might are already “one step back”.<br>Add have + V3 for step two.</div>';
  }
  function hidden() {
    return '<div class="dk-rows">' + [['If I {a|had} a cat, I {a|would call} her Mochi.', 'FACT: I don’t have a cat.', 'NOW → one step back', 'a'], ['If I {p|had set} two alarms, I {p|wouldn’t have missed} the bus.', 'FACT: I didn’t set two alarms.', 'PAST → two steps back', 'p'], ['If it {r|rains}, we {r|will cancel} practice.', 'NO HIDDEN FACT', 'REAL → no step back', 'r']].map(function (r) {
      return '<div class="dk-row col"><span class="s">' + m(r[0]) + '</span><span class="d"><span class="' + r[3] + '">' + r[1] + '</span> <b>' + r[2] + '</b></span></div>'; }).join('') + '</div>';
  }
  function fourUnreal() {
    function cell(k, ex, tag) { return '<div class="cell"><div class="hdr">' + badge(k) + ' <b>' + TYPES[k].name + '</b></div><i>' + m(ex) + '</i><small>→ ' + tag + '</small></div>'; }
    return '<div class="scroll"><div class="dk-grid2 four"><div></div><div class="hd p">RESULT past: would have + V3</div><div class="hd a">RESULT now or future: would + verb</div>' +
      '<div class="q a">CAUSE now:<br><b>past tense</b></div>' + cell('m23', 'If I {a|were} you, I {p|would have apologised}.', 'You missed your chance.') + cell('2', 'If I {a|were} you, I {a|would apologise}.', 'Say sorry: there is still time.') +
      '<div class="q p">CAUSE past:<br><b>had + V3</b></div>' + cell('3', 'If I {p|had left} earlier, I {p|wouldn’t have been} late.', 'Everything is in the past.') + cell('m32', 'If I {p|had slept} earlier, I {a|wouldn’t be} so tired.', 'A past cause that I feel now.') + '</div></div>' +
      '<div class="dk-green">Build each half from its own time.<br>The colours show which half stepped back how far.</div>';
  }
  /* inversion: the standard sentence stays; copies of its boxes travel into the new order */
  var INV = [['3', 'p', ['If', 'I', 'had', 'known about the quiz'], ', I would have revised.', [2, 1, 3], 'Had'], ['2', 'a', ['If', 'I', 'were', 'to win first prize'], ', I would treat my friends.', [2, 1, 3], 'Were'], ['1', 'r', ['If', 'you', 'should', 'need help'], ', message me on LINE.', [2, 1, 3], 'Should']];
  function inversion() {
    return '<div class="dk-inv">' + INV.map(function (r, i) {
      var top = r[2].map(function (w, j) { return '<span class="' + (j === 0 ? 'dk-if' : j === 2 ? r[1] : 'n2') + '">' + w + '</span>'; }).join('') + '<span class="n">,</span>';
      var bot = r[4].map(function (j, n) { return '<span class="' + (j === 2 ? r[1] : 'n2') + ' fly f' + n + '">' + (n === 0 ? r[5] : r[2][j]) + '</span>'; }).join('') + '<span class="n fly f3">' + r[3] + '</span>';
      return '<div class="dk-invrow" data-inv="' + i + '">' + badge(r[0]) + '<div class="grow"><div class="pattern dk-tiles">' + top + '</div><div class="pattern dk-tiles bot">' + bot + '</div></div></div>'; }).join('') +
      '<p><button class="btn sec sm" data-invgo>▶ Invert: drop if, bring the helper to the front</button></p></div><div class="dk-green">Only had, were and should can do this.<br>The if must go.</div>';
  }
  function invChecks() {
    return '<div class="scroll"><table class="g"><tr><td><b>Negative</b></td><td><span class="ok">✓ Had she not helped, …</span> &nbsp; <span class="x">✗ Hadn’t she helped, …</span></td></tr><tr><td><b>No if</b></td><td><span class="ok">✓ Had I known, …</span> &nbsp; <span class="x">✗ If had I known, …</span></td></tr><tr><td><b>Were</b></td><td><span class="ok">✓ Were I you, I would say sorry.</span> &nbsp; <span class="x">✗ Was I you, …</span></td></tr><tr><td><b>Mixed</b></td><td><span class="ok">✓ Had I slept earlier, I wouldn’t be so tired now.</span></td></tr></table></div>' +
      '<div class="pattern"><span class="r">If you need …</span><span class="n">→</span><span class="c">If you should need …</span><span class="n">→</span><span class="c">Should you need …</span></div><p class="mute">neutral → more formal → most formal</p><div class="dk-green">Formal and rare: one inversion in a paragraph is enough.</div>';
  }
  function modalRole() {
    var row = function (lab, c, mo, hv, v) { return '<tr><td><span class="' + c + '">' + lab + '</span></td><td><span class="' + c + '">' + mo + '</span></td><td>' + (hv ? '<span class="dk-have">have</span>' : '<span class="dk-empty"></span>') + '</td><td><b>' + v + '</b></td></tr>'; };
    return '<div class="scroll"><table class="g dk-modal"><tr><th></th><th>MODAL<br><small>how sure? what kind?</small></th><th>HAVE<br><small>the past ticket</small></th><th>VERB<br><small>the action</small></th></tr>' + row('REAL', 'r', 'will', 0, 'go') + row('UNREAL NOW', 'a', 'would', 0, 'go') + row('UNREAL PAST', 'p', 'would', 1, 'gone') + '</table></div>' +
      '<p><span class="x">✗ would went</span> &nbsp; <span class="x">✗ would go yesterday</span> &nbsp; <span class="ok">✓ would <b>have</b> gone</span></p><p class="pop">I<b>’d</b> known = I <b>had</b> known &nbsp;·&nbsp; I<b>’d</b> go = I <b>would</b> go</p><div class="dk-green">The modal steps back once.<br>have sends the result into the past.</div>';
  }
  function modalChoice() {
    var rows = [['sure: a prediction', 'would', 'will'], ['maybe', 'might', 'may / might'], ['able or allowed', 'could', 'can'], ['a good idea', 'should', 'should'], ['necessary', 'would have to', 'must']];
    return '<div class="sentence dk-ex">If I finish my homework, I <b>__</b> go to the concert.</div><div class="scroll"><table class="g"><tr><th>WHAT YOU MEAN</th><th><span class="a">UNREAL: one step back</span></th><th><span class="r">REAL</span></th></tr>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td><span class="a">' + r[1] + '</span></td><td><span class="r">' + r[2] + '</span></td></tr>'; }).join('') + '</table></div>' +
      '<div class="dk-green">Unreal result: never will, can, may or must.<br>Unreal past: add have + V3.</div>';
  }
  function idMap() {
    var top = [['when', 'sure it will happen'], ['if', 'open: maybe, maybe not'], ['if … were to', 'unlikely, far from real']];
    var cells = [['EXCEPT', 'unless', 'I’ll walk unless it rains.'], ['A DEAL', 'as long as · provided (that) · on condition that', 'You can borrow it as long as you bring it back.'], ['A PRECAUTION', 'in case', 'Take an umbrella in case it rains.'], ['IMAGINE', 'suppose · supposing · imagine · what if', 'Suppose you lost your phone. What would you do?'], ['A WISH', 'if only · I wish', 'If only I had revised!'], ['HIDDEN IF', 'without · but for · otherwise', 'Without your help, I would have failed.']];
    return '<div class="dk-sure">' + top.map(function (t) { return '<div><span class="c">' + t[0] + '</span><small>' + t[1] + '</small></div>'; }).join('<span class="ar">→</span>') + '</div><div class="uses">' + cells.map(function (c) { return '<div class="use"><b>' + c[0] + '</b><span class="c">' + c[1] + '</span><br><i>' + c[2] + '</i></div>'; }).join('') + '</div>';
  }
  function idTests() {
    return '<div class="dk-rows">' + [['WHEN or IF?', 'How sure are you?', '<i>{c|When} I get home, I’ll text you.</i> SURE: I will get home. Only the time is unknown.<br><i>{c|If} I get home early, I’ll text you.</i> OPEN: maybe early, maybe not.<br>Present form after both. ✗ <s>When I will get home, …</s> · General truths: if = when.'],
      ['UNLESS', 'the except test', '<i>I’ll walk to school {c|unless} it rains.</i> = except if it rains. ✗ <s>unless it doesn’t rain</s>'],
      ['AS LONG AS', 'the deal test', '<i>You can borrow it {c|as long as} you bring it back.</i> = only on this condition. Also: provided (that).'],
      ['IN CASE', 'the umbrella test', '<i>Take an umbrella {c|in case} it rains.</i> = take it now, before any rain. If it rains, open it.']].map(function (r) { return '<div class="dk-row col"><span class="s"><b>' + r[0] + '</b> <small>' + r[1] + '</small></span><span class="d2">' + m(r[2]) + '</span></div>'; }).join('') + '</div><div class="dk-green">For a real future: present form after all of them, no will.</div>';
  }
  function wishes() {
    return '<div class="scroll"><table class="g"><tr><td><small>FACT NOW</small><br>I don’t have a cat.</td><td><span class="ar">→</span></td><td>I wish I <span class="a">had</span> a cat.</td></tr><tr><td><small>FACT IN THE PAST</small><br>I didn’t revise.</td><td><span class="ar">→</span></td><td>If only I <span class="p">had revised</span>!</td></tr><tr><td><small>ANNOYING NOW</small><br>It keeps raining.</td><td><span class="ar">→</span></td><td>I wish it <span class="a">would stop</span> raining.</td></tr></table></div>' +
      '<p><span class="x">✗ I wish I have a cat.</span> &nbsp; <span class="x">✗ I wish I would be taller.</span><br><small>would = a change you want from someone or something else.</small></p><div class="dk-green">Same staircase as the if-half.<br>If only = I wish, with more feeling.</div>';
  }
  function moreIds() {
    return '<div class="dk-rows">' + [['{c|Suppose} you lost your phone. What would you do?', 'asks the listener to imagine; also supposing, what if'], ['{c|Imagine} you could fly. Where would you go?', 'a vivid, unlikely picture; the result is a new sentence'], ['{c|Without} your help, I would have failed.', '= if you hadn’t helped me. A noun follows. Formal: But for your help, …'], ['Hurry up; {c|otherwise} you’ll miss the bus.', '= if you don’t hurry. The condition is hidden in the first half.']].map(function (r) { return '<div class="dk-row col"><span class="s">' + m(r[0]) + '</span><span class="d2">' + r[1] + '</span></div>'; }).join('') + '</div><div class="dk-green">Present form = real.<br>Past form = unreal.</div>';
  }
  function matrix() {
    return '<div class="scroll"><table class="g dk-matrix"><tr><th>TYPE</th><th>TIME AND REALITY</th><th>IF-HALF</th><th>RESULT</th><th>EXAMPLE</th></tr>' + ORDER.map(function (k) { var t = TYPES[k]; return '<tr><td>' + badge(k) + '</td><td>' + t.tr + '</td><td><span class="' + t.ifh[1] + '">' + t.ifh[0] + '</span></td><td><span class="' + t.res[1] + '">' + t.res[0] + '</span></td><td>' + m(t.ex) + '</td></tr>'; }).join('') + '</table></div>' +
      '<div class="dk-green">Do not memorise the sentences.<br>Ask <b>real or unreal?</b> and <b>when?</b> for each half, then step back.</div>';
  }
  function five() {
    return '<ol class="dk-five">' + [['Real or unreal?', 'Look for the hidden fact.'], ['When is the cause?', 'Present or past. Step back if unreal.'], ['When is the result?', 'It can be a different time: mixed.'], ['Which modal says what I mean?', 'would, could, might … plus have for the past.'], ['Which identifier, and how formal?', 'if, when, unless, in case … or inversion.']].map(function (r) { return '<li><b>' + r[0] + '</b><br><small>' + r[1] + '</small></li>'; }).join('') + '</ol><div class="dk-green">Use the decision tree to check every answer.</div>';
  }
  function hook() {
    return '<div class="dk-hook"><button class="dk-hk" data-hk="OPEN chance: say sorry now or later"><b>A</b> If I {a|were} you, I {a|would apologise}.<small>tap to see</small></button><button class="dk-hk" data-hk="CLOSED chance: the moment has gone"><b>B</b> If I {a|were} you, I {p|would have apologised}.<small>tap to see</small></button></div>'.replace(/\{([rapc])\|([^}]*)\}/g, '<span class="$1">$2</span>') +
      '<p class="mute">In which sentence can the friend still say sorry?</p><div class="dk-green">Same condition.<br>The verbs show the time of the result.</div>';
  }

  /* ───────── the Guide = the deck, part by part ───────── */
  function sec(id, part, title, body) { return '<div class="card dk-sec" id="' + id + '"><div class="eyebrow">' + part + '</div><h2>' + title + '</h2>' + body + '</div>'; }
  function guide() {
    var parts = [['p1', '1 Tense is distance'], ['p2', '2 The six types'], ['p3', '3 Inversion'], ['p4', '4 Modal verbs'], ['p5', '5 Identifiers'], ['p6', '6 Summary']];
    var o = '<div class="card"><div class="eyebrow">The slide deck, in the app</div><h1>🧭 Guide: Tense is distance</h1><p class="idea">One rule. Two questions. Every type.</p>' + LEG +
      '<div class="tabs dk-jump">' + parts.map(function (p) { return '<a href="#/guide" data-jump="' + p[0] + '">' + p[1] + '</a>'; }).join('') + '</div>' +
      '<div class="row"><a class="btn sm" href="#/tree">🌳 Use the decision tree</a><a class="btn sec sm" href="#/test/T0">🎯 Deck Check: 6 questions</a></div></div>';
    o += sec('p0', 'Start here', 'One small change. What is the difference?', hook());
    o += sec('p1', 'Part 1 · The big idea', 'Tense is not only time. Tense is distance.', distance());
    o += sec('p1b', 'Part 1 · Sentence structure', 'Every conditional has two halves', halves());
    o += sec('p1c', 'Part 1 · Two questions', 'Two questions place every conditional', twoQ());
    o += sec('p1d', 'Part 1 · Tense backshifting', 'One step back means one step away from reality', stairsTimeline());
    o += sec('p1e', 'Part 1 · Tense backshifting', 'One staircase for verbs and modals', staircase());
    o += sec('p1f', 'Part 1 · The reality check', 'Unreal sentences hide a true fact', hidden());
    var LK = { '0': 'L1', '1': 'L2', '2': 'L4', '3': 'L7', 'm32': 'L9', 'm23': 'L9' };
    o += '<div class="card dk-sec" id="p2"><div class="eyebrow">Part 2 · The six types</div><h2>Six types on one timeline</h2><p>Past is on the left, now is in the middle, the future is on the right. Each box sits where its verb form points.</p>' + LEG + ORDER.map(function (k) { return typeCard(k, { link: LK[k] }); }).join('') + '</div>';
    o += sec('p2b', 'Part 2 · The mixed types', 'Four unreal types: two times for the cause, two for the result', fourUnreal());
    o += sec('p2c', 'Part 2 · The decision tree', 'The decision tree: which conditional is it?', tree() + '<p><a class="btn sm" href="#/tree">🌳 Practise on the tree (Path Finder)</a></p>');
    o += sec('p3', 'Part 3 · Formal structure', 'Inversion: drop if, bring the helper to the front', inversion());
    o += sec('p3b', 'Part 3 · Formal structure', 'Inversion: four checks before you use it', invChecks());
    o += sec('p4', 'Part 4 · Modal verbs: their role', 'The modal carries the result', modalRole());
    o += sec('p4b', 'Part 4 · Modal verbs: the choice', 'Which modal? It depends on what you mean', modalChoice());
    o += sec('p5', 'Part 5 · Identifiers', 'If is only one identifier. Each one adds a meaning.', idMap());
    o += sec('p5b', 'Part 5 · When, unless, as long as, in case', 'How sure are you? Three quick tests', idTests());
    o += sec('p5c', 'Part 5 · I wish, if only', 'I wish and if only: a condition with no result', wishes());
    o += sec('p5d', 'Part 5 · Imagine, suppose, without, otherwise', 'More identifiers for C1 writers', moreIds());
    o += sec('p6', 'Part 6 · Summary', 'The master matrix: conditionals at a glance', matrix());
    o += sec('p6b', 'Part 6 · Summary', 'Five questions before you write a conditional', five() + '<div class="row"><a class="btn sm" href="#/test/T0">🎯 Deck Check: 6 questions</a><a class="btn sec sm" href="#/tree">🌳 Decision tree</a></div>');
    return o;
  }
  /* wire the small interactions after any view that used deck blocks is on the page */
  function wire(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-invgo]'), function (b) { b.onclick = function () { var box = b.closest('.dk-inv'), on = box.classList.toggle('go'); b.textContent = on ? '↺ Show it again' : '▶ Invert: drop if, bring the helper to the front'; if (!on) setTimeout(function () { box.classList.add('go'); b.textContent = '↺ Show it again'; }, 60); }; });
    Array.prototype.forEach.call(root.querySelectorAll('.dk-hk'), function (b) { b.onclick = function () { var s = b.querySelector('small'); s.textContent = b.getAttribute('data-hk'); s.className = 'on'; }; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-jump]'), function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  }

  /* what each lesson shows from the deck, above its own explanation */
  var LESSON = {
    L1: function () { return typeCard('0'); },
    L2: function () { return typeCard('1'); },
    L3: function () { return blk('If is only one identifier', idMap()) + blk('Three quick tests', idTests()); },
    L4: function () { return typeCard('2') + blk('Which modal? It depends on what you mean', modalChoice()); },
    L5: function () { return blk('Tense is not only time. Tense is distance.', distance()) + blk('One step back means one step away from reality', stairsTimeline()) + blk('Unreal sentences hide a true fact', hidden()); },
    L6: function () { return blk('I wish and if only: a condition with no result', wishes()); },
    L7: function () { return typeCard('3') + blk('The modal carries the result', modalRole()); },
    L8: function () { return blk('I wish and if only: a condition with no result', wishes()); },
    L9: function () { return typeCard('m32') + typeCard('m23') + blk('Four unreal types: two times for the cause, two for the result', fourUnreal()); },
    L10: function () { return blk('More identifiers', moreIds()); },
    L11: function () { return blk('Inversion: drop if, bring the helper to the front', inversion()) + blk('Four checks before you use it', invChecks()); },
    L12: function () { return blk('Hidden if: without, but for, otherwise', moreIds()); },
    L13: function () { return blk('The master matrix', matrix()) + blk('Five questions before you write a conditional', five()) + blk('The decision tree', tree() + '<p><a class="btn sec sm" href="#/tree">🌳 Practise on the tree</a></p>'); }
  };
  function blk(title, body) { return '<div class="dk-type"><h3>' + title + '</h3>' + body + '</div>'; }
  function lesson(id) { return LESSON[id] ? '<div class="dk-lesson"><div class="eyebrow">From the slides</div>' + LESSON[id]() + '</div>' : ''; }

  /* ───────── Deck Check: the six test questions from the deck (key first; the app shuffles) ───────── */
  window.TESTS = window.TESTS || {};
  var T0 = { e: '🎯', title: 'Deck Check', sub: '6 questions from the slides: meaning, form, identifier, inversion, modal, wish', parts: [{ title: 'Choose the best answer', items: [
    { t: 'mc', k: 'm', q: '“If Fah had charged her phone last night, she could call her mum now.” Which situation is true?', o: ['Fah didn’t charge her phone, so she can’t call her mum.', 'Fah charged her phone, so she can call her mum now.', 'Fah didn’t charge her phone, but she called her mum.', 'Fah may charge her phone tonight and call later.'],
      w: 'Tree: unreal → cause in the past (last night) → result in the present (now) = mixed 3/2. Hidden facts: she didn’t charge it; she can’t call now.' },
    { t: 'mc', k: 'f', q: 'Mint is terrified of dogs. That is why she didn’t come to my house yesterday. If Mint weren’t afraid of dogs, she ___ to my house yesterday.', o: ['would have come', 'would come', 'will come', 'will have come'],
      w: 'Tree: unreal → cause in the present (a lasting fear) → result in the past (yesterday) = mixed 2/3. A past result needs the past ticket: would have + V3.' },
    { t: 'mc', k: 'm', q: 'Take a jacket ___ the cinema is cold. You can leave it in your bag if you don’t need it.', o: ['in case', 'unless', 'as long as', 'if only'],
      w: 'Umbrella test: she takes the jacket now, before she knows. A precaution = in case. Unless = except if; as long as = a deal; if only = a wish.' },
    { t: 'mc', k: 'f', q: '___ you were ill, I would have brought your homework.', o: ['Had I known', 'If had I known', 'Would I have known', 'Have I known'],
      w: 'Third conditional, inverted: if disappears and had moves in front of the subject. If I had known → Had I known. Only had, were and should can invert.' },
    { t: 'mc', k: 'f', q: 'Praew can’t swim, so she is sitting by the pool and watching us. If she knew how to swim, she ___ us in the water.', o: ['could join', 'can join', 'will join', 'could have joined'],
      w: 'Tree: unreal → cause in the present → result now = second. Ability in an unreal result: can → could. The past ticket (have) is wrong because the result is now.' },
    { t: 'mc', k: 'f', q: 'I didn’t bring an umbrella this morning, and now I am soaked. If only I ___ an umbrella!', o: ['had brought', 'brought', 'would bring', 'bring'],
      w: 'Fact in the past: I didn’t bring one this morning. A past fact steps back to the past perfect. “brought” is one step: a wish about now.' }
  ] }] };
  var old = window.TESTS; window.TESTS = { T0: T0 }; Object.keys(old).forEach(function (k) { if (k !== 'T0') window.TESTS[k] = old[k]; });

  window.DECK = { TYPES: TYPES, ORDER: ORDER, EXIT2TYPE: EXIT2TYPE, LEG: LEG, badge: badge, tiles: tiles, timeline: timeline, typeCard: typeCard, tree: tree, guide: guide, lesson: lesson, wire: wire, distance: distance };
})();
