/* The Map of Maybe backend. Google Apps Script web app: accounts and progress in a Google Sheet.
   One row per student in the sheet "Users". The password itself is never stored or sent:
   the app sends a scrambled form of it, and this script scrambles it again with a secret before saving.

   Set up once: run setup() in the editor (it makes the Sheet and logs its address), then
   Deploy → New deployment → Web app → Execute as Me → Anyone. Put the /exec address in config.js.

   To reset a forgotten password: clear that student's cell in the "passhash" column.
   The next password the student logs in with becomes the new one. */
var TZ = 'Asia/Bangkok';
var COLS = ['nick', 'name', 'passhash', 'created', 'lastSeen', 'xp', 'stars', 'stickers', 'state'];

function props_() { return PropertiesService.getScriptProperties(); }
function secret_() { var p = props_(), s = p.getProperty('SECRET'); if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('SECRET', s); } return s; }
function hex_(bytes) { return bytes.map(function (b) { return ('0' + ((b + 256) % 256).toString(16)).slice(-2); }).join(''); }
function hash_(s) { return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)); }
function now_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); }

function sheet_() {
  var p = props_(), id = p.getProperty('SHEET_ID'), ss;
  if (id) ss = SpreadsheetApp.openById(id);
  else { ss = SpreadsheetApp.create('Map of Maybe · student progress'); p.setProperty('SHEET_ID', ss.getId()); }
  var sh = ss.getSheetByName('Users');
  if (!sh) { sh = ss.getSheets()[0]; sh.setName('Users'); sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold'); sh.setFrozenRows(1); sh.setColumnWidth(9, 300); }
  return sh;
}
/* Run this once in the editor. It asks for permission, makes the Sheet and logs where it is. */
function setup() { var sh = sheet_(); secret_(); var url = sh.getParent().getUrl(); Logger.log(JSON.stringify({ ok: true, sheet: url, rows: sh.getLastRow() - 1 })); return url; }

function findRow_(sh, nick) {
  var n = sh.getLastRow(); if (n < 2) return 0;
  var v = sh.getRange(2, 1, n - 1, 1).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]) === nick) return i + 2;
  return 0;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function token_(nick, passhash) { return hash_(secret_() + '|t|' + nick + '|' + passhash); }

function doGet() { return out_({ ok: true, app: 'The Map of Maybe' }); }

function doPost(e) {
  var d; try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad' }); }
  var nick = String(d.nick || '').toLowerCase();
  if (!/^[a-z][a-z0-9]{1,15}$/.test(nick)) return out_({ ok: false, error: 'badname' });
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = sheet_(), row = findRow_(sh, nick), ph = String(d.ph || ''), stored, r;
    if (d.a === 'register') {
      if (row) return out_({ ok: false, error: 'taken' });
      if (!/^[0-9a-f]{64}$/.test(ph)) return out_({ ok: false, error: 'bad' });
      var name = String(d.name || nick).replace(/[^A-Za-z0-9]/g, '').slice(0, 16) || nick;
      stored = hash_(secret_() + '|p|' + nick + '|' + ph);
      sh.appendRow([nick, name, stored, now_(), now_(), 0, 0, 0, '']);
      return out_({ ok: true, name: name, token: token_(nick, stored), state: '' });
    }
    if (!row) return out_({ ok: false, error: d.a === 'login' ? 'nouser' : 'auth' });
    r = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
    if (d.a === 'login') {
      if (!/^[0-9a-f]{64}$/.test(ph)) return out_({ ok: false, error: 'bad' });
      stored = hash_(secret_() + '|p|' + nick + '|' + ph);
      if (!r[2]) sh.getRange(row, 3).setValue(stored); /* T.Chris cleared the cell: this password is the new one */
      else if (String(r[2]) !== stored) return out_({ ok: false, error: 'badpw' });
      sh.getRange(row, 5).setValue(now_());
      return out_({ ok: true, name: String(r[1] || nick), token: token_(nick, stored), state: String(r[8] || '') });
    }
    if (!r[2] || String(d.token || '') !== token_(nick, String(r[2]))) return out_({ ok: false, error: 'auth' });
    if (d.a === 'load') return out_({ ok: true, state: String(r[8] || '') });
    if (d.a === 'save') {
      var st = String(d.state || ''); if (st.length > 45000) return out_({ ok: false, error: 'big' });
      sh.getRange(row, 5, 1, 5).setValues([[now_(), Number(d.xp) || 0, Number(d.stars) || 0, Number(d.stickers) || 0, st]]);
      return out_({ ok: true });
    }
    return out_({ ok: false, error: 'bad' });
  } finally { lock.releaseLock(); }
}
