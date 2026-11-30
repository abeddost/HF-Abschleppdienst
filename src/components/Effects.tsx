"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth wheel scrolling and the fade-up of sections as they come into view.
 * Neither runs when the visitor prefers reduced motion.
 */
export function Effects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ anchors: true, autoRaf: true });

    document.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      lenis.destroy();
      document.documentElement.classList.remove("reveal-on");
    };
  }, []);

  return null;
}
