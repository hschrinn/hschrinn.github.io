import type { Metadata } from "next";
import { AboutContent } from "@/components/about/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior Technology Leader with 20+ years of experience in Enterprise Architecture, AI, High Performance Computing, and Cloud Infrastructure. Based in Germany, internationally experienced.",
};

export default function AboutPage() {
  return <AboutContent />;
}
