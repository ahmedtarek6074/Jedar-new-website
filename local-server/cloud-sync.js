export async function syncRequest(row) {
  const url=process.env.CRM_SHEETS_WEBAPP_URL;
  const secret=process.env.CRM_SHEETS_SECRET;
  if(!secret || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url || '')) throw Error('Google Sheets setup is incomplete');
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({row,secret}),signal:AbortSignal.timeout(9500)});
  const responseText=await response.text();
  let data;
  try { data=JSON.parse(responseText); } catch { throw Error(`Google Sheets returned non-JSON (HTTP ${response.status}; ${response.headers.get('content-type') || 'no content-type'})`); }
  if(!response.ok || data.id!==row.id) throw Error('Google Sheets did not confirm the record');
}
