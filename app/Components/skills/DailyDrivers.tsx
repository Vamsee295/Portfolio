"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Orbit } from "lucide-react";
import { ease } from "../common/motion";

// Logos come from the Simple Icons CDN in brand colours; Antigravity has no entry there, so it uses a lucide glyph.
const TOOLS: { name: string; use: string; slug?: string }[] = [
  { name: "Claude", use: "thinking partner", slug: "claude" },
  { name: "Cursor", use: "daily editor", slug: "cursor" },
  { name: "Antigravity", use: "agentic IDE" },
  { name: "Google Jules", use: "async coding agent", slug: "googlejules" },
  { name: "X", use: "following the field", slug: "x" },
  { name: "Notion", use: "notes & planning", slug: "notion" },
  { name: "Figma", use: "UI before code", slug: "figma" },
  { name: "Apple Music", use: "focus fuel", slug: "applemusic" },
];

const dock = { mass: 0.2, stiffness: 300, damping: 22 };

/** macOS-dock magnify: the tile nearest the mouse swells and lifts, neighbours less so. */
function DockTile({ mouseX, children }: { mouseX: MotionValue<number>; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    return b && Number.isFinite(x) ? Math.abs(x - (b.left + b.width / 2)) : 999;
  });
  const scale = useSpring(useTransform(distance, [0, 60, 120, 180], [1.45, 1.25, 1.08, 1]), dock);
  const y = useSpring(useTransform(distance, [0, 60, 120, 180], [-14, -8, -3, 0]), dock);
  return (
    <motion.div ref={ref} style={{ scale, y, transformOrigin: "bottom center" }}>
      {children}
    </motion.div>
  );
}

/** Sticker tray of the apps used every day, under the skills list. */
export default function DailyDrivers() {
  const still = useReducedMotion();
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY);

  return (
    <div className="mt-12 sm:mt-20 border-t-2 border-dashed border-[var(--line)] pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-3xl uppercase leading-none text-ink sm:text-4xl">Daily drivers</h3>
        <p className="-rotate-2 font-hand text-2xl text-[var(--teal)]">what i make things in</p>
      </div>

      <ul
        className="mt-10 flex flex-wrap gap-x-7 gap-y-8 pt-4 sm:gap-x-10"
        onMouseMove={still ? undefined : (e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
      >
        {TOOLS.map((t, i) => (
          <motion.li
            key={t.name}
            className="group relative"
            initial={still ? false : { opacity: 0, y: 20, rotate: -8 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 3 : -3 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.06, ease }}
          >
            <DockTile mouseX={mouseX}>
            <span
              tabIndex={0}
              aria-label={`${t.name}: ${t.use}`}
              className="grid h-16 w-16 place-items-center rounded-2xl border-[2.5px] border-ink bg-card shadow-[3px_4px_0_var(--ink)] transition-transform duration-200 group-hover:rotate-0 sm:h-[72px] sm:w-[72px]"
            >
              {t.slug ? (
                // eslint-disable-next-line @next/next/no-img-element -- tiny remote SVG logos; next/image adds nothing here
                <img src={`https://cdn.simpleicons.org/${t.slug}`} alt="" width={34} height={34} loading="lazy" className="h-8 w-8 sm:h-9 sm:w-9" />
              ) : (
                <Orbit aria-hidden className="h-8 w-8 text-accent sm:h-9 sm:w-9" strokeWidth={2.2} />
              )}
            </span>
            </DockTile>
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-[calc(100%+34px)] left-1/2 z-10 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border-2 border-ink bg-ink px-2 py-1 font-cond text-xs font-bold uppercase tracking-[0.08em] text-paper opacity-0 shadow-[2px_3px_0_var(--accent)] transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
            >
              {t.name} <span className="font-mono font-normal normal-case text-paper/60">· {t.use}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
