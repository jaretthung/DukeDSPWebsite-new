import Link from "next/link";

const offerings = [
  {
    num: "01",
    title: "Professional Development",
    body: "Weekly PD sessions on recruiting, case prep, technicals, modeling, consulting frameworks, and industry deep-dives — led by brothers and alumni.",
  },
  {
    num: "02",
    title: "Career Placement",
    body: "Recruiting pipelines into IB, consulting, PE, tech, and strategy, backed by a chapter that has placed brothers at most major firms.",
  },
  {
    num: "03",
    title: "Alumni Mentorship",
    body: "1:1 matching with alumni in your target industry. Real conversations, warm intros, honest feedback — not just a directory.",
  },
  {
    num: "04",
    title: "Service Partnerships",
    body: "Sustained, project-based work with Durham organizations. Measured impact instead of one-off volunteer hours.",
  },
  {
    num: "05",
    title: "Scholarship Support",
    body: "Study groups, academic coaching, course intel, and a culture that expects excellence in the classroom first.",
  },
  {
    num: "06",
    title: "Brotherhood",
    body: "Lifelong friendships built through shared standards, chapter tradition, and the kind of weeks that turn classmates into family.",
  },
];

export function Offerings() {
  return (
    <section id="offerings" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="eyebrow text-muted">Offerings</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              What brothers get.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted md:col-span-7 md:pt-4 md:text-lg">
            Six areas where our chapter invests in its members. Each is
            programmed deliberately — chaired by an officer, on a calendar,
            and held to a standard.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-line-2 md:mt-20 md:grid-cols-3">
          {offerings.map((o) => (
            <article
              key={o.num}
              className="group flex flex-col gap-8 bg-background p-8 transition-colors hover:bg-surface md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted">{o.num}</span>
                <span
                  aria-hidden
                  className="text-muted transition-colors group-hover:text-ink"
                >
                  →
                </span>
              </div>
              <h3 className="h-section text-2xl text-ink md:text-3xl">
                {o.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-2">{o.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-6">
          <Link
            href="/#approach"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:opacity-60"
          >
            See how we operate
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
