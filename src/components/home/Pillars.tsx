const pillars = [
  {
    num: "01",
    title: "Professional",
    body: "Career panels, case competitions, resume workshops, and interview prep led by brothers who have recently been through it — and alumni who hire.",
  },
  {
    num: "02",
    title: "Brotherhood",
    body: "A lifelong network built on shared standards, weekly chapter, and traditions that make you genuinely look forward to Sunday nights.",
  },
  {
    num: "03",
    title: "Service",
    body: "Sustained partnerships with Durham organizations — not one-off volunteer hours — where our chapter contributes real, measurable work.",
  },
  {
    num: "04",
    title: "Scholarship",
    body: "Study groups, academic mentorship, and a culture that treats the classroom as the first place we prove what we're made of.",
  },
];

export function Pillars() {
  return (
    <section
      id="pillars"
      className="border-y border-line bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
              Cardinal principles
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink md:text-5xl">
              Four pillars. One brotherhood.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Everything we do as a chapter is anchored to the four cardinal
            principles of Delta Sigma Pi. They set the bar for who we recruit,
            how we operate, and what we expect of each other.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="group relative flex flex-col gap-4 bg-white p-8 transition-colors hover:bg-gold-soft/30"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-sm text-gold">{p.num}</span>
                <h3 className="font-display text-2xl text-navy">{p.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-ink">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
