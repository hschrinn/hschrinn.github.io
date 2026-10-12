import type { Metadata } from "next";
import { ImpressumContent } from "./impressum-content";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum und rechtliche Angaben gemäß § 5 TMG.",
};

export default function ImpressumPage() {
  return <ImpressumContent />;
}
