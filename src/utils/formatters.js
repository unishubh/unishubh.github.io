import { track } from '@vercel/analytics';

export function formatINR(val) {
  const num = Number(val) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(num));
}

export function formatCompactINR(val) {
  const num = Number(val) || 0;
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 10000000) {
    return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  }
  if (abs >= 100000) {
    return `${sign}₹${(abs / 100000).toFixed(2)} Lakh`;
  }
  return formatINR(num);
}

export function trackEvent(name, props = {}) {
  if (typeof window === 'undefined') return;
  try {
    track(name, props);
  } catch {
    // Safe fallback when analytics is blocked
  }
}

export function readQueryNumber(key, fallback, min, max) {
  if (typeof window === 'undefined') return fallback;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get(key);
  if (raw === null || raw === '') return fallback;
  const num = Number(raw);
  if (!Number.isFinite(num)) return fallback;
  if (typeof min === 'number' && num < min) return min;
  if (typeof max === 'number' && num > max) return max;
  return num;
}

export function readQueryString(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  const params = new URLSearchParams(window.location.search);
  return params.get(key) ?? fallback;
}

export function buildShareUrl(tabId, paramsObj = {}) {
  if (typeof window === 'undefined') return 'https://mutualfundcalculators.com/';
  const url = new URL(window.location.href);
  const params = new URLSearchParams();
  if (tabId) params.set('tab', tabId);
  Object.entries(paramsObj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      params.set(k, String(v));
    }
  });
  url.search = params.toString();
  return url.toString();
}
