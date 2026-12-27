// Remembers where a visitor came from (UTM tags, first page, referrer) for this browser tab,
// so enquiries can record the source. Nothing personal is stored here.
const KEY = 'gc_attribution';

export interface Attribution {
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_term?: string; utm_content?: string;
  landing_page?: string; referrer?: string;
}

export function captureAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl: Attribution = {};
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const) {
      const v = params.get(k);
      if (v) fromUrl[k] = v.slice(0, 100);
    }
    const saved = sessionStorage.getItem(KEY);
    if (saved && !fromUrl.utm_source) return; // keep the first-touch values for this visit
    const ref = document.referrer && !document.referrer.includes(window.location.host) ? document.referrer : '';
    const a: Attribution = { ...fromUrl, landing_page: window.location.pathname.slice(0, 200), referrer: ref.split('?')[0].slice(0, 200) };
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch { /* storage blocked: skip */ }
}

export function getAttribution(): Attribution {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
