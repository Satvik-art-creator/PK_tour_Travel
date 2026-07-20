export type Car = {
  slug: string;
  name: string;
  ratePerKm: number;   // reference display only, never used in a calculation
  seats: number;
  ac: boolean;
};

export const cars: Car[] = [
  { slug: "wagonr", name: "WagonR", ratePerKm: 10, seats: 4, ac: true },
  { slug: "dzire",  name: "Dzire",  ratePerKm: 11, seats: 4, ac: true },
  { slug: "glanza", name: "Glanza", ratePerKm: 11, seats: 4, ac: true },
  { slug: "swift",  name: "Swift",  ratePerKm: 11, seats: 4, ac: true },
  { slug: "ertiga", name: "Ertiga", ratePerKm: 14, seats: 6, ac: true },
];
