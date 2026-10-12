"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/context";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function Paragraph({
  children,
  index = 0,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  return (
    <motion.p
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      className="text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg md:leading-8"
    >
      {children}
    </motion.p>
  );
}

export function AboutContent() {
  const { locale, t } = useTranslation();

  return (
    <main>
      <Section className="pt-32 md:pt-40">
        <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-16 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative h-56 w-56 overflow-hidden rounded-full ring-1 ring-[var(--border)] md:h-64 md:w-64">
              <Image
                src="/images/holger-schrinner.png"
                alt="Holger Schrinner"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
                {t.about.label}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                {t.about.name}
              </h1>
              <p className="mt-2 text-lg text-[var(--muted-foreground)]">
                {t.about.role}
              </p>
            </motion.div>

            <div className="space-y-5">
              <Paragraph index={0}>{t.about.bio.p1}</Paragraph>
              <Paragraph index={1}>{t.about.bio.p2}</Paragraph>
              <Paragraph index={2}>{t.about.bio.p3}</Paragraph>
            </div>
          </div>
        </div>
      </Section>

      <Section alt>
        <SectionHeader
          title={t.about.leadership.title}
          subtitle={t.about.leadership.subtitle}
        />
        <div className="max-w-3xl space-y-5">
          <Paragraph index={0}>{t.about.leadership.p1}</Paragraph>
          <Paragraph index={1}>{t.about.leadership.p2}</Paragraph>
          <Paragraph index={2}>{t.about.leadership.p3}</Paragraph>
        </div>
      </Section>

      <Section>
        <SectionHeader
          title={t.about.vision.title}
          subtitle={t.about.vision.subtitle}
        />
        <div className="max-w-3xl space-y-5">
          <Paragraph index={0}>{t.about.vision.p1}</Paragraph>
          <Paragraph index={1}>{t.about.vision.p2}</Paragraph>
          <Paragraph index={2}>{t.about.vision.p3}</Paragraph>
          <Paragraph index={3}>{t.about.vision.p4}</Paragraph>
        </div>
      </Section>

      <Section alt>
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
              {t.about.mission.label}
            </p>
            <h2 className="whitespace-pre-line text-3xl font-bold tracking-tight md:text-4xl">
              {t.about.mission.title}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--muted-foreground)]">
              {t.about.mission.description}
            </p>
            <div className="pt-4">
              <Link href={`/${locale}/contact`}>
                <Button variant="default" size="lg">
                  {t.about.mission.getInTouch}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>
    </main>
  );
}
