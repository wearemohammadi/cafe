import Image from "next/image";

export type Origin = {
  image: string;
  roast: string;
  origin: string;
  altitude: string;
  name: string;
  description: string;
  notes: string[];
  price: string;
  score: string;
};

type OriginCardProps = Origin;

export default function OriginCard({
  image,
  roast,
  origin,
  altitude,
  name,
  description,
  notes,
  price,
  score,
}: OriginCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900 transition-colors hover:border-amber-500/40">

      <div className="relative h-48">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />

        <span className="absolute left-4 top-4 rounded-full border border-amber-500/40 bg-stone-950/90 px-3 py-1.5 text-[10px] font-bold text-amber-400">
          {roast}
        </span>
      </div>

      <div className="p-5">

        <p className="text-[10px] font-bold tracking-widest text-amber-500">
          {origin} · {altitude}
        </p>

        <h3 className="mt-3 text-lg font-bold text-white">
          {name}
        </h3>

        <p className="mt-3 text-xs leading-6 text-stone-400">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {notes.map((note) => (
            <span
              key={note}
              className="rounded-md bg-stone-800 px-2.5 py-1.5 text-[10px] text-stone-300"
            >
              {note}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-stone-800 pt-4">

          <p className="text-sm font-bold text-white">
            {price}
            <span className="ml-1 text-[10px] font-normal text-stone-500">
              / 340g
            </span>
          </p>

          <p className="text-xs font-bold text-amber-500">
            {score} pts
          </p>

        </div>

      </div>

    </article>
  );
}