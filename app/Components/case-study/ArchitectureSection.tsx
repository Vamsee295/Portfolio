"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Brain, Database, GitBranch, Layout, Server } from "lucide-react";
import type { CaseStudy } from "../../data/caseStudies";
import { ease } from "../common/motion";
import CsSection from "./CsSection";
import MultiAgentRoutingVisual from "./MultiAgentRoutingVisual";

const ICONS: Record<string, React.ReactNode> = {
  Frontend: <Layout size={18} />,
  "User Interface": <Layout size={18} />,
  Experience: <Layout size={18} />,
  Workspace: <Layout size={18} />,
  "API & Auth": <Server size={18} />,
  "API & Events": <Server size={18} />,
  "Context Engine": <Server size={18} />,
  Infrastructure: <Server size={18} />,
  "ML Pipeline": <Brain size={18} />,
  Intelligence: <Brain size={18} />,
  Orchestrator: <GitBranch size={18} />,
  Action: <GitBranch size={18} />,
  "Knowledge Base": <Database size={18} />,
  "Data Layer": <Database size={18} />,
  Database: <Database size={18} />,
};

export default function ArchitectureSection({ study }: { study: CaseStudy }) {
  const still = useReducedMotion();
  return (
    <CsSection n="03" label="How it works" title="Under the" mark="hood" aside="request in, answer out" dark>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="text-lg leading-relaxed text-paper/80 sm:text-xl">{study.architecture.overview}</p>
          {study.previewType === "multiagent" && (
            <div className="mt-8 overflow-hidden rounded-2xl border-[2.5px] border-paper bg-card text-ink shadow-[5px_6px_0_var(--accent)]">
              <MultiAgentRoutingVisual />
            </div>
          )}
        </div>

        {/* Layers stacked top to bottom, joined by a dashed connector */}
        <ol className="relative">
          <span aria-hidden className="absolute bottom-8 left-[27px] top-8 border-l-2 border-dashed border-paper/30" />
          {study.architecture.nodes.map((node, i) => (
            <motion.li
              key={node.layer}
              className="relative mb-4 grid grid-cols-[56px_minmax(0,1fr)] items-center gap-4 last:mb-0"
              initial={still ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl border-[2.5px] border-paper bg-accent text-paper shadow-[3px_4px_0_rgba(245,239,230,0.25)]">
                {ICONS[node.layer] ?? <Server size={18} />}
              </span>
              <div className="rounded-2xl border-2 border-paper/15 bg-[#1F1B18] p-4 sm:p-5">
                <p className="font-cond text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-l)]">{node.layer}</p>
                <h3 className="mt-1 font-display text-2xl uppercase leading-none">{node.component}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-paper/70">{node.detail}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </CsSection>
  );
}
