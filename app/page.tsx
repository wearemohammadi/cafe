
import Hero from "@/components/hero";
import StatsBar from "@/components/stats-bar";
import SectionHeading from "@/components/section-heading";
import FeatureCard from "@/components/feature-card";
import QuoteBanner from "@/components/quote-banner";

import type { Stat } from "@/components/stats-bar";
import type { Feature } from "@/components/feature-card";

const homeStats: Stat[] = [
  { value: "12+", label: "Direct-Trade Partner Farms" },
  { value: "48h", label: "Roast-to-Door Freshness" },
  { value: "3", label: "Neighborhood Cafés" },
  { value: "92+", label: "Average Cupping Score" },
];

const homeFeatures: Feature[] = [
  {
    number: "01",
    title: "Direct Trade",
    description:
      "We work year-round with family-owned growers, paying above fair-trade minimums for seasonal microlots.",
    footer: "100% Traceable Origins",
  },
  {
    number: "02",
    title: "Small-Batch Roasting",
    description:
      "Every batch is monitored for temperature, airflow, and aroma to preserve delicate floral and cocoa notes.",
    footer: "15 kg Cast-Iron Drum",
  },
  {
    number: "03",
    title: "Peak Freshness",
    description:
      "Beans are sealed fresh and stamped with their exact roast date before dispatch.",
    footer: "Roasted Every Tuesday",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950">

      <Hero
        label="SMALL-BATCH ROASTERY"
        title="Crafted Coffee, Roasted Daily"
        description="Small-batch specialty espresso and filter coffee sourced directly from independent farms."
        image="/images/home.jpg"
      />

      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-6">
        <StatsBar stats={homeStats} />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">

        <SectionHeading
          centered
          eyebrow="WHY ROASTCRAFT"
          title="Every Cup Starts With Craft"
          description="We combine transparent farm partnerships with precision roasting so every bag tastes extraordinary."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {homeFeatures.map((feature) => (
            <FeatureCard
              key={feature.number}
              {...feature}
            />
          ))}
        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <QuoteBanner
          quote="Great coffee is never rushed — it begins at high altitude, develops inside the drum, and shines in a warm cup."
          author="ROASTCRAFT ROASTERY PHILOSOPHY"
        />
      </section>

    </main>
  );
}
