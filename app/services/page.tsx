import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import FadeInSection from "@/components/FadeInSection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services | Northumberland Humane Society",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="How we serve Northumberland County"
        subtitle="Beyond adoption, NHS runs the programs that keep the county's animals — and their people — cared for."
      />

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <FadeInSection key={service.title} delay={i * 0.06}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-3xl border border-teal-ink/10 bg-white/60 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-xl font-semibold text-teal-ink">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm text-teal-ink/70">{service.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-burnt-terracotta">
                  Learn more <span aria-hidden className="transition group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </section>
    </>
  );
}
