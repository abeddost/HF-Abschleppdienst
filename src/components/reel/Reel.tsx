"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { site, telLink, whatsappLink } from "@/lib/site";
import { PhoneIcon, PinIcon } from "../Icons";

/*
 * The film: two generated clips, cut into still frames (public/film) and
 * played forwards and backwards by the scroll position.
 */
const FRAMES = 302; // all frames, clip 1 then clip 2
const CUT = 151; // first frame of clip 2
const CUT_P = CUT / (FRAMES - 1);

const frameUrl = (set: "d" | "m", i: number) =>
  `/film/${set}/${String(i + 1).padStart(3, "0")}.webp`;

/** Where the subject is in the picture (0 left, 1 right), by film progress.
 *  Only matters where the picture is cropped at the sides. */
const FOCUS: [number, number][] = [
  [0, 0.37],
  [0.265, 0.38],
  [0.33, 0.595],
  [0.499, 0.595],
  [0.5, 0.43],
  [0.666, 0.43],
  [0.733, 0.55],
  [1, 0.57],
];

function focusAt(p: number) {
  for (let i = 0; i < FOCUS.length - 1; i++) {
    const [p0, f0] = FOCUS[i];
    const [p1, f1] = FOCUS[i + 1];
    if (p <= p1) return f0 + (f1 - f0) * Math.max(0, (p - p0) / (p1 - p0 || 1));
  }
  return FOCUS[FOCUS.length - 1][1];
}

/** When each block of words is on screen: [fade in from, fully in, fully in until, gone] */
const CAPTIONS: readonly (readonly [number, number, number, number])[] = [
  [-1, -0.5, 0.07, 0.11],
  [0.13, 0.16, 0.22, 0.25],
  [0.28, 0.31, 0.45, 0.485],
  [0.515, 0.545, 0.66, 0.7],
  [0.74, 0.78, 2, 3],
];

function opacityAt(p: number, [a, b, c, d]: readonly number[]) {
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p > c) return 1 - (p - c) / (d - c);
  return 1;
}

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

export function Reel() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (still) return;
    const el = root.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;

    const set: "d" | "m" = window.innerWidth <= 820 ? "m" : "d";
    const captions = Array.from(el.querySelectorAll<HTMLElement>("[data-caption]"));
    const bar = el.querySelector<HTMLElement>("[data-bar]");
    const hint = el.querySelector<HTMLElement>("[data-hint]");
    const dip = el.querySelector<HTMLElement>("[data-dip]");

    /* ---- frames: the first one at once, then coarse to fine, so the film
            can be scrubbed long before every frame has arrived ---- */
    const images: (HTMLImageElement | undefined)[] = new Array(FRAMES);
    const loaded = new Uint8Array(FRAMES);
    const order: number[] = [];
    const queued = new Uint8Array(FRAMES);
    for (const stride of [FRAMES, 16, 8, 4, 2, 1]) {
      for (let i = 0; i < FRAMES; i += stride) {
        if (!queued[i]) {
          queued[i] = 1;
          order.push(i);
        }
      }
    }
    let next = 0;
    let alive = true;
    let dirty = true;
    const pump = () => {
      if (!alive || next >= order.length) return;
      const i = order[next++];
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loaded[i] = 1;
        dirty = true;
        pump();
      };
      img.onerror = pump;
      img.src = frameUrl(set, i);
      images[i] = img;
    };
    for (let k = 0; k < 6; k++) pump();

    /** nearest frame that has arrived, without crossing the cut between clips */
    const nearest = (i: number) => {
      const lo = i < CUT ? 0 : CUT;
      const hi = i < CUT ? CUT - 1 : FRAMES - 1;
      for (let d = 0; d <= hi - lo; d++) {
        if (i - d >= lo && loaded[i - d]) return i - d;
        if (i + d <= hi && loaded[i + d]) return i + d;
      }
      return -1;
    };

    /* ---- drawing: fill the box, keep the subject in view ---- */
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(cv.clientWidth * ratio);
      const h = Math.round(cv.clientHeight * ratio);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        dirty = true;
      }
    };
    const paint = (img: HTMLImageElement, focus: number, alpha: number) => {
      const scale = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
      const sw = cv.width / scale;
      const sh = cv.height / scale;
      const sx = Math.min(Math.max(focus * img.naturalWidth - sw / 2, 0), img.naturalWidth - sw);
      const sy = (img.naturalHeight - sh) * 0.55;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
    };

    /* ---- scroll position -> progress ---- */
    let target = 0;
    let shown = -1;
    let current = 0;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      target = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
    };

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      current += (target - current) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - current) < 0.0002) current = target;
      if (!dirty && current === shown) return;
      shown = current;
      dirty = false;
      const p = current;

      // the picture: blend the two nearest frames for smoother motion
      const exact = p * (FRAMES - 1);
      const i0 = Math.floor(exact);
      const i1 = Math.min(FRAMES - 1, i0 + 1);
      const mix = exact - i0;
      const focus = focusAt(p);
      const sameClip = i0 < CUT === i1 < CUT;
      if (loaded[i0] && loaded[i1] && sameClip) {
        paint(images[i0]!, focus, 1);
        if (mix > 0.02) paint(images[i1]!, focus, mix);
      } else {
        const n = nearest(mix > 0.5 && sameClip ? i1 : i0);
        if (n >= 0) paint(images[n]!, focus, 1);
      }
      if (!cv.dataset.ready && loaded[0]) cv.dataset.ready = "1";

      // the words
      captions.forEach((node, i) => {
        const o = opacityAt(p, CAPTIONS[i]);
        node.style.opacity = String(o);
        node.style.transform = `translate3d(0, ${(1 - o) * 24}px, 0)`;
        node.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (hint) hint.style.opacity = String(Math.max(0, 1 - p * 30));
      // a short dip to dark hides the cut between the two clips
      if (dip) dip.style.opacity = String(Math.max(0, 1 - Math.abs(p - CUT_P) / 0.014));
    };

    const onScroll = () => measure();
    const onResize = () => {
      resize();
      measure();
    };
    resize();
    measure();
    current = target;
    raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      // hand the words back to the stylesheet (used by the reduced-motion layout)
      captions.forEach((node) => node.removeAttribute("style"));
      delete cv.dataset.ready;
    };
  }, [still]);

  return (
    <section ref={root} className="reel" aria-label="So helfen wir Ihnen">
      <div className="reel-stage">
        <div className="reel-frame">
          {/* first frame as a plain picture: shows at once, and is all that
              is shown when motion is reduced or scripts are off */}
          <picture>
            <source media="(max-width: 820px)" srcSet={frameUrl("m", 0)} />
            <img
              src={frameUrl("d", 0)}
              alt="Gelber Abschleppwagen mit eingeschaltetem Warnlicht auf einer Landstraße bei Nacht"
              className="reel-poster"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <canvas ref={canvas} className="reel-canvas" aria-hidden="true" />
          <div data-dip className="reel-dip" aria-hidden="true" />
        </div>
        <div className="reel-shade" aria-hidden="true" />

        {/* opening: headline at the top, call to action at the bottom */}
        <div data-caption className="reel-caption reel-hero">
          <div className="wrap reel-hero-inner">
            <div>
              <p className="label flex items-center gap-2.5 text-paper/85">
                <span className="dot" aria-hidden="true" />
                {site.open24h ? "24h Notdienst" : "Notdienst"} in {site.city} und Umgebung
              </p>
              <h1 className="text-h1 mt-4 max-w-[11ch]">
                <span className="sr-only">Abschleppdienst in {site.city}: </span>
                Wir holen Sie da raus.
              </h1>
            </div>
            <div>
              <p className="text-lead max-w-[32rem] text-paper/85">
                Panne, Unfall oder liegen geblieben? Ein Anruf genügt.
                <span className="max-md:hidden">
                  {" "}
                  Wir schleppen ab, helfen vor Ort und bringen Sie und Ihr
                  Fahrzeug sicher ans Ziel.
                </span>
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={telLink} className="btn btn-amber">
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
        </div>

        {/* the four moments */}
        <ol className="reel-chapters">
          {chapters.map((chapter, i) => (
            <li key={chapter.title} data-caption className="reel-caption reel-chapter">
              <div className="wrap">
                <p className="label text-amber">
                  Schritt {i + 1} von {chapters.length}
                </p>
                <h2 className="text-h2 mt-3 max-w-[16ch]">{chapter.title}</h2>
                <p className="text-lead mt-3 max-w-[30rem] text-paper/85">{chapter.text}</p>
                {i === chapters.length - 1 ? (
                  <a href={telLink} className="btn btn-amber mt-6">
                    <PhoneIcon className="h-4.5 w-4.5" />
                    <span className="tabular-nums">{site.phoneDisplay}</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <p data-hint className="film-hint label" aria-hidden="true">
          Scrollen
          <span className="film-hint-line" />
        </p>
        <div className="film-progress" aria-hidden="true">
          <div data-bar className="film-progress-bar" />
        </div>
      </div>
    </section>
  );
}
