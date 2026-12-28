type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>

      <p className="text-[10px] font-bold tracking-[0.2em] text-amber-500">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-stone-400">
        {description}
      </p>

    </div>
  );
}