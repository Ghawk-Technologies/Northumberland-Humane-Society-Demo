// PLACEHOLDER — CLIENT TO PROVIDE REAL DATA
// Replace every entry with real, current animals available for adoption.
// Photos are Unsplash stand-ins, not actual shelter residents.

export type PetCategory = "Dogs" | "Cats" | "Small Animals";

export interface Pet {
  id: string;
  name: string;
  species: PetCategory;
  breed: string;
  age: string;
  image: string;
  status: "Available" | "Pending" | "Adopted";
}

export const pets: Pet[] = [
  {
    id: "dog-1",
    name: "Biscuit",
    species: "Dogs",
    breed: "Jack Russell Mix",
    age: "2 years",
    image:
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "dog-2",
    name: "Ranger",
    species: "Dogs",
    breed: "Golden Retriever Mix",
    age: "4 years",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "dog-3",
    name: "Maple",
    species: "Dogs",
    breed: "Border Collie Mix",
    age: "1 year",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=800&auto=format&fit=crop",
    status: "Pending",
  },
  {
    id: "cat-1",
    name: "Clementine",
    species: "Cats",
    breed: "Domestic Longhair",
    age: "3 years",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "cat-2",
    name: "Shadow",
    species: "Cats",
    breed: "Tuxedo",
    age: "5 years",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "cat-3",
    name: "Willow",
    species: "Cats",
    breed: "Tabby",
    age: "8 months",
    image:
      "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "small-1",
    name: "Clover",
    species: "Small Animals",
    breed: "Holland Lop Rabbit",
    age: "1 year",
    image:
      "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "small-2",
    name: "Pip",
    species: "Small Animals",
    breed: "Hamster",
    age: "6 months",
    image:
      "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?q=80&w=800&auto=format&fit=crop",
    status: "Available",
  },
];

export const petCategories: { name: PetCategory; blurb: string; image: string }[] = [
  {
    name: "Dogs",
    blurb: "Loyal companions of every size, waiting for a yard to run in.",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Cats",
    blurb: "Independent spirits looking for a warm windowsill to call home.",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Small Animals",
    blurb: "Rabbits, guinea pigs, and more — small in size, big in personality.",
    image:
      "https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop",
  },
];
