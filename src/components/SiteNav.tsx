import Link from "next/link";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#pillars", label: "Pillars" },
  { href: "/#recruitment", label: "Recruitment" },
  { href: "/#alumni", label: "Alumni" },
  { href: "/#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-navy text-gold font-display text-lg font-semibold">
            ΔΣΠ
          </span>
          <span className="hidden sm:block">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">
              Duke University
            </span>
            <span className="block font-display text-sm font-semibold text-ink">
              Delta Sigma Pi
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-ink md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-navy transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/portal"
          className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-purple transition-colors"
        >
          Member Portal
          <span aria-hidden>→</span>
        </Link>
      </div>
    </header>
  );
}
