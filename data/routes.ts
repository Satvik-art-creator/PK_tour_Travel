export type Route = {
  slug: string;
  origin: "Delhi" | "Gurugram";
  destination: string;
  distanceKm?: number;
  estTravelTime?: string;
  metaTitle: string;
  metaDescription: string;
};

export const routes: Route[] = [
  {
    slug: "gurugram-to-jaipur",
    origin: "Gurugram",
    destination: "Jaipur",
    metaTitle: "Gurugram to Jaipur Taxi Service | PK Tour and Travels",
    metaDescription: "Book a comfortable Gurugram to Jaipur taxi service.",
  },
  {
    slug: "delhi-to-manali",
    origin: "Delhi",
    destination: "Manali",
    metaTitle: "Delhi to Manali Taxi Service | PK Tour and Travels",
    metaDescription: "Book a comfortable Delhi to Manali taxi service.",
  },
  {
    slug: "gurugram-to-chandigarh",
    origin: "Gurugram",
    destination: "Chandigarh",
    metaTitle: "Gurugram to Chandigarh Taxi Service | PK Tour and Travels",
    metaDescription: "Book a comfortable Gurugram to Chandigarh taxi service.",
  },
  {
    slug: "delhi-to-agra",
    origin: "Delhi",
    destination: "Agra",
    metaTitle: "Delhi to Agra Taxi Service | PK Tour and Travels",
    metaDescription: "Book a comfortable Delhi to Agra taxi service.",
  }
];
