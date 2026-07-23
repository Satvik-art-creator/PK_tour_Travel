export type Car = {
  slug: string;
  name: string;
  ratePerKm: number;   // reference display only, never used in a calculation
  seats: number;
  ac: boolean;
  image: string;
  extraChargesNote: string;
};

export const cars: Car[] = [
  { slug: "wagonr", name: "WagonR", ratePerKm: 10, seats: 4, ac: true, image: "WagonR.png", extraChargesNote: "TOLL TAX + PARKING + MCD EXTRA" },
  { slug: "dzire",  name: "Dzire",  ratePerKm: 12, seats: 4, ac: true, image: "Dzire.png", extraChargesNote: "TOLL TAX + PARKING + MCD EXTRA" },
  { slug: "glanza", name: "Glanza", ratePerKm: 11, seats: 4, ac: true, image: "Glanza.png", extraChargesNote: "TOLL TAX + PARKING + MCD EXTRA" },
  { slug: "swift",  name: "Swift",  ratePerKm: 11, seats: 4, ac: true, image: "Swift.png", extraChargesNote: "TOLL TAX + PARKING + MCD EXTRA" },
  { slug: "ertiga", name: "Ertiga", ratePerKm: 14, seats: 6, ac: true, image: "Ertiga.png", extraChargesNote: "TOLL TAX + PARKING + MCD EXTRA" },
];
