"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";

/*
 * Scroll-driven explainers for the guides. A tall box holds a sticky stage;
 * while the visitor scrolls through the box, `p` runs from 0 to 1 and the
 * drawing follows it. Everything is plain SVG driven by that one number.
 * With reduced motion the box is not tall and the drawing shows its end state.
 */

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** 0 when the stage pins, 1 when it lets go */
function useScrollProgress(box: RefObject<HTMLDivElement | null>, still: boolean) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (still) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = box.current;
      const stage = el?.firstElementChild as HTMLElement | null;
      if (!el || !stage) return;
      const r = el.getBoundingClientRect();
      const pin = parseFloat(getComputedStyle(stage).top) || 0;
      const span = el.offsetHeight - stage.offsetHeight;
      setP(clamp((pin - r.top) / (span || 1)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [box, still]);
  return still ? 1 : p;
}

function Scrolly({
  label,
  steps,
  marks,
  children,
}: {
  label: string;
  steps: string[];
  /** progress at which each step becomes active */
  marks: number[];
  children: (p: number) => ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const p = useScrollProgress(box, still);
  let active = 0;
  marks.forEach((m, i) => {
    if (p >= m) active = i;
  });
  return (
    <div ref={box} className={still ? "scrolly scrolly-still" : "scrolly"}>
      <figure className="scrolly-stage" aria-label={label}>
        <div className="scrolly-art">{children(p)}</div>
        <figcaption className="scrolly-caption">
          <span className="scrolly-step tabular-nums" aria-hidden="true">
            {active + 1}/{steps.length}
          </span>
          <span>{steps[active]}</span>
        </figcaption>
        <div className="scrolly-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${p})` }} />
        </div>
      </figure>
    </div>
  );
}

/* ---------- Starthilfe: the cables connect in the right order ---------- */

const JS_STEPS = [
  "Rotes Kabel an Plus der leeren Batterie",
  "Rotes Kabel an Plus der vollen Batterie",
  "Schwarzes Kabel an Minus der vollen Batterie",
  "Schwarzes Kabel an Masse am Pannenauto, nicht an Minus",
  "Spenderauto starten",
  "Pannenauto starten: Es läuft",
];
const JS_MARKS = [0, 0.2, 0.38, 0.56, 0.74, 0.86];

function Battery({ x, label, sub, charge, glow }: { x: number; label: string; sub: string; charge: number; glow?: boolean }) {
  const level = clamp(charge);
  const color = level < 0.35 ? "#ff6a4a" : level < 0.7 ? "#ffc21a" : "#4fd18b";
  return (
    <g>
      <text x={x + 90} y="34" textAnchor="middle" className="sv-label">
        {label}
      </text>
      {glow ? <rect x={x - 10} y="136" width="200" height="146" rx="18" className="sv-glow" /> : null}
      <rect x={x} y="146" width="180" height="126" rx="12" className="sv-battery" />
      <rect x={x + 26} y="132" width="30" height="16" rx="4" fill="#d8443a" />
      <rect x={x + 124} y="132" width="30" height="16" rx="4" fill="#20242e" stroke="#5a6274" />
      <text x={x + 41} y="176" textAnchor="middle" className="sv-pole">+</text>
      <text x={x + 139} y="176" textAnchor="middle" className="sv-pole">−</text>
      <rect x={x + 30} y="212" width="120" height="16" rx="8" className="sv-meter" />
      <rect x={x + 30} y="212" width={Math.max(8, 120 * level)} height="16" rx="8" fill={color} />
      <text x={x + 90} y="256" textAnchor="middle" className="sv-sub">
        {sub}
      </text>
    </g>
  );
}

function Clamp({ x, y, on, color, n }: { x: number; y: number; on: boolean; color: string; n: number }) {
  return (
    <g className="sv-clamp" style={{ opacity: on ? 1 : 0, transform: `translate(${x}px, ${y}px) scale(${on ? 1 : 0.4})` }}>
      <rect x="-9" y="-16" width="18" height="20" rx="4" fill={color} />
      <circle cx="0" cy="-34" r="11" className="sv-num" />
      <text x="0" y="-30" textAnchor="middle" className="sv-num-text">
        {n}
      </text>
    </g>
  );
}

export function JumpStartScrolly() {
  return (
    <Scrolly
      label="Animation: Reihenfolge beim Anschließen der Starthilfekabel"
      steps={JS_STEPS}
      marks={JS_MARKS}
    >
      {(p) => {
        const red = seg(p, 0.06, 0.2);
        const black = seg(p, 0.42, 0.56);
        const donorOn = p >= 0.74;
        const running = p >= 0.86;
        const shake = donorOn ? Math.sin(p * 900) * 1.2 : 0;
        return (
          <svg viewBox="0 0 640 380" className="sv">
            {/* engine block of the broken-down car: the ground point */}
            <rect x="20" y="300" width="300" height="40" rx="10" className="sv-engine" />
            <text x="40" y="326" className="sv-sub">Motorblock (Masse)</text>
            <circle cx="290" cy="300" r="9" className="sv-bolt" />

            <g transform={`translate(${shake} 0)`}>
              <Battery x={420} label="Spenderauto" sub="volle Batterie" charge={1} glow={donorOn} />
            </g>
            <Battery x={40} label="Pannenauto" sub="leere Batterie" charge={0.12 + 0.6 * seg(p, 0.86, 0.98)} glow={running} />

            {/* the cables draw themselves between their clamps */}
            <path d="M81,128 C90,30 450,30 461,128" pathLength={1} className="sv-cable sv-red" style={{ strokeDashoffset: 1 - red }} />
            <path d="M559,128 C622,118 634,200 628,262 C620,336 400,344 290,296" pathLength={1} className="sv-cable sv-black" style={{ strokeDashoffset: 1 - black }} />

            <Clamp x={81} y={132} on={p >= 0.04} color="#d8443a" n={1} />
            <Clamp x={461} y={132} on={p >= 0.2} color="#d8443a" n={2} />
            <Clamp x={559} y={132} on={p >= 0.38} color="#20242e" n={3} />
            <Clamp x={290} y={300} on={p >= 0.56} color="#20242e" n={4} />

            {/* the warning: not on the minus pole of the empty battery */}
            <g style={{ opacity: p >= 0.56 && p < 0.86 ? 1 : 0 }} className="sv-fade">
              <circle cx="179" cy="140" r="15" className="sv-no" />
              <path d="M172 133l14 14M186 133l-14 14" className="sv-no-x" />
              <text x="179" y="116" textAnchor="middle" className="sv-warn">nicht hier</text>
            </g>

            {running ? (
              <g className="sv-fade">
                <circle cx="130" cy="60" r="22" className="sv-ok" />
                <path d="M119 60l8 8 15-16" className="sv-ok-tick" />
              </g>
            ) : null}
          </svg>
        );
      }}
    </Scrolly>
  );
}

/* ---------- Autobahn: walking back 150 m with the warning triangle ---------- */

const TR_STEPS = [
  "Warnweste an und hinter die Leitplanke",
  "Warndreieck vor sich halten und gegen die Fahrtrichtung gehen",
  "Leitpfosten zählen: Sie stehen alle 50 Meter",
  "Nach dem dritten Pfosten: 150 Meter. Dreieck aufstellen",
];
const TR_MARKS = [0, 0.12, 0.3, 0.8];
const PX_PER_M = 4.6;
const CAR_X = 880;

function Walker({ x, phase, facing }: { x: number; phase: number; facing: 1 | -1 }) {
  const swing = Math.sin(phase) * 9;
  const arm = Math.sin(phase + Math.PI) * 6;
  return (
    <g transform={`translate(${x} 222) scale(${facing * 1.3} 1.3)`} className="sv-walker">
      <circle cx="0" cy="-72" r="10" />
      <path d="M0 -62 L0 -26" />
      <path d={`M0 -26 L${swing} 0`} />
      <path d={`M0 -26 L${-swing} 0`} />
      <path d={`M0 -54 L${-12 + arm} -36`} />
      <rect x="-7" y="-62" width="14" height="22" rx="3" className="sv-vest" />
    </g>
  );
}

export function TriangleScrolly() {
  return (
    <Scrolly
      label="Animation: Mit dem Warndreieck 150 Meter hinter das Auto gehen und dabei die Leitpfosten zählen"
      steps={TR_STEPS}
      marks={TR_MARKS}
    >
      {(p) => {
        const walk = seg(p, 0.12, 0.78);
        const placed = p >= 0.8;
        const meters = Math.round(walk * 150);
        const x = CAR_X - 20 - walk * (150 * PX_PER_M - 10);
        const passed = Math.min(3, Math.floor(meters / 50));
        const hazard = Math.floor(p * 28) % 2 === 0;
        return (
          <svg viewBox="0 96 1000 244" className="sv">
            <text x="30" y="146" className="sv-big tabular-nums">{meters} m</text>
            <text x="32" y="170" className="sv-sub">
              {passed} von 3 Leitpfosten · je 50 Meter
            </text>

            {/* verge, guardrail, road */}
            <rect x="0" y="222" width="1000" height="10" className="sv-verge" />
            <rect x="0" y="252" width="1000" height="70" className="sv-road" />
            <path d="M0 290 H1000" className="sv-dash" />
            <path d="M0 256 H1000" className="sv-edge" />

            {/* delineator posts every 50 m, counted from the car */}
            {[0, 1, 2, 3].map((k) => {
              const px = CAR_X - 30 - k * 50 * PX_PER_M;
              const lit = k > 0 && passed >= k;
              return (
                <g key={k}>
                  <rect x={px - 5} y="200" width="10" height="54" rx="2" className="sv-post" />
                  <rect x={px - 5} y="208" width="10" height="10" fill="#14161c" />
                  <rect x={px - 3} y="210" width="6" height="6" fill={lit ? "#ffc21a" : "#a8601a"} />
                  {k > 0 ? (
                    <text x={px} y="190" textAnchor="middle" className={lit ? "sv-km sv-km-on" : "sv-km"}>
                      {k * 50} m
                    </text>
                  ) : null}
                </g>
              );
            })}

            {/* the broken-down car with its hazard lights */}
            <g>
              <path d="M880 250 v-30 q2-14 20-16 l22-22 h44 l20 22 q10 2 12 14 v32 z" className="sv-car" />
              <circle cx="910" cy="252" r="12" className="sv-wheel" />
              <circle cx="968" cy="252" r="12" className="sv-wheel" />
              {hazard ? <circle cx="884" cy="226" r="22" className="sv-hazard" /> : null}
              <circle cx="884" cy="226" r="4" fill={hazard ? "#ffb040" : "#7a4a1a"} />
            </g>

            {/* the walker behind the rail, triangle held out in front */}
            <Walker x={placed ? 150 * -PX_PER_M + CAR_X + 6 : x} phase={walk * 60} facing={placed ? 1 : -1} />
            {!placed ? <path d={`M${x - 30} 176 l-12 22 h24 z`} className="sv-triangle" /> : null}
            <rect x="0" y="206" width="1000" height="8" className="sv-rail" />
            <rect x="0" y="216" width="1000" height="3" className="sv-rail-shadow" />

            {placed ? (
              <g className="sv-fade">
                <circle cx={CAR_X - 30 - 150 * PX_PER_M - 22} cy="240" r="34" className="sv-tri-glow" />
                <path d={`M${CAR_X - 30 - 150 * PX_PER_M - 22} 222 l-16 28 h32 z`} className="sv-triangle sv-triangle-set" />
              </g>
            ) : null}
          </svg>
        );
      }}
    </Scrolly>
  );
}
