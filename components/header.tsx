import Link from "next/link";

const navLinks = [
  { label: "Beans", href: "/beans" },
  { label: "Roasting", href: "/roasting" },
  { label: "Cafés", href: "/cafes" },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-stone-950/30 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-white">Roast</span>
          <span className="text-amber-500">Craft</span>
        </Link>

        <nav className="flex items-center gap-5 text-xs font-medium text-stone-300 sm:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-amber-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}