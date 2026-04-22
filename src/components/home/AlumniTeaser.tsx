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
    <section id="alumni" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="eyebrow text-muted">Alumni</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              A network
              <br />
              that answers.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
              The chapter's alumni network extends across industries and
              seniority. Our active brothers have direct access through the
              member portal.
            </p>
            <Link
              href="/portal"
              className="mt-8 inline-flex items-center gap-2 border border-ink px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-background transition-colors"
            >
              Access the directory
              <span aria-hidden>→</span>
            </Link>
            <p className="mt-3 text-xs text-muted">
              Members only · Sign in with Google
            </p>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-px border-t border-line-2 bg-line-2 sm:grid-cols-4">
          {industries.map((industry) => (
            <li
              key={industry}
              className="flex min-h-[90px] items-center bg-background px-6 py-6 text-sm font-medium text-ink"
            >
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
