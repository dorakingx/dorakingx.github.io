"use client";

import { useState, type FormEvent } from "react";
import { translations, type Locale } from "@/data/translations";

const contactEmail = "contact@doraking.xyz";
const formEndpoint = "https://doraking-xyz-contact.doraking.workers.dev/contact";
const fieldClass = "mt-2 block w-full rounded-lg border border-white/20 bg-white/[0.04] px-3 py-2.5 text-base text-zinc-100 focus:border-teal-200 focus:outline focus:outline-1 focus:outline-teal-200";

type Status = "idle" | "sending" | "received" | "failed";

export default function ContactForm({ locale }: { locale: Locale }) {
  const t = translations[locale].contact;
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const body = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok || (await response.json()).ok !== true) {
        setStatus("failed");
        return;
      }
      form.reset();
      setStatus("received");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form action={formEndpoint} method="post" aria-labelledby="contact-title"
      onSubmit={submit} onInput={() => setStatus("idle")} className="mt-6 w-full">
      <fieldset disabled={status === "sending"} className="grid gap-4 text-sm font-medium text-zinc-200 sm:grid-cols-2">
        <label>
          {t.name}
          <input className={fieldClass} name="name" autoComplete="name" maxLength={120} />
        </label>
        <label>
          {t.email}
          <input className={fieldClass} type="email" name="email" autoComplete="email" maxLength={254} required />
        </label>
        <label className="sm:col-span-2">
          {t.message}
          <textarea className={fieldClass} name="message" rows={5} maxLength={5000} required />
        </label>
        <input type="hidden" name="locale" value={locale} />
        <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
        <p className="text-sm font-normal leading-6 text-zinc-400 sm:col-span-2">
          {t.privacy}{" "}
          <a className="underline underline-offset-4" href="https://www.cloudflare.com/privacypolicy/">{t.privacyLink}</a>
        </p>
        <button className="primary-link justify-self-start disabled:opacity-60" type="submit">
          {status === "sending" ? t.sending : t.send}
        </button>
      </fieldset>
      <p role="status" className={status === "failed" ? "mt-3 text-amber-200" : "text-teal-200"}>
        {status === "received" ? t.received : status === "failed" ? t.failed : ""}
      </p>
      <p className="mt-4 text-sm text-zinc-400">
        {t.direct} · <a className="text-zinc-200 underline underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>
    </form>
  );
}
