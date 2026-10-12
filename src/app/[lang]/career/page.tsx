import { Metadata } from "next";
import { CareerContent } from "@/components/career/career-content";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Professional career timeline, certifications, and milestones of Holger Schrinner.",
};

export default function CareerPage() {
  return <CareerContent />;
}
