"use client";

import { useTranslation } from "@/lib/i18n/context";

export function ImpressumContent() {
  const { t } = useTranslation();
  const s = t.impressum.sections;

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {t.impressum.title}
      </h1>

      <div className="mt-10 space-y-8 text-[var(--foreground)]">
        <section>
          <h2 className="text-lg font-semibold">{s.info.title}</h2>
          <div className="mt-3 space-y-1 text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>[Straße und Hausnummer]</p>
            <p>Reutlingen</p>
            <p>{s.info.country}</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.contact.title}</h2>
          <div className="mt-3 space-y-1 text-[var(--muted-foreground)]">
            <p>E-Mail: info@holger-schrinner.de</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.responsible.title}</h2>
          <div className="mt-3 space-y-1 text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>[Straße und Hausnummer]</p>
            <p>Reutlingen</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.disclaimer.title}</h2>

          <h3 className="mt-4 font-medium">{s.disclaimer.content.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.disclaimer.content.text}
          </p>

          <h3 className="mt-4 font-medium">{s.disclaimer.links.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.disclaimer.links.text}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.copyright.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.copyright.text}
          </p>
        </section>
      </div>
    </div>
  );
}
