export type Stat = {
  value: string;
  label: string;
};

type StatsBarProps = {
  stats: Stat[];
};

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <section className="grid grid-cols-2 overflow-hidden rounded-xl border border-stone-800 bg-stone-900 md:grid-cols-4">

      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`p-6 text-center ${
            index !== stats.length - 1
              ? "border-r border-stone-800"
              : ""
          }`}
        >
          <h3 className="text-3xl font-bold text-amber-500">
            {stat.value}
          </h3>

          <p className="mt-2 text-[11px] leading-5 text-stone-400">
            {stat.label}
          </p>
        </div>
      ))}

    </section>
  );
}