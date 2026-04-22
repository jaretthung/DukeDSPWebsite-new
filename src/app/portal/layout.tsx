import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const portalLinks = [
  { href: "/portal", label: "Overview" },
  { href: "/portal/alumni", label: "Alumni Directory" },
  { href: "/portal/resources", label: "Resources" },
];

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login?next=/portal");

  const name =
    (user.user_metadata?.full_name as string | undefined) ??
    user.email ??
    "Brother";

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/portal" className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-navy text-gold font-display text-lg font-semibold">
              ΔΣΠ
            </span>
            <span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">
                Duke · Member Portal
              </span>
              <span className="block font-display text-sm font-semibold text-ink">
                Delta Sigma Pi
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-ink md:flex">
            {portalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-navy transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form action="/auth/signout" method="post" className="flex items-center gap-3">
            <span className="hidden text-xs text-muted sm:block">{name}</span>
            <button
              type="submit"
              className="rounded-full border border-navy/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink hover:bg-navy hover:text-white transition-colors"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} DSP Duke · Members only.</p>
          <Link href="/" className="hover:text-navy">
            ← Public site
          </Link>
        </div>
      </footer>
    </div>
  );
}
