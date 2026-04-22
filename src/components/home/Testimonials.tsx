"use client";

import { useState } from "react";

const quotes = [
  {
    quote:
      "DSP gave me a second family at Duke and a direct line into the industry I wanted. The brothers I pledged with are still the people I call when I have a real question.",
    name: "A. Brother",
    title: "Class of 2022 · Investment Banking Analyst",
  },
  {
    quote:
      "I came in unsure of what I wanted to do after Duke. Two semesters of PD and a handful of alumni coffees later, I had a job offer I'm genuinely excited about.",
    name: "A. Brother",
    title: "Class of 2024 · Strategy Consultant",
  },
  {
    quote:
      "A decade out of school, I still keep in touch with the brothers I pledged with — and I've hired three. That's what the fraternity does if you commit to it.",
    name: "A. Brother",
    title: "Class of 2015 · Head of Growth",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const active = quotes[i];

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="eyebrow text-muted">In their words</p>
            <h2 className="h-section mt-6 text-5xl text-ink md:text-7xl">
              Brothers &amp;<br />
              alumni.
            </h2>
          </div>
          <div className="md:col-span-7">
            <blockquote className="h-section text-3xl leading-tight text-ink md:text-5xl">
              <span className="text-muted">“</span>
              {active.quote}
              <span className="text-muted">”</span>
            </blockquote>
            <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-ink">{active.name}</p>
                <p className="text-xs text-muted">{active.title}</p>
              </div>
              <div className="flex items-center gap-5">
                <span className="eyebrow text-muted">
                  {String(i + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setI((p) => (p - 1 + quotes.length) % quotes.length)
                    }
                    className="flex h-10 w-10 items-center justify-center border border-ink text-ink hover:bg-ink hover:text-background transition-colors"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => setI((p) => (p + 1) % quotes.length)}
                    className="flex h-10 w-10 items-center justify-center border border-ink text-ink hover:bg-ink hover:text-background transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
