"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import {
  radarItems,
  type RadarRing,
  type RadarQuadrant,
} from "@/lib/data/radar";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n/context";

const ringOrder: RadarRing[] = ["adopt", "trial", "assess", "hold"];

const ringColors: Record<RadarRing, { dot: string; bg: string; text: string }> =
  {
    adopt: {
      dot: "bg-emerald-600",
      bg: "bg-emerald-600/10",
      text: "text-emerald-700 dark:text-emerald-400",
    },
    trial: {
      dot: "bg-blue-600",
      bg: "bg-blue-600/10",
      text: "text-blue-700 dark:text-blue-400",
    },
    assess: {
      dot: "bg-amber-600",
      bg: "bg-amber-600/10",
      text: "text-amber-700 dark:text-amber-400",
    },
    hold: {
      dot: "bg-slate-500",
      bg: "bg-slate-500/10",
      text: "text-slate-600 dark:text-slate-400",
    },
  };

type FilterKey = "all" | RadarQuadrant;

export function RadarContent() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const { t } = useTranslation();

  const filterOptions: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.radar.filterAll },
    { key: "techniques", label: t.radar.quadrants.techniques },
    { key: "platforms", label: t.radar.quadrants.platforms },
    { key: "tools", label: t.radar.quadrants.tools },
    { key: "languages", label: t.radar.quadrants.languages },
  ];

  const filteredItems =
    activeFilter === "all"
      ? radarItems
      : radarItems.filter((item) => item.quadrant === activeFilter);

  const itemDescriptions = Object.fromEntries(
    t.radar.items.map((item) => [item.name, item.description]),
  );

  return (
    <>
      <Section>
        <SectionHeader title={t.radar.title} subtitle={t.radar.subtitle} />

        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter by quadrant"
        >
          {filterOptions.map((option) => (
            <button
              key={option.key}
              role="tab"
              aria-selected={activeFilter === option.key}
              onClick={() => setActiveFilter(option.key)}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                activeFilter === option.key
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-12"
          >
            {ringOrder.map((ring) => {
              const items = filteredItems.filter((item) => item.ring === ring);
              if (items.length === 0) return null;

              const colors = ringColors[ring];
              const ringT = t.radar.rings[ring];

              return (
                <div key={ring}>
                  <div className="mb-6 flex items-center gap-3">
                    <span
                      className={cn("h-3 w-3 rounded-full", colors.dot)}
                      aria-hidden="true"
                    />
                    <h3 className={cn("text-lg font-semibold", colors.text)}>
                      {ringT.label}
                    </h3>
                    <span className="text-sm text-[var(--muted-foreground)]">
                      — {ringT.description}
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, i) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5"
                      >
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <h4 className="font-medium leading-snug">
                            {item.name}
                          </h4>
                          {item.isNew && (
                            <Badge variant="accent" className="shrink-0">
                              {t.radar.newBadge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                          {itemDescriptions[item.name] ?? item.description}
                        </p>
                        <div className="mt-3">
                          <Badge variant="outline" className="text-xs">
                            {t.radar.quadrants[item.quadrant]}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </Section>

      <Section alt>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ringOrder.map((ring) => {
            const colors = ringColors[ring];
            const ringT = t.radar.rings[ring];
            const count = radarItems.filter(
              (item) => item.ring === ring,
            ).length;

            return (
              <div key={ring} className={cn("rounded-lg p-6", colors.bg)}>
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={cn("h-2.5 w-2.5 rounded-full", colors.dot)}
                    aria-hidden="true"
                  />
                  <h3 className={cn("font-semibold", colors.text)}>
                    {ringT.label}
                  </h3>
                </div>
                <p className="mb-3 text-sm text-[var(--muted-foreground)]">
                  {ringT.description}
                </p>
                <p className={cn("text-2xl font-bold", colors.text)}>
                  {count}
                  <span className="ml-1 text-sm font-normal text-[var(--muted-foreground)]">
                    {count === 1 ? t.radar.technology : t.radar.technologies}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
