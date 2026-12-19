import { createFileRoute } from "@tanstack/react-router";

import { EnquiryForm } from "@/components/enquiry-form";

export const Route = createFileRoute("/aloqa")({
  head: () => ({
    meta: [
      { title: "Aloqa — Avtoloyiha" },
      {
        name: "description",
        content: "Mashina boʻyicha savolingiz bormi? Soʻrov qoldiring, siz bilan bogʻlanamiz.",
      },
      { property: "og:title", content: "Aloqa — Avtoloyiha" },
      {
        property: "og:description",
        content: "Mashina boʻyicha savolingiz bormi? Soʻrov qoldiring, siz bilan bogʻlanamiz.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-2">
      <div>
        <p className="eyebrow">Aloqa</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
          Savolingiz bormi? <span className="text-primary">Yozing</span>
        </h1>
        <p className="mt-6 max-w-md text-muted-foreground">
          Qaysi mashina qiziqtirayotganini yozib qoldiring. Telefon raqamingiz orqali siz bilan
          bogʻlanamiz.
        </p>
      </div>
      <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
        <EnquiryForm />
      </div>
    </div>
  );
}
