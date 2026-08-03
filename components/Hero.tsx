"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-deep-pine-teal">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=1920&auto=format&fit=crop')",
        }}
        role="img"
        aria-label="A happy rescue dog on an outdoor trail"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-pine-teal via-deep-pine-teal/60 to-deep-pine-teal/10" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20"
      >
        <p className="text-tag !text-golden-amber">Northumberland County, Ontario · Since 1966</p>
        <h1 className="text-headline mt-4 max-w-2xl text-4xl !text-warm-paper sm:text-5xl md:text-6xl">
          Making new best friends since 1966.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-warm-paper/85">
          Rescue, adoption, and animal care for the whole county — thanks to a community
          that shows up for animals who can&apos;t ask for help themselves.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/adopt" className="btn-adopt">
            Adopt a Pet
          </Link>
          <Link href="/get-involved" className="btn-donate">
            Donate Now
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
