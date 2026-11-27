"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";

export default function ProblemSection({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  return (
    <CsSection n="01" label="The problem" title="What was" mark="broken">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <p className="border-l-[6px] border-accent pl-5 text-xl leading-relaxed text-ink sm:text-2xl">{study.problem.summary}</p>
        <ol className="space-y-5">
          {study.problem.points.map((pt, i) => (
            <motion.li
              key={pt.title}
              className="stk grid grid-cols-[52px_minmax(0,1fr)] gap-4 p-5 sm:p-6"
              initial={still ? false : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease }}
            >
              <span className="font-display text-4xl leading-none text-accent">P{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl uppercase leading-none text-ink">{pt.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--body)]">{pt.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </CsSection>
  );
}
