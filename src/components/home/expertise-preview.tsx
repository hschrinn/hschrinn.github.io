"use client";

import Link from "next/link";
import { expertiseAreas } from "@/lib/data/expertise";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n/context";

const preview = expertiseAreas.slice(0, 6);

export function ExpertisePreview() {
  const { locale, t } = useTranslation();

  return (
    <Section alt>
      <div className="mb-12 md:mb-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          {t.home.expertise.title}
        </h2>
        <div className="mt-4 h-px w-12 bg-[var(--accent)]" />
        <p className="mt-6 max-w-2xl text-lg text-[var(--muted-foreground)]">
          {t.home.expertise.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((area, i) => {
          const areaT = t.expertise.areas[i];
          return (
            <div key={area.slug}>
              <h3 className="font-medium text-[var(--foreground)]">
                {areaT.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {areaT.summary}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-12">
        <Link
          href={`/${locale}/expertise`}
          className="text-sm font-medium text-[var(--accent)] hover:underline"
        >
          {t.home.expertise.viewAll}
        </Link>
      </div>
    </Section>
  );
}
