import Link from "next/link";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
            Contact
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">
            Reach the chapter.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            Questions about recruitment, sponsorship, or alumni engagement?
            Send us a note and someone from the exec board will get back to
            you within a few days.
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-xs uppercase tracking-wider text-muted">
              General inquiries
            </p>
            <p className="mt-2 font-display text-xl text-navy">
              contact@dspduke.org
            </p>
            <p className="mt-1 text-sm text-muted">
              Routed to the VP of Chapter Operations.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-xs uppercase tracking-wider text-muted">
              Recruitment
            </p>
            <p className="mt-2 font-display text-xl text-navy">
              rush@dspduke.org
            </p>
            <p className="mt-1 text-sm text-muted">
              Sign up for info sessions and coffee chats.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-xs uppercase tracking-wider text-muted">
              Alumni & partnerships
            </p>
            <p className="mt-2 font-display text-xl text-navy">
              alumni@dspduke.org
            </p>
            <p className="mt-1 text-sm text-muted">
              Offer a coffee chat, host an event, or recruit from the chapter.
            </p>
          </div>

          <Link
            href="/portal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-purple"
          >
            Brothers, sign in to the portal
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
