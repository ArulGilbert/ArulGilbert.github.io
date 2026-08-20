import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/motion";
import { about, site } from "@/content/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "The career journey of Arul Gilbert — from Physics graduate to AI-ML Engineer building RAG, agentic, voice, and computer vision systems in production.",
};

export default function AboutPage() {
  return (
    <div className="container py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="About Me"
          title="From Physics graduate to AI-ML Engineer"
          subtitle={site.title}
        />
      </FadeIn>

      <FadeIn className="max-w-2xl">
        <div className="space-y-5 text-[15px] leading-relaxed text-muted-foreground">
          {about.story.map((p, i) => (
            <p key={i} className={i === 0 ? "text-foreground" : undefined}>{p}</p>
          ))}
        </div>

        <h3 className="mt-12 font-display text-xl font-semibold">Leadership style</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{about.leadership}</p>
      </FadeIn>
    </div>
  );
}
