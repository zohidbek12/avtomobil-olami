import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero.jpg";
import { CarCard } from "@/components/car-card";
import { Button } from "@/components/ui/button";
import { cars } from "@/lib/cars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avtoloyiha — sotuvdagi mashinalar" },
      {
        name: "description",
        content: "Sotuvdagi mashinalar katalogi: narxlar, yurgan masofasi va soʻrov qoldirish.",
      },
      { property: "og:title", content: "Avtoloyiha — sotuvdagi mashinalar" },
      {
        property: "og:description",
        content: "Sotuvdagi mashinalar katalogi: narxlar, yurgan masofasi va soʻrov qoldirish.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { n: "01", title: "Tanlang", text: "Katalogdan oʻzingizga mos mashinani toping." },
  { n: "02", title: "Soʻrov qoldiring", text: "Ismingiz va telefon raqamingizni yozing." },
  { n: "03", title: "Koʻrib chiqing", text: "Siz bilan bogʻlanib, mashinani koʻrsatamiz." },
];

function Index() {
  const featured = cars.slice(0, 3);

  return (
    <>
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden">
        <img
          src={heroImage}
          alt="Qorongʻi salonda turgan toʻq rangli mashina"
          fetchPriority="high"
          width={1600}
          height={900}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:pb-24">
          <p className="eyebrow">Sotuvdagi mashinalar</p>
          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Keyingi mashinangiz <span className="text-primary">shu yerda</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-muted-foreground sm:text-lg">
            Narxi va holati ochiq koʻrsatilgan mashinalar. Yoqqanini tanlang va soʻrov qoldiring.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-glow">
              <Link to="/mashinalar">
                Katalogni koʻrish <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/aloqa">Soʻrov qoldirish</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Tanlangan</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Yangi eʼlonlar</h2>
          </div>
          <Link
            to="/mashinalar"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Barcha mashinalar <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Qanday ishlaydi</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Uch qadamda</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n} className="border-t border-primary/50 pt-5">
                <span className="font-display text-sm text-primary">{step.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
