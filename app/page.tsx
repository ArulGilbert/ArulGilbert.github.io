import { Hero } from "@/components/sections/hero";
import { TrailDivider } from "@/components/trail-divider";
import {
  StatsSection,
  ExpertiseSection,
  FeaturedProjects,
  HighlightsSection,
  ContactCTA,
} from "@/components/sections/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <ExpertiseSection />
      <TrailDivider />
      <FeaturedProjects />
      <HighlightsSection />
      <TrailDivider />
      <ContactCTA />
    </>
  );
}
