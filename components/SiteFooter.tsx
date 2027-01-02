import { businessEmail, footerCopy } from "@/data/business";
import type { Locale } from "@/data/translations";

export default function SiteFooter({ locale }: { locale: Locale }) {
  const t = footerCopy[locale];
  return (
    <footer className="page-width border-t border-white/10 py-8 text-sm text-zinc-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>{t.tagline}</p>
        <nav aria-label={locale === "ja" ? "フッター" : "Footer"} className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="transition hover:text-white" href={`/${locale}/business/`}>{t.business}</a>
          <a className="transition hover:text-white" href={`/${locale}/privacy/`}>{t.privacy}</a>
          <a className="transition hover:text-white" href={`mailto:${businessEmail}`}>{businessEmail}</a>
        </nav>
      </div>
    </footer>
  );
}
