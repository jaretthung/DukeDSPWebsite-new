import Link from "next/link";
import { SignInButton } from "./SignInButton";

export const metadata = {
  title: "Sign in",
};

type SearchParams = Promise<{ next?: string; error?: string }>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { next, error } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-navy"
        >
          <span aria-hidden>←</span> Back to chapter home
        </Link>

        <div className="rounded-2xl border border-line bg-white p-8 shadow-[0_1px_0_0_rgba(0,0,0,0.02)]">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-navy text-gold font-display text-lg font-semibold">
            ΔΣΠ
          </span>
          <h1 className="mt-6 font-display text-3xl leading-tight text-ink">
            Sign in to the member portal.
          </h1>
          <p className="mt-2 text-sm text-muted">
            Access the alumni directory, chapter resources, and internal tools.
            Use the Google account associated with your Duke email.
          </p>

          <div className="mt-8">
            <SignInButton next={next} />
          </div>

          {error ? (
            <p className="mt-5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {decodeURIComponent(error)}
            </p>
          ) : null}

          <p className="mt-6 text-xs text-muted">
            Only approved chapter members and alumni can access the portal.
            If your account isn't recognized after signing in, contact the VP
            of Technology.
          </p>
        </div>
      </div>
    </main>
  );
}
