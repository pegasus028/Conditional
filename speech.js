/* The Map of Maybe — speech.js: turns lesson and story data into the exact text that is read aloud.
   Used by app.js in the browser and by tools/tts-list.js in Node, so the audio keys always match. */
(function (G) {
  function norm(t) { return String(t).replace(/\s+/g, ' ').trim(); }
  function key(t) { t = norm(t); var h = 0x811c9dc5; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
  function plain(s) {
    return norm(String(s).replace(/\[\[([^|\]]*)\|[^\]]*\]\]/g, '$1').replace(/\{[rapc]\|([^}]*)\}/g, '$1').replace(/<s>(.*?)<\/s>/g, ' not “$1”, ').replace(/<[^>]+>/g, '')
      .replace(/\s*→\s*/g, ' becomes ').replace(/\s*≈\s*/g, ' is close to ').replace(/\s·\s/g, ', ').replace(/’d \+/g, 'apostrophe d plus').replace(/ \+ /g, ' plus ').replace(/ = /g, ' means ').replace(/V3/g, 'the third form').replace(/\((\d)\)/g, '$1,'));
  }
  function lesson(L) { return norm(L.title + '. ' + L.idea + ' ' + L.explain.filter(function (p) { return p.indexOf('<table') !== 0; }).map(plain).join(' ')); }
  function page(pg) { return norm(pg.text.split(/\n\n+/).map(plain).join(' ')); }
  G.SPEECH = { norm: norm, key: key, plain: plain, lesson: lesson, page: page };
})(typeof window !== 'undefined' ? window : global);
