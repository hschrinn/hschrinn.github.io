"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/context";

export function CTASection() {
  const { locale, t } = useTranslation();

  return (
    <section className="bg-navy-700 dark:bg-navy-900 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl px-6 text-center lg:px-8"
      >
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          {t.home.cta.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-navy-200">
          {t.home.cta.subtitle}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-white text-navy-700 hover:bg-navy-100 hover:text-navy-800"
          >
            <Link href={`/${locale}/contact`}>
              <Mail className="mr-1 h-4 w-4" />
              {t.home.cta.getInTouch}
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-navy-400 text-white hover:bg-navy-600"
          >
            <Link href="/cv.pdf" target="_blank">
              <Download className="mr-1 h-4 w-4" />
              {t.home.cta.downloadCv}
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
