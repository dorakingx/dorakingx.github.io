import LinkedText from "@/components/LinkedText";
import SubPage from "@/components/SubPage";
import { businessCopy } from "@/data/business";
import type { Locale } from "@/data/translations";

export default function BusinessInfo({ locale }: { locale: Locale }) {
  const t = businessCopy[locale];
  return (
    <SubPage locale={locale}>
      <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">{t.intro}</p>
      <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {t.rows.map((row) => (
          <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm font-medium text-zinc-400">{row.label}</dt>
            <dd className="break-words text-zinc-100">
              {row.href ? (
                <a href={row.href} className="text-teal-200 underline-offset-4 hover:underline">{row.value}</a>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-sm leading-7 text-zinc-500"><LinkedText text={t.note} /></p>
    </SubPage>
  );
}
