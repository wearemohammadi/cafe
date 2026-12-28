import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Single-Origin Beans", href: "/beans" },
  { label: "Roasting Process", href: "/roasting" },
  { label: "Neighborhood Cafés", href: "/cafes" },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950">

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">

        <div>
          <Link href="/" className="text-xl font-bold">
            <span className="text-white">Roast</span>
            <span className="text-amber-500">Craft</span>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">
            Small-batch specialty coffee roasted in-house
            and served across neighborhood cafés.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-widest text-white">
            EXPLORE
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-stone-400">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-amber-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-widest text-white">
            HOURS & CONTACT
          </h3>

          <div className="mt-5 space-y-3 text-sm text-stone-400">
            <p>Mon – Fri: 7:00 AM – 6:00 PM</p>
            <p>Sat – Sun: 8:00 AM – 5:00 PM</p>
            <p>hello@roastcraft.coffee</p>
          </div>
        </div>

      </div>

      <div className="border-t border-stone-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-stone-500 sm:flex-row sm:justify-between">
          <p>© 2026 RoastCraft Coffee Roasters</p>
          <p>Specialty Coffee · Crafted With Care</p>
        </div>
      </div>

    </footer>
  );
}