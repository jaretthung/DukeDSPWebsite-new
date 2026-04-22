export function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-12 md:gap-14 md:py-32 lg:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow text-muted">About</p>
          <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
            A chapter with
            <br />
            a standard.
          </h2>
        </div>
        <div className="md:col-span-7 md:pt-4">
          <p className="max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">
            Our brothers come from every corner of Duke — from Trinity and
            Pratt, from finance to the humanities, from Durham to Dubai. What
            they share is a commitment to becoming serious professionals and
            better people, and a belief that those two pursuits reinforce each
            other.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Weekly chapter meetings. Recurring professional development.
            Service partnerships across Durham. Alumni that actually show up.
            The fraternity is structured, purposeful, and unapologetically
            focused on preparing brothers for the careers they want.
          </p>
        </div>
      </div>
    </section>
  );
}
