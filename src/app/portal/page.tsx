import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Portal" };

export default async function PortalHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const firstName =
    (user?.user_metadata?.full_name as string | undefined)?.split(" ")[0] ??
    user?.email?.split("@")[0] ??
    "brother";

  const cards = [
    {
      href: "/portal/alumni",
      title: "Alumni Directory",
      body: "Search brothers by class year, industry, company, and city. Reach out for coffee chats, referrals, or just to say hi.",
    },
    {
      href: "/portal/resources",
      title: "Chapter Resources",
      body: "Recruiting guides, interview prep, case banks, chapter docs, meeting minutes, and every slide deck we've ever made.",
    },
  ];

  return (
    <div className="space-y-10">
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
          Member portal
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
          Welcome back, {firstName}.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Everything private to the chapter lives here: the alumni network,
          recruiting docs, pledge materials, and internal tools. Content is
          gated to signed-in members only.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-2xl border border-line bg-white p-8 transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-purple group-hover:text-gold">
              Open
            </p>
            <h2 className="mt-3 font-display text-2xl text-navy group-hover:text-white">
              {card.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted group-hover:text-gold-soft/90">
              {card.body}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold">
              Continue <span aria-hidden>→</span>
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
