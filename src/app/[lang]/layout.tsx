import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/layout/command-palette";
import {
  PersonStructuredData,
  WebsiteStructuredData,
} from "@/components/structured-data";
import { LangSync } from "@/components/lang-sync";
import { I18nProvider } from "@/lib/i18n/context";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";

export const metadata: Metadata = {
  title: {
    default: "Holger Schrinner — Technology Leader & Enterprise Architect",
    template: "%s — Holger Schrinner",
  },
  description:
    "Senior Technology Leader specializing in Enterprise Architecture, AI, Cloud Infrastructure, and Digital Transformation. Bridging technology strategy and execution.",
  metadataBase: new URL("https://www.holger-schrinner.de"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Holger Schrinner",
    title: "Holger Schrinner — Technology Leader & Enterprise Architect",
    description:
      "Senior Technology Leader specializing in Enterprise Architecture, AI, Cloud Infrastructure, and Digital Transformation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Holger Schrinner — Technology Leader & Enterprise Architect",
    description:
      "Senior Technology Leader specializing in Enterprise Architecture, AI, Cloud Infrastructure, and Digital Transformation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const dictionary = await getDictionary(lang as Locale);

  return (
    <>
      <LangSync lang={lang} />
      <PersonStructuredData />
      <WebsiteStructuredData />
      <I18nProvider locale={lang as Locale} dictionary={dictionary}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CommandPalette />
      </I18nProvider>
    </>
  );
}
