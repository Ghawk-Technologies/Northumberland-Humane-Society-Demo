import { partners } from "@/data/partners";
import FadeInSection from "./FadeInSection";

export default function PartnerWall() {
  return (
    <section className="bg-canvas px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeInSection className="text-center">
          <p className="text-tag !flex justify-center">Our Community</p>
          <h2 className="text-headline mt-4 text-2xl sm:text-3xl">
            Backed by neighbours who show up
          </h2>
        </FadeInSection>

        <FadeInSection delay={0.1} className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex h-24 items-center justify-center rounded-2xl border border-teal-ink/10 bg-white/50 px-3 text-center text-sm font-bold text-teal-ink/40 grayscale transition hover:grayscale-0 hover:text-deep-pine-teal hover:border-golden-amber/50"
            >
              {partner.name}
            </div>
          ))}
        </FadeInSection>
        <p className="mt-6 text-center text-xs text-teal-ink/40">
          Placeholder partners — replace with real logo files supplied by NHS.
        </p>
      </div>
    </section>
  );
}
