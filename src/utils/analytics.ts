declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  landing_page?: string;
}

const STORAGE_KEY = 'sevda_ads_attribution';

/**
 * Google Ads / UTM parametrelerini oturum boyunca saklar.
 */
export function captureAdAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const;

  let existing: AttributionData = {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) existing = JSON.parse(raw) as AttributionData;
  } catch {
    // ignore storage access issues
  }

  let hasNew = false;
  const updated: AttributionData = { ...existing };

  for (const key of keys) {
    const val = params.get(key);
    if (val) {
      updated[key] = val;
      hasNew = true;
    }
  }

  if (!updated.landing_page) {
    updated.landing_page = window.location.pathname;
    hasNew = true;
  }

  if (hasNew) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }

  return updated;
}

export function getAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AttributionData) : {};
  } catch {
    return {};
  }
}

/**
 * Google Ads / GA4 / GTM dönüşüm olaylarını dataLayer üzerinden tetikler.
 */
export function trackConversionEvent(
  eventName: 'generate_lead' | 'contact_whatsapp' | 'contact_phone' | 'view_service_page',
  payload: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  const attribution = getAttribution();
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...attribution,
    ...payload,
    timestamp: new Date().toISOString(),
  });
}
