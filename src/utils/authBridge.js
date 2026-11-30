/**
 * Cross-subdomain authentication bridge and open-redirect guard
 * between kostku.riuph.me and kasir.riuph.me.
 */

const ALLOWED_KOSTKU_HOSTS = new Set(['kostku.riuph.me', 'kasir.riuph.me']);
export const KOSTKU_PORTAL_ORIGIN = 'https://kostku.riuph.me';

/** Return true when running on the kasir.* subdomain. */
export function isKasirSubdomain() {
  if (typeof window === 'undefined') return false;
  return window.location.hostname.toLowerCase().startsWith('kasir.');
}

/**
 * Validate an external returnOrigin against the KostKu allowlist.
 * Returns normalized origin string (no trailing slash) or null if untrusted.
 */
export function resolveAllowedReturnOrigin(rawOrigin) {
  if (!rawOrigin || typeof rawOrigin !== 'string') return null;
  try {
    const parsed = new URL(rawOrigin.trim());
    const host = parsed.hostname.toLowerCase();
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    if (parsed.protocol !== 'https:' && !(isLocal && parsed.protocol === 'http:')) {
      return null;
    }
    if (!ALLOWED_KOSTKU_HOSTS.has(host) && !isLocal) {
      return null;
    }
    return parsed.origin;
  } catch (_) {
    return null;
  }
}

/** Ensure internal redirect path is relative to origin and cannot become protocol-relative. */
export function sanitizeInternalRedirect(rawRedirect, fallback = '/dashboard') {
  const val = String(rawRedirect || '').trim();
  if (!val || !val.startsWith('/') || val.startsWith('//')) {
    return fallback;
  }
  return val;
}

/** Build URL on the primary portal origin so Google GSI runs on an authorized domain. */
export function buildPortalAuthUrl(targetPath = '/login', { redirect = '/kasir', returnOrigin = null, extraParams = {} } = {}) {
  const safePath = sanitizeInternalRedirect(targetPath, '/login');
  const params = new URLSearchParams();
  if (redirect) params.set('redirect', sanitizeInternalRedirect(redirect, '/kasir'));
  const resolvedOrigin = returnOrigin || (typeof window !== 'undefined' ? window.location.origin : '');
  if (resolvedOrigin && resolveAllowedReturnOrigin(resolvedOrigin)) {
    params.set('returnOrigin', resolvedOrigin);
  }
  Object.entries(extraParams || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v) !== '') {
      params.set(k, String(v));
    }
  });
  const qs = params.toString();
  return `${KOSTKU_PORTAL_ORIGIN}${safePath}${qs ? `?${qs}` : ''}`;
}

/**
 * Redirect back to an allowed returnOrigin (e.g., kasir.riuph.me) carrying
 * a short-lived HMAC-signed handoff token in the URL fragment.
 */
export function tryCrossOriginHandoff({ handoffToken, redirectPath = '/kasir', returnOrigin } = {}) {
  if (typeof window === 'undefined' || !handoffToken) return false;
  const allowedOrigin = resolveAllowedReturnOrigin(returnOrigin);
  if (!allowedOrigin || allowedOrigin === window.location.origin) {
    return false;
  }
  const safePath = sanitizeInternalRedirect(redirectPath, '/kasir');
  window.location.replace(`${allowedOrigin}${safePath}#handoff=${encodeURIComponent(handoffToken)}`);
  return true;
}

/** Read and clear `#handoff=<token>` from the current URL fragment if present. */
export function consumeHandoffTokenFromHash() {
  if (typeof window === 'undefined') return '';
  const rawHash = window.location.hash || '';
  if (!rawHash.includes('handoff=')) return '';
  const params = new URLSearchParams(rawHash.replace(/^#/, ''));
  const token = params.get('handoff') || '';
  if (token) {
    try {
      const cleanUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', cleanUrl);
    } catch (_) {}
  }
  return token;
}
