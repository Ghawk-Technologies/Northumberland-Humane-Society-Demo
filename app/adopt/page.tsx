import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import AdoptGrid from "@/components/AdoptGrid";
import CTASection from "@/components/CTASection";
import FadeInSection from "@/components/FadeInSection";

export const metadata: Metadata = {
  title: "Adopt | Northumberland Humane Society",
};

const steps = [
  {
    title: "Browse & visit",
    body: "Look through our adoptable animals online, then come meet them in person at the shelter.",
  },
  {
    title: "Meet your match",
    body: "Spend time with the animal you're interested in — our staff are there to answer questions.",
  },
  {
    title: "Apply",
    body: "Fill out an adoption application. We review every application to make sure it's the right fit.",
  },
  {
    title: "Bring them home",
    body: "Once approved, finalize the adoption fee and paperwork, and welcome your new best friend home.",
  },
];

export default function AdoptPage() {
  return (
    <>
      <PageHeader
        eyebrow="Adopt"
        title="Find your new best friend"
        subtitle="Every adoption starts with a visit. Here's what to expect."
      />

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {steps.map((step, i) => (
              <FadeInSection key={step.title} delay={i * 0.08}>
                <div className="text-center">
                  <span className="text-stat text-3xl">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-teal-ink">{step.title}</h3>
                  <p className="mt-2 text-sm text-teal-ink/70">{step.body}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <FadeInSection className="mx-auto max-w-xl text-center">
            <p className="text-tag !flex justify-center">Available Now</p>
            <h2 className="text-headline mt-4 text-3xl sm:text-4xl">Meet our animals</h2>
            <p className="mt-3 text-sm text-teal-ink/60">
              Placeholder listings — replace with live, current shelter animals.
            </p>
          </FadeInSection>
          <div className="mt-10">
            <AdoptGrid />
          </div>
        </div>
      </section>

      <CTASection
        heading="Not ready to adopt yet?"
        subtext="Fostering and volunteering are just as vital — and always needed."
        primary={{ href: "/get-involved", label: "See How to Help" }}
        secondary={{ href: "/contact", label: "Ask a Question" }}
      />
    </>
  );
}
