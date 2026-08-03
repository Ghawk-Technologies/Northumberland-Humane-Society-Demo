"use client";

import { useState } from "react";
import { pets, type PetCategory } from "@/data/pets";
import PetCard from "./PetCard";

const tabs: (PetCategory | "All")[] = ["All", "Dogs", "Cats", "Small Animals"];

export default function AdoptGrid() {
  const [active, setActive] = useState<(typeof tabs)[number]>("All");

  const visible = active === "All" ? pets : pets.filter((p) => p.species === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={`rounded-full px-5 py-2 font-body text-sm font-bold transition ${
              active === tab
                ? "bg-burnt-terracotta text-warm-paper"
                : "bg-white/60 text-teal-ink/70 hover:bg-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-center text-teal-ink/60">No animals in this category right now.</p>
      )}
    </div>
  );
}
