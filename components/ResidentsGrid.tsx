import Link from "next/link";
import Image from "next/image";
import { petCategories } from "@/data/pets";
import FadeInSection from "./FadeInSection";

export default function ResidentsGrid() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeInSection className="mx-auto max-w-xl text-center">
          <p className="text-tag justify-center !flex">Meet Our Animals</p>
          <h2 className="text-headline mt-4 text-3xl sm:text-4xl">Who&apos;s waiting to meet you</h2>
        </FadeInSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {petCategories.map((category, i) => (
            <FadeInSection key={category.name} delay={i * 0.1}>
              <Link
                href="/adopt"
                className="group relative block h-80 overflow-hidden rounded-3xl shadow-lg"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-ink/85 via-teal-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-warm-paper">
                  <h3 className="font-display text-2xl font-semibold">{category.name}</h3>
                  <p className="mt-1 text-sm text-warm-paper/80">{category.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-golden-amber">
                    Meet our {category.name} <span aria-hidden>&rarr;</span>
                  </span>
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
