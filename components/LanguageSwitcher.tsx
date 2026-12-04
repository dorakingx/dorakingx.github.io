"use client";

import type { Locale } from "@/data/translations";

type Props = {
  locale: Locale;
  onChange: (locale: Locale) => void;
};

export default function LanguageSwitcher({ locale, onChange }: Props) {
  return (
    <nav
      aria-label={locale === "ja" ? "言語切り替え" : "Language switcher"}
      className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.025] px-2 py-1"
    >
      <button
        onClick={() => onChange("en")}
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
        onClick={() => onChange("ja")}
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
