import Link from "next/link";

export function Hero() {
  return (
    <section className="relative border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-20 pb-24 md:grid-cols-12 md:gap-14 md:pt-28 md:pb-32 lg:px-10">
        <div className="md:col-span-8">
          <p className="eyebrow text-muted">Duke University · Chapter</p>
          <h1 className="h-display mt-8 text-[12vw] text-ink md:text-[8.5rem] lg:text-[10rem]">
            Built for
            <br />
            business
            <span className="text-accent">.</span>
          </h1>
        </div>

        <div className="md:col-span-4 md:pt-40 lg:pt-56">
          <p className="max-w-sm text-base leading-relaxed text-ink-2">
            Delta Sigma Pi at Duke prepares students for careers in business,
            finance, consulting, and beyond through rigorous professional
            development, brotherhood, and service.
          </p>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
            Founded in 1907, Delta Sigma Pi is the oldest professional
            business fraternity in the country. Our chapter carries that
            standard on West Campus.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#approach"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 text-sm font-medium text-background hover:bg-transparent hover:text-ink transition-colors"
            >
              Our approach
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/portal"
              className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-background transition-colors"
            >
              Member portal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
