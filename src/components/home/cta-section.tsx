"use client";

import Link from "next/link";
import { Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/context";

export function CTASection() {
  const { locale, t } = useTranslation();

  return (
    <section className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight">
          {t.home.cta.title}
        </h2>
        <div className="mt-4 h-px w-12 bg-[var(--accent)]" />
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--muted-foreground)]">
          {t.home.cta.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href={`/${locale}/contact`}>
              <Mail className="mr-1.5 h-4 w-4" />
              {t.home.cta.getInTouch}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/cv.pdf" target="_blank">
              <Download className="mr-1.5 h-4 w-4" />
              {t.home.cta.downloadCv}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
