import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/motion";
import { updates } from "@/content/site-data";

export const metadata: Metadata = {
  title: "Updates",
  description: "Short, dated updates from Arul Gilbert on what he's shipping, learning, and working on.",
};

export default function UpdatesPage() {
  return (
    <div className="container py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="Updates"
          title="What I've been up to"
          subtitle="Short notes posted every week or two — no fixed format, just what I shipped, learned, or am working on."
        />
      </FadeIn>

      <div className="relative ml-3 max-w-2xl border-l border-border pl-8">
        {updates.map((u, i) => (
          <FadeIn key={`${u.date}-${u.title}`} delay={i * 0.05} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[2.34rem] top-1 h-3 w-3 rounded-full bg-brand-gradient ring-4 ring-background" aria-hidden />
            <p className="font-display text-sm font-bold text-primary">{u.date}</p>
            <h3 className="mt-1 font-display text-lg font-semibold">{u.title}</h3>
            <p className="mt-1 text-muted-foreground">{u.text}</p>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
