import Link from "next/link";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#offerings", label: "Offerings" },
  { href: "/#approach", label: "Approach" },
  { href: "/#initiatives", label: "Initiatives" },
  { href: "/#leadership", label: "Leadership" },
  { href: "/#alumni", label: "Alumni" },
  { href: "/#news", label: "News" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center border border-ink text-ink font-medium text-[13px] tracking-tight">
            ΔΣΠ
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="eyebrow text-muted">Duke University</span>
            <span className="text-sm font-medium text-ink">Delta Sigma Pi</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-ink md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:opacity-60 transition-opacity"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          className="inline-flex items-center gap-1.5 border border-ink px-4 py-2 text-sm font-medium text-ink hover:bg-ink hover:text-background transition-colors"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
