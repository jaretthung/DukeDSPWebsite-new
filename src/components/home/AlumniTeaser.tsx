import Link from "next/link";

const industries = [
  "Investment Banking",
  "Management Consulting",
  "Private Equity",
  "Venture Capital",
  "Product & Tech",
  "Startups & Founders",
  "Corporate Strategy",
  "Public Sector",
];

export function AlumniTeaser() {
  return (
    <section id="alumni" className="border-y border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
            Alumni network
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">
            Brothers for life.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Once you're a DSP brother, the network doesn't end at graduation.
            Our alumni continue to mentor, hire, host, and show up for the
            chapter — from recent grads navigating their first year on a desk
            to partners a decade into their career.
          </p>
          <Link
            href="/portal"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-navy/30 px-5 py-3 text-sm font-semibold text-navy hover:border-navy hover:bg-navy hover:text-white transition-colors"
          >
            Access the alumni directory
            <span aria-hidden>→</span>
          </Link>
          <p className="mt-3 text-xs text-muted">
            Members-only. Sign in with your Duke Google account.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Where brothers go
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {industries.map((industry) => (
              <li
                key={industry}
                className="bg-white px-5 py-6 text-sm font-medium text-ink hover:bg-gold-soft/40 transition-colors"
              >
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
