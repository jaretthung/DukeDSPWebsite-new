import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--duke-navy) 0, transparent 45%), radial-gradient(circle at 80% 30%, var(--dsp-purple) 0, transparent 45%), radial-gradient(circle at 50% 85%, var(--dsp-gold) 0, transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-navy">
          <span className="inline-block h-px w-8 bg-gold" />
          Duke University · Chapter
        </p>

        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">
          A brotherhood of
          <span className="text-navy"> scholars</span>,
          <span className="text-purple"> leaders</span>, and
          <span className="text-gold"> professionals</span>.
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          Delta Sigma Pi at Duke is where students pursuing careers in business,
          finance, consulting, and beyond sharpen their craft together — through
          rigorous professional development, lifelong friendship, and meaningful
          service to the Durham community.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/#recruitment"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-purple transition-colors"
          >
            Explore recruitment
            <span aria-hidden>→</span>
          </Link>
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy hover:bg-navy hover:text-white transition-colors"
          >
            Member portal
          </Link>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-8 text-sm md:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted">Founded</dt>
            <dd className="mt-1 font-display text-2xl text-ink">1907</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted">National brothers</dt>
            <dd className="mt-1 font-display text-2xl text-ink">300K+</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted">Cardinal principles</dt>
            <dd className="mt-1 font-display text-2xl text-ink">Four</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted">Home</dt>
            <dd className="mt-1 font-display text-2xl text-ink">Durham, NC</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
