import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/motion";
import { BeyondWorkGallery } from "@/components/beyond-work-gallery";
import { hobbies, site } from "@/content/site-data";

export const metadata: Metadata = {
  title: "Beyond Work",
  description: `Photography and sketching by ${site.name} — a running gallery of recent shots and artwork.`,
};

export default function BeyondWorkPage() {
  return (
    <div className="container py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="Beyond Work"
          title="Photography & sketching"
          subtitle="A running, occasionally-updated gallery of what I shoot and draw when I'm away from the keyboard."
        />
      </FadeIn>

      <BeyondWorkGallery hobbies={hobbies} />
    </div>
  );
}
