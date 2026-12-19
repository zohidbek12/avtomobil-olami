import { createFileRoute, Link } from "@tanstack/react-router";

import { CarCard } from "@/components/car-card";
import { bodyLabels, cars, isBodyType, type BodyType } from "@/lib/cars";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mashinalar/")({
  validateSearch: (search: Record<string, unknown>): { turi?: BodyType } => {
    const turi = search["turi"];
    return isBodyType(turi) ? { turi } : {};
  },
  head: () => ({
    meta: [
      { title: "Mashinalar katalogi — Avtoloyiha" },
      {
        name: "description",
        content: "Sotuvdagi sedan va krossoverlar: narxi, yili va yurgan masofasi bilan.",
      },
      { property: "og:title", content: "Mashinalar katalogi — Avtoloyiha" },
      {
        property: "og:description",
        content: "Sotuvdagi sedan va krossoverlar: narxi, yili va yurgan masofasi bilan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CatalogPage,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition-colors border-border text-muted-foreground hover:text-foreground";
const chipActive = "border-primary bg-primary text-primary-foreground hover:text-primary-foreground";

function CatalogPage() {
  const { turi } = Route.useSearch();
  const list = turi ? cars.filter((car) => car.body === turi) : cars;
  const types: BodyType[] = ["sedan", "krossover"];

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="eyebrow">Katalog</p>
      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Sotuvdagi mashinalar</h1>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Kuzov turi">
        <Link to="/mashinalar" className={cn(chip, !turi && chipActive)}>
          Hammasi
        </Link>
        {types.map((type) => (
          <Link
            key={type}
            to="/mashinalar"
            search={{ turi: type }}
            className={cn(chip, turi === type && chipActive)}
          >
            {bodyLabels[type]}
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{list.length} ta mashina</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}
