import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { bodyLabels, formatKm, formatPrice, type Car } from "@/lib/cars";

export function CarCard({ car }: { car: Car }) {
  return (
    <Link
      to="/mashinalar/$carId"
      params={{ carId: car.id }}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}, ${car.color.toLowerCase()} rang`}
          loading="lazy"
          width={1100}
          height={825}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{car.brand}</p>
            <h3 className="truncate text-lg font-semibold">{car.model}</h3>
          </div>
          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </div>
        <p className="text-sm text-muted-foreground">
          {car.year} · {formatKm(car.mileageKm)} · {bodyLabels[car.body]}
        </p>
        <p className="mt-auto font-display text-xl font-semibold text-primary">
          {formatPrice(car.priceUsd)}
        </p>
      </div>
    </Link>
  );
}
