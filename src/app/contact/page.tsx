import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Holger Schrinner. Reach out for collaboration, speaking engagements, or technology consulting inquiries.",
};

export default function ContactPage() {
  return <ContactContent />;
}
