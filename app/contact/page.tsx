import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import FadeInSection from "@/components/FadeInSection";

export const metadata: Metadata = {
  title: "Contact | Northumberland Humane Society",
};

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Friday", time: "11:00am – 4:00pm" },
  { day: "Saturday", time: "11:00am – 3:00pm" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you"
        subtitle="Questions about adoption, animal control, or a found pet? Reach out."
      />

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <FadeInSection>
            <h2 className="text-headline text-2xl sm:text-3xl">Send a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </FadeInSection>

          <FadeInSection delay={0.1} className="space-y-8">
            <div>
              <p className="text-tag">Address</p>
              <p className="mt-2 text-teal-ink/80">
                [Placeholder] 123 Shelter Road
                <br />
                Cobourg, ON, Canada K9A 0A0
              </p>
            </div>

            <div>
              <p className="text-tag">Hours</p>
              <dl className="mt-2 space-y-1 text-sm text-teal-ink/80">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt>{h.day}</dt>
                    <dd className="font-mono">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="text-tag">Phone &amp; Email</p>
              <p className="mt-2 text-teal-ink/80">
                <a href="tel:+19055551234" className="hover:text-burnt-terracotta">
                  (905) 555-1234
                </a>
                <br />
                <a href="mailto:info@northumberlandhs.com" className="hover:text-burnt-terracotta">
                  info@northumberlandhs.com
                </a>
              </p>
            </div>

            <div className="flex h-48 items-center justify-center rounded-3xl border border-dashed border-teal-ink/20 bg-sage-mist/10 text-sm text-teal-ink/50">
              Map placeholder — embed real location once address is confirmed.
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
