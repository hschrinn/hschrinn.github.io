"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { expertiseAreas } from "@/lib/data/expertise";
import { Section, SectionHeader } from "@/components/ui/section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ExpertiseContent() {
  const [expanded, setExpanded] = useState<string | null>(null);

  function toggle(slug: string) {
    setExpanded((prev) => (prev === slug ? null : slug));
  }

  return (
    <main>
      <Section className="pt-32 md:pt-40">
        <SectionHeader
          title="Areas of Expertise"
          subtitle="Two decades of experience across enterprise architecture, infrastructure, AI, and digital transformation — with the depth to advise and the hands-on knowledge to deliver."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseAreas.map((area, i) => {
            const Icon = area.icon;
            const isOpen = expanded === area.slug;

            return (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Card
                  className={cn(
                    "group flex h-full cursor-pointer flex-col transition-colors duration-200 hover:border-[var(--accent)]",
                    isOpen && "border-[var(--accent)]"
                  )}
                  onClick={() => toggle(area.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(area.slug);
                    }
                  }}
                  aria-expanded={isOpen}
                >
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--muted)]">
                        <Icon className="h-5 w-5 text-[var(--accent)]" />
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-[var(--muted-foreground)] transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </div>
                    <CardTitle className="text-lg">{area.title}</CardTitle>
                    <CardDescription className="mt-1 leading-relaxed">
                      {area.summary}
                    </CardDescription>
                  </CardHeader>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <CardContent className="space-y-4">
                          <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                            {area.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {area.capabilities.map((cap) => (
                              <Badge key={cap} variant="muted">
                                {cap}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>
    </main>
  );
}
