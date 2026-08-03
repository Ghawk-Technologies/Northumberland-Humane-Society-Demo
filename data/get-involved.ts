// PLACEHOLDER — CLIENT TO PROVIDE REAL DATA
// Ways-to-help copy and links are illustrative. Replace hrefs with real
// donation processor / application form / wishlist URLs.

export interface GetInvolvedTab {
  id: "donate" | "volunteer" | "foster" | "wishlist";
  label: string;
  heading: string;
  body: string;
  bullets: string[];
  cta: { label: string; href: string };
}

export const getInvolvedTabs: GetInvolvedTab[] = [
  {
    id: "donate",
    label: "Donate",
    heading: "Every dollar feeds, shelters, and heals",
    body: "Donations cover food, veterinary care, and shelter upkeep for animals who can't cover it themselves. One-time or monthly gifts both make a real difference.",
    bullets: [
      "One-time or recurring monthly gifts",
      "Donate in memory or in honour of someone",
      "Drop off supplies or shop at the NHS Thrift Store",
    ],
    cta: { label: "Donate Now", href: "#" },
  },
  {
    id: "volunteer",
    label: "Volunteer",
    heading: "Give an afternoon, change a life",
    body: "From walking dogs to socializing cats to helping at events like the Rainbow Bridge Walk 4 Paws, volunteers are the backbone of the shelter.",
    bullets: [
      "Dog walking & cat socialization",
      "Event support (Rainbow Bridge Walk 4 Paws & more)",
      "Thrift store shifts",
    ],
    cta: { label: "Apply to Volunteer", href: "#" },
  },
  {
    id: "foster",
    label: "Foster",
    heading: "Open your home, not forever — just for now",
    body: "Fostering gives animals a break from shelter life while they wait for adoption. NHS provides food and supplies — you provide the couch.",
    bullets: [
      "Short-term & long-term placements available",
      "Supplies and vet care provided by NHS",
      "Great option if you can't adopt but want to help",
    ],
    cta: { label: "Become a Foster", href: "#" },
  },
  {
    id: "wishlist",
    label: "Amazon Wishlist",
    heading: "Shop our wishlist, ship it straight to the shelter",
    body: "Prefer to give supplies instead of cash? Our Amazon Wishlist covers exactly what the shelter needs most, from bedding to enrichment toys.",
    bullets: ["Items ship directly to the shelter", "Updated regularly by shelter staff", "No minimum — every item helps"],
    cta: { label: "View Wishlist", href: "#" },
  },
];
