import Link from "next/link";

const initiatives = [
  {
    tag: "Recruiting",
    title: "Investment Banking Prep Cohort",
    meta: "Fall 2025 · 18 brothers",
    body: "A ten-week technicals + behavioral bootcamp, co-run with DSP alumni at three bulge brackets.",
  },
  {
    tag: "Service",
    title: "Durham Small Business Clinic",
    meta: "Ongoing · Year-round",
    body: "Brothers consult Durham-area small business owners on strategy, marketing, and financial planning — pro bono.",
  },
  {
    tag: "Brotherhood",
    title: "Alumni Homecoming Weekend",
    meta: "Annual · Autumn",
    body: "A weekend on campus that brings actives and alumni together for panels, dinner, and the chapter's oldest traditions.",
  },
];

export function Initiatives() {
  return (
    <section id="initiatives" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">Initiatives</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              In motion.
            </h2>
          </div>
          <Link
            href="/#news"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:opacity-60"
          >
            View all updates
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-14 grid gap-px bg-line-2 md:mt-20 md:grid-cols-3">
          {initiatives.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col bg-background p-8 transition-colors hover:bg-surface md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted">{p.tag}</span>
                <span
                  aria-hidden
                  className="text-muted transition-colors group-hover:text-ink"
                >
                  →
                </span>
              </div>

              <div
                aria-hidden
                className="mt-8 aspect-[4/3] w-full border border-line bg-line"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 55%), repeating-linear-gradient(45deg, color-mix(in srgb, var(--ink) 6%, transparent) 0 1px, transparent 1px 14px)",
                }}
              />

              <h3 className="h-section mt-8 text-2xl text-ink md:text-3xl">
                {p.title}
              </h3>
              <p className="mt-2 text-xs text-muted">{p.meta}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
