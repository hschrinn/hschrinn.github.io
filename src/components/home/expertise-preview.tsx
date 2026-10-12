"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { expertiseAreas } from "@/lib/data/expertise";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n/context";

const preview = expertiseAreas.slice(0, 6);

export function ExpertisePreview() {
  const { locale, t } = useTranslation();

  return (
    <Section alt>
      <SectionHeader
        title={t.home.expertise.title}
        subtitle={t.home.expertise.subtitle}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((area, i) => {
          const Icon = area.icon;
          const areaT = t.expertise.areas[i];
          return (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <Link href={`/${locale}/expertise`} className="group block h-full">
                <Card className="h-full transition-colors hover:border-[var(--accent)]">
                  <CardHeader>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-[var(--muted)]">
                      <Icon className="h-5 w-5 text-[var(--accent)]" />
                    </div>
                    <CardTitle className="text-lg">{areaT.title}</CardTitle>
                    <CardDescription className="mt-2 leading-relaxed">
                      {areaT.summary}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10 text-center"
      >
        <Link
          href={`/${locale}/expertise`}
          className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          {t.home.expertise.viewAll}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </Section>
  );
}
