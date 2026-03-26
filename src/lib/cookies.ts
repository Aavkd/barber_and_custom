const CONSENT_KEY = "cookie_consent";

export type ConsentValue = "accepted" | "refused";

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  const val = localStorage.getItem(CONSENT_KEY);
  if (val === "accepted" || val === "refused") return val;
  return null;
}

export function setConsent(value: ConsentValue): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, value);
}

export function hasConsent(): boolean {
  return getConsent() !== null;
}
