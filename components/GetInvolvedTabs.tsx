"use client";

import { useState } from "react";
import { getInvolvedTabs } from "@/data/get-involved";

export default function GetInvolvedTabs() {
  const [active, setActive] = useState(getInvolvedTabs[0].id);
  const current = getInvolvedTabs.find((t) => t.id === active)!;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {getInvolvedTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`rounded-full px-5 py-2 font-body text-sm font-bold transition ${
              active === tab.id
                ? "bg-deep-pine-teal text-warm-paper"
                : "bg-white/60 text-teal-ink/70 hover:bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-teal-ink/10 bg-white/60 p-8 text-center sm:p-12">
        <h2 className="text-headline text-2xl sm:text-3xl">{current.heading}</h2>
        <p className="mt-4 text-teal-ink/75">{current.body}</p>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-teal-ink/70">
          {current.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <span className="text-burnt-terracotta">&bull;</span>
              {bullet}
            </li>
          ))}
        </ul>
        <a href={current.cta.href} className="btn-adopt mt-8 inline-flex">
          {current.cta.label}
        </a>
      </div>
    </div>
  );
}
