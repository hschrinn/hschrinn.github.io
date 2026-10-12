import type { Metadata } from "next";
import { ExpertiseContent } from "@/components/expertise/expertise-content";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Deep expertise in Enterprise Architecture, Artificial Intelligence, HPC, Cloud Infrastructure, Digital Transformation, Innovation, Automation, and Technology Consulting.",
};

export default function ExpertisePage() {
  return <ExpertiseContent />;
}
