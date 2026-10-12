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
import { useTranslation } from "@/lib/i18n/context";

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const { t } = useTranslation();

  const contactLinks = [
    {
      icon: Mail,
      label: t.contact.labels.email,
      value: siteConfig.author.email,
      href: `mailto:${siteConfig.author.email}`,
    },
    {
      icon: ExternalLink,
      label: t.contact.labels.linkedin,
      value: "holger-schrinner",
      href: siteConfig.author.linkedin,
    },
    {
      icon: GitBranch,
      label: t.contact.labels.github,
      value: "hschrinn",
      href: siteConfig.author.github,
    },
    {
      icon: MapPin,
      label: t.contact.labels.location,
      value: siteConfig.author.location,
      href: null,
    },
    {
      icon: KeyRound,
      label: t.contact.labels.pgpFingerprint,
      value: siteConfig.author.pgpFingerprint,
      href: null,
    },
  ];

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

  const errorMessages: Record<string, string> = {
    name: t.contact.form.errorName,
    email: t.contact.form.errorEmail,
    subject: t.contact.form.errorSubject,
    message: t.contact.form.errorMessage,
  };

  return (
    <Section>
      <SectionHeader title={t.contact.title} subtitle={t.contact.subtitle} />

      <div className="grid gap-12 lg:grid-cols-5">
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
                    target={
                      link.href.startsWith("mailto") ? undefined : "_blank"
                    }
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
                {t.contact.downloadCv}
              </a>
            </Button>
          </div>
        </motion.div>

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
                <h3 className="text-xl font-semibold">{t.contact.form.sent}</h3>
                <p className="mt-2 text-[var(--muted-foreground)]">
                  {t.contact.form.sentDescription}
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setSubmitted(false)}
                >
                  {t.contact.form.sendAnother}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label={t.contact.form.name}
                    name="name"
                    type="text"
                    placeholder={t.contact.form.namePlaceholder}
                    error={errors.name}
                    errorMessage={errorMessages.name}
                  />
                  <FormField
                    label={t.contact.form.email}
                    name="email"
                    type="email"
                    placeholder={t.contact.form.emailPlaceholder}
                    error={errors.email}
                    errorMessage={errorMessages.email}
                  />
                </div>
                <FormField
                  label={t.contact.form.subject}
                  name="subject"
                  type="text"
                  placeholder={t.contact.form.subjectPlaceholder}
                  error={errors.subject}
                  errorMessage={errorMessages.subject}
                />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={t.contact.form.messagePlaceholder}
                    className={`w-full rounded-md border bg-[var(--background)] px-3 py-2 text-sm transition-colors placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] ${
                      errors.message
                        ? "border-red-500"
                        : "border-[var(--border)]"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">
                      {errorMessages.message}
                    </p>
                  )}
                </div>
                <Button type="submit" size="lg">
                  <Send className="h-4 w-4" />
                  {t.contact.form.send}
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
  errorMessage,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  error?: boolean;
  errorMessage: string;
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
      {error && <p className="mt-1 text-xs text-red-500">{errorMessage}</p>}
    </div>
  );
}
