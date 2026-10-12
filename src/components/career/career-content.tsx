"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Flag } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { certifications as certData } from "@/lib/data/career";
import { useTranslation } from "@/lib/i18n/context";

function TimelineItem({
  item,
  index,
}: {
  item: {
    role: string;
    company: string;
    period: string;
    description: string;
    highlights: readonly string[];
  };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-10 pb-12 last:pb-0 md:pl-0 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8"
    >
      <div className="absolute left-[7px] top-2 bottom-0 w-px bg-[var(--border)] md:hidden" />
      <div className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-[3px] border-[var(--primary)] bg-[var(--background)] md:hidden" />

      <div className="hidden md:flex md:justify-end md:items-start md:pt-1">
        <span className="text-sm font-medium text-[var(--muted-foreground)]">
          {item.period}
        </span>
      </div>

      <div className="hidden md:flex md:flex-col md:items-center">
        <div className="h-[15px] w-[15px] rounded-full border-[3px] border-[var(--primary)] bg-[var(--background)] shrink-0" />
        <div className="w-px flex-1 bg-[var(--border)]" />
      </div>

      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="p-6">
          <span className="text-sm font-medium text-[var(--muted-foreground)] md:hidden">
            {item.period}
          </span>
          <h3 className="mt-1 text-lg font-semibold md:mt-0">{item.role}</h3>
          <p className="mt-0.5 text-sm text-[var(--muted-foreground)]">
            {item.company}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {item.description}
          </p>
          <ul className="mt-4 space-y-1.5">
            {item.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-[var(--foreground)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                {highlight}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CertificationCard({
  cert,
  index,
  verifyLabel,
}: {
  cert: { name: string; issuer: string; url: string };
  index: number;
  verifyLabel: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <a
        href={cert.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        <Card className="h-full transition-shadow hover:shadow-md hover:border-[var(--accent)]">
          <CardContent className="flex items-start gap-4 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--muted)]">
              <Award className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-semibold leading-tight">
                {cert.name}
              </h4>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                {cert.issuer}
              </p>
              <Badge variant="muted" className="mt-2">
                {verifyLabel}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </a>
    </motion.div>
  );
}

function MilestoneItem({
  item,
  index,
  isLast,
}: {
  item: { year: string; title: string; description: string };
  index: number;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="flex gap-4"
    >
      <div className="flex flex-col items-center">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]">
          <Flag className="h-3.5 w-3.5 text-[var(--primary-foreground)]" />
        </div>
        {!isLast && <div className="w-px flex-1 bg-[var(--border)]" />}
      </div>
      <div className="pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          {item.year}
        </span>
        <h4 className="mt-0.5 text-sm font-semibold">{item.title}</h4>
        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export function CareerContent() {
  const { t } = useTranslation();

  const certs = t.career.certs.map((c, i) => ({
    ...c,
    url: certData[i].url,
  }));

  return (
    <>
      <Section>
        <SectionHeader title={t.career.title} subtitle={t.career.subtitle} />
        <div className="flex items-center gap-3 text-sm text-[var(--muted-foreground)]">
          <Briefcase className="h-4 w-4" />
          <span>{t.career.yearsInTech}</span>
          <span className="text-[var(--border)]">·</span>
          <span>
            {certs.length} {t.career.certifications}
          </span>
          <span className="text-[var(--border)]">·</span>
          <span>
            {t.career.milestones.length} {t.career.keyMilestones}
          </span>
        </div>
      </Section>

      <Section alt>
        <h3 className="mb-10 text-xl font-semibold">
          {t.career.professionalTimeline}
        </h3>
        <div className="relative">
          {t.career.timeline.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </Section>

      <Section>
        <h3 className="mb-8 text-xl font-semibold">
          {t.career.certificationsTitle}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((cert, i) => (
            <CertificationCard
              key={cert.name}
              cert={cert}
              index={i}
              verifyLabel={t.common.verifyOnCredly}
            />
          ))}
        </div>
      </Section>

      <Section alt>
        <h3 className="mb-8 text-xl font-semibold">
          {t.career.keyMilestonesTitle}
        </h3>
        <div className="max-w-xl">
          {t.career.milestones.map((item, i) => (
            <MilestoneItem
              key={item.year}
              item={item}
              index={i}
              isLast={i === t.career.milestones.length - 1}
            />
          ))}
        </div>
      </Section>

      <Section>
        <h3 className="mb-8 text-xl font-semibold">
          {t.career.competenciesTitle}
        </h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.career.competencies.map((comp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <h4 className="text-sm font-semibold">{comp.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {comp.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
