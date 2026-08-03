import Image from "next/image";
import type { Pet } from "@/data/pets";

const statusStyles: Record<Pet["status"], string> = {
  Available: "bg-golden-amber/20 text-sage-mist-ink border-golden-amber/40",
  Pending: "bg-sage-mist/15 text-sage-mist-ink border-sage-mist/40",
  Adopted: "bg-teal-ink/10 text-teal-ink/60 border-teal-ink/20",
};

export default function PetCard({ pet }: { pet: Pet }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-teal-ink/10 bg-white/60 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={pet.image}
          alt={pet.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute right-3 top-3 rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wide ${statusStyles[pet.status]}`}
        >
          {pet.status}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-teal-ink">{pet.name}</h3>
        <p className="mt-1 text-sm text-teal-ink/70">
          {pet.breed} &middot; {pet.age}
        </p>
        <button className="btn-adopt mt-4 w-full !py-2.5 text-sm" type="button">
          Meet {pet.name}
        </button>
      </div>
    </div>
  );
}
