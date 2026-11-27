"use client";

import type { CaseStudy } from "../../data/caseStudies";
import { Reveal } from "../common/motion";

export default function ProjectSnapshot({ study }: { study: CaseStudy }) {
  const items = [
    { label: "Role", value: study.role },
    { label: "Type", value: study.projectType },
    { label: "Stack", value: study.primaryStack.join(" · ") },
    { label: "Architecture", value: study.architectureSummary },
    { label: "Status", value: study.status.toLowerCase() },
  ];

  return (
    <section className="mx-auto max-w-[1180px] px-[clamp(18px,4vw,40px)]">
      <Reveal>
        <dl className="stk grid grid-cols-2 overflow-hidden md:grid-cols-5">
          {items.map((it, i) => (
            <div
              key={it.label}
              className={`border-dashed border-[var(--line)] p-5 sm:p-6 ${i % 2 ? "border-l-2" : ""} ${i >= 2 ? "border-t-2 md:border-t-0" : ""} ${i >= 1 ? "md:border-l-2" : ""} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <dt className="font-cond text-xs font-bold uppercase tracking-[0.14em] text-[var(--mute)]">{it.label}</dt>
              <dd className="mt-1.5 font-cond text-lg font-bold capitalize leading-snug text-ink">{it.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
