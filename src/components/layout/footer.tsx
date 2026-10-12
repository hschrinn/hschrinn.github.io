"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/data/site";

const navigateLinks = siteConfig.nav.slice(0, 5);
const moreLinks = siteConfig.nav.slice(5);

const connectLinks = [
  { label: "LinkedIn", href: siteConfig.author.linkedin, external: true },
  { label: "GitHub", href: siteConfig.author.github, external: true },
  { label: "Email", href: `mailto:${siteConfig.author.email}`, external: true },
];

const legalLinks = [
  { label: "Impressum", href: "/impressum" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Branding column */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-[var(--foreground)]"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
              {siteConfig.author.tagline}
            </p>
          </div>

          {/* Navigate column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3">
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

          {/* More column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              More
            </h3>
            <ul className="mt-4 space-y-3">
              {moreLinks.map((item) => (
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

          {/* Connect column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3">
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

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-xs text-[var(--muted-foreground)]">
            &copy; 2025 {siteConfig.name}. All rights reserved.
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
