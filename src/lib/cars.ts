import cobalt from "@/assets/cobalt.jpg";
import k5 from "@/assets/k5.jpg";
import malibu from "@/assets/malibu.jpg";
import song from "@/assets/song.jpg";
import tracker from "@/assets/tracker.jpg";
import tucson from "@/assets/tucson.jpg";

export type BodyType = "sedan" | "krossover";

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  priceUsd: number;
  mileageKm: number;
  body: BodyType;
  fuel: string;
  transmission: string;
  color: string;
  image: string;
  description: string;
}

export const bodyLabels: Record<BodyType, string> = {
  sedan: "Sedan",
  krossover: "Krossover",
};

export function isBodyType(value: unknown): value is BodyType {
  return value === "sedan" || value === "krossover";
}

// Namuna eʼlonlar: haqiqiy mashinalar bilan almashtiriladi.
export const cars: Car[] = [
  {
    id: "chevrolet-cobalt-2023",
    brand: "Chevrolet",
    model: "Cobalt",
    year: 2023,
    priceUsd: 12800,
    mileageKm: 24000,
    body: "sedan",
    fuel: "Benzin",
    transmission: "Avtomat",
    color: "Oq",
    image: cobalt,
    description: "Shahar uchun qulay va tejamkor sedan. Keng yukxona, bitta egasi boʻlgan.",
  },
  {
    id: "chevrolet-malibu-2022",
    brand: "Chevrolet",
    model: "Malibu 2",
    year: 2022,
    priceUsd: 27500,
    mileageKm: 41000,
    body: "sedan",
    fuel: "Benzin, turbo",
    transmission: "Avtomat",
    color: "Qora",
    image: malibu,
    description: "Biznes-klass sedan: charm salon, keng orqa oʻrindiq va sokin yurish.",
  },
  {
    id: "kia-k5-2023",
    brand: "Kia",
    model: "K5",
    year: 2023,
    priceUsd: 29900,
    mileageKm: 18000,
    body: "sedan",
    fuel: "Benzin",
    transmission: "Avtomat",
    color: "Kulrang",
    image: k5,
    description: "Sport koʻrinishidagi sedan. Panorama tom, katta ekran va toʻliq komplektatsiya.",
  },
  {
    id: "hyundai-tucson-2021",
    brand: "Hyundai",
    model: "Tucson",
    year: 2021,
    priceUsd: 24300,
    mileageKm: 56000,
    body: "krossover",
    fuel: "Benzin",
    transmission: "Avtomat",
    color: "Toʻq koʻk",
    image: tucson,
    description: "Oilaviy krossover: baland oʻtirish, keng salon va toʻliq yuritma.",
  },
  {
    id: "byd-song-plus-2024",
    brand: "BYD",
    model: "Song Plus",
    year: 2024,
    priceUsd: 31500,
    mileageKm: 6000,
    body: "krossover",
    fuel: "Elektr",
    transmission: "Avtomat",
    color: "Sadaf oq",
    image: song,
    description: "Elektr krossover. Deyarli yangi, uzoq masofaga yetadigan batareya bilan.",
  },
  {
    id: "chevrolet-tracker-2023",
    brand: "Chevrolet",
    model: "Tracker",
    year: 2023,
    priceUsd: 19900,
    mileageKm: 22000,
    body: "krossover",
    fuel: "Benzin, turbo",
    transmission: "Avtomat",
    color: "Qizil",
    image: tracker,
    description: "Ixcham shahar krossoveri: tejamkor turbo motor va zamonaviy salon.",
  },
];

export function getCar(id: string): Car | undefined {
  return cars.find((car) => car.id === id);
}

export function carTitle(car: Car): string {
  return `${car.brand} ${car.model}, ${car.year}`;
}

function groupThousands(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatPrice(usd: number): string {
  return `$${groupThousands(usd)}`;
}

export function formatKm(km: number): string {
  return `${groupThousands(km)} km`;
}
