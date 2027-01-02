import LinkedText from "@/components/LinkedText";
import SubPage from "@/components/SubPage";
import { privacyCopy } from "@/data/business";
import type { Locale } from "@/data/translations";

export default function PrivacyPolicy({ locale }: { locale: Locale }) {
  const t = privacyCopy[locale];
  return (
    <SubPage locale={locale}>
      <article className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.title}</h1>
        <p className="mt-4 text-base leading-8 text-zinc-400">{t.intro}</p>
        {t.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold text-zinc-100">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-8 text-zinc-300"><LinkedText text={paragraph} /></p>
            ))}
          </section>
        ))}
        <p className="mt-12 text-sm text-zinc-500">{t.effective}</p>
      </article>
    </SubPage>
  );
}
