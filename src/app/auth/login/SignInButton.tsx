"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function SignInButton({ next }: { next?: string }) {
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    const supabase = createClient();
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin;
    const redirectTo = `${siteUrl}/auth/callback${
      next ? `?next=${encodeURIComponent(next)}` : ""
    }`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });

    if (error) {
      setPending(false);
      window.location.href = `/auth/login?error=${encodeURIComponent(error.message)}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-navy hover:bg-navy hover:text-white transition-colors disabled:opacity-60"
    >
      <GoogleMark />
      {pending ? "Redirecting…" : "Continue with Google"}
    </button>
  );
}

function GoogleMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="18"
      height="18"
      className="shrink-0"
    >
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.24 1.43-1.72 4.2-5.5 4.2-3.3 0-6-2.73-6-6.1s2.7-6.1 6-6.1c1.88 0 3.14.8 3.86 1.49l2.63-2.54C16.96 3.52 14.7 2.5 12 2.5 6.76 2.5 2.5 6.76 2.5 12S6.76 21.5 12 21.5c6.93 0 9.5-4.85 9.5-7.36 0-.5-.05-.87-.12-1.24H12z"
      />
      <path
        fill="#4285F4"
        d="M21.38 12.9c0-.5-.05-.87-.12-1.24H12v3.9h5.5c-.14.86-.75 2.18-2.16 3.15l3.34 2.58c1.95-1.8 2.7-4.45 2.7-6.39z"
      />
      <path
        fill="#FBBC05"
        d="M5.8 14.05a5.9 5.9 0 0 1 0-4.1L2.37 7.27a9.5 9.5 0 0 0 0 9.46l3.43-2.68z"
      />
      <path
        fill="#34A853"
        d="M12 21.5c2.7 0 4.96-.9 6.62-2.41l-3.34-2.58c-.9.62-2.1 1.05-3.28 1.05-2.52 0-4.66-1.62-5.42-3.9l-3.43 2.68A9.5 9.5 0 0 0 12 21.5z"
      />
    </svg>
  );
}
