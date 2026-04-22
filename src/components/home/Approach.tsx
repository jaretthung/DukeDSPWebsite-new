const steps = [
  {
    num: "01",
    label: "Recruit",
    body: "Each semester we run an open, transparent rush process. We look for curious, high-character students with a point of view — not resumes.",
  },
  {
    num: "02",
    label: "Develop",
    body: "Pledging centers on professional fundamentals, chapter fluency, and a relentless focus on each pledge's career goals. No gimmicks, no busywork.",
  },
  {
    num: "03",
    label: "Serve",
    body: "Active brothers commit to sustained service with Durham-area partners, and to the chapter itself — officer roles, committee work, mentorship.",
  },
  {
    num: "04",
    label: "Ascend",
    body: "Brothers graduate into top firms, new ventures, graduate programs, and the alumni network. The relationship doesn't end at commencement.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="border-b border-line bg-ink text-background">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="eyebrow text-muted-2">Approach</p>
            <h2 className="h-section mt-6 text-5xl text-background md:text-7xl">
              How we
              <br />
              operate.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-2 md:col-span-7 md:pt-4 md:text-lg">
            Our chapter runs a four-phase cycle that compounds year over
            year. It is the difference between a club and a professional
            fraternity.
          </p>
        </div>

        <ol className="mt-16 divide-y divide-white/10 border-t border-white/10 md:mt-20">
          {steps.map((s) => (
            <li
              key={s.num}
              className="grid gap-6 py-10 md:grid-cols-12 md:gap-14 md:py-14"
            >
              <span className="eyebrow text-muted-2 md:col-span-2">{s.num}</span>
              <h3 className="h-section text-4xl text-background md:col-span-4 md:text-6xl">
                {s.label}
              </h3>
              <p className="max-w-2xl text-base leading-relaxed text-muted-2 md:col-span-6 md:text-lg">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
