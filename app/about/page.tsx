import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import FadeInSection from "@/components/FadeInSection";
import CTASection from "@/components/CTASection";
import { history } from "@/data/history";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About | Northumberland Humane Society",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Sixty years of second chances"
        subtitle="Northumberland Humane Society has served the animals and people of Northumberland County since 1966."
      />

      <section className="px-4 py-20 sm:px-6">
        <FadeInSection className="mx-auto max-w-2xl text-center">
          <h2 className="text-headline text-3xl sm:text-4xl">Our Mission</h2>
          <p className="mt-5 text-lg leading-relaxed text-teal-ink/80">
            We rescue, rehabilitate, and rehome animals in need across Northumberland
            County — while supporting the community through animal control services,
            pet aid programs, and a thrift store that keeps it all running. We believe
            every animal deserves compassion, and every neighbour deserves a partner in
            caring for them.
          </p>
        </FadeInSection>

        <FadeInSection delay={0.1} className="mx-auto mt-12 max-w-4xl">
          <div className="relative h-64 overflow-hidden rounded-3xl shadow-lg sm:h-80">
            <Image
              src="https://images.unsplash.com/photo-1444212477490-ca407925329e?q=80&w=1600&auto=format&fit=crop"
              alt="Three rescued puppies waiting to be adopted"
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
        </FadeInSection>
      </section>

      <section className="bg-canvas px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <FadeInSection className="text-center">
            <p className="text-tag !flex justify-center">Our History</p>
            <h2 className="text-headline mt-4 text-3xl sm:text-4xl">Since 1966</h2>
          </FadeInSection>

          <div className="mt-14 space-y-10 border-l-2 border-sage-mist/40 pl-8">
            {history.map((milestone, i) => (
              <FadeInSection key={milestone.year} delay={i * 0.06} className="relative">
                <span className="absolute -left-[38px] top-1 h-3 w-3 rounded-full bg-burnt-terracotta" />
                <span className="text-stat text-xl">{milestone.year}</span>
                <h3 className="mt-1 font-display text-xl font-semibold text-teal-ink">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-teal-ink/70">{milestone.body}</p>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <FadeInSection className="mx-auto max-w-3xl rounded-3xl border border-sage-mist/30 bg-sage-mist/10 p-10 text-center">
          <p className="text-tag !flex justify-center">Land Acknowledgment</p>
          <p className="mt-4 leading-relaxed text-teal-ink/80">
            Northumberland Humane Society operates on the traditional territory of the
            Mississauga Anishinaabe, within the treaty lands and territory of the
            Williams Treaties First Nations. We are grateful for the opportunity to
            care for the animals of this land and are committed to honouring its
            history.
            <br />
            <span className="mt-2 block text-xs text-teal-ink/50">
              [Placeholder — confirm exact wording and nations with the client before publishing.]
            </span>
          </p>
        </FadeInSection>
      </section>

      <section className="bg-canvas px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <FadeInSection className="text-center">
            <p className="text-tag !flex justify-center">Our Team</p>
            <h2 className="text-headline mt-4 text-3xl sm:text-4xl">The people behind the mission</h2>
          </FadeInSection>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {team.map((member, i) => (
              <FadeInSection key={member.name} delay={i * 0.06} className="text-center">
                <div className="mx-auto h-28 w-28 rounded-full bg-sage-mist/25" aria-hidden />
                <p className="mt-4 font-display font-semibold text-teal-ink">{member.name}</p>
                <p className="text-sm text-teal-ink/60">{member.role}</p>
              </FadeInSection>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-teal-ink/40">
            Placeholder team — replace with real staff photos, names, and roles.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
