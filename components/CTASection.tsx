import Link from "next/link";
import FadeInSection from "./FadeInSection";

export default function CTASection({
  heading = "Ready to make a new best friend?",
  subtext = "Browse adoptable animals or lend a hand — every bit of support keeps the shelter running.",
  primary = { href: "/adopt", label: "Adopt a Pet" },
  secondary = { href: "/get-involved", label: "Donate Now" },
}: {
  heading?: string;
  subtext?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-canvas px-4 py-20 sm:px-6">
      <FadeInSection className="mx-auto max-w-2xl text-center">
        <h2 className="text-headline text-3xl sm:text-4xl">{heading}</h2>
        <p className="mt-4 text-lg text-teal-ink/75">{subtext}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href={primary.href} className="btn-adopt">
            {primary.label}
          </Link>
          <Link href={secondary.href} className="btn-donate">
            {secondary.label}
          </Link>
        </div>
      </FadeInSection>
    </section>
  );
}
