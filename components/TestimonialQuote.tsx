import { testimonial } from "@/data/testimonial";
import FadeInSection from "./FadeInSection";

export default function TestimonialQuote() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <FadeInSection className="mx-auto max-w-3xl rounded-3xl bg-deep-pine-teal px-8 py-14 text-center text-warm-paper shadow-xl sm:px-16">
        <span className="font-display text-6xl leading-none text-golden-amber/70">&ldquo;</span>
        <blockquote className="font-display text-2xl italic leading-relaxed sm:text-3xl">
          {testimonial.quote}
        </blockquote>
        <p className="mt-6 text-tag !text-golden-amber/70">
          {testimonial.author} &middot; {testimonial.role}
        </p>
      </FadeInSection>
    </section>
  );
}
