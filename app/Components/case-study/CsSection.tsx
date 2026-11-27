"use client";

import { Marked, Reveal } from "../common/motion";

/** Shared case-study section shell: numbered label, display heading with one highlighted word, light or night band. */
export default function CsSection({
  n,
  label,
  title,
  mark,
  aside,
  dark = false,
  children,
}: {
  n: string;
  label: string;
  title: string;
  mark: string;
  aside?: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={dark ? "dots-night bg-night text-paper" : ""}>
      <div className="mx-auto max-w-[1180px] px-[clamp(18px,4vw,40px)] py-16 sm:py-24">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-14">
          <div>
            <p className={`font-mono text-xs tracking-[0.2em] ${dark ? "text-paper/50" : "text-[var(--mute)]"}`}>
              {n} / {label}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5.5vw,4.4rem)] uppercase leading-[0.95]">
              {title} <Marked>{mark}</Marked>
            </h2>
          </div>
          {aside && <p className={`-rotate-2 font-hand text-2xl ${dark ? "text-[var(--mint)]" : "text-[var(--teal)]"}`}>{aside}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
