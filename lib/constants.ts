/** Official Soldium entry points — keep in sync with public brand channels */
export const TELEGRAM_BOT_URL =
  process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL ?? "https://t.me/Soldium_Robot";

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
  "https://www.instagram.com/soldium.official";

export const FACEBOOK_URL =
  process.env.NEXT_PUBLIC_FACEBOOK_URL ??
  "https://www.facebook.com/share/1EEKrkvt3r/";

/** Morocco local format — wa.me uses country code without leading 0 */
export const WHATSAPP_PHONE =
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "0647503039";

export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ??
  `https://wa.me/212${WHATSAPP_PHONE.replace(/^0/, "")}`;

export const officialChannels = [
  {
    id: "telegram" as const,
    href: TELEGRAM_BOT_URL,
    labelAr: "بوت تيليجرام",
    hintAr: "المدخل الرئيسي للمنظومة",
    primary: true,
  },
  {
    id: "instagram" as const,
    href: INSTAGRAM_URL,
    labelAr: "إنستغرام",
    hintAr: "تحديثات ومحتوى العلامة",
    primary: false,
  },
  {
    id: "facebook" as const,
    href: FACEBOOK_URL,
    labelAr: "فيسبوك",
    hintAr: "تواصل ومجتمع صولديوم",
    primary: false,
  },
  {
    id: "whatsapp" as const,
    href: WHATSAPP_URL,
    labelAr: "واتساب",
    hintAr: WHATSAPP_PHONE,
    primary: false,
  },
] as const;
