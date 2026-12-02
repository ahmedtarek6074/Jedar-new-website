// Jedar CRM — Google Sheets web app
// Deploy: Deploy > New deployment > Web app
//   Execute as: Me
//   Who has access: Anyone
// Then: Project Settings > Script Properties
//   CRM_SECRET  = <random string>            (required, same value as Vercel)
//   CRM_SHEET_NAME = CRM                     (optional, tab name; default "CRM")
//   CRM_SHEET_ID   = <spreadsheet id>        (optional, use a SEPARATE spreadsheet)
// Health check: open the /exec URL in a browser — it must return {"ok":true,...}
//
// Setup helpers (run once from the Apps Script editor):
//   setupSameSpreadsheet()       -> dedicated tab inside the existing spreadsheet
//   setupSeparateSpreadsheet()   -> brand-new spreadsheet, used automatically
//   migrateLegacy()              -> copy old "Requests" rows into the new tab
//
// IMPORTANT: after editing this file you must publish a NEW VERSION
// (Deploy > Manage deployments > edit > Version: New version) or /exec keeps
// running the old code.

const DEFAULT_SHEET_ID = '1FJ_iZ_M_B6FvmKcaEIrGVisbRe6BOadEt94yy0gMFrQ';
const DEFAULT_TAB_NAME = 'CRM';
const LEGACY_TAB_NAME = 'Requests';
const HEADERS = ['ID', 'Timestamp', 'Type', 'Name', 'Phone', 'Details'];

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function config_() {
  const props = PropertiesService.getScriptProperties();
  return {
    spreadsheetId: (props.getProperty('CRM_SHEET_ID') || DEFAULT_SHEET_ID).trim(),
    tabName: (props.getProperty('CRM_SHEET_NAME') || DEFAULT_TAB_NAME).trim(),
    secret: props.getProperty('CRM_SECRET')
  };
}

function ensureSheet_(ss, name) {
  let sheet = ss.getSheetByName(name);
  let created = false;
  if (!sheet) {
    sheet = ss.insertSheet(name);
    created = true;
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.getRange(1, 1, 1, HEADERS.length).setBackground('#1c211e').setFontColor('#efb971');
    sheet.setColumnWidth(1, 300);
    sheet.setColumnWidth(2, 180);
    sheet.setColumnWidth(3, 90);
    sheet.setColumnWidth(4, 180);
    sheet.setColumnWidth(5, 150);
    sheet.setColumnWidth(6, 520);
  }
  return { sheet, created };
}

// Copy rows from the old "Requests" tab when the new tab is created empty.
function migrateLegacy_(ss, tabName) {
  if (tabName === LEGACY_TAB_NAME) return 0;
  const legacy = ss.getSheetByName(LEGACY_TAB_NAME);
  const target = ss.getSheetByName(tabName);
  if (!legacy || !target || target.getLastRow() > 1) return 0;
  const values = legacy.getDataRange().getValues();
  if (values.length < 2) return 0;
  const rows = values.slice(1).map(r => r.slice(0, HEADERS.length));
  target.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);
  return rows.length;
}

function getSheet_() {
  const { spreadsheetId, tabName } = config_();
  const ss = SpreadsheetApp.openById(spreadsheetId);
  const { sheet, created } = ensureSheet_(ss, tabName);
  if (created) migrateLegacy_(ss, tabName);
  return { ss, sheet };
}

function doGet() {
  try {
    const { ss, sheet } = getSheet_();
    return json_({
      ok: true,
      service: 'jedar-crm',
      ready: true,
      tab: sheet.getName(),
      spreadsheet: ss.getName(),
      rows: Math.max(sheet.getLastRow() - 1, 0)
    });
  } catch (err) {
    return json_({ ok: false, service: 'jedar-crm', error: String(err) });
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const { secret } = config_();
    if (!secret || secret !== data.secret) return json_({ ok: false, error: 'unauthorized' });

    const row = data.row;
    if (!row || !/^[a-f0-9-]{36}$/.test(row.id) || !['career', 'client'].includes(row.type) || typeof row.text !== 'string' || row.text.length > 12000) {
      return json_({ ok: false, error: 'invalid' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const { sheet } = getSheet_();
      const count = sheet.getLastRow();
      const existing = count > 1 && sheet.getRange(2, 1, count - 1, 1).createTextFinder(row.id).matchEntireCell(true).findNext();
      if (!existing) {
        const name = row.text.match(/^(?:Name|الاسم):\s*(.+)$/im);
        const phone = row.text.match(/^(?:Phone|الهاتف):\s*(.+)$/im);
        const values = [row.id, row.at, row.type === 'career' ? 'وظيفة' : 'عميل', name ? name[1] : '', phone ? phone[1] : '', row.text];
        const range = sheet.getRange(count + 1, 1, 1, HEADERS.length);
        range.setNumberFormat('@').setValues([values.map(s => /^[\s]*[=+@-]/.test(s) ? "'" + s : s)]);
        SpreadsheetApp.flush();
      }
      return json_({ id: row.id, tab: sheet.getName() });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* ------------------------------------------------------------------ */
/*  One-time setup helpers — run manually from the Apps Script editor  */
/* ------------------------------------------------------------------ */

// Dedicated tab (default "CRM") inside the existing spreadsheet.
// Also clears CRM_SHEET_ID so the web app switches back to this spreadsheet.
function setupSameSpreadsheet() {
  PropertiesService.getScriptProperties().deleteProperty('CRM_SHEET_ID');
  const { tabName } = config_();
  const ss = SpreadsheetApp.openById(DEFAULT_SHEET_ID);
  const { sheet, created } = ensureSheet_(ss, tabName);
  if (created) migrateLegacy_(ss, tabName);
  const url = ss.getUrl() + '#gid=' + sheet.getSheetId();
  Logger.log('CRM tab "%s" ready: %s', tabName, url);
  return url;
}

// Completely separate spreadsheet. Stores its id in CRM_SHEET_ID.
function setupSeparateSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('CRM_SHEET_ID');
  if (!id) {
    const ss = SpreadsheetApp.create('Jedar CRM — Requests');
    id = ss.getId();
    props.setProperty('CRM_SHEET_ID', id);
  }
  const ss = SpreadsheetApp.openById(id);
  const { sheet } = ensureSheet_(ss, config_().tabName);
  const url = ss.getUrl() + '#gid=' + sheet.getSheetId();
  Logger.log('Separate CRM spreadsheet ready: %s', url);
  return url;
}

// Copy old "Requests" rows into the configured tab (safe to run repeatedly).
function migrateLegacy() {
  const { spreadsheetId, tabName } = config_();
  const ss = SpreadsheetApp.openById(spreadsheetId);
  const moved = migrateLegacy_(ss, tabName);
  Logger.log('Migrated %s rows into "%s"', moved, tabName);
  return moved;
}
