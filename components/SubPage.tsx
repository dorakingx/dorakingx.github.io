"use client";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import type { Locale } from "@/data/translations";
import { pathInLanguage, rememberLanguage } from "@/lib/language";

type Props = {
  locale: Locale;
  children: React.ReactNode;
};

// The portfolio switches languages in place. These pages have one address per
// language, so the switcher opens the same page in the other one.
export default function SubPage({ locale, children }: Props) {
  function changeLanguage(selected: Locale) {
    rememberLanguage(selected);
    if (selected === locale) return;
    const { pathname, search, hash } = window.location;
    window.location.assign(`${pathInLanguage(pathname, selected)}${search}${hash}`);
  }

  return (
    <>
      <SiteHeader locale={locale} home={`/${locale}/`} onLanguageChange={changeLanguage} />
      <main id="main" className="page-width section-space">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}
