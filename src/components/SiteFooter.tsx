import Link from "next/link";

const cols: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Chapter",
    links: [
      { href: "/#about", label: "About" },
      { href: "/#offerings", label: "Offerings" },
      { href: "/#approach", label: "Approach" },
      { href: "/#initiatives", label: "Initiatives" },
      { href: "/#news", label: "Updates" },
    ],
  },
  {
    title: "Members",
    links: [
      { href: "/portal", label: "Member portal" },
      { href: "/portal/alumni", label: "Alumni directory" },
      { href: "/portal/resources", label: "Resources" },
      { href: "/auth/login", label: "Sign in" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "mailto:contact@dspduke.org", label: "contact@dspduke.org" },
      { href: "mailto:rush@dspduke.org", label: "rush@dspduke.org" },
      { href: "mailto:alumni@dspduke.org", label: "alumni@dspduke.org" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-10 md:grid-cols-12 md:gap-14 md:pt-28 lg:px-10">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center border border-background text-background font-medium text-[14px]">
              ΔΣΠ
            </span>
            <span className="flex flex-col leading-tight">
              <span className="eyebrow text-muted-2">Duke University</span>
              <span className="text-sm font-medium text-background">
                Delta Sigma Pi
              </span>
            </span>
          </Link>
          <p className="mt-10 max-w-md text-xl leading-tight text-background md:text-2xl">
            A professional business fraternity — structured, selective, and
            unapologetically focused on preparing brothers for the careers
            they want.
          </p>
          <p className="mt-10 eyebrow text-muted-2">Durham, North Carolina</p>
        </div>

        {cols.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="eyebrow text-muted-2">{col.title}</p>
            <ul className="mt-5 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link
                    href={l.href}
                    className="text-background hover:opacity-60 transition-opacity"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-1">
          <p className="eyebrow text-muted-2">Follow</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href="#" className="hover:opacity-60">Instagram</a></li>
            <li><a href="#" className="hover:opacity-60">LinkedIn</a></li>
            <li><a href="#" className="hover:opacity-60">X</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-muted-2 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} Delta Sigma Pi · Duke University Chapter.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:opacity-80">Privacy</Link>
            <Link href="#" className="hover:opacity-80">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
