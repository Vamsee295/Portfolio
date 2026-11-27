"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";

export default function TheorySection({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  if (!study.theory?.length) return null;

  return (
    <CsSection n="04" label="The theory" title="Ideas behind" mark="it" aside="the concepts, in plain words">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
        {study.theory.map((t, i) => (
          <motion.article
            key={t.title}
            className="stk flex flex-col p-6 sm:p-7"
            initial={still ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease }}
          >
            <span className="w-fit -rotate-2 rounded-md border-2 border-ink bg-gold px-2 py-0.5 font-cond text-xs font-bold uppercase tracking-[0.1em] text-ink">
              {t.concept}
            </span>
            <h3 className="mt-4 font-display text-3xl uppercase leading-[0.95] text-ink">{t.title}</h3>
            <dl className="mt-5 space-y-4 border-t-2 border-dashed border-[var(--line)] pt-5">
              {[
                ["What", t.whatItIs],
                ["Why", t.whyUseful],
                ["Here", t.howUsed],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[52px_minmax(0,1fr)] gap-3">
                  <dt className="font-cond text-sm font-bold uppercase tracking-[0.1em] text-accent">{k}</dt>
                  <dd className="leading-relaxed text-[var(--body)]">{v}</dd>
                </div>
              ))}
            </dl>
          </motion.article>
        ))}
      </div>
    </CsSection>
  );
}
