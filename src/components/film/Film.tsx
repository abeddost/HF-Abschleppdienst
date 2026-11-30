"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site, telLink, whatsappLink } from "@/lib/site";
import { PhoneIcon, PinIcon } from "../Icons";
import { CAPTIONS, captionOpacity } from "./timeline";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const chapters = [
  {
    title: "Ein Anruf genügt.",
    text: "Sagen Sie uns, wo Sie stehen und was passiert ist. Wir machen uns auf den Weg.",
  },
  {
    title: "Wir kommen zu Ihnen.",
    text: "In der Stadt, auf der Landstraße oder auf der Autobahn: Wir finden Sie.",
  },
  {
    title: "Schonend verladen.",
    text: "Ihr Fahrzeug wird vorsichtig auf die Ladefläche gezogen und sicher verzurrt.",
  },
  {
    title: "Sicher ans Ziel.",
    text: "Wir bringen es in Ihre Werkstatt, zu Ihnen nach Hause oder an Ihren Wunschort.",
  },
];

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function Film() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const bar = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);

  const still = useMedia("(prefers-reduced-motion: reduce)");
  const lite = useMedia("(max-width: 767px), (pointer: coarse)");

  // scroll position -> film progress and the words on screen
  useEffect(() => {
    if (still) return;
    const el = root.current;
    if (!el) return;

    const captions = Array.from(el.querySelectorAll<HTMLElement>("[data-caption]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      progress.current = p;

      captions.forEach((node, i) => {
        const o = captionOpacity(p, CAPTIONS[i]);
        node.style.opacity = String(o);
        node.style.transform = `translate3d(0, ${(1 - o) * 28}px, 0)`;
        node.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (hint.current) hint.current.style.opacity = String(Math.max(0, 1 - p * 30));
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
      if (frame) cancelAnimationFrame(frame);
      // hand the words back to the stylesheet (used by the reduced-motion layout)
      captions.forEach((node) => node.removeAttribute("style"));
    };
  }, [still]);

  // stop drawing when the film has scrolled away
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="film" aria-label="So helfen wir Ihnen">
      <div className="film-stage">
        <div className={`film-canvas ${ready ? "is-ready" : ""}`}>
          <Scene
            progress={progress}
            still={still}
            lite={lite}
            active={active}
            onReady={() => setReady(true)}
          />
        </div>
        <div className="film-shade" aria-hidden="true" />

        {/* opening: the headline */}
        <div data-caption className="film-caption film-hero">
          <div className="wrap">
            <p className="label flex items-center gap-2.5 text-paper/80">
              <span className="dot" aria-hidden="true" />
              {site.open24h ? "24h Notdienst" : "Notdienst"} in {site.city} und Umgebung
            </p>
            <h1 className="text-h1 mt-5 max-w-[11ch]">
              <span className="sr-only">Abschleppdienst in {site.city}: </span>
              Wir holen Sie da raus.
            </h1>
            <p className="text-lead mt-6 max-w-[32rem] text-paper/80">
              Panne, Unfall oder liegen geblieben? Ein Anruf genügt. Wir
              schleppen ab, helfen vor Ort und bringen Sie und Ihr Fahrzeug
              sicher ans Ziel.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={telLink} className="btn btn-signal">
                <PhoneIcon className="h-4.5 w-4.5" />
                <span className="tabular-nums">{site.phoneDisplay}</span>
              </a>
              {whatsappLink ? (
                <a
                  href={whatsappLink}
                  className="btn btn-glass"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PinIcon className="h-4.5 w-4.5" />
                  Standort per WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* the four moments */}
        <ol className="film-chapters">
          {chapters.map((chapter, i) => (
            <li key={chapter.title} data-caption className="film-caption film-chapter">
              <div className="wrap">
                <p className="label text-signal">
                  Schritt {i + 1} von {chapters.length}
                </p>
                <h2 className="text-h2 mt-3 max-w-[16ch]">{chapter.title}</h2>
                <p className="text-lead mt-4 max-w-[30rem] text-paper/80">{chapter.text}</p>
                {i === chapters.length - 1 ? (
                  <a href={telLink} className="btn btn-signal mt-7">
                    <PhoneIcon className="h-4.5 w-4.5" />
                    <span className="tabular-nums">{site.phoneDisplay}</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <p ref={hint} className="film-hint label" aria-hidden="true">
          Scrollen
          <span className="film-hint-line" />
        </p>
        <div className="film-progress" aria-hidden="true">
          <div ref={bar} className="film-progress-bar" />
        </div>
      </div>
    </section>
  );
}
