"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";

export default function EngineeringDecisions({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  if (!study.decisions?.length) return null;

  return (
    <CsSection n="06" label="Decisions" title="Calls I" mark="made" aside="every choice costs something">
      <div className="space-y-6">
        {study.decisions.map((d, i) => (
          <motion.article
            key={d.decision}
            className="stk grid grid-cols-[minmax(0,1fr)] overflow-hidden md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)]"
            initial={still ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: i * 0.06, ease }}
          >
            <div className="p-6 sm:p-7">
              <p className="font-cond text-xs font-bold uppercase tracking-[0.14em] text-[var(--mute)]">Decision {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-3xl uppercase leading-[0.95] text-ink">{d.decision}</h3>
            </div>
            <div className="border-t-2 border-dashed border-[var(--line)] p-6 sm:p-7 md:border-l-2 md:border-t-0">
              <p className="font-cond text-sm font-bold uppercase tracking-[0.1em] text-[var(--teal)]">Why</p>
              <p className="mt-2 leading-relaxed text-[var(--body)]">{d.why}</p>
            </div>
            <div className="border-t-2 border-dashed border-[var(--line)] bg-[#FBF1DC] p-6 sm:p-7 md:border-l-2 md:border-t-0">
              <p className="font-cond text-sm font-bold uppercase tracking-[0.1em] text-[var(--accent-d)]">Trade-off</p>
              <p className="mt-2 leading-relaxed text-[var(--body)]">{d.tradeoff}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </CsSection>
  );
}
