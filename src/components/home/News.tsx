import Link from "next/link";

const posts = [
  {
    date: "Oct 2025",
    category: "Chapter",
    title: "Fall 2025 rush class welcomed to the chapter",
    href: "#",
  },
  {
    date: "Sep 2025",
    category: "Alumni",
    title: "Three brothers return to lead a fall recruiting panel",
    href: "#",
  },
  {
    date: "Sep 2025",
    category: "Service",
    title: "Durham small business clinic enters its third semester",
    href: "#",
  },
  {
    date: "Aug 2025",
    category: "Professional",
    title: "New PD curriculum rolls out for underclass brothers",
    href: "#",
  },
];

export function News() {
  return (
    <section id="news" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">Updates</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              From the chapter.
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:opacity-60"
          >
            All updates
            <span aria-hidden>→</span>
          </Link>
        </div>

        <ul className="mt-14 divide-y divide-line border-t border-line md:mt-20">
          {posts.map((post) => (
            <li key={post.title}>
              <Link
                href={post.href}
                className="grid gap-4 py-8 transition-colors hover:bg-surface md:grid-cols-12 md:items-center md:gap-14 md:py-10"
              >
                <span className="eyebrow text-muted md:col-span-2">
                  {post.date}
                </span>
                <span className="text-xs text-muted md:col-span-2">
                  {post.category}
                </span>
                <h3 className="h-section text-2xl text-ink md:col-span-7 md:text-3xl">
                  {post.title}
                </h3>
                <span
                  aria-hidden
                  className="text-muted md:col-span-1 md:text-right"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
