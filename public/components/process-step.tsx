export type Process = {
  number: string;
  label: string;
  title: string;
  description: string;
};

type ProcessStepProps = Process;

export default function ProcessStep({
  number,
  label,
  title,
  description,
}: ProcessStepProps) {
  return (
    <article className="flex gap-5 rounded-xl border border-stone-800 bg-stone-900 p-6 transition-colors hover:border-amber-500/40">

      <span className="text-3xl font-bold text-amber-500">
        {number}
      </span>

      <div className="flex-1">

        <p className="text-[10px] font-bold tracking-widest text-amber-500">
          {label}
        </p>

        <h3 className="mt-3 text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-stone-400">
          {description}
        </p>

      </div>

    </article>
  );
}