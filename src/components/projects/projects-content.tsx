"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/data/projects";
import { useTranslation } from "@/lib/i18n/context";

function ImpactMetric({ value, index }: { value: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
      className="flex items-center gap-2 rounded-md bg-[var(--muted)] px-3 py-2"
    >
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
      <span className="text-sm font-medium">{value}</span>
    </motion.div>
  );
}

function ProjectCard({
  project,
  projectT,
  headings,
  index,
}: {
  project: (typeof projects)[number];
  projectT: {
    title: string;
    category: string;
    challenge: string;
    approach: string;
    architecture: string;
    outcome: string;
    impact: readonly string[];
  };
  headings: {
    challenge: string;
    approach: string;
    architecture: string;
    outcome: string;
    impact: string;
  };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <CardContent className="p-0">
          <div className="border-b border-[var(--border)] bg-[var(--muted)] px-6 py-4">
            <Badge variant="accent" className="mb-2">
              {projectT.category}
            </Badge>
            <h3 className="text-xl font-semibold">{projectT.title}</h3>
          </div>

          <div className="space-y-6 p-6">
            {(
              [
                [headings.challenge, projectT.challenge],
                [headings.approach, projectT.approach],
                [headings.architecture, projectT.architecture],
                [headings.outcome, projectT.outcome],
              ] as const
            ).map(([heading, text]) => (
              <div key={heading}>
                <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {heading}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {text}
                </p>
              </div>
            ))}

            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {headings.impact}
              </h4>
              <div className="flex flex-wrap gap-2">
                {projectT.impact.map((metric, i) => (
                  <ImpactMetric key={metric} value={metric} index={i} />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-5">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ProjectsContent() {
  const { t } = useTranslation();

  return (
    <Section>
      <SectionHeader title={t.projects.title} subtitle={t.projects.subtitle} />
      <div className="space-y-10">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            projectT={t.projects.items[i]}
            headings={t.projects.headings}
            index={i}
          />
        ))}
      </div>
    </Section>
  );
}
