import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Alumni Directory" };

type Alumnus = {
  id: string;
  first_name: string;
  last_name: string;
  grad_year: number | null;
  industry: string | null;
  company: string | null;
  role: string | null;
  city: string | null;
  linkedin_url: string | null;
  email: string | null;
};

export default async function AlumniPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("alumni")
    .select(
      "id, first_name, last_name, grad_year, industry, company, role, city, linkedin_url, email",
    )
    .order("grad_year", { ascending: false })
    .order("last_name", { ascending: true });

  const alumni = (data ?? []) as Alumnus[];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
          Members only
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
          Alumni Directory
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {alumni.length > 0
            ? `${alumni.length} brothers in the network. Reach out — they want to hear from you.`
            : "Alumni records will appear here once the database is seeded."}
        </p>
      </header>

      {error ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          <p className="font-semibold">Supabase isn't connected yet.</p>
          <p className="mt-1">
            Fill in <code>.env.local</code> with your project URL and anon key,
            then run the migration in{" "}
            <code>supabase/migrations/0001_init.sql</code>. Raw error:{" "}
            <span className="font-mono">{error.message}</span>
          </p>
        </div>
      ) : null}

      {alumni.length === 0 && !error ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center">
          <p className="font-display text-xl text-ink">No alumni yet.</p>
          <p className="mt-2 text-sm text-muted">
            Add rows to the <code>alumni</code> table in Supabase and they'll
            show up here.
          </p>
        </div>
      ) : null}

      {alumni.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-sm">
            <thead className="bg-background text-left text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Class</th>
                <th className="px-5 py-3 font-semibold">Industry</th>
                <th className="px-5 py-3 font-semibold">Company · Role</th>
                <th className="px-5 py-3 font-semibold">City</th>
                <th className="px-5 py-3 font-semibold">Connect</th>
              </tr>
            </thead>
            <tbody>
              {alumni.map((a) => (
                <tr key={a.id} className="border-t border-line align-top">
                  <td className="px-5 py-4 font-medium text-ink">
                    {a.first_name} {a.last_name}
                  </td>
                  <td className="px-5 py-4 text-muted">{a.grad_year ?? "—"}</td>
                  <td className="px-5 py-4 text-muted">{a.industry ?? "—"}</td>
                  <td className="px-5 py-4 text-muted">
                    {[a.company, a.role].filter(Boolean).join(" · ") || "—"}
                  </td>
                  <td className="px-5 py-4 text-muted">{a.city ?? "—"}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-3">
                      {a.linkedin_url ? (
                        <a
                          href={a.linkedin_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-navy hover:text-purple"
                        >
                          LinkedIn
                        </a>
                      ) : null}
                      {a.email ? (
                        <a
                          href={`mailto:${a.email}`}
                          className="text-navy hover:text-purple"
                        >
                          Email
                        </a>
                      ) : null}
                      {!a.linkedin_url && !a.email ? (
                        <span className="text-muted">—</span>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
