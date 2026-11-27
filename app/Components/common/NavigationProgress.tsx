"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Orange bar across the top that runs while an internal link loads its page. */
export default function NavigationProgress() {
  const pathname = usePathname();
  const [progress, setProgress] = useState<number | null>(null);
  const prev = useRef(pathname);
  const done = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Start on clicks that lead to another page on this site. Capture phase: next/link cancels the click before it bubbles.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (done.current) clearTimeout(done.current);
      setProgress(0);
      requestAnimationFrame(() => setProgress(75));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Finish once the new route has rendered.
  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    setProgress(100);
    done.current = setTimeout(() => setProgress(null), 350);
    return () => {
      if (done.current) clearTimeout(done.current);
    };
  }, [pathname]);

  if (progress === null) return null;
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[70] h-[4px] bg-accent shadow-[0_2px_0_var(--ink)]"
      initial={{ width: "0%", opacity: 1 }}
      animate={{ width: `${progress}%`, opacity: progress === 100 ? 0 : 1 }}
      transition={{ width: { duration: progress === 75 ? 2.4 : 0.25, ease: "easeOut" }, opacity: { delay: 0.15, duration: 0.2 } }}
    />
  );
}
