import Link from "next/link";

const channels = [
  {
    label: "General",
    email: "contact@dspduke.org",
    detail: "Routed to the VP of Chapter Operations.",
  },
  {
    label: "Recruitment",
    email: "rush@dspduke.org",
    detail: "Info sessions, coffee chats, event sign-ups.",
  },
  {
    label: "Alumni & partners",
    email: "alumni@dspduke.org",
    detail: "Recruit from the chapter, host an event, offer a chat.",
  },
];

export function Contact() {
  return (
    <section id="contact" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="eyebrow text-muted">Contact</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              Reach the
              <br />
              chapter.
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted">
              Questions about recruitment, sponsorship, or alumni engagement?
              Someone from the exec board will respond within a few days.
            </p>
            <Link
              href="/portal"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink hover:opacity-60"
            >
              Brothers: sign into the portal
              <span aria-hidden>→</span>
            </Link>
          </div>

          <ul className="md:col-span-7 md:pt-4">
            {channels.map((c) => (
              <li
                key={c.email}
                className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-10 md:py-10"
              >
                <span className="eyebrow text-muted md:col-span-3">
                  {c.label}
                </span>
                <a
                  href={`mailto:${c.email}`}
                  className="h-section text-2xl text-ink hover:opacity-60 md:col-span-5 md:text-3xl"
                >
                  {c.email}
                </a>
                <p className="text-sm text-muted md:col-span-4">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
