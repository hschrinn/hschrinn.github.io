"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Flag } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { careerTimeline, certifications, milestones } from "@/lib/data/career";

function TimelineItem({
  item,
  index,
}: {
  item: (typeof careerTimeline)[number];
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
      {/* Mobile timeline line */}
      <div className="absolute left-[7px] top-2 bottom-0 w-px bg-[var(--border)] md:hidden" />

      {/* Mobile dot */}
      <div className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-[3px] border-[var(--primary)] bg-[var(--background)] md:hidden" />

      {/* Desktop: period on the left */}
      <div className="hidden md:flex md:justify-end md:items-start md:pt-1">
        <span className="text-sm font-medium text-[var(--muted-foreground)]">
          {item.period}
        </span>
      </div>

      {/* Desktop center line + dot */}
      <div className="hidden md:flex md:flex-col md:items-center">
        <div className="h-[15px] w-[15px] rounded-full border-[3px] border-[var(--primary)] bg-[var(--background)] shrink-0" />
        <div className="w-px flex-1 bg-[var(--border)]" />
      </div>

      {/* Card content */}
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
}: {
  cert: (typeof certifications)[number];
  index: number;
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
              <h4 className="text-sm font-semibold leading-tight">{cert.name}</h4>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                {cert.issuer}
              </p>
              <Badge variant="muted" className="mt-2">
                Verify on Credly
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
}: {
  item: (typeof milestones)[number];
  index: number;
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
        {index < milestones.length - 1 && (
          <div className="w-px flex-1 bg-[var(--border)]" />
        )}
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
  return (
    <>
      {/* Hero */}
      <Section>
        <SectionHeader
          title="Career"
          subtitle="Over three decades of software engineering and technology leadership — from mainframe development to enterprise architecture and cloud transformation."
        />
        <div className="flex items-center gap-3 text-sm text-[var(--muted-foreground)]">
          <Briefcase className="h-4 w-4" />
          <span>30+ years in technology</span>
          <span className="text-[var(--border)]">·</span>
          <span>{certifications.length} certifications</span>
          <span className="text-[var(--border)]">·</span>
          <span>{milestones.length} key milestones</span>
        </div>
      </Section>

      {/* Timeline */}
      <Section alt>
        <h3 className="mb-10 text-xl font-semibold">Professional Timeline</h3>
        <div className="relative">
          {careerTimeline.map((item, i) => (
            <TimelineItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section>
        <h3 className="mb-8 text-xl font-semibold">Certifications</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <CertificationCard key={cert.name} cert={cert} index={i} />
          ))}
        </div>
      </Section>

      {/* Milestones */}
      <Section alt>
        <h3 className="mb-8 text-xl font-semibold">Key Milestones</h3>
        <div className="max-w-xl">
          {milestones.map((item, i) => (
            <MilestoneItem key={item.year} item={item} index={i} />
          ))}
        </div>
      </Section>
    </>
  );
}
