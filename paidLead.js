// Only explicit paid tags. A click ID by itself may come from an unpaid share.
export function paidSource(search) {
  const q = new URLSearchParams(search);
  const field = key => {
    const value = (q.get(key) || '').trim();
    return /^[\p{L}\p{N}][\p{L}\p{N} ._|-]{0,119}$/u.test(value) ? value : '';
  };
  const source = field('utm_source').toLowerCase(), medium = field('utm_medium').toLowerCase();
  const campaign = field('utm_campaign');
  if (!campaign || !/^(paid_social|paid-social|cpc|ppc|paid_search|paid|cpm)$/.test(medium)) return;
  if (!/^(fb|facebook|ig|instagram|meta|tiktok|tt|google|snap|snapchat)$/.test(source)) return;
  const content = field('utm_content');
  const parts = /^(reel|carousel)_(\d{6,30})$/i.exec(content);
  const id = field('ad_id') || parts?.[2] || '';
  return {source,medium,campaign,content:parts?.[1] || content,
    ad:/^\d{6,30}$/.test(id) ? id : '',set:field('utm_adset'),name:field('ad_name')};
}
export function annotate(text, attribution) {
  const clean = text.replaceAll('[JEDAR_PAID_V1]', '');
  if (!attribution || typeof attribution !== 'object') return clean;
  const {source,medium,campaign,content,ad,set,name} = attribution;
  const safe = paidSource(new URLSearchParams({utm_source:source,utm_medium:medium,
    utm_campaign:campaign || '',utm_content:content || '',ad_id:ad || '',
    utm_adset:set || '',ad_name:name || ''}));
  return safe ? clean + '\n[JEDAR_PAID_V1]' + JSON.stringify(safe) : clean;
}
