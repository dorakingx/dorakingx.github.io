"use client";

import { useEffect, useState } from "react";
import Contact from "@/components/Contact";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import SelectedAwards from "@/components/SelectedAwards";
import SiteHeader from "@/components/SiteHeader";
import { translations, type Locale } from "@/data/translations";

const preferenceKey = "portfolio-language";

function preferredLanguage(): Locale {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === "en" || saved === "ja") return saved;
  } catch {
    // Fall back to the browser's language when storage is disabled.
  }
  return navigator.language.toLowerCase().startsWith("ja") ? "ja" : "en";
}

function rememberLanguage(locale: Locale) {
  try {
    localStorage.setItem(preferenceKey, locale);
  } catch {
    // The current page can still switch languages without storage.
  }
}

export default function Portfolio({ entryLocale }: { entryLocale?: Locale }) {
  const [locale, setLocale] = useState<Locale>(entryLocale ?? "en");

  useEffect(() => {
    const initial = entryLocale ?? preferredLanguage();
    setLocale(initial);
    rememberLanguage(initial);
    if (entryLocale) {
      const { search, hash } = window.location;
      window.history.replaceState(window.history.state, "", `/${search}${hash}`);
    }
  }, [entryLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    const { description, hero } = translations[locale];
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute("content", hero.avatarAlt);
  }, [locale]);

  function changeLanguage(selected: Locale) {
    setLocale(selected);
    rememberLanguage(selected);
  }

  return (
    <>
      <SiteHeader locale={locale} onLanguageChange={changeLanguage} />
      <main id="main">
        <Hero locale={locale} />
        <FeaturedProjects locale={locale} />
        <SelectedAwards locale={locale} />
        <Contact locale={locale} />
      </main>
    </>
  );
}
