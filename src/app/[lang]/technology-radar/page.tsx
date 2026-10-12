import type { Metadata } from "next";
import { RadarContent } from "@/components/radar/radar-content";

export const metadata: Metadata = {
  title: "Technology Radar",
  description:
    "A curated view of emerging, strategic, and mature technologies — tracking the trends that shape enterprise architecture and technology leadership.",
};

export default function TechnologyRadarPage() {
  return <RadarContent />;
}
