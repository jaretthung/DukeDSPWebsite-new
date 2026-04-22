export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
            About the chapter
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">
            Purpose on West Campus.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-ink">
          <p>
            Our chapter is a close-knit community of Duke students from every
            corner of campus — from Fuqua-bound finance majors to engineers with
            startup ideas, from pre-law policy thinkers to creatives running
            their own brands. What we share is a commitment to becoming better
            professionals and better people, together.
          </p>
          <p className="text-muted">
            Weekly professional development, alumni mentorship, service
            projects around Durham, and a tight calendar of brotherhood events
            make DSP at Duke a place where ambition meets accountability.
          </p>
        </div>
      </div>
    </section>
  );
}
