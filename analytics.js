// analytics.js
// ---------------------------------------------------------------------------
// Marketing + measurement layer for Jedar.
//
//  • Google Tag Manager (GTM)        → container id in `VITE_GTM_ID`
//  • Meta (Facebook) Pixel            → pixel id   in `VITE_META_PIXEL_ID`
//  • Vercel Web Analytics              → mounted separately in `main.jsx` (<Analytics/>)
//
// Everything is OPTIONAL. If an id is missing/empty the matching tag is simply
// not loaded and every `track*` call becomes a safe no-op. No invented ids.
//
// SPA note: this app uses clean path routing (/about, /projects). We push
// `page_view` manually on every `navigate()` + popstate/hashchange. If you ALSO
// enable GTM's built-in History-Change trigger or Meta's auto page-view, disable
// one source to avoid double counting.
// ---------------------------------------------------------------------------

const env = (key) => {
  try {
    const v = import.meta?.env?.[key];
    return typeof v === 'string' ? v.trim() : '';
  } catch {
    return '';
  }
};

// GTM container provided for Jedar. `VITE_GTM_ID` can override it.
// NOTE: do NOT also paste Google's gtm.js snippet into index.html — this module injects it.
export const GTM_ID = env('VITE_GTM_ID') || 'GTM-KG9KF8N6'; // e.g. "GTM-XXXXXXX"
export const META_PIXEL_ID = env('VITE_META_PIXEL_ID');     // e.g. "1234567890"
export const SITE_URL =
  env('VITE_SITE_URL') || 'https://www.jedar-arch.com';

// Map our neutral event names → Meta standard events (everything else → custom).
const META_STANDARD = {
  page_view: 'PageView',
  generate_lead: 'Lead',
  contact: 'Contact',
  submit_form: 'Lead',
  view_content: 'ViewContent',
  search: 'Search',
  initiate_checkout: 'InitiateCheckout',
  complete_registration: 'CompleteRegistration',
  add_to_cart: 'AddToCart',
  purchase: 'Purchase',
};

function dataLayer() {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function newEventId() {
  try { return crypto.randomUUID(); } catch { return `evt-${Date.now()}-${Math.random().toString(36).slice(2)}`; }
}

function injectScript(src, attrs = {}) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
  document.head.appendChild(s);
  return s;
}

// ---- Google Tag Manager ----------------------------------------------------
function initGTM() {
  if (!GTM_ID || window.__jedarGTMLoaded) return;
  window.__jedarGTMLoaded = true;

  dataLayer().push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  injectScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);

  // <noscript> fallback right after <body> (matches Google's official snippet).
  try {
    const ns = document.createElement('noscript');
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`;
    iframe.height = '0';
    iframe.width = '0';
    iframe.style.display = 'none';
    iframe.style.visibility = 'hidden';
    ns.appendChild(iframe);
    document.body.insertBefore(ns, document.body.firstChild);
  } catch { /* noop */ }
}

// ---- Meta Pixel ------------------------------------------------------------
function initMetaPixel() {
  if (!META_PIXEL_ID || window.__jedarPixelLoaded) return;
  window.__jedarPixelLoaded = true;

  if (!window.fbq) {
    /* eslint-disable */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
  }

  try { window.fbq('init', META_PIXEL_ID); } catch { /* noop */ }
  // Pixel "init" does NOT fire a page view; we fire it explicitly per route.
}

// ---- Public API ------------------------------------------------------------
let initialized = false;

export function initAnalytics() {
  if (initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  initGTM();
  initMetaPixel();
}

// Fire a neutral event to GTM dataLayer + Meta Pixel. `params` must NOT contain
// PII (no name / phone / email / message). `event_id` dedupes CAPI + browser.
export function trackEvent(eventName, params = {}) {
  const eventId = params.event_id || newEventId();
  const payload = { event_id: eventId, page_path: safePath(), ...params };

  // 1) Google Tag Manager (and any Google tag listening to dataLayer)
  try { dataLayer().push({ event: eventName, ...payload }); } catch { /* noop */ }

  // 2) Meta Pixel
  try {
    if (window.fbq) {
      const { event_id, ...rest } = payload; // eslint-disable-line no-unused-vars
      const fbParams = rest;
      const standard = META_STANDARD[eventName];
      if (standard) window.fbq('track', standard, fbParams, { eventID: eventId });
      else window.fbq('trackCustom', eventName, fbParams, { eventID: eventId });
    }
  } catch { /* noop */ }

  return eventId;
}

// SPA page view. Call on initial load + every route change.
export function trackPageView(path) {
  const pagePath = path ?? safePath();
  const href = safeHref();
  const title = safeTitle();

  try {
    dataLayer().push({
      event: 'page_view',
      page_path: pagePath,
      page_location: href,
      page_title: title,
    });
  } catch { /* noop */ }

  try { if (window.fbq) window.fbq('track', 'PageView'); } catch { /* noop */ }
}

function safePath() { try { return window.location.pathname + window.location.search + window.location.hash; } catch { return '/'; } }
function safeHref() { try { return window.location.href; } catch { return ''; } }
function safeTitle() { try { return document.title; } catch { return ''; } }
