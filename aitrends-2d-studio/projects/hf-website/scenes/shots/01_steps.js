// shots/01_steps.js — the four "Ablauf" loops for the website. Each loops every info.loop seconds:
// choreography runs on tt = t % L (exactly periodic), rain/dust run on t and are hidden by the loop crossfade.
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, mix, linGrad, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { road, roadFront } from '../sets/road.js';
import { workshop } from '../sets/workshop.js';
import { car, towTruck, truckBeam, warningTriangle, phone, BRAND } from '../sets/props.js';
import { DRIVER, CUSTOMER } from '../cast.js';

export const CAR_COLOR = '#c0463a';
const TAU = Math.PI * 2;
const loopT = (t, info) => { const L = info.loop || 6; return { L, tt: t % L, w: (TAU * (t % L)) / L }; };
const talking = (tt, a, b) => (tt > a && tt < b ? 0.3 + 0.7 * Math.abs(Math.sin(tt * 11)) * (0.6 + 0.4 * Math.sin(tt * 4.7)) : 0);

// steam from an engine bay, periodic (2 s)
function steam(g, x, y, tt, s = 1) {
  for (let k = 0; k < 6; k++) {
    const ph = ((tt / 2) + k / 6) % 1;
    const px = x + Math.sin(ph * 5 + k) * 22 * s - ph * 40 * s, py = y - ph * 260 * s, r = (26 + ph * 70) * s;
    g.fillStyle = alpha('#c8d2ee', 0.16 * (1 - ph) * Math.min(1, ph * 6)); g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill();
  }
}

// a1 — Anrufen: broken-down car at night, hood open and steaming, hazards blinking, the customer calls us.
registerShot('a1', { draw(g, t, info) {
  const { L, tt, w } = loopT(t, info);
  const cam = { z: 1.2 + 0.025 * Math.sin(w), x: -170 + 24 * Math.sin(w), y: 30 + 6 * Math.sin(2 * w) };
  const { GY, CX, M } = road(g, t, cam, { mood: 'night', loop: L, lampShift: 360 });
  const haz = tt % 1 < 0.5 ? 1 : 0;
  const vs = 1.65, carX = CX + 440;
  layer(g, cam, 1, (g) => {
    warningTriangle(g, CX - 820, GY + 40, 1.1);
    if (haz) { FX.pool(g, carX - 284 * vs, GY + 50, 260, 40, BRAND.orange, 0.35); }
    car(g, { x: carX, y: GY, s: vs, facing: -1, color: CAR_COLOR, hood: 1, hazard: haz ? 1 : 0, lights: false, rim: { color: M.rim, dir: [-0.5, -1] } });
    steam(g, carX - 215 * vs, GY - 150 * vs, tt, 1.2);
    const fig = { x: CX - 440, y: GY + 20, s: 1.55, facing: 1, outfit: CUSTOMER, pose: breathe(POSES.phone, tt, 1, 1), prop: 'phone',
      expr: tt > 4.6 ? 'neutral' : 'worried', talk: talking(tt, 1.0, 4.4), blink: (tt % 3) > 2.88, rim: { color: M.rim, dir: [-0.4, -1], w: 5 } };
    drawFigure(g, fig);
    const [hx, hy, hr] = headPos(fig);
    FX.rings(g, hx + hr * 1.6, hy - hr * 0.4, tt, { r0: 40, r1: 150, speed: 0.5, color: M.practical, a: 0.55, w: 3 });
  });
  roadFront(g, t, cam, { mood: 'night', loop: L, postShift: 300, rain: true });
} });

// a2 — Standort durchgeben: the phone sends the location, a yellow pin drops on the map.
function mapScreen(g, sx, sy, sw, sh, tt) {
  g.fillStyle = '#16233c'; g.fillRect(sx, sy, sw, sh);
  // blocks and streets
  g.fillStyle = '#1d2d4b'; for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) rr(g, sx + 10 + i * 66, sy + 90 + j * 74, 52, 58, 8), g.fill();
  seg(g, [[sx - 20, sy + sh * 0.72], [sx + sw + 20, sy + sh * 0.38]], 22, '#2c4170');                 // main road
  seg(g, [[sx - 20, sy + sh * 0.72], [sx + sw + 20, sy + sh * 0.38]], 3, alpha('#ffc21a', 0.5));
  seg(g, [[sx + sw * 0.82, sy + 60], [sx + sw * 0.9, sy + sh + 20]], 30, '#1c4a78');                  // river
  // app bar
  g.fillStyle = '#0f1b30'; g.fillRect(sx, sy, sw, 72);
  text(g, 'Standort teilen', sx + sw / 2, sy + 40, { size: 26, font: FONTS.ui, weight: 900, color: '#f6f5f1' });
  const cx = sx + sw * 0.46, cy = sy + sh * 0.55;
  // "you are here" dot with a soft pulse (1.5 s)
  const ph = (tt / 1.5) % 1; ring(g, cx, cy, 14 + ph * 50, 3, alpha('#4aa3ff', 0.6 * (1 - ph)));
  circle(g, cx, cy, 15, '#ffffff'); circle(g, cx, cy, 11, '#4aa3ff');
  // the pin drops, the confirmation slides in, then everything resets for the loop
  const out = 1 - prog(tt, 4.9, 5.5), drop = ease.outBack(prog(tt, 0.5, 1.05));
  if (out > 0 && tt > 0.5) {
    g.save(); g.globalAlpha *= out;
    const py = cy - 18 - (1 - drop) * 300;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(cx, cy + 4, 18 * drop, 6 * drop, 0, 0, TAU); g.fill();
    poly(g, [[cx - 22, py - 30], [cx + 22, py - 30], [cx, py + 18]], BRAND.yellow);
    circle(g, cx, py - 42, 32, BRAND.yellow); circle(g, cx, py - 42, 12, BRAND.navy);
    if (tt > 1.05) { const p2 = ((tt - 1.05) / 1.2) % 1; ring(g, cx, cy, 20 + p2 * 90, 4, alpha(BRAND.yellow, 0.7 * (1 - p2))); }
    const chip = ease.out(prog(tt, 1.45, 1.9));
    if (chip > 0) {
      const cy2 = sy + sh - 40 - chip * 70;
      rr(g, sx + 26, cy2 - 34, sw - 52, 68, 34); g.fillStyle = '#f6f5f1'; g.fill();
      circle(g, sx + 68, cy2, 20, '#2fa96a'); seg(g, [[sx + 58, cy2], [sx + 66, cy2 + 8], [sx + 79, cy2 - 8]], 5, '#ffffff');
      text(g, 'Standort gesendet', sx + 98, cy2 + 1, { size: 25, font: FONTS.ui, weight: 900, color: BRAND.navy, align: 'left' });
    }
    g.restore();
  }
}
registerShot('a2', { draw(g, t, info) {
  const { L, tt, w } = loopT(t, info);
  const bg = { z: 1.25, x: 160 + 30 * Math.sin(w), y: -40 };
  const haz = tt % 1 < 0.5 ? 1 : 0;
  blurLayer(g, 14, (g) => {
    const { GY, CX, M } = road(g, t, bg, { mood: 'night', loop: L, lampShift: 360 });
    layer(g, bg, 1, (g) => car(g, { x: CX + 300, y: GY, s: 1.65, facing: -1, color: CAR_COLOR, hood: 1, hazard: haz, lights: false, rim: { color: M.rim, dir: [0, -1] } }));
  });
  veil(g, '#060914', 0.38);
  const bob = 8 * Math.sin(w), px = E.W / 2 + 40, py = E.H * 0.55 + bob, pw = 430, ph = 820;
  // arm + hand holding the phone from the lower right
  const ink = '#0a0c16', rim = mood('night').rim, sleeve = CUSTOMER.color;
  seg(g, [[E.W + 200, E.H + 320], [px + 190, py + 300]], 168, rim);
  seg(g, [[E.W + 200, E.H + 320], [px + 190, py + 300]], 160, shade(sleeve, -0.15));
  seg(g, [[px + 190, py + 300], [px + 80, py + 250]], 116, ink);
  phone(g, px, py, pw, ph, (g, sx, sy, sw, sh) => mapScreen(g, sx, sy, sw, sh, tt));
  for (let i = 0; i < 3; i++) seg(g, [[px - pw / 2 - 22, py + 90 + i * 70], [px - pw / 2 + 26, py + 95 + i * 70]], 50, ink);   // fingers
  seg(g, [[px + pw / 2 + 36, py + 200], [px + pw / 2 - 36, py + 100]], 56, ink);                                                // thumb
  // a little "sent" spark flying off when the pin lands
  const fly = prog(tt, 1.1, 2.0);
  if (fly > 0 && fly < 1) { const fx = lerp(px + 120, px + 620, ease.out(fly)), fy = lerp(py - 260, py - 470, ease.out(fly)); FX.sparkle(g, fx, fy, 28, BRAND.yellow, 1 - fly); glow(g, fx, fy, 90, BRAND.yellow, 0.4 * (1 - fly)); }
  FX.dust(g, t, { count: 22, color: '#ffb860', a: 0.25, seed: 4 });
} });

// a3 — Wir fahren los: the HF truck drives through the night, beacon flashing, lamps sweeping past.
registerShot('a3', { draw(g, t, info) {
  const { L, tt, w } = loopT(t, info);
  const speed = 950, vs = 1.2;
  const cam = { z: 1.1 + 0.015 * Math.sin(w), x: 20 + 18 * Math.sin(w), y: 10 + 4 * Math.sin(2 * w) };
  const { GY, CX, M } = road(g, t, cam, { mood: 'night', loop: L, scroll: speed, lampGap: 1300 });
  const x = CX - 90, bounce = 2.5 * Math.sin(tt * TAU * 3) + 1.5 * Math.sin(tt * TAU * 5);
  const flash = (tt * 2.5) % 1;
  layer(g, cam, 1, (g) => {
    FX.pool(g, x + 380 * vs, GY + 50, 420, 60, BRAND.orange, flash < 0.5 ? 0.22 : 0.12);
    towTruck(g, { x, y: GY - bounce * 0.3, s: vs, t: tt, beacon: true, wheelRot: (tt * speed) / (58 * vs), rim: { color: M.rim, dir: [-0.3, -1] } });
    truckBeam(g, x, GY, vs, 1, 0.18);
  });
  blurLayer(g, 5, (g) => roadFront(g, t, cam, { mood: 'night', loop: L, scroll: speed }));
} });

// a4 — Sicher ans Ziel: at the workshop at dawn, the car on the flatbed, a handshake.
const SHAKE = { ...POSES.stand, eF: [24, -134], hF: [52, -126], head: [5, -208] };
registerShot('a4', { draw(g, t, info) {
  const { L, tt, w } = loopT(t, info);
  const cam = { z: 1.14 + 0.02 * Math.sin(w), x: 120 + 30 * Math.sin(w), y: 20 };
  const { GY, CX, M, W, doorX, doorW } = workshop(g, t, cam, { doorX: 60, mood: 'golden' });
  layer(g, cam, 0.6, (g) => car(g, { x: doorX + doorW * 0.58, y: GY - 6, s: 0.72, facing: -1, color: CAR_COLOR, lights: false, rim: { color: W.practical, dir: [0, -1] } }));
  layer(g, cam, 0.92, (g) => {
    towTruck(g, { x: CX - 900, y: GY - 6, s: 0.92, t: 0, beacon: false, lights: false, rim: { color: M.rim, dir: [0.8, -0.6] } });
  });
  layer(g, cam, 1, (g) => {
    const s = 1.5, pump = (tt > 1.35 && tt < 3.55) ? Math.sin((tt - 1.35) * TAU * 2.2) * 7 : 0;
    const shake = (base) => { const p = { ...base, hF: [base.hF[0], base.hF[1] + pump], eF: [base.eF[0], base.eF[1] + pump * 0.5] }; return p; };
    const dPose = shake(posesAt(tt, [[0, 'stand'], [1.0, SHAKE], [3.6, 'stand'], [4.2, 'point'], [5.3, 'stand']], 0.4));
    const cPose = shake(posesAt(tt, [[0, 'relaxed'], [1.0, SHAKE], [3.6, 'relaxed']], 0.4));
    const rim = { color: M.rim, dir: [0.8, -0.6], w: 5 };
    drawFigure(g, { x: CX - 70, y: GY + 10, s, facing: 1, outfit: DRIVER, pose: breathe(dPose, tt, 1, 2), expr: 'smile', blink: (tt % 3) > 2.9, rim });
    drawFigure(g, { x: CX + 88, y: GY + 10, s, facing: -1, outfit: CUSTOMER, pose: breathe(cPose, tt, 1, 5), expr: tt > 0.8 && tt < 4.4 ? 'joy' : 'happy', blink: (tt % 2.5) > 2.38, rim });
  });
  FX.dust(g, t, { count: 40, color: '#ffe2bd', a: 0.35, seed: 8 });
  FX.lensStreak(g, E.W / 2 - 400, E.H * 0.55, E.W * 1.1, '#ffd9b0', 0.14);
} });
