"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ExternalLink,
  GitBranch,
  MapPin,
  Send,
  Download,
  CheckCircle,
  KeyRound,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/data/site";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.author.email,
    href: `mailto:${siteConfig.author.email}`,
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    value: "holger-schrinner",
    href: siteConfig.author.linkedin,
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "hschrinn",
    href: siteConfig.author.github,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.author.location,
    href: null,
  },
  {
    icon: KeyRound,
    label: "PGP Fingerprint",
    value: siteConfig.author.pgpFingerprint,
    href: null,
  },
];

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, boolean> = {};

    for (const field of ["name", "email", "subject", "message"]) {
      if (!data.get(field)?.toString().trim()) {
        newErrors[field] = true;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  return (
    <Section>
      <SectionHeader
        title="Get in Touch"
        subtitle="Whether you have a question, a collaboration idea, or just want to connect — I'd be happy to hear from you."
      />

      <div className="grid gap-12 lg:grid-cols-5">
        {/* Contact information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2"
        >
          <div className="space-y-6">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              const content = (
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--muted)]">
                    <Icon className="h-5 w-5 text-[var(--muted-foreground)]" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      {link.label}
                    </p>
                    <p className="font-medium">{link.value}</p>
                  </div>
                </div>
              );

              if (link.href) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={
                      link.href.startsWith("mailto")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="block rounded-lg transition-colors hover:bg-[var(--muted)] p-2 -m-2"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={link.label} className="p-2 -m-2">
                  {content}
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Button variant="outline" size="lg" asChild>
              <a href="/cv-holger-schrinner.pdf" download>
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <Card className="p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="mb-4 h-12 w-12 text-green-600 dark:text-green-400" />
                <h3 className="text-xl font-semibold">Message Sent</h3>
                <p className="mt-2 text-[var(--muted-foreground)]">
                  Thank you for reaching out. I&apos;ll get back to you as soon
                  as possible.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    error={errors.name}
                  />
                  <FormField
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    error={errors.email}
                  />
                </div>
                <FormField
                  label="Subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  error={errors.subject}
                />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Your message..."
                    className={`w-full rounded-md border bg-[var(--background)] px-3 py-2 text-sm transition-colors placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] ${
                      errors.message ? "border-red-500" : "border-[var(--border)]"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter a message.
                    </p>
                  )}
                </div>
                <Button type="submit" size="lg">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            )}
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}

function FormField({
  label,
  name,
  type,
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  error?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-md border bg-[var(--background)] px-3 py-2 text-sm transition-colors placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] ${
          error ? "border-red-500" : "border-[var(--border)]"
        }`}
      />
      {error && (
        <p className="mt-1 text-xs text-red-500">Please enter your {label.toLowerCase()}.</p>
      )}
    </div>
  );
}
