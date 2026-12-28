
import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import ProcessStep from "@/components/process-step";
import StatsBar from "@/components/stats-bar";

import type { Process } from "@/components/process-step";
import type { Stat } from "@/components/stats-bar";

const processSteps: Process[] = [
  {
    number: "01",
    label: "HARVEST & ARRIVAL",
    title: "Sourcing & Cupping",
    description:
      "Green samples are blind-cupped for sweetness, clean finish, and origin character before selection.",
  },
  {
    number: "02",
    label: "PRE-ROAST LAB",
    title: "Profile Calibration",
    description:
      "We measure bean moisture and density to understand the characteristics of each coffee lot.",
  },
  {
    number: "03",
    label: "10 – 12 MINUTES",
    title: "Drum Roasting",
    description:
      "Small batches are carefully monitored to balance sweetness, aroma, and acidity.",
  },
  {
    number: "04",
    label: "24 – 72 HOURS",
    title: "Cooling & Resting",
    description:
      "Beans are cooled, rested, and sealed with their roast-date stamp to preserve freshness.",
  },
];

const roastingStats: Stat[] = [
  { value: "205°C", label: "Average Charge Temp" },
  { value: "11m", label: "Mean Roast Duration" },
  { value: "15kg", label: "Drum Batch Capacity" },
  { value: "100%", label: "Cupped Before Shipping" },
];

export default function RoastingPage() {
  return (
    <main className="min-h-screen bg-stone-950">

      <Hero
        label="OUR CRAFT"
        title="Small-Batch Precision"
        description="Every drum roast is profiled by hand to bring out each origin's natural aroma and depth."
        image="/images/roasting.jpg"
      />

      <section className="mx-auto max-w-6xl px-6 py-20">

        <SectionHeading
          eyebrow="THE PROCESS"
          title="From Green Bean to Cup"
          description="Each origin demands its own heat curve, airflow balance, and rest window before it hits your grinder."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {processSteps.map((step) => (
            <ProcessStep
              key={step.number}
              {...step}
            />
          ))}
        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <StatsBar stats={roastingStats} />
      </section>

    </main>
  );
}
