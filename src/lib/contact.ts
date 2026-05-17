/** Pakistan (+92) contact — single source of truth for phone & WhatsApp links */
export const CONTACT_PHONE_E164 = "+923038087433";
export const CONTACT_PHONE_DISPLAY = "+92 303 808 7433";
/** Digits only (no +) — required for wa.me URLs */
export const CONTACT_PHONE_WHATSAPP = "923038087433";

export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE_WHATSAPP}`;
export const CONTACT_TEL_URL = `tel:${CONTACT_PHONE_E164}`;
