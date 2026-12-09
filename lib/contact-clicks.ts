/**
 * Provider-neutral event contract for the contact disclosure.
 * No analytics endpoint, cookies, identifiers, or persistent collection.
 * A future approved analytics integration may subscribe to this event.
 */
export const CONTACT_CLICK_EVENT = "portfolio:contact-click" as const;
export type ContactClickAction = "toggle" | "gmail" | "github" | "linkedin";

export function recordContactClick(action: ContactClickAction) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(CONTACT_CLICK_EVENT, { detail: { action } }),
  );
}
