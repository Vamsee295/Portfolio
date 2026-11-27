"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], [role='tab'], select, label, summary";
const TEXT = "input, textarea, [contenteditable='true']";

type Mode = "idle" | "hover" | "label" | "text";

/**
 * Ink ring that springs after the mouse with an orange dot on the exact point.
 * Grows over links/buttons; shows a label bubble over [data-cursor-label]; steps aside for text fields.
 * Mouse only: it stays invisible until a mouse moves, so touch and pen keep the native behaviour.
 */
export default function CustomCursor() {
  const still = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = { stiffness: 350, damping: 32, mass: 0.35 };
  const rx = useSpring(x, spring);
  const ry = useSpring(y, spring);

  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    // Native cursor hides only once this has mounted, so a JS failure never leaves the page cursorless.
    document.documentElement.classList.add("custom-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target instanceof Element ? e.target : null;
      const labelled = t?.closest<HTMLElement>("[data-cursor-label]");
      if (t?.closest(TEXT)) setMode("text");
      else if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursorLabel ?? "");
      } else setMode(t?.closest(INTERACTIVE) ? "hover" : "idle");
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  const size = mode === "label" ? 84 : mode === "hover" ? 52 : 30;
  const hidden = !visible || mode === "text";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9998]">
      <motion.div className="absolute left-0 top-0" style={{ x: still ? x : rx, y: still ? y : ry }}>
        <motion.div
          className="grid place-items-center rounded-full border-[2.5px] border-ink"
          style={{ x: "-50%", y: "-50%" }}
          animate={{
            width: size,
            height: size,
            opacity: hidden ? 0 : 1,
            scale: pressed ? 0.8 : 1,
            backgroundColor: mode === "label" ? "#C8603A" : mode === "hover" ? "rgba(200,96,58,0.18)" : "rgba(200,96,58,0)",
            boxShadow: mode === "label" ? "3px 4px 0 #191614" : "0px 0px 0 #191614",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
        >
          {mode === "label" && (
            <span className="whitespace-nowrap font-cond text-[13px] font-bold uppercase tracking-[0.08em] text-paper">{label}</span>
          )}
        </motion.div>
      </motion.div>
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.span
          className="block h-[7px] w-[7px] rounded-full bg-accent"
          style={{ x: "-50%", y: "-50%" }}
          animate={{ opacity: hidden || mode === "label" ? 0 : 1 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </div>
  );
}
