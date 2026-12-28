import Image from "next/image";

type HeroProps = {
  title: string;
  description: string;
  image: string;
  label: string;
};

export default function Hero({
  title,
  description,
  image,
  label,
}: HeroProps) {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-stone-950">

      <Image
        src={image}
        alt="RoastCraft specialty coffee"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-stone-950/10" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10 pt-32">

        <span className="inline-flex rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-amber-400">
          {label}
        </span>

        <h1 className="mt-7 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-7 text-stone-300 sm:text-base">
          {description}
        </p>

      </div>

    </section>
  );
}