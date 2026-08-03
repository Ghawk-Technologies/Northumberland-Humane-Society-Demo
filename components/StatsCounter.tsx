"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { stats } from "@/data/stats";
import FadeInSection from "./FadeInSection";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="text-stat text-4xl sm:text-5xl">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="bg-deep-pine-teal px-4 py-20 sm:px-6">
      <FadeInSection className="mx-auto max-w-6xl">
        <p className="text-tag !flex justify-center !text-golden-amber/70">Our Impact</p>
        <div className="mt-8 grid gap-10 text-center sm:grid-cols-2 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm text-warm-paper/75">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-warm-paper/45">
          * Placeholder figures — to be replaced with NHS&apos;s real annual data.
        </p>
      </FadeInSection>
    </section>
  );
}
