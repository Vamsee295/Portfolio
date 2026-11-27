"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";

export default function FeatureShowcase({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  if (!study.features?.length) return null;

  return (
    <section className="border-y-[2.5px] border-ink bg-paper2">
      <CsSection n="05" label="Features" title="What it" mark="does">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {study.features.map((f, i) => (
            <motion.article
              key={f.title}
              className="stk p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7"
              initial={still ? false : { opacity: 0, y: 28, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease }}
            >
              <span className="font-display text-5xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-3xl uppercase leading-[0.95] text-ink">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--body)]">{f.description}</p>
            </motion.article>
          ))}
        </div>
      </CsSection>
    </section>
  );
}
