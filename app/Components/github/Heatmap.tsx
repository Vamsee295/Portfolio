"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { GitBranch } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Marked, Reveal } from "../common/motion";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

// Burnt-orange ramp with wide lightness gaps so every level reads apart (and level 1 never blends into paper).
const SHADES = ["var(--paper2)", "#FFBD8A", "#F7873F", "#D4602C", "#7E2E12"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmt = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/** Split days into Sunday-first week columns, padding the first week. */
function toWeeks(days: Day[]) {
  if (!days.length) return [];
  const pad = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells: (Day | null)[] = [...Array(pad).fill(null), ...days];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export default function Heatmap({ data, username, profileUrl }: { data: { total: number; days: Day[] } | null; username: string; profileUrl: string }) {
  const still = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.3 });
  const [tip, setTip] = useState<{ day: Day; x: number; y: number } | null>(null);

  const weeks = useMemo(() => toWeeks(data?.days ?? []), [data]);

  // Phones show the latest weeks first.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [weeks]);

  // Label the week holding each month's 1st; label week 0 only if that won't collide with the next label.
  const starts = weeks.map((w) => w.find((d) => d && d.date.endsWith("-01")));
  const firstStart = starts.findIndex(Boolean);
  const monthLabels = weeks.map((w, i) => {
    const day = starts[i] ?? (i === 0 && (firstStart === -1 || firstStart >= 3) ? w.find(Boolean) : null);
    return day ? MONTHS[Number(day.date.slice(5, 7)) - 1] : "";
  });

  const show = (e: React.PointerEvent<HTMLSpanElement>, day: Day) => {
    const cell = e.currentTarget.getBoundingClientRect();
    const box = gridRef.current!.getBoundingClientRect();
    setTip({ day, x: cell.left - box.left + cell.width / 2, y: cell.top - box.top });
  };

  return (
    <section id="github" aria-labelledby="github-heading" className="relative mx-auto max-w-[1180px] px-[clamp(18px,4vw,40px)] py-16 sm:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--mute)]">04 / GITHUB ACTIVITY</p>
          {/* Logo sits in its own column; phones stack "Commits" over "don't lie" beside it, wider screens use one line. */}
          <h2 id="github-heading" className="mt-3 flex items-center gap-3 font-display text-[clamp(2.8rem,6.5vw,5.6rem)] uppercase leading-[0.95] text-ink sm:gap-4">
            <span className="grid h-[0.9em] w-[0.9em] shrink-0 -rotate-6 place-items-center rounded-[0.18em] border-[2.5px] border-ink bg-card shadow-[3px_4px_0_var(--ink)]">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG logo from Simple Icons */}
              <img src="https://cdn.simpleicons.org/github/191614" alt="GitHub" width={40} height={40} className="h-[0.55em] w-[0.55em]" />
            </span>
            <span>
              Commits <br className="sm:hidden" />
              don&rsquo;t <Marked>lie</Marked>
            </span>
          </h2>
        </div>
        <p className="-rotate-2 font-hand text-2xl text-[var(--teal)]">a year of shipping, one square a day</p>
      </Reveal>

      {!data?.days.length ? (
        <Reveal className="mt-8 sm:mt-12">
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="stk flex items-center justify-between gap-4 p-7 hover:-translate-y-0.5">
            <span className="font-display text-2xl uppercase text-ink">The heatmap is napping — see it on GitHub</span>
            <GitBranch aria-hidden />
          </a>
        </Reveal>
      ) : (
        <Reveal className="mt-8 sm:mt-12" delay={0.1}>
          <div>
            {/* grid */}
            <div ref={scrollRef} className="overflow-x-auto py-2 scrollbar-hide">
              <div ref={gridRef} className="relative mx-auto w-max [--c:12px] sm:[--c:13px] lg:[--c:15px]" onPointerLeave={() => setTip(null)}>
                <div className="mb-2 flex gap-[3px] pl-8 font-mono text-[10px] text-[var(--mute)]">
                  {monthLabels.map((m, i) => (
                    <span key={i} className="w-[var(--c)] overflow-visible whitespace-nowrap">{m}</span>
                  ))}
                </div>
                <div className="flex gap-[3px]">
                  <div className="mr-1 grid w-7 grid-rows-7 gap-[3px] font-mono text-[10px] text-[var(--mute)]">
                    {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                      <span key={i} className="h-[var(--c)] leading-[var(--c)]">{d}</span>
                    ))}
                  </div>
                  {weeks.map((week, wi) => (
                    <div key={wi} className="grid grid-rows-7 gap-[3px]">
                      {Array.from({ length: 7 }, (_, di) => {
                        const day = week[di];
                        if (!day) return <span key={di} className="h-[var(--c)] w-[var(--c)]" />;
                        return (
                          <span
                            key={di}
                            onPointerEnter={(e) => show(e, day)}
                            className="h-[var(--c)] w-[var(--c)] rounded-[3px] border border-ink/15 transition-[transform,opacity] duration-300 hover:scale-150 hover:border-ink"
                            style={{
                              background: SHADES[day.level],
                              opacity: still || inView ? 1 : 0,
                              transform: still || inView ? undefined : "scale(0.3)",
                              transitionDelay: still ? undefined : `${wi * 14}ms`,
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                {tip && (
                  <span
                    role="status"
                    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap rounded-md border-2 border-ink bg-ink px-2 py-1 font-mono text-[11px] text-paper shadow-[2px_3px_0_var(--accent)]"
                    style={{ left: tip.x, top: tip.y }}
                  >
                    <b className="text-[var(--accent-l)]">{tip.day.count}</b> contribution{tip.day.count === 1 ? "" : "s"} · {fmt(tip.day.date)}
                  </span>
                )}
              </div>
            </div>

            {/* footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1.5 font-cond text-base font-bold uppercase tracking-[0.1em] text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                <GitBranch size={16} aria-hidden /> @{username}
              </a>
              <p className="font-display text-2xl uppercase leading-none text-ink sm:text-3xl">
                {data.total.toLocaleString()} contributions in the last year
              </p>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--mute)]">
                less
                {SHADES.map((c) => (
                  <span key={c} className="h-3 w-3 rounded-[3px] border border-ink/15" style={{ background: c }} />
                ))}
                more
              </div>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}
