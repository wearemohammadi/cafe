export type Feature = {
  number: string;
  title: string;
  description: string;
  footer: string;
};

type FeatureCardProps = Feature;

export default function FeatureCard({
  number,
  title,
  description,
  footer,
}: FeatureCardProps) {
  return (
    <article className="rounded-xl border border-stone-800 bg-stone-900 p-6 transition-colors hover:border-amber-500/40">

      <span className="inline-flex rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm font-bold text-amber-400">
        {number}
      </span>

      <h3 className="mt-6 text-lg font-semibold text-white">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-stone-400">
        {description}
      </p>

      <p className="mt-6 border-t border-stone-800 pt-4 text-[10px] font-bold tracking-widest text-amber-500">
        {footer}
      </p>

    </article>
  );
}