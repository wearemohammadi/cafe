
import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import CafeCard from "@/components/cafe-card";
import QuoteBanner from "@/components/quote-banner";

import type { Cafe } from "@/components/cafe-card";

const cafes: Cafe[] = [
  {
    name: "RoastCraft Central",
    location: "CITY CENTER",
    description:
      "Our flagship café serving specialty espresso and freshly brewed filter coffee.",
    hours: "Mon – Fri: 7:00 AM – 6:00 PM",
    image: "/images/cafes.jpg",
  },
  {
    name: "RoastCraft Riverside",
    location: "RIVERSIDE",
    description:
      "A relaxing neighborhood café with seasonal coffee and a welcoming atmosphere.",
    hours: "Mon – Sun: 8:00 AM – 5:00 PM",
    image: "/images/cafes.jpg",
  },
  {
    name: "RoastCraft Garden",
    location: "GARDEN DISTRICT",
    description:
      "A cozy coffee destination focused on single-origin beans and slow brewing.",
    hours: "Mon – Sun: 8:00 AM – 5:00 PM",
    image: "/images/cafes.jpg",
  },
];

export default function CafesPage() {
  return (
    <main className="min-h-screen bg-stone-950">

      <Hero
        label="VISIT ROASTCRAFT"
        title="Your Neighborhood Coffee Spot"
        description="Discover our cafés, enjoy freshly roasted specialty coffee, and experience the craft in every cup."
        image="/images/cafes.jpg"
      />

      <section className="mx-auto max-w-6xl px-6 py-20">

        <SectionHeading
          eyebrow="FIND YOUR CAFÉ"
          title="Three Places, One Coffee Philosophy"
          description="Visit our neighborhood cafés and experience carefully sourced coffee in welcoming spaces."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cafes.map((cafe) => (
            <CafeCard
              key={cafe.name}
              {...cafe}
            />
          ))}
        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <QuoteBanner
          quote="A great coffee experience is about more than the cup. It is about the people, the place, and the moment."
          author="THE ROASTCRAFT CAFÉ EXPERIENCE"
        />
      </section>

    </main>
  );
}
