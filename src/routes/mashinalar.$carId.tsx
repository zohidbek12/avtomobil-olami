import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { EnquiryForm } from "@/components/enquiry-form";
import { bodyLabels, carTitle, formatKm, formatPrice, getCar } from "@/lib/cars";

export const Route = createFileRoute("/mashinalar/$carId")({
  loader: ({ params }) => {
    const car = getCar(params.carId);
    if (!car) throw notFound();
    return { car };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Mashina topilmadi — Avtoloyiha" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${carTitle(loaderData.car)} — ${formatPrice(loaderData.car.priceUsd)} | Avtoloyiha`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.car.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.car.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: CarNotFound,
  errorComponent: CarError,
  component: CarPage,
});

function CarNotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold">Bu mashina topilmadi</h1>
      <p className="mt-2 text-muted-foreground">Ehtimol, u allaqachon sotilgan.</p>
      <Link to="/mashinalar" className="mt-6 inline-block text-primary hover:underline">
        Katalogga qaytish
      </Link>
    </div>
  );
}

function CarError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold">Sahifa yuklanmadi</h1>
      <Link to="/mashinalar" className="mt-6 inline-block text-primary hover:underline">
        Katalogga qaytish
      </Link>
    </div>
  );
}

function CarPage() {
  const { car } = Route.useLoaderData();
  const specs = [
    ["Yili", String(car.year)],
    ["Yurgani", formatKm(car.mileageKm)],
    ["Kuzov", bodyLabels[car.body]],
    ["Yoqilgʻi", car.fuel],
    ["Uzatmalar qutisi", car.transmission],
    ["Rangi", car.color],
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Link
        to="/mashinalar"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Katalog
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <img
            src={car.image}
            alt={`${car.brand} ${car.model}, ${car.color.toLowerCase()} rang`}
            fetchPriority="high"
            width={1100}
            height={825}
            className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
          />
          <p className="mt-8 text-xs uppercase tracking-widest text-muted-foreground">{car.brand}</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {car.model}, {car.year}
          </h1>
          <p className="mt-3 font-display text-2xl font-semibold text-primary">
            {formatPrice(car.priceUsd)}
          </p>
          <p className="mt-6 max-w-prose text-muted-foreground">{car.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            {specs.map(([label, value]) => (
              <div key={label} className="bg-card p-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="h-fit rounded-lg border border-border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Shu mashina boʻyicha soʻrov</h2>
          <p className="mb-6 mt-2 text-sm text-muted-foreground">
            Maʼlumotlaringizni qoldiring, siz bilan bogʻlanamiz.
          </p>
          <EnquiryForm carTitle={carTitle(car)} />
        </aside>
      </div>
    </div>
  );
}
