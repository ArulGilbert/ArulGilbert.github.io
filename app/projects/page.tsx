import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/motion";
import { projects } from "@/content/site-data";
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies: a multilingual telephony voice agent, a RAG-based chatbot platform, a retail behavioral analytics computer vision pipeline, an MCP agentic pipeline, and a CLIP-based visual search system.",
};

export default function ProjectsPage() {
  return (
    <div className="container py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="Projects"
          title="Case studies"
          subtitle="Challenge → solution → architecture → outcome. Every project below shipped to production."
        />
      </FadeIn>
      <ProjectsGrid projects={projects} />
    </div>
  );
}
