"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// The full-screen intro owns the screen on document loads; the loader never shows on top of it.
const introOnScreen = () => !!document.querySelector('[aria-label^="Portfolio introduction"]');

/**
 * Small circular loader for client-side moves between pages (Home, Labs, Resume…).
 * Starts on internal links to a different path and on Back/Forward; same-page section links and hash changes are ignored.
 * Finishes as soon as the new route renders: no artificial delay.
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const prev = useRef(pathname);

  useEffect(() => {
    const start = () => {
      if (!introOnScreen()) setLoading(true);
    };
    // Capture phase: next/link cancels the click before it bubbles.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      start();
    };
    // Back/Forward: the URL has already changed when this fires; only a new path counts.
    const onPop = () => {
      if (location.pathname !== prev.current) start();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // The new route has rendered.
  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    setLoading(false);
  }, [pathname]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          role="status"
          aria-label="Loading page"
          className="pointer-events-none fixed left-1/2 top-1/2 z-[70] grid h-14 w-14 place-items-center rounded-full border-[2.5px] border-ink bg-card shadow-[3px_4px_0_var(--ink)]"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 animate-[spin_0.8s_linear_infinite]" aria-hidden>
            <circle cx="12" cy="12" r="9" fill="none" stroke="var(--line)" strokeWidth="3" />
            <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
