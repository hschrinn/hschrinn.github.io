"use client";

import { useTranslation } from "@/lib/i18n/context";

export function PrivacyContent() {
  const { t } = useTranslation();
  const s = t.privacy.sections;

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {t.privacy.title}
      </h1>

      <div className="mt-10 space-y-8 text-[var(--foreground)]">
        <section>
          <h2 className="text-lg font-semibold">{s.dataController.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.dataController.text}
          </p>
          <div className="mt-2 space-y-1 text-sm text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>[Address placeholder]</p>
            <p>Email: info@holger-schrinner.de</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.dataCollection.title}</h2>

          <h3 className="mt-4 font-medium">
            {s.dataCollection.serverLogs.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.dataCollection.serverLogs.text}
          </p>

          <h3 className="mt-4 font-medium">
            {s.dataCollection.contactForm.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.dataCollection.contactForm.text}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.purpose.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.purpose.text}
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--muted-foreground)]">
            {s.purpose.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.retention.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.retention.text}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.rights.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.rights.text}
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--muted-foreground)]">
            {s.rights.items.map((item) => (
              <li key={item.strong}>
                <strong>{item.strong}</strong> {item.text}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.complaint.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.complaint.text}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{s.contactDp.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {s.contactDp.text}
          </p>
          <div className="mt-2 space-y-1 text-sm text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>Email: info@holger-schrinner.de</p>
          </div>
        </section>

        <p className="pt-4 text-xs text-[var(--muted-foreground)]">
          {t.privacy.lastUpdated}
        </p>
      </div>
    </div>
  );
}
