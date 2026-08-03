// PLACEHOLDER — CLIENT TO PROVIDE REAL DATA
// These numbers are illustrative only. Replace with NHS's actual annual figures.

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 1240, suffix: "+", label: "Animals rescued per year" },
  { value: 60, suffix: "", label: "Years serving Northumberland County" },
  { value: 92, suffix: "%", label: "Adoption rate" },
  { value: 350, suffix: "+", label: "Active volunteers & fosters" },
];
