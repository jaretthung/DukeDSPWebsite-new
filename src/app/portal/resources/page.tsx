import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Resources" };

type Resource = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  url: string | null;
  storage_path: string | null;
  created_at: string;
};

export default async function ResourcesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resources")
    .select(
      "id, title, description, category, url, storage_path, created_at",
    )
    .order("created_at", { ascending: false });

  const resources = (data ?? []) as Resource[];

  const byCategory = resources.reduce<Record<string, Resource[]>>((acc, r) => {
    const key = r.category ?? "Uncategorized";
    (acc[key] ??= []).push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
          Members only
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
          Chapter Resources
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Recruiting guides, interview prep, case banks, officer handbooks,
          and anything else we've decided is too good to lose. Files live in
          Supabase Storage; links live in the database.
        </p>
      </header>

      {error ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          <p className="font-semibold">Supabase isn't connected yet.</p>
          <p className="mt-1">
            Fill in <code>.env.local</code> and run{" "}
            <code>supabase/migrations/0001_init.sql</code>. Error:{" "}
            <span className="font-mono">{error.message}</span>
          </p>
        </div>
      ) : null}

      {resources.length === 0 && !error ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center">
          <p className="font-display text-xl text-ink">No resources yet.</p>
          <p className="mt-2 text-sm text-muted">
            Add rows to the <code>resources</code> table — either a{" "}
            <code>url</code> to an external link, or a{" "}
            <code>storage_path</code> pointing into the{" "}
            <code>resources</code> storage bucket.
          </p>
        </div>
      ) : null}

      {Object.entries(byCategory).map(([category, items]) => (
        <section key={category}>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
            {category}
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {items.map((r) => (
              <li key={r.id}>
                <ResourceCard resource={r} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

async function ResourceCard({ resource }: { resource: Resource }) {
  let href = resource.url ?? "#";

  if (!resource.url && resource.storage_path) {
    const supabase = await createClient();
    const { data } = await supabase.storage
      .from("resources")
      .createSignedUrl(resource.storage_path, 60 * 10);
    if (data?.signedUrl) href = data.signedUrl;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-2xl border border-line bg-white p-5 transition-colors hover:border-navy hover:bg-navy hover:text-white"
    >
      <p className="font-display text-lg text-navy group-hover:text-white">
        {resource.title}
      </p>
      {resource.description ? (
        <p className="mt-2 text-sm text-muted group-hover:text-gold-soft/90">
          {resource.description}
        </p>
      ) : null}
      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-purple group-hover:text-gold">
        Open {resource.storage_path ? "file" : "link"} →
      </p>
    </a>
  );
}
