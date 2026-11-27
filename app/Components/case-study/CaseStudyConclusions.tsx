"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";

export function ChallengesSection({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  if (!study.challenges?.length) return null;

  return (
    <CsSection n="07" label="Challenges" title="What got" mark="hard">
      <ol className="space-y-10">
        {study.challenges.map((c, i) => (
          <motion.li
            key={c.challenge}
            className="grid grid-cols-[minmax(0,1fr)] gap-4 border-t-2 border-dashed border-[var(--line)] pt-8 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-8"
            initial={still ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease }}
          >
            <span className="font-display text-5xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-3xl uppercase leading-[0.95] text-ink">{c.challenge}</h3>
            <div>
              <p className="leading-relaxed text-[var(--body)]">{c.approach}</p>
              <p className="mt-4 -rotate-1 font-hand text-2xl leading-snug text-[var(--teal)]">lesson: {c.lesson}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </CsSection>
  );
}

export function OutcomeSection({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  return (
    <CsSection n="08" label="Outcome" title="Where it" mark="landed">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <p className="font-display text-[clamp(1.9rem,3.6vw,3rem)] uppercase leading-[1] text-ink">{study.outcome.summary}</p>
        <ul className="stk space-y-4 p-6 sm:p-7">
          {study.outcome.highlights.map((h, i) => (
            <motion.li
              key={h}
              className="flex items-start gap-3 leading-relaxed text-[var(--body)]"
              initial={still ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.12, ease }}
            >
              <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-ink bg-[var(--mint)] text-xs font-bold text-ink">
                ✓
              </span>
              {h}
            </motion.li>
          ))}
        </ul>
      </div>
    </CsSection>
  );
}

export function LearningsSection({ study }: { study: CaseStudy }) {
  if (!study.learnings?.length) return null;

  return (
    <CsSection n="09" label="Takeaways" title="What I" mark="learned" aside="and what's next">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <ol className="space-y-6">
          {study.learnings.map((l, i) => (
            <li key={l} className="grid grid-cols-[52px_minmax(0,1fr)] gap-4">
              <span className="font-display text-4xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-lg leading-relaxed text-ink">{l}</p>
            </li>
          ))}
        </ol>

        {study.futureRoadmap?.length > 0 && (
          <div className="rounded-2xl border-[2.5px] border-dashed border-ink p-6 sm:p-7">
            <p className="font-cond text-sm font-bold uppercase tracking-[0.14em] text-[var(--mute)]">Next up</p>
            <ul className="mt-4 space-y-3">
              {study.futureRoadmap.map((r) => (
                <li key={r} className="flex items-start gap-3 leading-relaxed text-[var(--body)]">
                  <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 border-2 border-ink bg-gold" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </CsSection>
  );
}
