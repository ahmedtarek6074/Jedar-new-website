const key = 'jedar.measurement.v1';
import {paidSource} from './paidLead.js';
const entry = typeof window !== 'undefined' ? paidSource(window.location?.search || '') : undefined;
export function paidEntry() {
  if (!live || !window.jedarMarketingConsent || navigator.globalPrivacyControl) return;
  return paidSource(window.location.search) || entry;
}
const recorded = new Set();
let live = false;
export function choice() {
  if (navigator.globalPrivacyControl) return 'no';
  try { return localStorage.getItem(key); } catch { return null; }
}
export function decide(value) {
  try { localStorage.setItem(key,value); } catch {}
  if (value === 'yes') start();
  else if (live) { window.jedarMarketingConsent=false; location.reload(); }
}
function google() { window.dataLayer.push(arguments); }
export function start() {
  if (live || navigator.globalPrivacyControl) return;
  live = true;
  window.jedarMarketingConsent = true;
  window.dataLayer = window.dataLayer || [];
  google('consent','update',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});
  window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  const script = document.createElement('script');
  script.async=true;
  script.src='https://www.googletagmanager.com/gtm.js?id=GTM-KG9KF8N6';
  document.head.appendChild(script);
  window.dataLayer.push({event:'jedar_marketing_granted'});
  document.addEventListener('click', e => {
    const link=e.target.closest?.('a[href]');
    if(!link) return;
    if(['wa.me','api.whatsapp.com'].includes(link.hostname)){
      measure('whatsapp_click');
      if(link.classList.contains('calc-visit-btn')) measure('site_inspection_click');
    }
    if(link.protocol==='tel:') measure('phone_click');
  },true);
}
const names = new Set(['portfolio_view','calculator_started','calculator_completed','generate_lead','whatsapp_click','site_inspection_click','project_view','phone_click']);
export function measure(name,id) {
  if(!live || !window.jedarMarketingConsent || !names.has(name)) return;
  if(name==='generate_lead'){
    if(!id || recorded.has(id)) return;
    recorded.add(id);
  }
  try { google('event',name,{send_to:'G-H4XNJ1GESS'}); } catch {}
  const lead=name==='generate_lead', project=name==='project_view';
  const contact=name==='whatsapp_click'||name==='phone_click';
  try {
    if(lead||project||contact) window.fbq?.('trackSingle','3305472899663669',lead?'Lead':project?'ViewContent':'Contact');
    else window.fbq?.('trackSingleCustom','3305472899663669',name);
  } catch {}
  try { window.ttq?.track(lead?'SubmitForm':project?'ViewContent':contact?'Contact':name); } catch {}
  try {
    const snap={generate_lead:'SIGN_UP',project_view:'VIEW_CONTENT',calculator_started:'CUSTOM_EVENT_1',calculator_completed:'CUSTOM_EVENT_2',whatsapp_click:'CUSTOM_EVENT_3',site_inspection_click:'CUSTOM_EVENT_4',phone_click:'CUSTOM_EVENT_5'};
    if(snap[name]) window.snaptr?.('track',snap[name]);
  } catch {}
}
export function initAnalytics(){ if(choice()==='yes') start(); }
// GA4 enhanced measurement and the platform SDKs handle history navigation.
export function trackPageView(path){
  if(live && path==='/projects') measure('portfolio_view');
}

