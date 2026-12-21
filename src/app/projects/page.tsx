import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { Container, PageHeader } from "@/components/ui";
import { ProjectExplorer } from "@/components/project-explorer";

export const metadata: Metadata = { title: "Projects", description: "Portfolio of AI, agentic LLM, machine learning, forecasting, optimization and analytics projects.", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects" intro="AI, machine learning, forecasting, optimization and analytics work. Search or filter, then open any project for its case study." />
      <Container className="py-10"><ProjectExplorer projects={getProjects()} /></Container>
    </>
  );
}
