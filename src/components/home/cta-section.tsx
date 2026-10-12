"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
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
          Let&rsquo;s Connect
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-navy-200">
          Whether you&rsquo;re exploring technology strategy, enterprise
          architecture, or digital transformation&nbsp;&mdash; I&rsquo;m always
          open to meaningful conversations.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-white text-navy-700 hover:bg-navy-100 hover:text-navy-800"
          >
            <Link href="/contact">
              <Mail className="mr-1 h-4 w-4" />
              Get in Touch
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
              Download CV
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
