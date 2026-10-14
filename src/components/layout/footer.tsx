"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/data/site";

export function Footer() {
  const { locale, t } = useTranslation();

  const navigateLinks = [
    { label: t.common.nav.about, href: `/${locale}/about` },
    { label: t.common.nav.expertise, href: `/${locale}/expertise` },
    { label: t.common.nav.career, href: `/${locale}/career` },
    { label: t.common.nav.projects, href: `/${locale}/projects` },
    { label: t.common.nav.radar, href: `/${locale}/technology-radar` },
    { label: t.common.nav.contact, href: `/${locale}/contact` },
  ];

  const connectLinks = [
    { label: "LinkedIn", href: siteConfig.author.linkedin, external: true },
    { label: "GitHub", href: siteConfig.author.github, external: true },
    {
      label: "Email",
      href: `mailto:${siteConfig.author.email}`,
      external: true,
    },
  ];

  const legalLinks = [
    { label: t.common.footer.impressum, href: `/${locale}/impressum` },
    { label: t.common.footer.privacy, href: `/${locale}/privacy` },
  ];

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link
              href={`/${locale}`}
              className="text-lg font-medium tracking-tight text-[var(--foreground)]"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
              {t.common.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[var(--foreground)]">
              {t.common.footer.navigate}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigateLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[var(--foreground)]">
              {t.common.footer.connect}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {connectLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-xs text-[var(--muted-foreground)]">
            {t.common.footer.copyright.replace("{name}", siteConfig.name)}
          </p>
          <div className="flex gap-6">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
