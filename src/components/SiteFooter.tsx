import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-navy text-gold-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-gold text-navy font-display text-xl font-semibold">
              ΔΣΠ
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft/80">
                Duke University
              </p>
              <p className="font-display text-lg text-white">
                Delta Sigma Pi
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-gold-soft/85">
            A professional business fraternity at Duke University dedicated to
            the study of business, the association of students for their mutual
            advancement by research and practice, and service to community.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
            Chapter
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#about" className="hover:text-white">About</Link></li>
            <li><Link href="/#pillars" className="hover:text-white">Pillars</Link></li>
            <li><Link href="/#recruitment" className="hover:text-white">Recruitment</Link></li>
            <li><Link href="/#alumni" className="hover:text-white">Alumni</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
            Access
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/portal" className="hover:text-white">Member Portal</Link></li>
            <li><Link href="/auth/login" className="hover:text-white">Sign in with Google</Link></li>
            <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-5 text-xs text-gold-soft/70 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Delta Sigma Pi · Duke University Chapter.</p>
          <p className="font-display italic">Born of a vision. Built by brothers.</p>
        </div>
      </div>
    </footer>
  );
}
