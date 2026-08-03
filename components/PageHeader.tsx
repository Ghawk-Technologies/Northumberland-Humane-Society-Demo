import FadeInSection from "./FadeInSection";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-deep-pine-teal px-4 py-20 text-warm-paper sm:px-6 sm:py-24">
      <FadeInSection className="mx-auto max-w-3xl text-center">
        <p className="text-tag !text-golden-amber/80">{eyebrow}</p>
        <h1 className="text-headline mt-4 text-4xl !text-warm-paper sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-warm-paper/80">{subtitle}</p>}
      </FadeInSection>
    </section>
  );
}
