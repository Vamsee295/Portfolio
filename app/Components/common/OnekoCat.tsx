"use client";

import { useEffect } from "react";

/**
 * Pixel cat that chases the mouse: oneko.js by adryd (MIT, see public/oneko/LICENSE.txt).
 * On touch screens there is no pointer to chase, so each tap is relayed as a mousemove and the cat runs to it.
 * The script itself bows out under reduced motion.
 */
export default function OnekoCat() {
  useEffect(() => {
    if (!document.getElementById("oneko-script")) {
      const s = document.createElement("script");
      s.id = "oneko-script";
      s.src = "/oneko/oneko.js";
      s.dataset.cat = "/oneko/oneko.gif";
      s.async = true;
      document.body.appendChild(s);
    }

    if (matchMedia("(pointer: fine)").matches) return;
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      document.dispatchEvent(new MouseEvent("mousemove", { clientX: e.clientX, clientY: e.clientY }));
    };
    window.addEventListener("pointerdown", onTap, { passive: true });
    return () => window.removeEventListener("pointerdown", onTap);
  }, []);
  return null;
}
