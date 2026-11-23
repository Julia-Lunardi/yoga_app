// Receives Mat & Meet pilot signups from the website and adds them to this Google Sheet.
// Setup steps: see README.md in this folder.

const SHEET_NAME = 'Signups';
const HEADERS = ['Received', 'Name', 'Email', 'Joining because', 'Lives in', 'Message', 'Language', 'Page'];
const ROLES = { practise: 'Wants to practise', teacher: 'Teaches yoga', venue: 'Has a space', news: 'Keep me posted' };

function doPost(e) {
  const p = (e && e.parameter) || {};
  // Hidden field only bots fill in: pretend it worked, store nothing.
  if (p.website) return json({ ok: true });

  const name = clean(p.name, 100);
  const email = clean(p.email, 200);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return json({ ok: false, error: 'invalid' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet().appendRow([
      new Date(),
      name,
      email,
      ROLES[p.role] || ROLES.practise,
      clean(p.city, 100),
      clean(p.message, 2000),
      clean(p.lang, 5),
      clean(p.page, 100),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

// A leading = + - @ would make Sheets run the text as a formula; the apostrophe keeps it plain text.
function clean(value, max) {
  let s = String(value || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
