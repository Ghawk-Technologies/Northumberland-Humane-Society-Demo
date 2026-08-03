import FadeInSection from "./FadeInSection";

export default function MissionBlurb() {
  return (
    <section className="bg-canvas px-4 py-20 sm:px-6">
      <FadeInSection className="mx-auto max-w-2xl text-center">
        <p className="text-tag justify-center !flex">Our Mission</p>
        <h2 className="text-headline mt-4 text-3xl sm:text-4xl">
          Every animal deserves a second chance.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-teal-ink/80">
          Since 1966, Northumberland Humane Society has cared for the county&apos;s
          animals in need — through rescue, adoption, animal control, and community
          pet-aid programs. Every dog, cat, and small animal that comes through our
          doors gets a warm bed, a full bowl, and a real shot at finding home.
        </p>
      </FadeInSection>
    </section>
  );
}
