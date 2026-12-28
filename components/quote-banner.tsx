type QuoteBannerProps = {
  quote: string;
  author: string;
};

export default function QuoteBanner({
  quote,
  author,
}: QuoteBannerProps) {
  return (
    <section className="rounded-xl border border-amber-500/20 bg-stone-900 px-6 py-12 text-center">

      <blockquote className="mx-auto max-w-3xl text-lg font-medium leading-8 text-stone-100 md:text-2xl md:leading-10">
        “{quote}”
      </blockquote>

      <p className="mt-6 text-[10px] font-bold tracking-[0.2em] text-amber-500">
        {author}
      </p>

    </section>
  );
}