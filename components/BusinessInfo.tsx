import LinkedText from "@/components/LinkedText";
import { businessCopy } from "@/data/business";
import type { Locale } from "@/data/translations";

export default function BusinessInfo({ locale }: { locale: Locale }) {
  const t = businessCopy[locale];
  return (
    <main id="main" className="page-width section-space">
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
      <h2 className="section-title mt-14">{t.servicesTitle}</h2>
      <ul className="mt-6 grid gap-4">
        {t.services.map((service) => (
          <li key={service.name} className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
            <a href={service.href} className="text-lg font-semibold text-zinc-100 underline-offset-4 hover:underline">
              {service.name} <span aria-hidden="true" className="text-zinc-500">↗</span>
            </a>
            <p className="mt-2 leading-7 text-zinc-400">{service.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm leading-7 text-zinc-500"><LinkedText text={t.note} /></p>
    </main>
  );
}
