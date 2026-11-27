"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";

export default function IdeaFlowSection({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  const steps = study.idea.flowSteps;
  return (
    <CsSection n="02" label="The idea" title="The" mark="plan" aside="how a user moves through it →">
      <p className="max-w-3xl text-xl leading-relaxed text-ink sm:text-2xl">{study.idea.statement}</p>

      {/* Phones: vertical rail. Wider screens: a row of stickers joined by a dashed line. */}
      <ol className="relative mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-4" style={{ "--n": steps.length } as React.CSSProperties}>
        <span aria-hidden className="absolute bottom-6 left-[22px] top-6 border-l-2 border-dashed border-ink/40 md:hidden" />
        <span aria-hidden className="absolute left-8 right-8 top-[22px] hidden border-t-2 border-dashed border-ink/40 md:block" />
        {steps.map((s, i) => (
          <motion.li
            key={s.step}
            className="relative grid grid-cols-[46px_minmax(0,1fr)] items-start gap-4 md:block"
            initial={still ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
          >
            <span className="relative grid h-[46px] w-[46px] place-items-center rounded-full border-[2.5px] border-ink bg-accent font-display text-xl text-paper shadow-[2px_3px_0_var(--ink)]">
              {s.step}
            </span>
            <div className="md:mt-4">
              <h3 className="font-display text-2xl uppercase leading-none text-ink">{s.label}</h3>
              <p className="mt-1.5 text-[var(--body)]">{s.desc}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </CsSection>
  );
}
