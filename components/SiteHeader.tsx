import LanguageSwitcher from "@/components/LanguageSwitcher";
import { translations, type Locale } from "@/data/translations";

type Props = {
  locale: Locale;
  // Address of the portfolio, whose sections the links open. Empty on the portfolio itself.
  home?: string;
  onLanguageChange: (locale: Locale) => void;
};

export default function SiteHeader({ locale, home = "", onLanguageChange }: Props) {
  const t = translations[locale].navigation;
  return (
    <header className="page-width">
      <a href="#main" className="skip-link">{t.skip}</a>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-white/10 py-5">
        <nav aria-label={locale === "ja" ? "ページ内ナビゲーション" : "Main navigation"} className="flex items-center gap-5 text-sm text-zinc-400 sm:gap-7">
          <a className="transition hover:text-white" href={`${home}#about`}>{t.about}</a>
          <a className="transition hover:text-white" href={`${home}#projects`}>{t.projects}</a>
          <a className="transition hover:text-white" href={`${home}#awards`}>{t.awards}</a>
          <a className="transition hover:text-white" href={`${home}#contact`}>{t.contact}</a>
        </nav>
        <LanguageSwitcher locale={locale} onChange={onLanguageChange} />
      </div>
    </header>
  );
}
