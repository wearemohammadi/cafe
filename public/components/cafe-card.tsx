import Image from "next/image";

export type Cafe = {
  name: string;
  location: string;
  description: string;
  hours: string;
  image: string;
};

type CafeCardProps = Cafe;

export default function CafeCard({
  name,
  location,
  description,
  hours,
  image,
}: CafeCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900">

      <div className="relative h-52">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-5">

        <p className="text-[10px] font-bold tracking-widest text-amber-500">
          {location}
        </p>

        <h3 className="mt-3 text-xl font-bold text-white">
          {name}
        </h3>

        <p className="mt-3 text-sm leading-6 text-stone-400">
          {description}
        </p>

        <p className="mt-5 border-t border-stone-800 pt-4 text-xs text-stone-400">
          {hours}
        </p>

      </div>

    </article>
  );
}