import type { Metadata } from "next";
import { PrivacyContent } from "./privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy and data protection information in compliance with GDPR.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
