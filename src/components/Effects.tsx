"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth wheel scrolling and the fade-up of sections as they come into view.
 * Neither runs when the visitor prefers reduced motion.
 */
export function Effects() {
  // Scroll-linked state:
  // - the header is see-through while it sits over the dark film and turns
  //   solid navy once the light sections scroll under it (see .site-header);
  // - the tow truck in the Ablauf section drives along its road (--p) and
  //   each stop it has passed lights up (data-reached).
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let shown = -1; // the step whose clip the big screen shows (see StepStage)

    const updateRoad = (road: HTMLElement) => {
      const truck = road.querySelector<HTMLElement>(".road-truck");
      if (!truck) return;
      const r = road.getBoundingClientRect();
      const vh = window.innerHeight;
      // the truck follows the point 62% down the screen
      const raw = (vh * 0.62 - r.top) / r.height;
      const p = still.matches ? 1 : Math.min(1, Math.max(0, raw));
      road.style.setProperty("--p", p.toFixed(4));

      const size = truck.offsetHeight;
      const length = road.clientHeight - size;
      const front = p * length + size * 0.8;
      let last = 0;
      road.querySelectorAll<HTMLElement>("[data-stop]").forEach((step, i) => {
        const stop = step.querySelector<HTMLElement>(".stop");
        if (!stop) return;
        const s = stop.getBoundingClientRect();
        const centre = s.top + s.height / 2 - r.top;
        const reached = front >= centre;
        step.toggleAttribute("data-reached", reached);
        if (reached) last = i;
      });
      if (last !== shown) {
        shown = last;
        document.dispatchEvent(new CustomEvent("road:active", { detail: last }));
      }
    };

    let lastY = window.scrollY;
    const navLinks = () => document.querySelectorAll<HTMLAnchorElement>(".site-header nav a[href^='/#']");

    const update = () => {
      frame = 0;
      const y = window.scrollY, vh = window.innerHeight;
      const film = document.querySelector(".reel");
      const past = !film || film.getBoundingClientRect().bottom <= 72;
      root.toggleAttribute("data-past-film", past);

      // header: out of the way while reading down, back as soon as the visitor scrolls up
      if (y < 160 || y < lastY - 6) root.removeAttribute("data-header-hidden");
      else if (y > lastY + 6) root.setAttribute("data-header-hidden", "");
      lastY = y;

      // phones: call bar once the hero's own call buttons are gone, but not over the yellow contact panel
      const kontakt = document.getElementById("kontakt")?.getBoundingClientRect();
      const overKontakt = !!kontakt && kontakt.top < vh && kontakt.bottom > 0;
      root.toggleAttribute("data-callbar", (!film || y > vh * 0.9) && !overKontakt);

      // menu: mark the section that fills the upper part of the screen
      let current = "";
      navLinks().forEach((a) => {
        const el = document.getElementById(a.hash.slice(1));
        if (el && el.getBoundingClientRect().top <= vh * 0.35) current = a.hash;
      });
      navLinks().forEach((a) => {
        if (a.hash === current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      const road = document.querySelector<HTMLElement>("[data-road]");
      if (road) updateRoad(road);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-past-film");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ anchors: true, autoRaf: true });

    document.documentElement.dataset.revealOn = "";
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.shown = "";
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
      delete document.documentElement.dataset.revealOn;
    };
  }, []);

  return null;
}
