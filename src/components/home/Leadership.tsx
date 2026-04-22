const exec = [
  { role: "President", name: "First Last", class: "Class of 2026" },
  { role: "President", name: "First Last", class: "Class of 2026" },
  { role: "NME Chair", name: "First Last", class: "Class of 2027" },
  { role: "Tech Chair", name: "First Last", class: "Class of 2027" },
  { role: "Finance Chair", name: "First Last", class: "Class of 2027" },
  { role: "Consulting Chair", name: "First Last", class: "Class of 2027" },
  { role: "Cyber Ops", name: "First Last", class: "Class of 2027" },
  { role: "Alumni Relations", name: "First Last", class: "Class of 2026" },
];

export function Leadership() {
  return (
    <section id="leadership" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="eyebrow text-muted">Leadership</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              The exec
              <br />
              team.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted md:col-span-7 md:pt-4 md:text-lg">
            Elected each year by active brothers. The exec team owns the
            chapter's calendar, recruiting, professional programming,
            finances, and alumni engagement.
          </p>
        </div>

        <ul className="mt-16 grid gap-px bg-line-2 md:mt-20 md:grid-cols-4">
          {exec.map((m, i) => (
            <li
              key={`${m.role}-${i}`}
              className="group flex flex-col bg-background p-6 transition-colors hover:bg-surface md:p-8"
            >
              <div
                aria-hidden
                className="aspect-square w-full border border-line bg-line"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, color-mix(in srgb, var(--ink) 5%, transparent) 0 1px, transparent 1px 12px)",
                }}
              />
              <p className="mt-6 eyebrow text-muted">{m.role}</p>
              <p className="mt-2 h-section text-xl text-ink md:text-2xl">
                {m.name}
              </p>
              <p className="mt-1 text-xs text-muted">{m.class}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
