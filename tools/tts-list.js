/* Prints every text the app reads aloud as JSON [{key, kind, ref, text}]. Used by tools/make-audio.py. */
const path = require('path'); global.window = global;
['data/lessons.js', 'data/story.js', 'speech.js'].forEach(f => require(path.join(__dirname, '..', f)));
const out = [], seen = {};
const add = (kind, ref, text) => { const key = SPEECH.key(text); if (seen[key] && seen[key] !== text) throw new Error('key collision ' + key); if (!seen[key]) { seen[key] = text; out.push({ key, kind, ref, text }); } };
STORY.chapters.forEach(c => c.pages.forEach((pg, i) => add('story', c.n + '-' + i, SPEECH.page(pg))));
Object.keys(LESSONS).forEach(id => add('lesson', id, SPEECH.lesson(LESSONS[id])));
console.log(JSON.stringify(out, null, 1));
