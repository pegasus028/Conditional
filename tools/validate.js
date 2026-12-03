/* node tools/validate.js — structure checks for the data files. Exits 1 on any error. */
const path = require('path'); global.window = global;
['data/lessons.js', 'data/games.js', 'data/story.js', 'data/tests.js'].forEach(f => require(path.join(__dirname, '..', f)));
const errs = [], warn = [];
const E = (m) => errs.push(m);
let nItems = 0, mc = 0, longest = 0;
function item(it, ref, test) {
  nItems++;
  if (!it.q || !it.w) E(ref + ': needs q and w');
  if (!test && !it.h) E(ref + ': needs a hint');
  if (['m', 'f'].indexOf(it.k) < 0) E(ref + ': k must be m or f');
  if (/\b(option|answer) [A-D1-4]\b/.test((it.h || '') + it.w)) E(ref + ': hint or why names an option');
  if (it.t === 'mc') {
    mc++;
    if (!it.o || it.o.length !== 4) E(ref + ': needs 4 options');
    else {
      if (new Set(it.o).size !== 4) E(ref + ': duplicate options');
      const L = it.o.map(o => o.length); if (L[0] > Math.max(L[1], L[2], L[3])) longest++;
    }
  } else if (it.t === 'gap' || it.t === 'kwt') {
    if (!it.acc || !it.acc.length) E(ref + ': needs acc');
    else it.acc.forEach(a => { if (/(^|\s)'d(\s|$)/.test(a)) E(ref + ": do not list 'd forms in acc (the checker expands the student's own 'd)"); if (a !== a.toLowerCase()) E(ref + ': acc must be lower case'); });
    if (it.t === 'gap' && it.q.indexOf('___') < 0) E(ref + ': gap needs ___');
    if (it.t === 'kwt' && (!it.kw || it.pre == null || it.post == null)) E(ref + ': kwt needs kw, pre, post');
  } else E(ref + ': unknown type ' + it.t);
}
STOPS.forEach(s => { s.lessons.forEach(id => { if (!LESSONS[id]) E('stop ' + s.n + ': no lesson ' + id); else if (LESSONS[id].stop !== s.n) E(id + ': stop number does not match'); }); if (!GAMES[s.game]) E('stop ' + s.n + ': no game ' + s.game); });
Object.keys(LESSONS).forEach(id => { const L = LESSONS[id];
  ['title', 'idea', 'pattern', 'explain', 'uses', 'watch', 'items'].forEach(k => { if (!L[k]) E(id + ': missing ' + k); });
  if (L.items.length < 6) E(id + ': fewer than 6 items');
  L.items.forEach((it, i) => item(it, id + '[' + i + ']', false)); });
Object.keys(TESTS).forEach(id => { const its = [].concat(...TESTS[id].parts.map(p => p.items)); its.forEach((it, i) => item(it, id + '[' + i + ']', true)); });
if (STORY.chapters.length !== STOPS.length) E('story chapters and stops differ');
let tags = 0; STORY.chapters.forEach(c => c.pages.forEach((p, i) => { const m = p.text.match(/\[\[[^\]]*\]\]/g) || []; tags += m.length; m.forEach(t => { if (t.split('|').length !== 3) E('story ' + c.n + '-' + i + ': bad tag ' + t.slice(0, 40)); }); }));
const all = JSON.stringify([LESSONS, GAMES, STORY, TESTS, WRITING]);
['color', 'favorite', 'realize', 'neighbor'].forEach(w => { if (new RegExp('\\b' + w, 'i').test(all)) warn.push('American spelling: ' + w); });
console.log('lessons', Object.keys(LESSONS).length, '| items incl. tests', nItems, '| mc', mc, '| key longest', longest, '(' + Math.round(100 * longest / mc) + '%)', '| games', Object.keys(GAMES).length, '| story tags', tags);
warn.forEach(w => console.log('warn:', w)); errs.forEach(e => console.log('ERROR:', e));
console.log(errs.length ? 'FAILED ' + errs.length : 'OK'); process.exit(errs.length ? 1 : 0);
