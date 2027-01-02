import type { Locale } from "@/data/translations";

const preferenceKey = "portfolio-language";

export function preferredLanguage(): Locale {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === "en" || saved === "ja") return saved;
  } catch {
    // Fall back to the browser's language when storage is disabled.
  }
  return navigator.language.toLowerCase().startsWith("ja") ? "ja" : "en";
}

export function rememberLanguage(locale: Locale) {
  try {
    localStorage.setItem(preferenceKey, locale);
  } catch {
    // The current page can still switch languages without storage.
  }
}

// The same sub-page in another language: /en/privacy/ becomes /ja/privacy/.
export function pathInLanguage(pathname: string, locale: Locale) {
  return pathname.replace(/^\/(en|ja)(?=\/|$)/, `/${locale}`);
}
