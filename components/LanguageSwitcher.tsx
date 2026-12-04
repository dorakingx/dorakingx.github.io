"use client";

import type { Locale } from "@/data/translations";

type Props = {
  locale: Locale;
};

export default function LanguageSwitcher({ locale }: Props) {
  const handleSwitch = (newLocale: Locale) => {
    try {
      localStorage.setItem("portfolio-language", newLocale);
    } catch {
      // Navigation still works when browser storage is unavailable.
    }
    const { pathname, hash } = window.location;
    // Keep the current sub-page (e.g. /en/privacy/ -> /ja/privacy/).
    const rest = pathname.replace(/^\/(en|ja)(\/|$)/, "");
    window.location.href = `/${newLocale}/${rest}${hash}`;
  };

  return (
    <nav
      aria-label="Language switcher"
      className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.025] px-2 py-1"
    >
      <button
        onClick={() => handleSwitch("en")}
        aria-current={locale === "en" ? "true" : undefined}
        className={
          locale === "en"
            ? "rounded-full min-h-9 px-2 text-xs font-semibold text-teal-300 ring-1 ring-teal-300/50"
            : "rounded-full min-h-9 px-2 text-xs font-medium text-zinc-400 transition hover:text-white"
        }
      >
        EN
      </button>
      <span className="text-xs text-white/20" aria-hidden="true">
        |
      </span>
      <button
        onClick={() => handleSwitch("ja")}
        aria-current={locale === "ja" ? "true" : undefined}
        className={
          locale === "ja"
            ? "rounded-full min-h-9 px-2 text-xs font-semibold text-teal-300 ring-1 ring-teal-300/50"
            : "rounded-full min-h-9 px-2 text-xs font-medium text-zinc-400 transition hover:text-white"
        }
      >
        日本語
      </button>
    </nav>
  );
}
