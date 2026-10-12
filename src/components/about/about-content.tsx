"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function Paragraph({
  children,
  index = 0,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  return (
    <motion.p
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      className="text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg md:leading-8"
    >
      {children}
    </motion.p>
  );
}

export function AboutContent() {
  return (
    <main>
      {/* Hero / Biography */}
      <Section className="pt-32 md:pt-40">
        <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-16 lg:gap-20">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative h-56 w-56 overflow-hidden rounded-full ring-1 ring-[var(--border)] md:h-64 md:w-64">
              <Image
                src="/images/holger-schrinner.png"
                alt="Holger Schrinner"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Bio */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
                About
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                Holger Schrinner
              </h1>
              <p className="mt-2 text-lg text-[var(--muted-foreground)]">
                Senior Technology Leader &amp; Enterprise Architect
              </p>
            </motion.div>

            <div className="space-y-5">
              <Paragraph index={0}>
                I am a software engineer at heart — software development has
                been my passion from the very beginning. Over more than twenty
                years in enterprise technology, I have built my career at the
                intersection of strategy and execution — designing architectures
                that work in the real world, leading teams through complex
                transformations, and ensuring that technology investments deliver
                measurable business value.
              </Paragraph>

              <Paragraph index={1}>
                My experience spans enterprise architecture, artificial
                intelligence, high-performance computing, cloud infrastructure,
                and digital transformation. I have worked across industries and
                organisational scales, from hands-on systems engineering to
                enterprise-wide architecture governance.
              </Paragraph>

              <Paragraph index={2}>
                I live with my wife Claudia and my son Thore near Reutlingen /
                Stuttgart in southern Germany. Outside of work, you will find me
                on the soccer pitch, at the gym, or tinkering with anything
                related to computers and technology.
              </Paragraph>
            </div>
          </div>
        </div>
      </Section>

      {/* Leadership Philosophy */}
      <Section alt>
        <SectionHeader
          title="Leadership Philosophy"
          subtitle="Pragmatic, delivery-focused, and people-centred."
        />

        <div className="max-w-3xl space-y-5">
          <Paragraph index={0}>
            I believe that effective technology leadership starts with
            listening — understanding the business problem before reaching for
            a technical solution. The best architectures are those that emerge
            from close collaboration between technology and business
            stakeholders, not from ivory-tower design exercises.
          </Paragraph>

          <Paragraph index={1}>
            My approach balances strategic vision with hands-on pragmatism. I
            set direction through architecture principles and governance
            frameworks, then empower teams to make good decisions within those
            guardrails. The goal is always to create clarity, reduce
            unnecessary complexity, and accelerate the path from idea to
            value.
          </Paragraph>

          <Paragraph index={2}>
            I invest heavily in people — mentoring emerging architects,
            building communities of practice, and fostering a culture where
            technical excellence and continuous learning are expected, not
            optional. Technology moves fast; the organisations that thrive are
            those whose people can adapt.
          </Paragraph>
        </div>
      </Section>

      {/* Technology Vision */}
      <Section>
        <SectionHeader
          title="Technology Vision"
          subtitle="Where enterprise technology is heading — and what it means."
        />

        <div className="max-w-3xl space-y-5">
          <Paragraph index={0}>
            We are in the early stages of a fundamental shift in how
            enterprises build and operate technology. The convergence of
            artificial intelligence, cloud-native platforms, and modern
            engineering practices is reshaping what is possible — and what is
            expected.
          </Paragraph>

          <Paragraph index={1}>
            AI is moving from experimental to essential. The organisations that
            succeed will be those that treat AI not as a separate initiative
            but as a capability woven into their architecture — with proper
            governance, data foundations, and integration patterns. Enterprise
            architecture has never been more relevant: someone needs to ensure
            these powerful new capabilities are adopted responsibly and at
            scale.
          </Paragraph>

          <Paragraph index={2}>
            Platform thinking is replacing project thinking. Internal developer
            platforms, self-service infrastructure, and API-first design are
            becoming the default. The role of technology leadership is
            evolving from building systems to building the platforms that
            enable others to build systems — faster, safer, and more
            consistently.
          </Paragraph>

          <Paragraph index={3}>
            At the same time, fundamentals still matter. Security, resilience,
            cost discipline, and operational excellence remain the foundation
            on which everything else depends. The exciting new capabilities
            only create value when they stand on solid ground.
          </Paragraph>
        </div>
      </Section>

      {/* Personal Mission */}
      <Section alt>
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
              Mission
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Bridging Technology Strategy
              <br />
              and Execution
            </h2>
            <p className="text-lg leading-relaxed text-[var(--muted-foreground)]">
              My mission is to help organisations make better technology
              decisions — and then execute on them. I translate complexity into
              clarity, align technology investments with business outcomes, and
              build the architectural foundations that allow organisations to
              move with both speed and confidence.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button variant="default" size="lg">
                  Get in Touch
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>
    </main>
  );
}
