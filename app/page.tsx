import Hero from "@/components/Hero";
import MissionBlurb from "@/components/MissionBlurb";
import ResidentsGrid from "@/components/ResidentsGrid";
import StatsCounter from "@/components/StatsCounter";
import PartnerWall from "@/components/PartnerWall";
import TestimonialQuote from "@/components/TestimonialQuote";
import CTASection from "@/components/CTASection";

// Home page walks through the shelter, one section at a time:
// hero (front step) -> mission (welcome) -> residents (meet them) ->
// stats (the numbers on the wall) -> partners (community board) ->
// testimonial (a note from an adopter) -> CTA (the ask) -> Footer (front desk).
export default function Home() {
  return (
    <>
      <Hero />
      <MissionBlurb />
      <ResidentsGrid />
      <StatsCounter />
      <PartnerWall />
      <TestimonialQuote />
      <CTASection />
    </>
  );
}
