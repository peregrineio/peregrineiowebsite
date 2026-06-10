export interface ConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  gpc: boolean;
  version: number;
  timestamp: string;
}

export const CONSENT_COOKIE = 'pio_consent';
export const CONSENT_VERSION = 1;
const TWELVE_MONTHS_DAYS = 365;

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

export function detectGPC(): boolean {
  if (!isBrowser()) return false;
  return navigator.globalPrivacyControl === true;
}

function readCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const match = document.cookie.split('; ').find((row) => row.startsWith(name + '='));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

function writeCookie(name: string, value: string, days: number) {
  if (!isBrowser()) return;
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires}; SameSite=Lax`;
}

export function getConsent(): ConsentState | null {
  const raw = readCookie(CONSENT_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as ConsentState;
    if (parsed && typeof parsed === 'object' && parsed.version === CONSENT_VERSION) {
      return { ...parsed, necessary: true };
    }
    return null;
  } catch {
    return null;
  }
}

export function setConsent(partial: Partial<Omit<ConsentState, 'necessary' | 'version'>>): ConsentState {
  const gpc = detectGPC();
  const next: ConsentState = {
    necessary: true,
    analytics: gpc ? false : partial.analytics ?? false,
    marketing: gpc ? false : partial.marketing ?? false,
    gpc,
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  };
  writeCookie(CONSENT_COOKIE, JSON.stringify(next), TWELVE_MONTHS_DAYS);
  if (isBrowser()) {
    window.dispatchEvent(new CustomEvent('pio:consent-changed', { detail: next }));
  }
  return next;
}

export function hasConsented(): boolean {
  return getConsent() !== null;
}

export function shouldShowBanner(): boolean {
  return !hasConsented();
}

export function getEffectiveConsent(): ConsentState {
  const stored = getConsent();
  const gpc = detectGPC();
  if (!stored) {
    return {
      necessary: true,
      analytics: false,
      marketing: false,
      gpc,
      version: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
    };
  }
  return gpc ? { ...stored, analytics: false, marketing: false, gpc: true } : stored;
}
