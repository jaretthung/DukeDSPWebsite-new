import Link from "next/link";

const steps = [
  {
    label: "Info sessions",
    detail: "Open to all Duke students. Come learn about the chapter, meet brothers, and ask anything.",
  },
  {
    label: "Coffee chats",
    detail: "One-on-one conversations with current brothers so we can get to know you, and you can get to know us.",
  },
  {
    label: "Rush events",
    detail: "A mix of professional, social, and service events across the week. No pressure, just a chance to connect.",
  },
  {
    label: "Bids & pledging",
    detail: "Selective bids followed by a structured pledge process focused on professional growth, not gimmicks.",
  },
];

export function Recruitment() {
  return (
    <section id="recruitment" className="mx-auto max-w-6xl px-6 py-24">
      <div className="rounded-3xl border border-line bg-navy px-8 py-14 text-white md:px-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Recruitment
            </p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-5xl">
              Rush DSP.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-gold-soft/90">
              Each semester we run a short, transparent recruitment process.
              Open to all Duke students regardless of major, year, or background —
              we care about who you are, not what's on your resume.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
            >
              Get notified
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:border-white hover:bg-white/5 transition-colors"
            >
              Ask a brother
            </Link>
          </div>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.label}
              className="flex flex-col gap-3 border-t border-white/15 pt-5"
            >
              <span className="font-display text-sm text-gold">
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg text-white">{s.label}</span>
              <span className="text-sm leading-relaxed text-gold-soft/80">
                {s.detail}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
