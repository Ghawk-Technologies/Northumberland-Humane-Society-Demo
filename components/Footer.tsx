import Link from "next/link";

const quickLinks = [
  { href: "/adopt", label: "Adopt" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const getInvolvedLinks = [
  { href: "/get-involved", label: "Donate" },
  { href: "/get-involved", label: "Volunteer" },
  { href: "/get-involved", label: "Foster" },
  { href: "/get-involved", label: "Amazon Wishlist" },
];

export default function Footer() {
  return (
    <footer className="bg-deep-pine-teal text-warm-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold">Northumberland Humane Society</p>
          <p className="mt-3 text-sm leading-relaxed text-warm-paper/75">
            Making new best friends since 1966 — rescue, adoption, and animal care for
            Northumberland County, Ontario.
          </p>
        </div>

        <div>
          <p className="text-tag !text-warm-paper/60">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-warm-paper/85 transition hover:text-golden-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-tag !text-warm-paper/60">Get Involved</p>
          <ul className="mt-3 space-y-2 text-sm">
            {getInvolvedLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-warm-paper/85 transition hover:text-golden-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-tag !text-warm-paper/60">Visit Us</p>
          <address className="mt-3 space-y-1 text-sm not-italic text-warm-paper/85">
            <p>[Placeholder] 123 Shelter Road</p>
            <p>Cobourg, ON, Canada</p>
            <p>Tue–Sat, 11am–4pm</p>
            <p className="pt-1">
              <a href="tel:+19055551234" className="hover:text-golden-amber">
                (905) 555-1234
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-warm-paper/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-warm-paper/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>&copy; {new Date().getFullYear()} Northumberland Humane Society. Registered Charity No. [Placeholder].</p>
          <p>Pitch/demo redesign — not the live site.</p>
        </div>
      </div>
    </footer>
  );
}
