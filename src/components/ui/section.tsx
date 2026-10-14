"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  alt?: boolean;
  id?: string;
}

export function Section({ children, className, alt, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28",
        alt && "bg-[var(--section-alt)]",
        className
      )}
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 h-px w-12 bg-[var(--accent)]" />
      {subtitle && (
        <p className="mt-6 max-w-2xl text-lg text-[var(--muted-foreground)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
