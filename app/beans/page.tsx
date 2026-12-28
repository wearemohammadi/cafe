
import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import OriginCard from "@/components/origin-card";
import QuoteBanner from "@/components/quote-banner";

import type { Origin } from "@/components/origin-card";

const origins: Origin[] = [
  {
    image: "/images/lot-ethiopia.jpg",
    roast: "Light Roast",
    origin: "ETHIOPIA",
    altitude: "2,050M",
    name: "Yirgacheffe Kochere",
    description:
      "Washed heirloom lot with sparkling acidity and a delicate tea-like body.",
    notes: ["Jasmine", "Bergamot", "White Peach"],
    price: "$22",
    score: "93",
  },
  {
    image: "/images/lot-colombia.jpg",
    roast: "Medium Roast",
    origin: "COLOMBIA",
    altitude: "1,780M",
    name: "Huila El Mirador",
    description:
      "Honey-processed Pink Bourbon balanced for filter brewing and espresso.",
    notes: ["Caramel", "Red Apple", "Honey"],
    price: "$20",
    score: "92",
  },
  {
    image: "/images/lot-guatemala.jpg",
    roast: "Espresso",
    origin: "GUATEMALA",
    altitude: "1,620M",
    name: "Antigua Santa Clara",
    description:
      "Volcanic-soil Bourbon offering rich crema and a smooth cocoa finish.",
    notes: ["Dark Cocoa", "Toasted Almond", "Orange Peel"],
    price: "$21",
    score: "91",
  },
];

export default function BeansPage() {
  return (
    <main className="min-h-screen bg-stone-950">

      <Hero
        label="CURRENT HARVEST"
        title="Single-Origin Harvests"
        description="Traceable lots from Ethiopia, Colombia, and Guatemala — selected for sweetness and clarity."
        image="/images/beans.jpg"
      />

      <section className="mx-auto max-w-6xl px-6 py-20">

        <SectionHeading
          eyebrow="SEASONAL LINEUP"
          title="Our Current Coffee Lots"
          description="Whole bean 340g bags, roasted to order every week and stamped with their origin details."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {origins.map((origin) => (
            <OriginCard
              key={origin.name}
              {...origin}
            />
          ))}
        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <QuoteBanner
          quote="Every lot is single-farm traceable, blind-cupped on arrival, and roasted to highlight its natural sweetness."
          author="DIRECT-TRADE SOURCING STANDARD"
        />
      </section>

    </main>
  );
}
