import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/layout/command-palette";
import {
  PersonStructuredData,
  WebsiteStructuredData,
} from "@/components/structured-data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <PersonStructuredData />
        <WebsiteStructuredData />
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
