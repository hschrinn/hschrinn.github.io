"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/context";

export function Hero() {
  const { locale, t } = useTranslation();

  return (
    <section className="pb-24 pt-32 md:pb-32">
      <div className="mx-auto w-full max-w-5xl px-6 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between md:gap-16">
          <div className="max-w-2xl flex-1">
            <h1 className="text-5xl font-light tracking-tight md:text-6xl lg:text-7xl">
              Holger Schrinner
            </h1>
            <div className="mt-6 h-px w-16 bg-[var(--accent)]" />
            <p className="mt-6 text-lg font-semibold text-[var(--accent)]">
              {t.home.hero.roleBar.split(" · ").slice(0, 2).join(" & ")}
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--muted-foreground)]">
              {t.home.hero.subtitle}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href={`/${locale}/expertise`}>
                  {t.home.hero.exploreWork}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={`/${locale}/contact`}>
                  <Mail className="mr-1.5 h-4 w-4" />
                  {t.home.hero.getInTouch}
                </Link>
              </Button>
            </div>
          </div>
          <div className="shrink-0">
            <div className="relative h-60 w-48 overflow-hidden rounded-lg md:h-72 md:w-56">
              <Image
                src="/images/holger-schrinner.png"
                alt="Holger Schrinner"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
