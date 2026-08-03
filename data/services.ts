// PLACEHOLDER — CLIENT TO PROVIDE REAL DATA
// Descriptions are illustrative. Replace with NHS's real program details.

export interface Service {
  title: string;
  body: string;
  href: string;
}

export const services: Service[] = [
  {
    title: "Adoption",
    body: "Browse adoptable dogs, cats, and small animals and find your new best friend.",
    href: "/adopt",
  },
  {
    title: "Animal Control",
    body: "NHS provides animal control services for Northumberland County, responding to calls countywide.",
    href: "/contact",
  },
  {
    title: "Found Pets",
    body: "Found a lost pet? See our intake process and how we reunite animals with their families.",
    href: "/contact",
  },
  {
    title: "Pet Licensing",
    body: "License your pet with the County — required by bylaw and helps reunite lost pets faster.",
    href: "/contact",
  },
  {
    title: "Pet Aid",
    body: "Financial and supply assistance for pet owners in the community facing hardship.",
    href: "/get-involved",
  },
  {
    title: "Thrift Store",
    body: "Shop or donate at the NHS Thrift Store — proceeds go directly to shelter operations.",
    href: "/get-involved",
  },
];
