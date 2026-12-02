// Jedar CRM — Google Sheets web app
// Deploy: Deploy > New deployment > Web app
//   Execute as: Me
//   Who has access: Anyone
// Then: Project Settings > Script Properties > add CRM_SECRET = <random string>
// Health check: open the /exec URL in a browser — it must return {"ok":true,...}

const SHEET_ID = '1FJ_iZ_M_B6FvmKcaEIrGVisbRe6BOadEt94yy0gMFrQ';
const SHEET_NAME = 'Requests';
const HEADERS = ['ID', 'Timestamp', 'Type', 'Name', 'Phone', 'Details'];

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function doGet() {
  try {
    const sheet = getSheet_();
    return json_({ ok: true, service: 'jedar-crm', ready: true, rows: sheet.getLastRow() });
  } catch (err) {
    return json_({ ok: false, service: 'jedar-crm', error: String(err) });
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('CRM_SECRET');
    if (!secret || secret !== data.secret) return json_({ ok: false, error: 'unauthorized' });

    const row = data.row;
    if (!row || !/^[a-f0-9-]{36}$/.test(row.id) || !['career', 'client'].includes(row.type) || typeof row.text !== 'string' || row.text.length > 12000) {
      return json_({ ok: false, error: 'invalid' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet_();
      const count = sheet.getLastRow();
      const existing = count > 1 && sheet.getRange(2, 1, count - 1, 1).createTextFinder(row.id).matchEntireCell(true).findNext();
      if (!existing) {
        const name = row.text.match(/^(?:Name|الاسم):\s*(.+)$/im);
        const phone = row.text.match(/^(?:Phone|الهاتف):\s*(.+)$/im);
        const values = [row.id, row.at, row.type === 'career' ? 'وظيفة' : 'عميل', name ? name[1] : '', phone ? phone[1] : '', row.text];
        const range = sheet.getRange(count + 1, 1, 1, 6);
        range.setNumberFormat('@').setValues([values.map(s => /^[\s]*[=+@-]/.test(s) ? "'" + s : s)]);
        SpreadsheetApp.flush();
      }
      return json_({ id: row.id });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}
