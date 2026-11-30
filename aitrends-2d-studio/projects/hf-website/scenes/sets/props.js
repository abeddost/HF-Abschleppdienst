// sets/props.js — vehicles and roadside props for the HF website animations.
// Local space like the figure rig: wheels on y = 0, up is -y, vehicles face +x (use facing:-1 to flip).
// At s = 1 a figure is ~240 units tall, so a car is ~570 long and the tow truck ~1150.
import { E, S, rr, seg, circle, ring, poly, glow, alpha, shade, mix, linGrad, text, FONTS } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const BRAND = { yellow: '#ffc21a', navy: '#14233d', orange: '#ff9a1a' };

function path(g, pts) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); }
function wheel(g, x, y, r, rot = 0, o = {}) {
  const ink = S().ink;
  if (o.flat) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y - r * 0.78, r * 1.12, r * 0.78, 0, 0, Math.PI * 2); g.fill(); circle(g, x, y - r * 0.78, r * 0.48, '#6a7080'); return; }
  circle(g, x, y - r, r, ink);
  circle(g, x, y - r, r * 0.55, o.rim || '#7a8294');
  circle(g, x, y - r, r * 0.2, '#2a2f3a');
  for (let k = 0; k < 5; k++) { const a = rot + (k * Math.PI * 2) / 5; seg(g, [[x + Math.cos(a) * r * 0.22, y - r + Math.sin(a) * r * 0.22], [x + Math.cos(a) * r * 0.5, y - r + Math.sin(a) * r * 0.5]], r * 0.1, '#3a4050'); }
}

// ---------- the customer's car (hatchback) ----------
// car(g, { x, y, s, facing, color, rim:{color,dir}, hood 0..1, hazard 0..1, lights, wheelRot, flatFront, lift, tilt, classic })
export function car(g, o) {
  const { x, y, s = 1, facing = 1, color = '#c9ccd6', hood = 0, hazard = 0, lights = true, wheelRot = 0, tilt = 0, lift = 0 } = o;
  const rim = o.rim || { color: '#b8c8ff', dir: [0, -1] };
  g.save(); g.translate(x, y); g.scale(facing * s, s); g.rotate(tilt);
  // contact shadow
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 4, 310, 16, 0, 0, Math.PI * 2); g.fill();
  g.translate(0, -lift);
  const body = o.classic
    ? [[-290, -40], [-296, -112], [-270, -140], [-170, -146], [-120, -214], [70, -214], [130, -146], [270, -136], [292, -108], [292, -46], [240, -36]]
    : [[-282, -44], [-286, -118], [-262, -150], [-196, -160], [-150, -222], [58, -226], [152, -152], [262, -140], [284, -112], [286, -52], [240, -40]];
  // rim light: the body silhouette nudged toward the light
  g.save(); g.translate(rim.dir[0] * 5, rim.dir[1] * 5); path(g, body); g.fillStyle = rim.color; g.fill(); g.restore();
  path(g, body); g.fillStyle = linGrad(g, 0, -226, 0, -40, [shade(color, 0.08), color, shade(color, -0.45)]); g.fill();
  // windows
  const glass = mix(S().ink, '#5a6a9a', 0.35);
  if (o.classic) { path(g, [[-112, -204], [60, -204], [112, -152], [-150, -152]]); }
  else path(g, [[-140, -210], [50, -214], [128, -158], [-152, -158]]);
  g.fillStyle = glass; g.fill();
  g.fillStyle = alpha('#ffffff', 0.12); path(g, [[-60, -208], [-30, -208], [-90, -160], [-120, -160]]); g.fill();
  g.fillStyle = shade(color, -0.25); g.fillRect(-36, -212, 12, 56);           // B-pillar
  // door line + handle + sill
  seg(g, [[-30, -150], [-34, -58]], 3, shade(color, -0.35)); seg(g, [[118, -150], [124, -64]], 3, shade(color, -0.35));
  rr(g, 60, -128, 30, 7, 3); g.fillStyle = shade(color, -0.4); g.fill();
  g.fillStyle = shade(color, -0.55); g.fillRect(-250, -52, 500, 10);
  // wheel wells + wheels
  for (const wx of [-178, 182]) { circle(g, wx, -40, 60, shade(color, -0.7)); }
  wheel(g, -178, 0, 46, wheelRot);
  if (o.noFrontWheel) { circle(g, 182, -46, 30, '#8a92a6'); circle(g, 182, -46, 12, '#3a4050'); for (let k = 0; k < 5; k++) { const a2 = (k * Math.PI * 2) / 5; circle(g, 182 + Math.cos(a2) * 20, -46 + Math.sin(a2) * 20, 3.5, '#2a2f3a'); } }
  else wheel(g, 182, 0, 46, wheelRot, { flat: o.flatFront });
  // open hood (hinged at the windscreen base) with a lit engine bay
  if (hood > 0) {
    poly(g, [[152, -152], [270, -140], [284, -118], [152, -118]], shade(color, -0.75));
    glow(g, 215, -134, 70, o.bayLight || '#ffe2a8', 0.25 * hood);
    g.save(); g.translate(152, -152); g.rotate(-1.05 * hood);
    poly(g, [[0, 0], [120, 10], [126, 20], [0, 8]], shade(color, -0.1)); g.restore();
  }
  // lights
  if (lights) {
    rr(g, 268, -126, 18, 14, 4); g.fillStyle = '#fff3d6'; g.fill(); glow(g, 282, -119, 90, '#fff3d6', 0.35);
    rr(g, -290, -130, 14, 18, 4); g.fillStyle = '#ff4a3a'; g.fill(); glow(g, -288, -121, 70, '#ff4a3a', 0.35);
  }
  if (hazard > 0) {
    for (const [hx, hy] of [[278, -102], [-284, -104]]) { circle(g, hx, hy, 7, '#ffb040'); glow(g, hx, hy, 140, '#ff9a1a', 0.7 * hazard); }
  }
  g.restore();
}

// ---------- the HF tow truck (flatbed) ----------
// towTruck(g, { x, y, s, facing, t, beacon (bool), lights, wheelRot, load(g) draws on the bed, driver, rim })
export function towTruck(g, o) {
  const { x, y, s = 1, facing = 1, t = 0, beacon = true, lights = true, wheelRot = 0, driver = true } = o;
  const rim = o.rim || { color: '#b8c8ff', dir: [0, -1] };
  const Y = BRAND.yellow, ink = S().ink;
  g.save(); g.translate(x, y); g.scale(facing * s, s);
  g.fillStyle = 'rgba(0,0,0,.38)'; g.beginPath(); g.ellipse(0, 5, 620, 20, 0, 0, Math.PI * 2); g.fill();
  // chassis
  g.fillStyle = '#1b2230'; g.fillRect(-600, -112, 1160, 44);
  // cab
  const cab = [[232, -108], [232, -392], [440, -392], [528, -258], [568, -244], [572, -108]];
  g.save(); g.translate(rim.dir[0] * 5, rim.dir[1] * 5); path(g, cab); g.fillStyle = rim.color; g.fill(); g.restore();
  path(g, cab); g.fillStyle = linGrad(g, 0, -392, 0, -108, [shade(Y, 0.1), Y, shade(Y, -0.38)]); g.fill();
  path(g, [[256, -368], [424, -368], [500, -262], [256, -262]]); g.fillStyle = mix(ink, '#4a5a86', 0.3); g.fill();
  if (driver) {                                                    // driver silhouette in the cab, yellow shirt + navy cap
    circle(g, 352, -312, 26, ink); g.fillStyle = BRAND.navy; g.beginPath(); g.arc(352, -318, 27, Math.PI, 0); g.fill(); g.fillRect(352, -322, 38, 7);
    g.fillStyle = Y; g.beginPath(); g.ellipse(346, -262, 46, 22, 0, Math.PI, 0); g.fill();
  }
  g.fillStyle = alpha('#ffffff', 0.1); path(g, [[400, -366], [420, -366], [360, -264], [340, -264]]); g.fill();
  seg(g, [[244, -250], [244, -120]], 3, shade(Y, -0.4)); seg(g, [[516, -244], [520, -122]], 3, shade(Y, -0.4));
  text(g, 'HF', 380, -196, { size: 54, font: FONTS.title, weight: 700, color: BRAND.navy });
  g.fillStyle = BRAND.navy; g.fillRect(270, -160, 220, 8);
  rr(g, 548, -176, 22, 30, 5); g.fillStyle = '#fff3d6'; g.fill();          // headlight
  rr(g, 520, -122, 56, 16, 4); g.fillStyle = '#2a3040'; g.fill();          // bumper
  // beacon bar on the roof: two lamps flashing in turn
  rr(g, 286, -414, 120, 22, 6); g.fillStyle = '#3a3040'; g.fill();
  const ph = (t * 2.5) % 1, onA = beacon && ph < 0.5, onB = beacon && ph >= 0.5;
  rr(g, 292, -412, 50, 18, 5); g.fillStyle = onA ? '#ffd27a' : '#a8601a'; g.fill();
  rr(g, 350, -412, 50, 18, 5); g.fillStyle = onB ? '#ffd27a' : '#a8601a'; g.fill();
  if (onA) glow(g, 317, -403, 260, BRAND.orange, 0.75);
  if (onB) glow(g, 375, -403, 260, BRAND.orange, 0.75);
  // headboard behind the cab + flatbed
  g.fillStyle = '#2a3242'; g.fillRect(196, -330, 28, 222);
  for (let i = 0; i < 4; i++) seg(g, [[200, -310 + i * 50], [220, -310 + i * 50]], 4, '#46506a');
  g.fillStyle = shade(Y, -0.15); g.fillRect(-596, -170, 820, 30);
  g.fillStyle = '#20283a'; g.fillRect(-596, -142, 820, 32);
  // warning stripes on the tail
  g.save(); g.beginPath(); g.rect(-600, -170, 46, 60); g.clip();
  for (let k = -4; k < 6; k++) poly(g, [[-600 + k * 22, -170], [-589 + k * 22, -170], [-611 + k * 22, -110], [-622 + k * 22, -110]], k % 2 ? BRAND.navy : Y);
  g.restore();
  rr(g, -606, -136, 12, 20, 3); g.fillStyle = '#ff4a3a'; g.fill(); if (lights) glow(g, -600, -126, 80, '#ff4a3a', 0.35);
  // load on the bed
  if (o.load) { g.save(); g.translate(-190, -170); o.load(g); g.restore(); }
  // wheels
  for (const wx of [-430, -300]) { circle(g, wx, -60, 70, '#10141c'); wheel(g, wx, 0, 58, wheelRot); }
  circle(g, 430, -60, 70, shade(Y, -0.6)); wheel(g, 430, 0, 58, wheelRot);
  if (lights) { glow(g, 566, -160, 140, '#fff3d6', 0.45); }
  g.restore();
}
// headlight beam in front of the truck (draw after the truck, world space)
export function truckBeam(g, x, y, s = 1, facing = 1, a = 0.16) {
  FX.lightCone(g, x + 566 * s * facing, y - 160 * s, { angle: facing > 0 ? 0.08 : Math.PI - 0.08, spread: 0.38, len: 900 * s, color: '#fff3d6', a });
}

// ---------- roadside ----------
export function warningTriangle(g, x, y, s = 1, a = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  seg(g, [[-6, 0], [-22, 8]], 4, '#555'); seg(g, [[6, 0], [22, 8]], 4, '#555');
  glow(g, 0, -38, 90, '#ff3a2a', 0.45 * a);
  g.strokeStyle = '#ff4a3a'; g.lineWidth = 11; g.lineJoin = 'round'; path(g, [[0, -86], [44, -4], [-44, -4]]); g.stroke();
  g.strokeStyle = alpha('#ffd0c8', 0.6); g.lineWidth = 3; path(g, [[0, -70], [30, -14], [-30, -14]]); g.stroke();
  g.restore();
}
// German roadside delineator post (Leitpfosten): white post, black band, amber reflector
export function delineator(g, x, y, s = 1, lit = 0.6) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(g, -7, -100, 14, 100, 3); g.fillStyle = '#d8dce6'; g.fill();
  g.fillStyle = '#14161c'; g.fillRect(-7, -86, 14, 20);
  rr(g, -4, -82, 8, 12, 2); g.fillStyle = '#ffb040'; g.fill(); if (lit > 0) glow(g, 0, -76, 26, '#ff9a1a', lit);
  g.restore();
}
export function guardrail(g, x0, x1, y, color = '#8a92a6') {
  for (let x = Math.floor(x0 / 160) * 160; x < x1; x += 160) { g.fillStyle = shade(color, -0.4); g.fillRect(x, y - 64, 10, 64); }
  g.fillStyle = linGrad(g, 0, y - 70, 0, y - 44, [shade(color, 0.2), color, shade(color, -0.35)]); g.fillRect(x0, y - 70, x1 - x0, 26);
}

// ---------- smartphone (insert shots) ----------
// phone(g, x, y, w, h, drawScreen(g, sx, sy, sw, sh))
export function phone(g, x, y, w, h, drawScreen) {
  const ink = S().ink;
  rr(g, x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, w * 0.16); g.fillStyle = '#c8d2ee'; g.fill();   // rim light edge
  rr(g, x - w / 2, y - h / 2, w, h, w * 0.15); g.fillStyle = ink; g.fill();
  const m = w * 0.06, sx = x - w / 2 + m, sy = y - h / 2 + m * 1.4, sw = w - m * 2, sh = h - m * 2.8;
  g.save(); rr(g, sx, sy, sw, sh, w * 0.1); g.clip(); drawScreen(g, sx, sy, sw, sh); g.restore();
  rr(g, x - w * 0.14, y - h / 2 + m * 0.45, w * 0.28, m * 0.5, m * 0.25); g.fillStyle = '#05060a'; g.fill();
  glow(g, x, y, Math.max(w, h) * 0.7, '#7fb0ff', 0.12);
}
