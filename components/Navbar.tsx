"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/adopt", label: "Adopt" },
  { href: "/about", label: "About" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-deep-pine-teal text-warm-paper shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold" onClick={() => setOpen(false)}>
          <PawIcon />
          <span className="leading-tight">
            Northumberland
            <br className="sm:hidden" /> Humane Society
          </span>
        </Link>

        <nav className="hidden items-center gap-7 font-body text-sm md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="opacity-90 transition hover:opacity-100 hover:text-golden-amber">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/get-involved" className="btn-outline !px-5 !py-2 text-sm">
            Donate
          </Link>
          <Link href="/adopt" className="btn-adopt !px-5 !py-2 text-sm">
            Adopt
          </Link>
        </div>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 bg-warm-paper transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-warm-paper transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-warm-paper transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-warm-paper/15 px-4 pb-5 md:hidden">
          <nav className="flex flex-col gap-4 pt-4 font-body text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="opacity-90 hover:opacity-100">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex gap-3">
            <Link href="/get-involved" className="btn-outline flex-1 !px-4 !py-2 text-sm" onClick={() => setOpen(false)}>
              Donate
            </Link>
            <Link href="/adopt" className="btn-adopt flex-1 !px-4 !py-2 text-sm" onClick={() => setOpen(false)}>
              Adopt
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function PawIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="15" r="5.2" fill="#E2A33D" />
      <circle cx="5.5" cy="8" r="2.1" fill="#E2A33D" />
      <circle cx="18.5" cy="8" r="2.1" fill="#E2A33D" />
      <circle cx="8.3" cy="4.2" r="1.9" fill="#E2A33D" />
      <circle cx="15.7" cy="4.2" r="1.9" fill="#E2A33D" />
    </svg>
  );
}
