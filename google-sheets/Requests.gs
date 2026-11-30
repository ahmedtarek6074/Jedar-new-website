// Deploy as a web app running as the sheet owner. Set CRM_SECRET in Script Properties.
function doPost(e) {
  const reply = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  const data = JSON.parse(e.postData.contents);
  const secret = PropertiesService.getScriptProperties().getProperty('CRM_SECRET');
  if (!secret || secret !== data.secret) return reply({ok:false});
  const row = data.row;
  if (!row || !/^[a-f0-9-]{36}$/.test(row.id) || !['career','client'].includes(row.type) || typeof row.text !== 'string' || row.text.length > 12000) return reply({ok:false});
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById('1FJ_iZ_M_B6FvmKcaEIrGVisbRe6BOadEt94yy0gMFrQ').getSheetByName('Requests');
    const count = sheet.getLastRow();
    const existing = count > 1 && sheet.getRange(2,1,count-1,1).createTextFinder(row.id).matchEntireCell(true).findNext();
    if (!existing) {
      const name = row.text.match(/^(?:Name|الاسم):\s*(.+)$/im);
      const phone = row.text.match(/^(?:Phone|الهاتف):\s*(.+)$/im);
      const values = [row.id,row.at,row.type==='career'?'توظيف':'عميل',name?.[1]||'',phone?.[1]||'',row.text];
      const range=sheet.getRange(count+1,1,1,6);
      range.setNumberFormat('@').setValues([values.map(s=>/^[\s]*[=+@-]/.test(s)?"'"+s:s)]);
      SpreadsheetApp.flush();
    }
    return reply({id:row.id});
  } finally {lock.releaseLock();}
}
