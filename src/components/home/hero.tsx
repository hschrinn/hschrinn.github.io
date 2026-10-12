"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/context";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export function Hero() {
  const { locale, t } = useTranslation();

  const stats = [
    { value: "30+", label: t.home.hero.stats.experience },
    { value: "9", label: t.home.hero.stats.expertiseAreas },
    { value: "8+", label: t.home.hero.stats.companies },
    { value: "4", label: t.home.hero.stats.keyProjects },
  ];

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] opacity-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 lg:px-8">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]"
            >
              {t.home.hero.roleBar}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              {t.home.hero.title}{" "}
              <span className="text-[var(--accent)]">
                {t.home.hero.titleAccent}
              </span>{" "}
              {t.home.hero.titleEnd}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)] md:text-xl"
            >
              {t.home.hero.subtitle}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start"
            >
              <Button asChild size="lg">
                <Link href={`/${locale}/expertise`}>
                  {t.home.hero.exploreWork}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={`/${locale}/contact`}>
                  <Mail className="mr-1 h-4 w-4" />
                  {t.home.hero.getInTouch}
                </Link>
              </Button>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="flex shrink-0 items-center justify-center"
          >
            <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-[var(--border)] md:h-64 md:w-64">
              <Image
                src="/images/holger-schrinner.png"
                alt="Holger Schrinner"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-20 grid grid-cols-2 gap-8 border-t border-[var(--border)] pt-10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold tracking-tight md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
