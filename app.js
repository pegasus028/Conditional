/* The Map of Maybe — app.js: the engine. No lesson content lives here (see data/*.js).
   Router · state · map · storybook reader · lessons · quiz runner · tests · writing studio · badges · read-aloud. */
(function () {
  'use strict';
  var BASE = 'mapofmaybe.v1', UKEY = 'mapofmaybe.user', API = window.MM_API || '', USER = null;
  try { USER = JSON.parse(localStorage.getItem(UKEY) || 'null'); } catch (e) { USER = null; }
  if (!API) USER = null;
  var KEY = BASE + (USER ? '.' + USER.nick : '');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var app = $('#app');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* {r|text} colour markup → spans */
  var fmt = function (s) { return String(s).replace(/\{([rapc])\|([^}]*)\}/g, '<span class="$1">$2</span>'); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

  /* ───────── state ───────── */
  var DEF = { xp: 0, name: '', pages: {}, taps: {}, lessons: {}, read: {}, games: {}, tests: {}, faults: [], badges: {}, streak: { last: '', n: 0 }, set: { sound: true, open: false, theme: '' }, mf: { m: [0, 0], f: [0, 0] }, write: {}, combo: 0, got: {} };
  var S;
  function load() { try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; } S = S || {}; for (var k in DEF) if (S[k] === undefined) S[k] = JSON.parse(JSON.stringify(DEF[k])); }
  function save() { S.upd = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} chips(); queueSync(); }
  /* ── accounts: progress is kept on the device and copied to T.Chris's Google Sheet ── */
  var syncT = null, syncDirty = false, pulling = false;
  function post(o) { return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  function syncBody() { return { a: 'save', nick: USER.nick, token: USER.token, xp: S.xp, stars: totalStars(), stickers: window.STOPS.filter(stopDone).length, state: JSON.stringify(S) }; }
  function queueSync() { if (!USER || !USER.token) return; syncDirty = true; clearTimeout(syncT); syncT = setTimeout(flushSync, 4000); }
  function flushSync(beacon) {
    if (!USER || !USER.token || !syncDirty || pulling) return; clearTimeout(syncT); syncDirty = false;
    if (beacon === true && navigator.sendBeacon) { navigator.sendBeacon(API, JSON.stringify(syncBody())); return; }
    post(syncBody()).catch(function () { syncDirty = true; });
  }
  /* pull: ask the Sheet for newer progress (another device) before this device saves over it */
  function pull() {
    if (!USER || !USER.token || pulling || syncDirty) return; pulling = true; var u0 = S.upd || 0;
    var end = function () { pulling = false; if (syncDirty) queueSync(); };
    post({ a: 'load', nick: USER.nick, token: USER.token }).then(function (r) {
      if (r && r.ok && r.state) { var sv = null; try { sv = JSON.parse(r.state); } catch (e) {}
        if (sv && (sv.upd || 0) > u0) { S = sv; fillDef(); S.name = USER.name; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} syncDirty = false; clearTimeout(syncT); applyTheme(); chips();
          var h0 = location.hash.replace(/^#\/?/, '').split('/')[0]; if (['', 'home', 'stop', 'me', 'tests', 'lab'].indexOf(h0) >= 0) route(); } }
      else if (r && r.error === 'auth') { localStorage.removeItem(UKEY); location.reload(); return; }
      end();
    }).catch(end);
  }
  window.addEventListener('pagehide', function () { flushSync(true); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushSync(true); else pull(); });
  function sha(s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  function fillDef() { for (var k in DEF) if (S[k] === undefined) S[k] = JSON.parse(JSON.stringify(DEF[k])); }
  function enter(u, serverState, adopt) {
    USER = u; localStorage.setItem(UKEY, JSON.stringify(u)); localStorage.setItem(UKEY + '.' + u.nick, JSON.stringify(u)); KEY = BASE + '.' + u.nick;
    if (adopt && !localStorage.getItem(KEY) && localStorage.getItem(BASE) && !localStorage.getItem(BASE + '.claimed')) { localStorage.setItem(KEY, localStorage.getItem(BASE)); localStorage.setItem(BASE + '.claimed', u.nick); }
    load();
    if (serverState) { try { var sv = JSON.parse(serverState); if (sv && (sv.upd || 0) >= (S.upd || 0)) { S = sv; fillDef(); } } catch (e) {} }
    S.name = u.name; document.body.classList.remove('gate'); applyTheme(); save(); if (location.hash && location.hash !== '#/') route(); else R.home(); window.scrollTo(0, 0);
  }
  function gate(mode, err) {
    document.body.classList.add('gate'); mode = mode || (localStorage.getItem(UKEY + '.last') ? 'login' : 'register');
    var reg = mode === 'register', last = localStorage.getItem(UKEY + '.last') || '';
    app.innerHTML = '<div class="card gatecard"><div class="center"><div style="font-size:3.4rem">🦎</div><h1>The Map of Maybe</h1><p class="mute">Conditional sentences, from zero to C1</p></div>' +
      '<div class="tm-dir"><button class="' + (reg ? 'on' : '') + '" data-m="register"><b>I’m new</b><small>Create my account</small></button><button class="' + (reg ? '' : 'on') + '" data-m="login"><b>I have an account</b><small>Log in</small></button></div>' +
      '<form id="gf" autocomplete="on"><label>English nickname<input id="g-n" name="username" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="16" placeholder="for example Mikii" value="' + esc(reg ? '' : last) + '"></label>' +
      '<label>Password<input id="g-p" name="password" type="password" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" maxlength="40" placeholder="' + (reg ? 'Choose a password (4 or more)' : 'Your password') + '"></label>' +
      '<p class="mute" style="margin:6px 0">' + (reg ? 'Use English letters and numbers for the nickname. Remember both: you log in with them next time, on any device.' : 'Use the same nickname and password as before.') + '</p>' +
      '<div id="g-e" class="fb bad"' + (err ? '' : ' hidden') + '>' + esc(err || '') + '</div><button class="btn" type="submit" id="g-b" style="width:100%">' + (reg ? 'Create my account' : 'Log in') + '</button></form></div>';
    $$('.gatecard [data-m]').forEach(function (b) { b.onclick = function () { gate(b.getAttribute('data-m')); }; });
    $('#gf').onsubmit = function (e) {
      e.preventDefault(); var name = $('#g-n').value.trim(), pw = $('#g-p').value, er = $('#g-e'), bt = $('#g-b');
      var fail = function (m) { er.textContent = m; er.hidden = false; bt.disabled = false; bt.textContent = reg ? 'Create my account' : 'Log in'; };
      if (!/^[A-Za-z][A-Za-z0-9]{1,15}$/.test(name)) return fail('Nickname: 2 to 16 English letters or numbers, starting with a letter, no spaces.');
      if (pw.length < 4) return fail('Password: 4 or more characters.');
      var nick = name.toLowerCase(); bt.disabled = true; bt.textContent = 'One moment…'; er.hidden = true;
      sha('mapofmaybe:' + nick + ':' + pw).then(function (ph) {
        return post({ a: reg ? 'register' : 'login', nick: nick, name: name, ph: ph }).then(function (r) {
          if (r && r.ok) { localStorage.setItem(UKEY + '.last', r.name || name); return enter({ nick: nick, name: r.name || name, token: r.token, ph: ph }, r.state, reg); }
          var m = { taken: 'That nickname is taken. If it is yours, tap “I have an account”.', nouser: 'There is no account with that nickname yet. Tap “I’m new” to create it.', badpw: 'That password is not right. Try again.', badname: 'Nickname: English letters and numbers only.' };
          fail(m[r && r.error] || 'Something went wrong. Please try again.');
        }, function () {
          var old = null; try { old = JSON.parse(localStorage.getItem(UKEY + '.' + nick) || 'null'); } catch (e2) {}
          if (!reg && old && old.ph === ph) { toast('No internet: using the progress saved on this device'); return enter(old, null, false); }
          fail('Can’t reach the server. Check the internet and try again.');
        });
      });
    };
  }
  function logout() { flushSync(true); localStorage.removeItem(UKEY); location.hash = '#/'; location.reload(); }
  load();

  var RANKS = [[0, 'Map Reader'], [150, 'Path Walker'], [400, 'Road Scout'], [800, 'Bridge Builder'], [1300, 'Storm Rider'], [1900, 'Crossroads Guide'], [2600, 'Lantern Keeper'], [3400, 'Letter Writer'], [4300, 'Map Master']];
  function rank() { var r = 0; RANKS.forEach(function (x, i) { if (S.xp >= x[0]) r = i; }); return r; }
  function totalStars() { var n = 0, k; for (k in S.lessons) n += S.lessons[k].stars || 0; for (k in S.games) n += S.games[k].stars || 0; return n; }
  function chips() { $('#c-xp').textContent = S.xp; $('#c-stars').textContent = totalStars(); $('#c-streak').textContent = S.streak.n; $('#b-sound').textContent = S.set.sound ? '🔔' : '🔕'; }
  function addXP(n) { var before = rank(); S.xp += n; if (rank() > before) { toast('🎉 New rank: ' + RANKS[rank()][1]); confetti(); } save(); }
  /* full XP the first time something is done; a small amount for doing it again */
  function xpOnce(key, n, again) { if (S.got[key]) { if (again) addXP(again); return; } S.got[key] = 1; addXP(n); }
  function touchStreak() { var t = today(); if (S.streak.last === t) return; var y = new Date(); y.setDate(y.getDate() - 1); var ys = y.getFullYear() + '-' + ('0' + (y.getMonth() + 1)).slice(-2) + '-' + ('0' + y.getDate()).slice(-2); S.streak.n = S.streak.last === ys ? S.streak.n + 1 : 1; S.streak.last = t; save(); }

  /* ───────── toast, confetti, sounds ───────── */
  var toastT; function toast(m) { var t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600); }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti() {
    if (reduce) return; var c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    var cols = ['#0b8f63', '#f2b705', '#cf3f58', '#5a55d6', '#3fb8e8'], P = [];
    for (var i = 0; i < 90; i++) P.push({ x: Math.random() * c.width, y: -20 - Math.random() * 200, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, s: 5 + Math.random() * 6, c: cols[i % 5], r: Math.random() * 6 });
    var n = 0; (function tick() { x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.r += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); }); if (++n < 130) requestAnimationFrame(tick); else x.clearRect(0, 0, c.width, c.height); })();
  }
  function thumb() { var e = document.createElement('div'); e.className = 'thumb'; e.textContent = '👍'; document.body.appendChild(e); setTimeout(function () { e.remove(); }, 1000); }
  var AC; function sfx(kind) {
    if (kind === 'good') thumb();
    if (!S.set.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var seq = { good: [660, 880], bad: [220, 180], star: [523, 659, 784, 1047], tap: [520] }[kind] || [440];
      seq.forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(); o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f; o.connect(g); g.connect(AC.destination); var t = AC.currentTime + i * .09; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.start(t); o.stop(t + .18); }); } catch (e) {}
  }

  /* ───────── read-aloud: recorded Sonia clip first, browser voice as the fallback ───────── */
  var ttsNorm = window.SPEECH.norm, ttsKey = window.SPEECH.key;
  var TTS = window.TTS || { keys: [], dir: 'audio/tts/' }, curAudio = null, voice = null;
  function pickVoice() { if (!window.speechSynthesis) return; var v = speechSynthesis.getVoices(); var pref = [/Sonia/i, /Libby|Maisie|Hollie|Serena|Kate|Google UK English Female/i]; voice = null; pref.forEach(function (re) { if (!voice) voice = v.filter(function (x) { return re.test(x.name) && /en[-_]GB/i.test(x.lang); })[0]; }); if (!voice) voice = v.filter(function (x) { return /en[-_]GB/i.test(x.lang); })[0] || null; }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function listenState(st) { $$('[data-listen]').forEach(function (b) { b.textContent = st === 'play' ? '⏸ Pause' : st === 'pause' ? '▶ Play' : '🔊 Listen'; b.setAttribute('data-st', st || ''); b.classList.toggle('on', !!st); }); var pp = $('#pl-pause'); if (pp) pp.textContent = st === 'pause' ? '▶' : '⏸'; }
  function stopSpeak() { if (curAudio) { curAudio.onpause = null; curAudio.pause(); curAudio = null; } if (window.speechSynthesis) speechSynthesis.cancel(); $('#player').hidden = true; listenState(''); }
  function togglePause() { if (curAudio) { if (curAudio.paused) curAudio.play(); else curAudio.pause(); } else if (window.speechSynthesis) { if (speechSynthesis.paused) { speechSynthesis.resume(); listenState('play'); } else { speechSynthesis.pause(); listenState('pause'); } } }
  function listenClick(text) { var b = $('[data-listen]'), st = b && b.getAttribute('data-st'); if (st === 'play' || st === 'pause') togglePause(); else speak(text); }
  function speak(text) {
    stopSpeak(); text = ttsNorm(text); if (!text) return; var k = ttsKey(text);
    var pl = $('#player'); pl.hidden = false; $('#pl-pause').textContent = '⏸';
    function synth() { if (!window.speechSynthesis) { pl.hidden = true; return; } var u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = .9; if (voice) u.voice = voice; u.onstart = function () { listenState('play'); }; u.onend = function () { pl.hidden = true; listenState(''); }; speechSynthesis.speak(u); }
    if (TTS.keys.indexOf(k) >= 0) { var a = new Audio(TTS.dir + k + '.mp3'); curAudio = a; a.onplaying = function () { if (curAudio === a) listenState('play'); }; a.onpause = function () { if (curAudio === a && !a.ended) listenState('pause'); }; a.onended = function () { pl.hidden = true; curAudio = null; listenState(''); }; a.onerror = function () { curAudio = null; synth(); }; var p = a.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name !== 'AbortError') { curAudio = null; synth(); } }); }
    else synth();
  }
  $('#pl-stop').onclick = stopSpeak;
  $('#pl-pause').onclick = togglePause;

  /* ───────── progress helpers ───────── */
  var STOPS = window.STOPS, LESSONS = window.LESSONS, GAMES = window.GAMES, STORY = window.STORY, TESTS = window.TESTS;
  function chapter(n) { return STORY.chapters[n - 1]; }
  function pagesRead(n) { var c = 0; chapter(n).pages.forEach(function (_, i) { if (S.pages[n + '-' + i]) c++; }); return c; }
  function storyDone(n) { return pagesRead(n) === chapter(n).pages.length; }
  function lstars(id) { return (S.lessons[id] || {}).stars || 0; }
  function gstars(id) { return (S.games[id] || {}).stars || 0; }
  function stopLessonsDone(st) { return st.lessons.every(function (l) { return lstars(l) > 0; }); }
  function stopDone(st) { return storyDone(st.n) && stopLessonsDone(st) && gstars(st.game) > 0; }
  function unlocked(n) { return true; } /* every stop is open (T.Chris, 3 Dec 2026) */
  function starsHtml(n) { return '<span class="stars">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(3 - n) + '</span></span>'; }
  function starsFor(pct) { return pct >= .9 ? 3 : pct >= .75 ? 2 : pct >= .5 ? 1 : 0; }

  /* ───────── badges ───────── */
  var BADGES = [
    ['first', '👣', 'First Steps', 'Finish one lesson', function () { return Object.keys(S.lessons).length >= 1; }],
    ['reader', '📖', 'Bookworm', 'Read the whole story', function () { return STOPS.every(function (s) { return storyDone(s.n); }); }],
    ['real', '🟢', 'Real-Road Ranger', 'Clear stops 1 to 3', function () { return [0, 1, 2].every(function (i) { return stopDone(STOPS[i]); }); }],
    ['dream', '🟠', 'Dream Walker', 'Clear stops 4 and 5', function () { return stopDone(STOPS[3]) && stopDone(STOPS[4]); }],
    ['storm', '🔴', 'Storm Survivor', 'Clear stop 6', function () { return stopDone(STOPS[5]); }],
    ['cross', '🔀', 'Crossroads Guide', 'Clear stop 7', function () { return stopDone(STOPS[6]); }],
    ['formal', '🎩', 'Top Hat', 'Clear stop 9', function () { return stopDone(STOPS[8]); }],
    ['map', '🗺️', 'The Whole Map', 'Clear all ten stops', function () { return STOPS.every(stopDone); }],
    ['three', '🌟', 'Triple Star', 'Three stars on any lesson', function () { for (var k in S.lessons) if (S.lessons[k].stars === 3) return true; return false; }],
    ['perfect5', '💎', 'Diamond Mind', 'Three stars on five lessons', function () { var n = 0; for (var k in S.lessons) if (S.lessons[k].stars === 3) n++; return n >= 5; }],
    ['combo', '🔥', 'On Fire', 'Eight right in a row', function () { return (S.bestCombo || 0) >= 8; }],
    ['tools', '🧪', 'Workshop Wizard', 'Try every workshop tool', function () { return Object.keys(GAMES).every(function (g) { return S.games[g]; }) && S.games.TREE && S.usedDials; }],
    ['truth', '🧾', 'Truth Detective', 'Three stars on the Truth-Line Detector', function () { return gstars('G11') === 3; }],
    ['tree', '🌳', 'Path Finder', 'Finish the decision tree', function () { return !!S.games.TREE; }],
    ['unit6', '📘', 'Unit 6 Ready', '16 or more on the Unit 6 Grammar Check', function () { return (S.tests.T1 || {}).best >= 16; }],
    ['summit', '🏔️', 'Summit', '16 or more on the C1 Summit', function () { return (S.tests.T2 || {}).best >= 16; }],
    ['writer', '✍️', 'Writer', 'Finish a Writing Studio task', function () { return Object.keys(S.write).length >= 1; }],
    ['detour', '🧹', 'Detour Cleared', 'Clear five detours', function () { return (S.cleared || 0) >= 5; }],
    ['streak3', '📅', 'Three-Day Trail', 'Study three days in a row', function () { return S.streak.n >= 3; }],
    ['streak7', '🏕️', 'Week on the Road', 'Study seven days in a row', function () { return S.streak.n >= 7; }]
  ];
  function checkBadges() { BADGES.forEach(function (b) { if (!S.badges[b[0]] && b[4]()) { S.badges[b[0]] = today(); toast('🏅 Badge: ' + b[2]); sfx('star'); } }); save(); }

  /* ───────── road diagram (used in lessons, the dials machine and the pins game) ───────── */
  /* pins: [{l:'IF', t:'past|now|future|always', lane:'r|i'}], i-lane colour follows the time zone */
  function road(pins, cap) {
    var X = { past: 100, now: 280, future: 460, always: 280 }, Y = { r: 62, i: 128 }, o = '<svg viewBox="0 0 560 176" role="img" aria-label="Road diagram">';
    o += '<g font-family="Nunito" font-weight="800" font-size="12" fill="var(--mute)" text-anchor="middle"><text x="100" y="16">PAST</text><text x="280" y="16">NOW</text><text x="460" y="16">FUTURE</text></g>';
    o += '<line x1="190" y1="24" x2="190" y2="170" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 5"/><line x1="370" y1="24" x2="370" y2="170" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 5"/>';
    o += '<line x1="14" y1="62" x2="546" y2="62" stroke="var(--real)" stroke-width="9" stroke-linecap="round"/><text x="16" y="46" font-family="Nunito" font-weight="800" font-size="11" fill="var(--real)">REAL ROAD</text>';
    o += '<line x1="14" y1="128" x2="190" y2="128" stroke="var(--past)" stroke-width="7" stroke-dasharray="12 9" stroke-linecap="round"/><line x1="196" y1="128" x2="546" y2="128" stroke="var(--imag)" stroke-width="7" stroke-dasharray="12 9" stroke-linecap="round"/><text x="16" y="160" font-family="Nunito" font-weight="800" font-size="11" fill="var(--mute)">IMAGINED ROAD · two steps back in the past, one step back now</text>';
    var pos = pins.map(function (p) { return { x: X[p.t], y: Y[p.lane], p: p }; });
    pos.forEach(function (a, i) { pos.forEach(function (b, j) { if (j > i && a.x === b.x && a.y === b.y) { a.x -= 46; b.x += 46; } }); });
    if (pos.length === 2) { var a = pos[0], b = pos[1]; o += '<path d="M' + a.x + ' ' + (a.y - 16) + ' Q ' + (a.x + b.x) / 2 + ' ' + (Math.min(a.y, b.y) - 46) + ' ' + b.x + ' ' + (b.y - 16) + '" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round"/>'; }
    pos.forEach(function (q) { var col = q.p.lane === 'r' ? 'var(--real)' : q.p.t === 'past' ? 'var(--past)' : 'var(--imag)'; var w = Math.max(44, q.p.l.length * 8.2 + 18);
      o += '<g><rect x="' + (q.x - w / 2) + '" y="' + (q.y - 15) + '" width="' + w + '" height="30" rx="15" fill="var(--card)" stroke="' + col + '" stroke-width="3.5"/><text x="' + q.x + '" y="' + (q.y + 5) + '" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="14" fill="' + col + '">' + esc(q.p.l) + '</text></g>'; });
    return '<div class="viz">' + o + '</svg>' + (cap ? '<div class="cap">' + cap + '</div>' : '') + '</div>';
  }
  window.MM_road = road;
  var VIZ = {
    L1: [[[{ l: 'IF', t: 'always', lane: 'r' }, { l: 'RESULT', t: 'always', lane: 'r' }], 'Both halves sit on the real road, at any time: it is true every time.']],
    L2: [[[{ l: 'IF', t: 'now', lane: 'r' }, { l: 'RESULT', t: 'future', lane: 'r' }], 'IF sits at NOW because you write a present form, even when you mean later. The RESULT is ahead on the real road. It can really happen.']],
    L3: [[[{ l: 'UNLESS…', t: 'now', lane: 'r' }, { l: 'RESULT', t: 'future', lane: 'r' }], 'Still the real road: a present form after the gate word, and the result ahead. Only the gate word changes.']],
    L4: [[[{ l: 'IF', t: 'now', lane: 'i' }, { l: 'RESULT', t: 'now', lane: 'i' }], 'Both halves have left the real road. One step back: past form + would.']],
    L6: [[[{ l: 'TRUTH', t: 'now', lane: 'r' }, { l: 'WISH', t: 'now', lane: 'i' }], 'You stand on the real road and look across at the dream road.']],
    L7: [[[{ l: 'IF', t: 'past', lane: 'i' }, { l: 'RESULT', t: 'past', lane: 'i' }], 'Both halves are on the imagined road, in the past. Two steps back.']],
    L8: [[[{ l: 'TRUTH', t: 'past', lane: 'r' }, { l: 'WISH', t: 'past', lane: 'i' }], 'A regret looks back at a past you cannot change. Two steps back.']],
    L9: [[[{ l: 'IF', t: 'past', lane: 'i' }, { l: 'RESULT', t: 'now', lane: 'i' }], 'Mixed 3/2: a past condition with a result now.'], [[{ l: 'IF', t: 'now', lane: 'i' }, { l: 'RESULT', t: 'past', lane: 'i' }], 'Mixed 2/3: a condition that is true now (and always) with a past result.']],
    L11: [[[{ l: 'HAD…', t: 'past', lane: 'i' }, { l: 'RESULT', t: 'past', lane: 'i' }], 'Inversion changes the style, not the road: Had we checked… = If we had checked…']]
  };

  /* ───────── views ───────── */
  var R = {};
  function setNav(r) { $$('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-r') === r); }); }
  function back(href, label) { return '<p><a class="btn sec sm" href="' + href + '">← ' + label + '</a></p>'; }
  function listenBtn() { return '<button class="listen" data-listen>🔊 Listen</button>'; }

  function nextStep() {
    for (var i = 0; i < STOPS.length; i++) { var st = STOPS[i]; if (!unlocked(st.n)) break;
      if (!storyDone(st.n)) return ['#/story/' + st.n + '/' + pagesRead(st.n), '📖', 'Read chapter ' + st.n + ': ' + st.title, 'The story opens the next lesson.'];
      for (var j = 0; j < st.lessons.length; j++) if (!lstars(st.lessons[j])) return ['#/lesson/' + st.lessons[j], '💡', 'Learn: ' + LESSONS[st.lessons[j]].nick, LESSONS[st.lessons[j]].title];
      if (!gstars(st.game)) return ['#/game/' + st.game, GAMES[st.game].e, 'Play: ' + GAMES[st.game].title, 'Win the sticker for stop ' + st.n + '.'];
    }
    if (S.faults.length) return ['#/detours', '🧹', 'Clear your detours', S.faults.length + ' questions to try again.'];
    if (!S.tests.T1) return ['#/test/T1', '📘', 'Take the Unit 6 Grammar Check', 'The same shape as the test in your book.'];
    if (!S.tests.T2) return ['#/test/T2', '🏔️', 'Climb the C1 Summit', 'Twenty questions on everything.'];
    return ['#/write', '✍️', 'Open the Writing Studio', 'Use conditionals in your own writing.'];
  }

  R.home = function () {
    setNav('home'); var r = rank(), nx = RANKS[r + 1], prev = RANKS[r][0], pct = nx ? (S.xp - prev) / (nx[0] - prev) * 100 : 100, ns = nextStep();
    var done = STOPS.filter(stopDone).length;
    var o = '<div class="card hero"><div class="eyebrow" style="color:#c5e6de">' + (S.name ? esc(S.name) + ' · ' : '') + 'Rank ' + (r + 1) + ' of ' + RANKS.length + '</div><h1>' + RANKS[r][1] + '</h1>' +
      '<div class="bar" style="margin:8px 0 4px"><i style="width:' + pct + '%"></i></div><small>' + (nx ? (nx[0] - S.xp) + ' ✨ to ' + nx[1] : 'Top rank reached') + ' · ' + done + ' of 10 stickers</small>' +
      '<a class="cta" href="' + ns[0] + '"><span class="e">' + ns[1] + '</span><span class="grow">' + esc(ns[2]) + '<small>' + esc(ns[3]) + '</small></span><span>▶</span></a></div>';
    o += '<div class="legend"><span class="r">solid green = real</span><span class="a">dashed amber = imagined now</span><span class="p">dashed red = imagined past</span><span class="c">violet = formal C1</span></div>';
    o += '<div class="mapwrap">' + mapSVG() + '</div>';
    o += '<div class="card"><h2>How the journey works</h2><p>Each stop on the map has four steps: <b>read</b> the story chapter, <b>learn</b> the idea with its road picture, <b>practise</b>, then <b>play</b> the stop’s game to win its sticker. Every stop is open, so you can follow the story in order or jump to the grammar you need.</p>' +
      '<div class="row"><a class="btn sec sm" href="#/lab">🧪 Tuk’s Workshop</a><a class="btn sec sm" href="#/guide">🧭 One-page guide</a><a class="btn sec sm" href="hub/">🕹️ The Hub</a></div></div>';
    app.innerHTML = o;
    $$('.map-node').forEach(function (g) { var go = function () { var n = +g.getAttribute('data-n'); if (unlocked(n)) location.hash = '#/stop/' + n; else toast('🔒 Finish the practice at stop ' + (n - 1) + ' first'); }; g.onclick = go; g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  };
  function mapSVG() {
    var nar = window.innerWidth < 600, W = nar ? 380 : 600, step = nar ? 112 : 124, H = STOPS.length * step + 40, pts = STOPS.map(function (s, i) { return nar ? [i % 2 ? 120 : 60, 66 + i * step] : [i % 2 ? 420 : 150, 70 + i * step]; });
    var col = { r: 'var(--real)', a: 'var(--imag)', p: 'var(--past)', x: 'var(--past)', f: 'var(--conn)' };
    var o = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Journey map">';
    for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], rd = STOPS[i + 1].road, dash = rd === 'r' ? '' : ' stroke-dasharray="16 12"';
      o += '<path d="M' + a[0] + ' ' + a[1] + ' C ' + a[0] + ' ' + (a[1] + 80) + ', ' + b[0] + ' ' + (b[1] - 80) + ', ' + b[0] + ' ' + b[1] + '" fill="none" stroke="' + col[rd] + '" stroke-width="12" stroke-linecap="round"' + dash + ' opacity="' + (unlocked(i + 2) ? 1 : .35) + '"/>'; }
    STOPS.forEach(function (s, i) { var p = pts[i], un = unlocked(s.n), dn = stopDone(s), left = nar || i % 2 === 0, tx = left ? p[0] + 58 : p[0] - 58, anc = left ? 'start' : 'end';
      o += '<g class="map-node' + (un ? '' : ' locked') + '" data-n="' + s.n + '" tabindex="0" role="link" aria-label="Stop ' + s.n + ': ' + esc(s.title) + (un ? '' : ' (locked)') + '">' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="44" fill="var(--card)" stroke="' + (dn ? 'var(--gold)' : col[s.road]) + '" stroke-width="' + (dn ? 8 : 5) + '"/>' +
        '<text x="' + p[0] + '" y="' + (p[1] + 15) + '" text-anchor="middle" font-size="42">' + (un ? s.e : '🔒') + '</text>' +
        (dn ? '<text x="' + (p[0] + 32) + '" y="' + (p[1] - 26) + '" text-anchor="middle" font-size="26">' + s.sticker[0] + '</text>' : '') +
        '<text class="map-k" x="' + tx + '" y="' + (p[1] - 20) + '" text-anchor="' + anc + '">STOP ' + s.n + '</text>' +
        '<text class="map-t" x="' + tx + '" y="' + (p[1] + 2) + '" text-anchor="' + anc + '">' + esc(s.title) + '</text>' +
        '<text class="map-s" x="' + tx + '" y="' + (p[1] + 20) + '" text-anchor="' + anc + '">' + esc(s.nick.length > (nar ? 26 : 34) ? s.sub : s.nick) + '</text></g>'; });
    return o + '</svg>';
  }

  R.stop = function (n) {
    setNav('home'); n = +n; var st = STOPS[n - 1]; if (!st) return R.home(); if (!unlocked(n)) { toast('🔒 Finish stop ' + (n - 1) + ' first'); return R.home(); }
    var ch = chapter(n), sd = storyDone(n), g = GAMES[st.game];
    var o = back('#/', 'Map') + '<div class="card"><div class="eyebrow">Stop ' + n + ' of 10 · ' + esc(st.sub) + '</div><h1>' + st.e + ' ' + esc(st.title) + '</h1><p class="mute">' + esc(st.nick) + '</p><ol class="trail">';
    o += '<li class="' + (sd ? 'done' : '') + '"><span class="ic">📖</span><span class="grow"><b>Read</b> · Chapter ' + n + '<br><small>' + pagesRead(n) + ' of ' + ch.pages.length + ' pages</small></span><a class="btn sm" href="#/story/' + n + '/0">' + (sd ? 'Read again' : 'Read') + '</a></li>';
    st.lessons.forEach(function (id) { var L = LESSONS[id], rd = S.read[id], s = lstars(id);
      o += '<li class="' + (rd ? 'done' : '') + '"><span class="ic">💡</span><span class="grow"><b>Learn</b> · ' + esc(L.title) + '<br><small>' + esc(L.nick) + ' · ' + L.cefr + '</small></span><a class="btn sm" href="#/lesson/' + id + '">' + (rd ? 'Review' : 'Learn') + '</a></li>';
      o += '<li class="' + (s ? 'done' : '') + '"><span class="ic">🎯</span><span class="grow"><b>Practise</b> · ' + L.items.length + ' questions<br>' + starsHtml(s) + '</span><a class="btn sm" href="#/quiz/' + id + '">' + (s ? 'Again' : 'Start') + '</a></li>'; });
    o += '<li class="' + (gstars(st.game) ? 'done' : '') + '"><span class="ic">' + g.e + '</span><span class="grow"><b>Play</b> · ' + esc(g.title) + '<br>' + starsHtml(gstars(st.game)) + '</span><a class="btn sm gold" href="#/game/' + st.game + '">Play</a></li>';
    o += '</ol><div class="row"><span style="font-size:2.2rem;' + (stopDone(st) ? '' : 'filter:grayscale(1);opacity:.4') + '">' + st.sticker[0] + '</span><span class="grow"><b>Sticker: ' + esc(st.sticker[1]) + '</b><br><small>' + (stopDone(st) ? 'Won! It is on your map.' : 'Read, practise and play to win it.') + '</small></span>' +
      (n < 10 ? '<a class="btn sec sm" href="#/stop/' + (n + 1) + '">Next stop →</a>' : '') + '</div></div>';
    app.innerHTML = o;
  };

  /* ── storybook ── */
  function chTabs(n) { return '<div class="tabs">' + STORY.chapters.map(function (c) { return '<a class="' + (c.n === n ? 'on' : '') + (unlocked(c.n) ? '' : ' lock') + '" href="#/story/' + c.n + '/0">' + c.n + ' · ' + esc(c.title) + '</a>'; }).join('') + '</div>'; }
  R.story = function (n, p) {
    setNav('story');
    if (!n) { var o = '<div class="card"><div class="eyebrow">The storybook</div><h1>' + esc(STORY.title) + '</h1><p>' + esc(STORY.blurb) + '</p><p class="mute">Tap any <span class="tapline">highlighted sentence</span> to see which conditional it is, and its truth line.</p></div><div class="grid">';
      STORY.chapters.forEach(function (c) { var un = unlocked(c.n); o += '<a class="tool" href="' + (un ? '#/story/' + c.n + '/0' : '#/story') + '" style="' + (un ? '' : 'opacity:.5') + '"><span class="e">' + (un ? STOPS[c.n - 1].e : '🔒') + '</span><h3>Chapter ' + c.n + ' · ' + esc(c.title) + '</h3><small>' + esc(STOPS[c.n - 1].nick) + '</small><small>' + pagesRead(c.n) + ' / ' + c.pages.length + ' pages read</small></a>'; });
      app.innerHTML = o + '</div>'; return; }
    n = +n; p = +p || 0; var ch = chapter(n); if (!ch || !unlocked(n)) { if (ch) toast('🔒 This chapter opens after stop ' + (n - 1)); return R.story(); }
    p = Math.max(0, Math.min(p, ch.pages.length - 1)); var pg = ch.pages[p];
    var scene = pg.img ? '<div class="scene"><img src="' + pg.img + '" alt=""></div>' : '<div class="scene sky-' + pg.scene.sky + '"><div class="ground"></div>' + pg.scene.props.map(function (q) { return '<span class="prop" style="left:' + q[1] + '%;top:' + q[2] + '%;font-size:clamp(' + q[3] * .6 + 'px,' + q[3] / 5 + 'vw,' + q[3] * 1.5 + 'px)">' + q[0] + '</span>'; }).join('') + '</div>';
    var ti = 0, text = pg.text.split(/\n\n+/).map(function (par) { return '<p>' + par.replace(/\[\[([^|\]]+)\|([^|\]]+)\|([^\]]+)\]\]/g, function (_, s, k, t) { var id = n + '-' + p + '-' + (ti++); return '<span class="tapline' + (S.taps[id] ? ' seen' : '') + '" tabindex="0" role="button" data-id="' + id + '" data-k="' + esc(k) + '" data-t="' + esc(t) + '">' + s + '</span>'; }) + '</p>'; }).join('');
    var last = p === ch.pages.length - 1, st = STOPS[n - 1];
    var o2 = chTabs(n) + '<div class="card"><div class="row"><div class="grow"><div class="eyebrow">Chapter ' + n + ' · ' + esc(ch.place) + '</div><h1>' + esc(ch.title) + '</h1></div>' + listenBtn() + '</div>' + scene + '<div class="storytext">' + text + '</div><div id="pop"></div>' +
      '<div class="pager"><a class="btn sec sm" href="' + (p > 0 ? '#/story/' + n + '/' + (p - 1) : n > 1 ? '#/story/' + (n - 1) + '/' + (chapter(n - 1).pages.length - 1) : '#/story') + '">← Back</a><small>Page ' + (p + 1) + ' of ' + ch.pages.length + '</small>' +
      (last ? '<a class="btn" href="#/lesson/' + st.lessons[0] + '">Learn it 💡</a>' : '<a class="btn" href="#/story/' + n + '/' + (p + 1) + '">Next page →</a>') + '</div></div>';
    app.innerHTML = o2;
    if (!S.pages[n + '-' + p]) { S.pages[n + '-' + p] = 1; addXP(5); touchStreak(); checkBadges(); }
    $$('.tapline').forEach(function (el) { var f = function () { $('#pop').innerHTML = '<div class="pop"><b>' + el.getAttribute('data-k') + '</b><br>' + esc(el.getAttribute('data-t')) + '</div>'; var id = el.getAttribute('data-id'); if (!S.taps[id]) { S.taps[id] = 1; el.classList.add('seen'); addXP(2); } sfx('tap'); }; el.onclick = f; el.onkeydown = function (e) { if (e.key === 'Enter') f(); }; });
    $('[data-listen]').onclick = function () { listenClick(window.SPEECH.page(pg)); };
  };

  /* ── lesson ── */
  R.lesson = function (id) {
    setNav('home'); var L = LESSONS[id]; if (!L) return R.home(); if (!unlocked(L.stop)) { toast('🔒 Finish stop ' + (L.stop - 1) + ' first'); return R.home(); }
    var o = back('#/stop/' + L.stop, 'Stop ' + L.stop) + '<div class="card" id="lessonbody"><div class="row"><div class="grow"><div class="eyebrow">' + esc(L.nick) + ' · ' + L.cefr + ' · ' + esc(L.book) + '</div><h1>' + esc(L.title) + '</h1></div>' + listenBtn() + '</div>' +
      '<p class="idea">' + esc(L.idea) + '</p><div class="pattern">' + L.pattern.map(function (b) { return '<span class="' + (b[1] || 'n') + '">' + esc(b[0]) + '</span>'; }).join('') + '</div>';
    (VIZ[id] || []).forEach(function (v) { o += road(v[0], v[1]); });
    if (TMK[id]) o += '<p><a class="btn sec sm" href="#/tmap/' + TMK[id] + '">🗺️ See this on the Time-Shift Board</a></p>';
    o += '<div class="say">' + L.explain.map(function (p) { return p.indexOf('<table') === 0 ? '<div class="scroll">' + fmt(p) + '</div>' : '<p>' + fmt(p) + '</p>'; }).join('') + '</div>';
    o += '<h2 style="margin-top:14px">When do we use it?</h2><div class="uses">' + L.uses.map(function (u) { return '<div class="use"><b>' + esc(u[0]) + '</b>' + esc(u[1]) + '</div>'; }).join('') + '</div>';
    o += '<h2 style="margin-top:14px">What is really true?</h2><div class="truthbox">' + fmt(L.truth) + '</div>';
    if (L.thai) o += '<p class="pop">🇹🇭 ' + L.thai + '</p>';
    o += '<h2 style="margin-top:14px">Watch out</h2><div class="watch">' + L.watch.map(function (w) { return '<div><span class="x">' + esc(w[0]) + '</span><br><span class="ok">✓ ' + esc(w[1]) + '</span><br><small>' + esc(w[2]) + '</small></div>'; }).join('') + '</div>';
    if (L.deeper) o += '<details style="margin-top:14px"><summary>Go deeper (C1)</summary>' + L.deeper.map(function (d) { return '<p>' + fmt(d) + '</p>'; }).join('') + '</details>';
    o += '<div class="pager"><span></span><a class="btn" href="#/quiz/' + id + '">Practise 🎯</a></div></div>';
    app.innerHTML = o;
    if (!S.read[id]) { S.read[id] = 1; addXP(10); touchStreak(); }
    $('[data-listen]').onclick = function () { listenClick(window.SPEECH.lesson(L)); };
  };
  /* ── typed-answer checker ── */
  function norm(s) { return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function expand(s) {
    s = ' ' + norm(s) + ' ';
    s = s.replace(/ won't /g, ' will not ').replace(/ can't /g, ' cannot ').replace(/ can not /g, ' cannot ').replace(/n't /g, ' not ').replace(/'ve /g, ' have ').replace(/'ll /g, ' will ').replace(/'re /g, ' are ').replace(/'m /g, ' am ').replace(/ it's /g, ' it is ');
    var out = [s]; while (out[0].indexOf("'d ") >= 0) { var nx = []; out.forEach(function (v) { nx.push(v.replace("'d ", ' would ')); nx.push(v.replace("'d ", ' had ')); }); out = nx; }
    return out.map(function (v) { return v.replace(/\s+/g, ' ').trim(); });
  }
  function typedOK(ans, acc) { var u = expand(ans); return acc.some(function (a) { var e = expand(a); return u.some(function (x) { return e.indexOf(x) >= 0; }); }); }
  window.MM_typedOK = typedOK;

  /* ── quiz runner (practice: hint + second try; test: review at the end) ── */
  function stemHtml(it) {
    if (it.t === 'kwt') return '<div class="q">' + esc(it.q) + '</div><p>Use the word <span class="kw">' + it.kw + '</span> (2–5 words in the gap).</p><div class="q">' + esc(it.pre) + ' <span class="gapx"></span> ' + esc(it.post) + '</div>';
    return '<div class="q">' + esc(it.q).replace(/___/g, '<span class="gapx"></span>') + '</div>';
  }
  function runQuiz(cfg) {
    var items = cfg.items, i = 0, score = 0, res = [], mf = { m: [0, 0], f: [0, 0] }, tries, order, test = cfg.mode === 'test';
    function show() {
      var it = items[i]; tries = 0; stopSpeak();
      var o = '<div class="card"><div class="qhead"><a class="btn sec sm" href="' + cfg.back + '">✕</a><div class="bar grow"><i style="width:' + (i / items.length * 100) + '%"></i></div><small>' + (i + 1) + ' / ' + items.length + '</small></div>' + (test ? '' : streakBar(false)) +
        (it.part ? '<div class="eyebrow">' + esc(it.part) + '</div>' : '<div class="eyebrow">' + (it.k === 'm' ? 'Meaning' : 'Form') + '</div>') + stemHtml(it);
      if (it.t === 'mc') { order = shuffle(it.o.map(function (_, k) { return k; })); o += '<div class="opts">' + order.map(function (k, n) { return '<button class="opt" data-k="' + k + '"><b>' + (n + 1) + '</b><span>' + esc(it.o[k]) + '</span></button>'; }).join('') + '</div>'; }
      else o += '<form class="typed" id="tf"><input id="ti" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type your answer" aria-label="Your answer"><button class="btn" type="submit">Check</button></form>';
      o += '<div id="fb"></div><div class="pager"><span></span><button class="btn" id="next" hidden>' + (i === items.length - 1 ? 'Finish' : 'Next →') + '</button></div></div>';
      app.innerHTML = o; window.scrollTo(0, 0);
      if (it.t === 'mc') $$('.opt').forEach(function (b) { b.onclick = function () { answer(+b.getAttribute('data-k') === 0, b, it.o[+b.getAttribute('data-k')]); }; });
      else { $('#ti').focus(); $('#tf').onsubmit = function (e) { e.preventDefault(); var v = $('#ti').value; if (!v.trim()) return; answer(typedOK(v, it.acc), null, v); }; }
      $('#next').onclick = function () { i++; if (i < items.length) show(); else finish(); };
    }
    function streakBar(blink) { var n = S.combo, pct = Math.min(100, n / 8 * 100); return '<div class="streak' + (n >= 3 ? ' hot' : '') + '" id="stk"><span>🔥 Streak</span><div class="bar grow"><i style="width:' + pct + '%"></i></div><b class="' + (blink ? (n ? 'blink up' : 'blink down') : '') + '">' + n + '</b></div>'; }
    function streakUpd(before) { var e = $('#stk'); if (e && S.combo !== before) e.outerHTML = streakBar(true); }
    function lock() { $$('.opt').forEach(function (b) { b.disabled = true; }); var ti = $('#ti'); if (ti) { ti.disabled = true; $('#tf button').disabled = true; } $('#next').hidden = false; $('#next').focus(); }
    function answer(ok, btn, given) {
      var it = items[i], fb = $('#fb'), key = it.t === 'mc' ? it.o[0] : it.acc[0];
      if (test) { res.push({ it: it, ok: ok, given: given }); mf[it.k][1]++; if (ok) { score++; mf[it.k][0]++; } if (btn) btn.classList.add('sel'); lock(); fb.innerHTML = '<div class="fb hint">Answer saved. You will see the results at the end.</div>'; return; }
      tries++; var cb = S.combo;
      if (ok) { var pts = tries === 1 ? 1 : .5; score += pts; mf[it.k][1]++; if (tries === 1) mf[it.k][0]++; S.combo = tries === 1 ? S.combo + 1 : 0; S.bestCombo = Math.max(S.bestCombo || 0, S.combo);
        if (btn) btn.classList.add('good'); fb.innerHTML = '<div class="fb good">✓ ' + (tries === 1 ? 'Right! ' : 'Got it. ') + esc(it.w) + '</div>'; sfx('good'); xpOnce(it._id || it.q, tries === 1 ? (S.combo >= 3 ? 12 : 10) : 4, 2);
        if (cfg.onItem) cfg.onItem(it, tries === 1); lock(); }
      else if (tries === 1) { S.combo = 0; if (btn) { btn.classList.add('bad'); btn.disabled = true; } fb.innerHTML = '<div class="fb hint">💡 Not yet. ' + esc(it.h || 'Look again at the time and the road.') + ' Try once more.</div>'; sfx('bad'); var ti = $('#ti'); if (ti) ti.select(); }
      else { mf[it.k][1]++; if (btn) btn.classList.add('bad'); $$('.opt').forEach(function (b) { if (+b.getAttribute('data-k') === 0) b.classList.add('good'); }); fb.innerHTML = '<div class="fb bad">The answer is <b>' + esc(key) + '</b>. ' + esc(it.w) + '</div>'; sfx('bad'); if (cfg.onItem) cfg.onItem(it, false); lock(); }
      streakUpd(cb); save();
    }
    function finish() { cfg.onDone({ score: score, total: items.length, mf: mf, res: res }); }
    show();
  }
  function addMF(mf) { ['m', 'f'].forEach(function (k) { S.mf[k][0] += mf[k][0]; S.mf[k][1] += mf[k][1]; }); }
  function resultCard(title, score, total, stars, extra, links) {
    return '<div class="card center"><div style="font-size:3rem">' + (stars >= 2 ? '🎉' : stars ? '👍' : '🧭') + '</div><h1>' + esc(title) + '</h1><p class="big"><b>' + (Math.round(score * 10) / 10) + ' / ' + total + '</b></p><p style="font-size:2rem">' + starsHtml(stars) + '</p>' + (extra || '') + '<div class="row" style="justify-content:center">' + links + '</div></div>';
  }

  R.quiz = function (id) {
    setNav('home'); var L = LESSONS[id]; if (!L) return R.home(); if (!unlocked(L.stop)) return R.home();
    var items = L.items.map(function (it, n) { it._id = id + ':' + n; return it; }); touchStreak();
    runQuiz({ items: items, back: '#/stop/' + L.stop,
      onItem: function (it, first) { var ix = S.faults.indexOf(it._id); if (!first && ix < 0) S.faults.push(it._id); },
      onDone: function (r) { var st = starsFor(r.score / r.total), prev = S.lessons[id] || { stars: 0, best: 0 }; addMF(r.mf);
        if (st > prev.stars) addXP((st - prev.stars) * 15); S.lessons[id] = { stars: Math.max(prev.stars, st), best: Math.max(prev.best, r.score), last: today() }; save(); checkBadges(); if (st >= 2) { confetti(); sfx('star'); }
        var stp = STOPS[L.stop - 1], nextL = stp.lessons[stp.lessons.indexOf(id) + 1];
        app.innerHTML = resultCard(L.nick, r.score, r.total, st, '<p>Meaning: ' + r.mf.m[0] + ' / ' + r.mf.m[1] + ' first try · Form: ' + r.mf.f[0] + ' / ' + r.mf.f[1] + ' first try</p>' + (st ? '' : '<p class="mute">Half marks earns the first star. Read the lesson again, then try once more.</p>'),
          '<a class="btn sec" href="#/quiz/' + id + '">Try again</a><a class="btn sec" href="#/lesson/' + id + '">Lesson</a>' + (st ? (nextL ? '<a class="btn" href="#/lesson/' + nextL + '">Next lesson →</a>' : '<a class="btn gold" href="#/game/' + stp.game + '">Play ' + esc(GAMES[stp.game].title) + ' ' + GAMES[stp.game].e + '</a>') : '') + (L.stop < 10 ? '<a class="btn" id="nextch" href="#/story/' + (L.stop + 1) + '/0">Next Chapter 📖</a>' : '')); } });
  };

  R.detours = function () {
    setNav('me'); var items = []; S.faults.slice(0, 10).forEach(function (f) { var p = f.split(':'), L = LESSONS[p[0]]; if (L && L.items[+p[1]]) { var it = L.items[+p[1]]; it._id = f; items.push(it); } });
    if (!items.length) { app.innerHTML = back('#/me', 'Me') + '<div class="card center"><div style="font-size:3rem">🧹</div><h1>No detours</h1><p>Questions you miss in practice wait here until you get them right first time.</p></div>'; return; }
    runQuiz({ items: items, back: '#/me', onItem: function (it, first) { if (first) { var ix = S.faults.indexOf(it._id); if (ix >= 0) S.faults.splice(ix, 1); S.cleared = (S.cleared || 0) + 1; } },
      onDone: function (r) { addMF(r.mf); save(); checkBadges(); app.innerHTML = resultCard('Detours', r.score, r.total, starsFor(r.score / r.total), '<p>' + S.faults.length + ' still on your list.</p>', '<a class="btn" href="#/me">Done</a>'); } });
  };

  /* ── workshop (visual tools) ── */
  R.lab = function () {
    setNav('lab');
    var o = '<div class="card"><div class="eyebrow">Tuk’s Workshop</div><h1>See how conditionals work</h1><p>Every tool here turns one idea into something you can see and move: roads, dials, stairs, bricks, pins and tickets.</p><div class="legend"><span class="r">real</span><span class="a">imagined now · one step back</span><span class="p">imagined past · two steps back</span><span class="c">connector</span></div></div><div class="grid">';
    o += '<a class="tool" href="#/tmap"><span class="e">🗺️</span><h3>Time-Shift Board</h3><small>Change the number, real or imagined, the times and the time words. Watch what moves.</small></a>';
    o += '<a class="tool" href="#/dials"><span class="e">🎛️</span><h3>Two Dials Machine</h3><small>Turn When? and Real? and watch one sentence change.</small></a>';
    o += '<a class="tool" href="#/tree"><span class="e">🌳</span><h3>Path Finder</h3><small>One decision tree for every conditional.</small><small>' + (S.games.TREE ? starsHtml(S.games.TREE.stars) : '') + '</small></a>';
    ['G11', 'G4', 'G6', 'G7', 'G2', 'G3', 'G8', 'G1', 'G9', 'G5', 'G10'].forEach(function (id) { var g = GAMES[id], un = !g.stop || unlocked(g.stop);
      o += '<a class="tool" href="' + (un ? '#/game/' + id : '#/lab') + '" style="' + (un ? '' : 'opacity:.5') + '"><span class="e">' + (un ? g.e : '🔒') + '</span><h3>' + esc(g.title) + '</h3><small>' + esc(g.tool) + '</small><small>' + (g.stop ? 'Stop ' + g.stop + ' · ' : '') + starsHtml(gstars(id)) + '</small></a>'; });
    app.innerHTML = o + '</div>';
  };
  R.game = function (id) {
    setNav('lab'); var g = GAMES[id]; if (!g) return R.lab(); if (g.stop && !unlocked(g.stop)) { toast('🔒 Opens at stop ' + g.stop); return R.lab(); }
    var bk = g.stop ? '#/stop/' + g.stop : '#/lab'; touchStreak();
    app.innerHTML = back(bk, g.stop ? 'Stop ' + g.stop : 'Workshop') + '<div class="card"><div class="eyebrow">' + esc(g.tool) + '</div><h1>' + g.e + ' ' + esc(g.title) + '</h1><p>' + esc(g.intro) + '</p><div id="stage"></div></div>';
    window.Lab.run(g, $('#stage'), { sfx: sfx, esc: esc, fmt: fmt, shuffle: shuffle, road: road, xp: function (n) { addXP(S.games[id] ? Math.max(1, Math.round(n / 4)) : n); } }, function (r) { gameDone(id, g.title, r, bk); });
  };
  function gameDone(id, title, r, bk) {
    var st = r.correct / r.total >= 1 ? 3 : r.correct / r.total >= .8 ? 2 : r.correct / r.total >= .6 ? 1 : 0, prev = S.games[id] || { stars: 0, best: 0 };
    if (st > prev.stars) addXP((st - prev.stars) * 15); S.games[id] = { stars: Math.max(prev.stars, st), best: Math.max(prev.best, r.correct) }; save();
    var stp = GAMES[id] && GAMES[id].stop ? STOPS[GAMES[id].stop - 1] : null, won = stp && stopDone(stp); checkBadges(); if (st >= 2) { confetti(); sfx('star'); }
    app.innerHTML = resultCard(title, r.correct, r.total, st, (won ? '<p class="big">' + stp.sticker[0] + ' Sticker won: <b>' + esc(stp.sticker[1]) + '</b></p>' : stp && st ? '<p class="mute">Finish the story and the practice at this stop to win its sticker.</p>' : st ? '' : '<p class="mute">Score 60% or more to earn a star.</p>'),
      '<a class="btn sec" href="#/game/' + id + '" onclick="setTimeout(function(){dispatchEvent(new HashChangeEvent(\'hashchange\'))},0)">Play again</a><a class="btn" href="' + (won && stp.n < 10 ? '#/stop/' + (stp.n + 1) : bk) + '">' + (won && stp.n < 10 ? 'Next stop →' : 'Done') + '</a>' + (stp && stp.n < 10 ? '<a class="btn" id="nextch" href="#/story/' + (stp.n + 1) + '/0">Next Chapter 📖</a>' : ''));
  }
  window.MM_gameDone = gameDone;

  R.tmap = function (k) { setNav('lab'); S.usedMap = 1; save(); window.TenseMap.run(app, { back: back, fmt: fmt, esc: esc, sfx: sfx, xp: function (n, key) { xpOnce('tm:' + key, n, 0); } }, k); };
  var TMK = { L1: '0', L2: '1', L4: '2', L5: '2', L7: '3', L9: 'm32' };
  R.dials = function () {
    setNav('lab'); S.usedDials = 1; save(); var ev = 0, t = 'future', re = 'real';
    function draw() {
      var d = window.DIALS[ev], c = d.cells[t + '-' + (re === 'real' ? 'real' : 'imag')], lane = re === 'real' ? 'r' : 'i';
      var seg = function (name, cur, opts) { return '<div class="seg" data-seg="' + name + '">' + opts.map(function (o) { return '<button class="' + (o[0] === cur ? 'on' : '') + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
      app.innerHTML = back('#/lab', 'Workshop') + '<div class="card"><div class="eyebrow">Every conditional is two dials</div><h1>🎛️ Two Dials Machine</h1><p>One event, six sentences. Turn the dials and watch the verbs step back.</p>' +
        '<div class="dialrow"><b>When?</b>' + seg('t', t, [['past', 'Past'], ['now', 'Now / always'], ['future', 'Future']]) + '<b>Real?</b>' + seg('re', re, [['real', 'Real'], ['imag', 'Imagined']]) + '</div>' +
        '<div class="sentence">' + fmt(c[0]) + '</div><div class="row"><span class="pill">' + c[2] + '</span><span class="pill">' + (c[3] === 0 ? 'no step back' : c[3] === 1 ? 'one step back' : 'two steps back') + '</span></div>' +
        '<div class="truthbox" style="margin-top:10px">' + esc(c[1]) + '</div>' + road([{ l: 'IF', t: t === 'now' && re === 'real' ? 'always' : t, lane: lane }, { l: 'RESULT', t: t === 'now' && re === 'real' ? 'always' : t, lane: lane }]) +
        '<div class="pager"><small>Event: ' + esc(d.name) + '</small><a class="btn sec" href="#/tmap">🗺️ Time-Shift Board</a><button class="btn sec" id="nx">Another event ↻</button></div></div>';
      $$('[data-seg] button').forEach(function (b) { b.onclick = function () { var n = b.parentNode.getAttribute('data-seg'); if (n === 't') t = b.getAttribute('data-v'); else re = b.getAttribute('data-v'); sfx('tap'); draw(); }; });
      $('#nx').onclick = function () { ev = (ev + 1) % window.DIALS.length; draw(); };
    }
    draw();
  };

  R.tree = function () {
    setNav('lab'); var T = window.TREE, i = 0, correct = 0, clean;
    function qById(id) { return T.questions.filter(function (q) { return q.id === id; })[0]; }
    function show() {
      var ex = T.examples[i], path = ex.path, stepN = 0; clean = true;
      var seq = path[0] === 'real' ? ['q1', 'q2'] : ['q1', 'q3', 'q4'];
      app.innerHTML = back('#/lab', 'Workshop') + '<div class="card"><div class="eyebrow">One tree for every conditional · example ' + (i + 1) + ' of ' + T.examples.length + '</div><h1>🌳 Path Finder</h1><div class="sentence" style="font-size:1.1rem">' + esc(ex.s) + '</div><div id="tq"></div><div id="tout"></div></div>';
      function ask() {
        var q = qById(seq[stepN]), box = document.createElement('div'); box.className = 'treeq lit';
        box.innerHTML = (stepN ? '<div class="down">↓</div>' : '') + '<b>' + (stepN + 1) + '. ' + esc(q.q) + '</b><div>' + q.chips.map(function (c) { return '<button class="chipbtn" data-v="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div><small class="hp"></small>';
        $('#tq').appendChild(box);
        $$('.chipbtn', box).forEach(function (b) { b.onclick = function () {
          if (b.getAttribute('data-v') === path[stepN]) { b.classList.add('good'); $$('.chipbtn', box).forEach(function (x) { x.disabled = true; }); box.classList.remove('lit'); sfx('good'); stepN++; if (stepN < seq.length) ask(); else exit(); }
          else { b.classList.add('warn'); b.textContent += ' ?'; b.disabled = true; clean = false; $('.hp', box).textContent = '💡 ' + q.help; sfx('bad'); } }; });
      }
      function exit() {
        var e = T.exits[path.join('-')]; if (clean) { correct++; addXP(S.games.TREE ? 2 : 10); }
        $('#tout').innerHTML = '<div class="down">↓</div><div class="treeq" style="border-color:var(--real)"><div class="eyebrow">Exit</div><h2>' + e.name + '</h2><div class="pattern">' + e.pat.map(function (b) { return '<span class="' + (b[1] || 'n') + '">' + esc(b[0]) + '</span>'; }).join('') + '</div><div class="sentence">' + esc(ex.out) + '</div><small>' + esc(T.last) + '</small></div><div class="pager"><span></span><button class="btn" id="nx">' + (i === T.examples.length - 1 ? 'Finish' : 'Next example →') + '</button></div>';
        $('#nx').onclick = function () { i++; if (i < T.examples.length) show(); else gameDone('TREE', 'Path Finder', { correct: correct, total: T.examples.length }, '#/lab'); }; $('#nx').focus();
      }
      ask();
    }
    show();
  };

  /* ── guide ── */
  R.guide = function () {
    setNav('guide'); var T = window.TREE.exits;
    var row = function (k, when, truth) { var e = T[k]; return '<tr><td><b>' + e.name + '</b><br><small>' + when + '</small></td><td><div class="pattern" style="margin:0">' + e.pat.map(function (b) { return '<span class="' + (b[1] || 'n') + '" style="padding:2px 8px;font-size:.86rem">' + esc(b[0]) + '</span>'; }).join('') + '</div>' + esc(e.ex) + '</td><td>' + truth + '</td></tr>'; };
    var o = '<div class="card"><div class="eyebrow">The whole map on one page</div><h1>🧭 Guide</h1><p class="idea">Ask two questions about each half: <b>When?</b> and <b>Real or imagined?</b> Then remember one rule: a past form that is not about past time means <b>one step away from reality</b>.</p><div class="legend"><span class="r">real</span><span class="a">imagined now · one step back</span><span class="p">imagined past · two steps back</span><span class="c">connector</span></div></div>';
    o += '<div class="card"><h2>The six types</h2><div class="scroll"><table class="g"><tr><th>Name</th><th>Pattern and example</th><th>Truth line</th></tr>' +
      row('real-always', 'Real · every time', 'none') + row('real-future', 'Real · one future time', 'none') + row('imag-cnow-rnow', 'Imagined · now or future', 'I don’t have a food truck (now).') + row('imag-cpast-rpast', 'Imagined · past', 'We didn’t check (then).') + row('imag-cpast-rnow', 'Past condition → result now', 'We didn’t bring it (then). We are wet (now).') + row('imag-cnow-rpast', 'Condition now/always → past result', 'I am stubborn (always). I didn’t listen (then).') + '</table></div></div>';
    o += '<div class="card"><h2>The staircase</h2><div class="scroll">' + fmt(LESSONS.L5.explain[3]) + '</div><p><b>The ’d rule:</b> ’d + V3 = had · ’d + base verb = would · ’d have + V3 = would have.</p><p><b>The past ticket:</b> in a result, <i>have</i> + V3 carries you to the past. No ticket = about now.</p></div>';
    o += '<div class="card"><h2>Words that tell you “this is a conditional”</h2><p><b>if</b> is only one of them. <b>I wish</b> and <b>If only</b> are conditional starters too: they open an imagined road with no result half, and the verb steps back in the same way.</p><div class="scroll"><table class="g"><tr><th>Word</th><th>It means</th><th>Example</th></tr>' + [
      ['if', 'maybe (real) or imagine (step back)', 'If it rains, we’ll move inside.'], ['I wish · If only', 'imagined: the opposite is true', 'I wish we had a tent. · If only we had checked!'], ['when', 'I expect it to happen', 'When Mum gets home, I’ll ask her.'], ['unless', 'except if', 'We’ll sell outside unless it rains.'], ['as long as · provided / providing (that)', 'only if (a bargain)', 'You can go as long as you’re home by nine.'], ['in case', 'because maybe (act first)', 'Take extra ice in case it gets hot.'], ['even if', 'the result stays the same', 'Even if it rains, we’ll stay open.'], ['even though', 'it is a fact', 'Even though it rained, we stayed open.'], ['suppose · supposing · what if · imagine', 'picture this', 'Supposing we sold it warm?'], ['or (else) · otherwise', 'if not', 'Hurry up, or we’ll miss the crowd.'], ['only if', 'the one necessary condition', 'You can join only if your parents sign.'], ['whether or not', 'both ways, same result', 'We’re opening whether or not it’s sunny.'], ['Had / Were / Should + subject', 'formal if', 'Should you need help, please ask.'], ['but for · without + noun', 'if … not (imagined)', 'But for the storm, we’d have sold out.'], ['if so · if not', 'if the answer is yes / no', 'Are you free? If so, come and help.']
    ].map(function (r) { return '<tr><td><span class="c">' + r[0] + '</span></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div></div>';
    o += '<div class="card"><h2>The distance family</h2><p>The same step back, outside if-sentences:</p><div class="uses"><div class="use"><b>wish / if only</b>I wish I {a|had} a tent. · I wish I {p|had brought} one. · I wish it {a|would stop} raining.</div><div class="use"><b>it’s time</b>It’s time we {a|went} home.</div><div class="use"><b>would rather</b>I’d rather you {a|didn’t} tell Mum.</div><div class="use"><b>as if</b>She talks as if she {a|owned} the school.</div><div class="use"><b>polite requests</b>{a|Could} you help me? · I {a|was} wondering if…</div></div></div>'.replace(/\{([rapc])\|([^}]*)\}/g, '<span class="$1">$2</span>');
    o += '<div class="card"><h2>Seven mistakes to stop making</h2><div class="watch">' + [['If it will rain tomorrow, we’ll cancel.', 'If it rains tomorrow, we’ll cancel.'], ['If I am rich, I will travel. (a dream)', 'If I were rich, I would travel.'], ['If I knew yesterday, I would go.', 'If I had known yesterday, I would have gone.'], ['If I would have known, …', 'If I had known, …'], ['Unless you don’t hurry, …', 'Unless you hurry, …'], ['In case it rains, I’ll stay home.', 'If it rains, I’ll stay home.'], ['I wish I have / I wish he will…', 'I wish I had / I wish he would…']].map(function (w) { return '<div><span class="x">' + w[0] + '</span><br><span class="ok">✓ ' + w[1] + '</span></div>'; }).join('') + '</div></div>';
    o += '<div class="card"><h2>All lessons</h2><div class="grid">' + Object.keys(LESSONS).map(function (id) { var L = LESSONS[id], un = unlocked(L.stop); return '<a class="tool" href="' + (un ? '#/lesson/' + id : '#/guide') + '" style="' + (un ? '' : 'opacity:.5') + '"><h3>' + (un ? '' : '🔒 ') + esc(L.title) + '</h3><small>' + esc(L.nick) + '</small><small>' + L.cefr + ' · ' + starsHtml(lstars(id)) + '</small></a>'; }).join('') + '</div></div>';
    app.innerHTML = o;
  };

  /* ── tests ── */
  R.tests = function () {
    setNav('tests'); var o = '<div class="card"><div class="eyebrow">Check-ups</div><h1>🎯 Tests</h1><p>No hints here. You see every answer and its reason at the end.</p></div><div class="grid">';
    Object.keys(TESTS).forEach(function (id) { var t = TESTS[id], r = S.tests[id]; o += '<a class="tool" href="#/test/' + id + '"><span class="e">' + t.e + '</span><h3>' + esc(t.title) + '</h3><small>' + esc(t.sub) + '</small><small>' + (r ? 'Best: ' + r.best + ' / 20 · last: ' + r.last + ' / 20' : 'Not taken yet') + '</small></a>'; });
    o += '<a class="tool" href="#/write"><span class="e">✍️</span><h3>Writing Studio</h3><small>Three short writing tasks with a mistake radar and model answers.</small><small>' + Object.keys(S.write).length + ' of 3 done</small></a>';
    o += '<a class="tool" href="#/detours"><span class="e">🧹</span><h3>Detours</h3><small>Questions you missed in practice.</small><small>' + S.faults.length + ' waiting</small></a>';
    app.innerHTML = o + '</div>';
  };
  R.test = function (id) {
    setNav('tests'); var t = TESTS[id]; if (!t) return R.tests(); var items = []; t.parts.forEach(function (p) { p.items.forEach(function (it) { it.part = p.title; items.push(it); }); }); touchStreak();
    runQuiz({ items: items, mode: 'test', back: '#/tests', onDone: function (r) {
      var prev = S.tests[id] || { best: 0 }; S.tests[id] = { best: Math.max(prev.best, r.score), last: r.score, date: today() }; if (r.score > prev.best) addXP((r.score - prev.best) * 5); addMF(r.mf); save(); checkBadges(); if (r.score >= 16) { confetti(); sfx('star'); }
      app.innerHTML = resultCard(t.title, r.score, r.total, r.score >= 18 ? 3 : r.score >= 16 ? 2 : r.score >= 10 ? 1 : 0, '', '<a class="btn sec" href="#/tests">Tests</a><a class="btn" href="#/">Map</a>') +
        '<div class="card"><h2>Review</h2><ol class="review">' + r.res.map(function (x) { var key = x.it.t === 'mc' ? x.it.o[0] : x.it.acc[0]; return '<li><b>' + esc(x.it.t === 'kwt' ? x.it.q + ' (' + x.it.kw + ') → ' + x.it.pre + ' ___ ' + x.it.post : x.it.q) + '</b><br>' + (x.ok ? '<span class="r">✓ ' + esc(x.given) + '</span>' : '<span class="p">✗ ' + esc(x.given) + '</span> → <span class="r">' + esc(key) + '</span>') + '<br><small>' + esc(x.it.w) + '</small></li>'; }).join('') + '</ol></div>'; } });
  };

  /* ── writing studio with a cautious mistake radar ── */
  function radar(text) {
    var out = [], sents = text.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/);
    sents.forEach(function (s) {
      var m, low = ' ' + s.toLowerCase().replace(/[’‘]/g, "'") + ' ';
      var ifc = (low.match(/\b(?:if|unless|when|as soon as|in case|provided that|providing that|as long as)\b([^,.;!?]*)/) || [])[1] || '';
      if (/\b(if|unless|in case|as soon as)\b/.test(low) && /\b(will|won't|'ll)\b/.test(ifc) && !/\b(grateful|you'll (just )?(wait|follow|sign))\b/.test(low)) out.push(['Check: <b>will</b> right after if / unless / in case. Use the present form there.', s]);
      if (/\bif\b/.test(low) && /\bwould (have|not have)\b|\bwouldn't have\b/.test(ifc)) out.push(['Check: <b>would have</b> in the if-half. Use <b>had + V3</b>.', s]);
      if (/\bunless\b[^,.;]*\b(don't|doesn't|didn't|not)\b/.test(low)) out.push(['Check: <b>unless … not</b>. unless already means “if not”.', s]);
      if (/\bwish(es)?\b[^,.;]*\b(will|can|have|has|am|is|are|don't|doesn't)\b/.test(low) && !/\bwish(es)? to\b/.test(low) && !/\bhad\b|\bwould\b|\bcould\b/.test(low.split('wish')[1] || '')) out.push(['Check: the verb after <b>wish</b> needs a step back (had, were, could, would).', s]);
      if ((m = low.match(/\bwould have (went|ate|saw|did|came|took|wrote|gave|ran|began|drank|spoke)\b/))) out.push(['Check: <b>would have ' + m[1] + '</b>. After have, use V3.', s]);
      if (/^\s*(if|unless|as long as|provided)\b/.test(low) && !/^\s*if (only|so|not)\b/.test(low) && s.indexOf(',') < 0 && s.split(' ').length > 6) out.push(['Check: the condition comes first, so a <b>comma</b> is needed after it.', s]);
      if (/\bif i (was|were) you\b[^.]*\bwill\b/.test(low)) out.push(['Check: <b>If I were you</b> pairs with <b>would</b>, not will.', s]);
    });
    return out;
  }
  R.write = function (id) {
    setNav('tests'); var W = window.WRITING;
    if (!id) { app.innerHTML = back('#/tests', 'Tests') + '<div class="card"><div class="eyebrow">From knowing to using</div><h1>✍️ Writing Studio</h1><p>Write a few sentences, run the mistake radar, then compare with a model answer. Your text stays on this device.</p></div><div class="grid">' + W.map(function (w) { return '<a class="tool" href="#/write/' + w.id + '"><span class="e">' + (S.write[w.id] ? '✅' : '📝') + '</span><h3>' + esc(w.title) + '</h3><small>' + w.level + '</small></a>'; }).join('') + '</div>'; return; }
    var w = W.filter(function (x) { return x.id === id; })[0]; if (!w) return R.write();
    app.innerHTML = back('#/write', 'Writing Studio') + '<div class="card"><div class="eyebrow">' + w.level + '</div><h1>' + esc(w.title) + '</h1><p class="idea">' + esc(w.prompt) + '</p><p><b>Include:</b></p><ul>' + w.must.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul><textarea id="wt" rows="8" style="width:100%" placeholder="Write here…">' + esc((S.write[id] || {}).text || '') + '</textarea><div class="row" style="margin-top:8px"><button class="btn" id="wr">Run the mistake radar 📡</button><button class="btn sec" id="wm">Show a model answer</button><button class="btn sec" id="wc">Copy for LINE</button></div><div id="wo"></div></div>';
    $('#wr').onclick = function () { var t = $('#wt').value.trim(); if (t.split(/\s+/).length < 12) { toast('Write a little more first'); return; } var r = radar(t), n = (t.match(/\b(if|unless|provided|providing|in case|as long as|wish|if only|should you|had i|were)\b/gi) || []).length;
      var first = !S.write[id]; S.write[id] = { text: t, date: today() }; if (first) addXP(30); save(); checkBadges();
      $('#wo').innerHTML = '<div class="fb ' + (r.length ? 'hint' : 'good') + '"><b>' + (r.length ? r.length + ' thing' + (r.length > 1 ? 's' : '') + ' to check' : 'The radar found nothing to check') + '</b> · ' + n + ' condition word' + (n === 1 ? '' : 's') + ' found.<br><small>The radar only knows a few common patterns. It can miss mistakes, and sometimes it flags a correct sentence. Show your teacher too.</small></div>' + r.map(function (x) { return '<div class="fb hint">' + x[0] + '<br><small>“' + esc(x[1]) + '”</small></div>'; }).join(''); };
    $('#wm').onclick = function () { $('#wo').innerHTML = '<div class="fb good"><b>Model answer</b><br>' + esc(w.model) + '</div>'; };
    $('#wc').onclick = function () { copy('Map of Maybe · Writing Studio · ' + w.title + '\n\n' + $('#wt').value); };
  };
  function copy(t) { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast('Copied. Paste it into LINE.'); }, function () { prompt('Copy this:', t); }); else prompt('Copy this:', t); }

  /* ── me ── */
  function report() {
    var l = ['Map of Maybe report · ' + (S.name || 'student') + ' · ' + today(), 'Rank: ' + RANKS[rank()][1] + ' · ' + S.xp + ' XP · ' + totalStars() + ' stars · streak ' + S.streak.n, 'Stickers: ' + STOPS.filter(stopDone).length + '/10',
      'Meaning (first try): ' + S.mf.m[0] + '/' + S.mf.m[1] + ' · Form (first try): ' + S.mf.f[0] + '/' + S.mf.f[1], 'Lessons:'];
    Object.keys(LESSONS).forEach(function (id) { var x = S.lessons[id]; l.push('  ' + id + ' ' + LESSONS[id].nick + ': ' + (x ? '★'.repeat(x.stars) + ' best ' + x.best + '/' + LESSONS[id].items.length : 'not done')); });
    l.push('Tests: Unit 6 ' + (S.tests.T1 ? S.tests.T1.best + '/20' : '-') + ' · C1 Summit ' + (S.tests.T2 ? S.tests.T2.best + '/20' : '-')); l.push('Detours waiting: ' + S.faults.length + ' · Writing tasks: ' + Object.keys(S.write).length + '/3');
    return l.join('\n');
  }
  R.me = function () {
    setNav('me'); var pm = S.mf.m[1] ? Math.round(S.mf.m[0] / S.mf.m[1] * 100) : 0, pf = S.mf.f[1] ? Math.round(S.mf.f[0] / S.mf.f[1] * 100) : 0;
    var o = '<div class="card"><div class="eyebrow">My backpack</div><h1>🎒 ' + (S.name ? esc(S.name) : 'Me') + '</h1>' + (USER ? '<p class="mute">Logged in as <b>' + esc(USER.name) + '</b>. Your progress is saved to your account. <button class="btn sec sm" id="lo">Log out</button></p>' : '<div class="typed"><input id="nm" maxlength="20" placeholder="Your nickname" value="' + esc(S.name) + '"><button class="btn sec" id="nmb">Save name</button></div>') +
      '<h3>Two scores</h3><p><b>Meaning</b> (do I read the road and the time right?) ' + pm + '%</p><div class="bar"><i style="width:' + pm + '%;background:var(--real)"></i></div><p><b>Form</b> (do I build the verb right?) ' + pf + '%</p><div class="bar"><i style="width:' + pf + '%;background:var(--conn)"></i></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" id="rep">📋 Copy my report</button><a class="btn sec" href="#/detours">🧹 Detours (' + S.faults.length + ')</a></div></div>';
    o += '<div class="card"><h2>Stickers</h2><div class="badges">' + STOPS.map(function (s) { return '<div class="badge' + (stopDone(s) ? '' : ' off') + '"><span class="e">' + s.sticker[0] + '</span>' + esc(s.sticker[1]) + '</div>'; }).join('') + '</div></div>';
    o += '<div class="card"><h2>Badges</h2><div class="badges">' + BADGES.map(function (b) { return '<div class="badge' + (S.badges[b[0]] ? '' : ' off') + '" title="' + esc(b[3]) + '"><span class="e">' + b[1] + '</span>' + b[2] + '<br><small>' + b[3] + '</small></div>'; }).join('') + '</div></div>';
    o += '<div class="card"><h2>Settings</h2><p><label><input type="checkbox" id="so"' + (S.set.sound ? ' checked' : '') + '> Sound effects</label></p><p><button class="btn sec sm" id="rs">Start again from zero</button></p></div>';
    app.innerHTML = o;
    if (USER) $('#lo').onclick = logout; else $('#nmb').onclick = function () { S.name = $('#nm').value.trim(); save(); toast('Saved'); R.me(); };
    $('#rep').onclick = function () { copy(report()); };
    $('#so').onchange = function () { S.set.sound = this.checked; save(); };
    $('#rs').onclick = function () { if (this.getAttribute('data-sure')) { localStorage.removeItem(KEY); load(); if (USER) S.name = USER.name; save(); applyTheme(); chips(); location.hash = '#/'; R.home(); } else { this.setAttribute('data-sure', 1); this.textContent = 'Tap again to delete all progress'; } };
  };

  /* ───────── router ───────── */
  function route() {
    if (API && !USER) return gate();
    stopSpeak(); var h = location.hash.replace(/^#\/?/, '').split('/'), r = h[0] || 'home';
    if (R[r]) R[r](h[1], h[2]); else R.home(); window.scrollTo(0, 0); app.focus({ preventScroll: true });
  }
  function applyTheme() { if (S.set.theme) document.documentElement.setAttribute('data-theme', S.set.theme); else document.documentElement.removeAttribute('data-theme'); }
  $('#b-theme').onclick = function () { var dark = S.set.theme ? S.set.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; S.set.theme = dark ? 'light' : 'dark'; applyTheme(); save(); };
  $('#b-sound').onclick = function () { S.set.sound = !S.set.sound; save(); if (S.set.sound) sfx('good'); };
  window.addEventListener('hashchange', route);
  applyTheme(); chips();
  if (API && !USER) gate(); else { pull(); route(); }
})();
