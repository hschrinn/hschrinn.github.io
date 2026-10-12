import { Metadata } from "next";
import { ProjectsContent } from "@/components/projects/projects-content";

export const metadata: Metadata = {
  title: "Projects & Impact",
  description:
    "Selected projects and case studies demonstrating enterprise-scale technology impact.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
