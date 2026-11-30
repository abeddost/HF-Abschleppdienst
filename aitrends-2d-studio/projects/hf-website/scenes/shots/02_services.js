// shots/02_services.js — one picture per service tile on the website (rendered as stills).
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, seg, circle, ring, rr, poly, glow, alpha, shade, mix, linGrad } from '/engine/core.js';
import { drawFigure, POSES, breathe, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { road, roadFront } from '../sets/road.js';
import { car, towTruck, truckBeam, warningTriangle, guardrail, BRAND } from '../sets/props.js';
import { DRIVER, CUSTOMER } from '../cast.js';
import { CAR_COLOR } from './01_steps.js';

const cam0 = (t, z = 1.14, x = 0, y = 30) => ({ z: z + 0.01 * t, x, y });
function steamPuff(g, x, y) { for (let k = 0; k < 5; k++) { g.fillStyle = alpha('#c8d2ee', 0.12 - k * 0.018); g.beginPath(); g.arc(x - k * 30, y - k * 60, 40 + k * 22, 0, Math.PI * 2); g.fill(); } }
const LEAN = { ...POSES.reach, head: [22, -196], sh: [12, -166], eF: [44, -150], hF: [70, -146], eB: [30, -140], hB: [52, -132] };

// p1 — Pannenhilfe: the driver checks the engine with a flashlight, the customer watches.
registerShot('p1', { draw(g, t) {
  const cam = cam0(t, 1.16, -150);
  const { GY, CX, M } = road(g, t, cam, { mood: 'night', lampShift: 1100 });
  blurLayer(g, 6, (g) => towTruck(g, { x: CX - 1050, y: GY - 10, s: 0.95, t: 0.1, beacon: true, rim: { color: M.rim, dir: [0, -1] } }), cam, 0.95);
  layer(g, cam, 1, (g) => {
    const vs = 1.6, carX = CX + 470;
    car(g, { x: carX, y: GY, s: vs, facing: -1, color: CAR_COLOR, hood: 1, hazard: 1, lights: false, bayLight: '#fff3d6', rim: { color: M.rim, dir: [-0.4, -1] } });
    drawFigure(g, { x: CX - 520, y: GY + 20, s: 1.45, facing: 1, outfit: CUSTOMER, pose: POSES.crossArms, expr: 'worried', rim: { color: M.rim, dir: [-0.3, -1], w: 5 } });
    drawFigure(g, { x: carX - 360 * vs + 40, y: GY + 20, s: 1.5, facing: 1, outfit: DRIVER, pose: LEAN, prop: 'flashlight', expr: 'thinking', rim: { color: M.practical, dir: [-0.5, -1], w: 5 } });
    glow(g, carX - 215 * vs, GY - 135 * vs, 160, '#fff3d6', 0.4);
  });
  roadFront(g, t, cam, { mood: 'night', postShift: 260 });
} });

// p2 — Unfallbergung: rain, a car against the guardrail, the winch cable from the truck's tail.
registerShot('p2', { draw(g, t) {
  const cam = cam0(t, 1.12, 60);
  const { GY, CX, M } = road(g, t, cam, { mood: 'night', lampShift: 700 });
  layer(g, cam, 0.97, (g) => guardrail(g, CX - 260, E.W * 2, GY - 34, '#9aa2b6'));
  layer(g, cam, 1, (g) => {
    const ts = 0.95, tx = CX - 560;
    FX.pool(g, tx, GY + 60, 600, 80, BRAND.orange, 0.22);
    towTruck(g, { x: tx, y: GY, s: ts, facing: -1, t: 0.1, beacon: true, rim: { color: M.rim, dir: [0, -1] } });
    const cx = CX + 560, cs = 1.25;
    steamPuff(g, cx - 250 * cs, GY - 150);
    car(g, { x: cx, y: GY - 8, s: cs, facing: -1, color: CAR_COLOR, tilt: -0.1, lights: false, hazard: 1, rim: { color: M.rim, dir: [0, -1] } });
    // crumple at the front corner
    poly(g, [[cx - 286 * cs + 10, GY - 150], [cx - 250 * cs, GY - 120], [cx - 270 * cs, GY - 70], [cx - 292 * cs + 8, GY - 80]], shade(CAR_COLOR, -0.5));
    // winch cable from the truck tail to the car's front tow eye
    const ax = tx + 600 * ts, ay = GY - 140 * ts, bx = cx - 280 * cs, by = GY - 60;
    g.strokeStyle = '#c8ccd6'; g.lineWidth = 4; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + 30, bx, by); g.stroke();
    circle(g, bx, by, 8, '#d8dce6');
    drawFigure(g, { x: CX + 10, y: GY + 30, s: 1.4, facing: -1, outfit: DRIVER, pose: POSES.point, expr: 'determined', rim: { color: M.practical, dir: [-0.6, -1], w: 5 } });
    warningTriangle(g, CX + 1020, GY + 40, 1);
  });
  roadFront(g, t, cam, { mood: 'night', postShift: 520, rain: true });
  FX.rain(g, t, { count: 160, color: M.rim, a: 0.18, seed: 11, len: 60 });
} });

// p3 — Starthilfe: jumper cables from the truck to the car, a spark at the clamp.
registerShot('p3', { draw(g, t) {
  const cam = cam0(t, 1.1, -60);
  const { GY, CX, M } = road(g, t, cam, { mood: 'night', lampShift: 760 });
  layer(g, cam, 1, (g) => {
    const ts = 0.95, tx = CX - 860;                       // truck nose at the left, facing right
    towTruck(g, { x: tx, y: GY, s: ts, t: 0.3, beacon: true, rim: { color: M.rim, dir: [0, -1] } });
    const cs = 1.45, cx = CX + 560;                       // car facing left, hood open
    car(g, { x: cx, y: GY, s: cs, facing: -1, color: CAR_COLOR, hood: 1, lights: false, rim: { color: M.rim, dir: [0, -1] } });
    const a = [tx + 560 * ts, GY - 150 * ts], b = [cx - 220 * cs, GY - 128 * cs];
    for (const [col, dy] of [['#e0352b', 0], ['#14161c', 22]]) { g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0], a[1] + dy); g.bezierCurveTo(a[0] + 200, GY + 40 + dy, b[0] - 260, GY + 60 + dy, b[0], b[1] + dy); g.stroke(); }
    FX.sparkle(g, b[0] + 4, b[1] - 6, 46, '#fff3c0', 1); glow(g, b[0], b[1], 160, '#9fd8ff', 0.5); glow(g, b[0], b[1], 60, '#ffffff', 0.7);
    drawFigure(g, { x: CX - 40, y: GY + 20, s: 1.45, facing: 1, outfit: DRIVER, pose: POSES.holdFront, expr: 'smile', rim: { color: M.practical, dir: [0.4, -1], w: 5 } });
  });
  roadFront(g, t, cam, { mood: 'night', postShift: 180 });
} });

// p4 — Reifenpanne: the car on a jack, the front wheel off, the driver kneels with the wrench.
registerShot('p4', { draw(g, t) {
  const cam = cam0(t, 1.14, -40);
  const { GY, CX, M } = road(g, t, cam, { mood: 'night', lampShift: 420 });
  layer(g, cam, 1, (g) => {
    const cs = 1.55, cx = CX + 380;
    car(g, { x: cx, y: GY, s: cs, facing: -1, color: CAR_COLOR, lights: false, hazard: 1, tilt: 0.035, noFrontWheel: true, rim: { color: M.rim, dir: [0, -1] } });
    // jack under the sill
    const jx = cx - 150 * cs; poly(g, [[jx - 40, GY], [jx + 40, GY], [jx + 12, GY - 70], [jx - 12, GY - 70]], '#c0463a'); g.fillStyle = '#20232c'; g.fillRect(jx - 50, GY - 6, 100, 8);
    // the flat tyre lying on the road, the spare leaning on the car
    g.fillStyle = '#0a0c16'; g.beginPath(); g.ellipse(CX - 380, GY + 70, 92, 30, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5a6070'; g.beginPath(); g.ellipse(CX - 380, GY + 64, 44, 14, 0, 0, Math.PI * 2); g.fill();
    circle(g, cx + 30, GY - 70, 72, '#0a0c16'); circle(g, cx + 30, GY - 70, 40, '#8a92a6'); circle(g, cx + 30, GY - 70, 14, '#2a2f3a');
    const kneel = { ...POSES.kneel, eF: [40, -118], hF: [70, -132] };
    const d = { x: cx - 182 * cs - 150, y: GY + 20, s: 1.5, facing: 1, outfit: DRIVER, pose: kneel, expr: 'determined', rim: { color: M.practical, dir: [-0.5, -1], w: 5 } };
    drawFigure(g, d);
    seg(g, [[d.x + 70 * 1.5, d.y - 132 * 1.5], [d.x + 140 * 1.5, d.y - 118 * 1.5]], 9, '#c8ccd6');   // wheel wrench
    drawFigure(g, { x: CX - 640, y: GY + 20, s: 1.4, facing: 1, outfit: CUSTOMER, pose: POSES.phone, prop: { type: 'flashlight' }, expr: 'smile', rim: { color: M.rim, dir: [-0.3, -1], w: 5 } });
  });
  roadFront(g, t, cam, { mood: 'night', postShift: 900 });
} });

// p5 — Fahrzeugtransport: a classic car strapped onto the flatbed, driving at dusk.
registerShot('p5', { draw(g, t) {
  const cam = { z: 1.02, x: 0, y: 0 };
  const speed = 900;
  const { GY, CX, M } = road(g, t, cam, { mood: 'dusk', scroll: speed, lamps: false });
  layer(g, cam, 1, (g) => {
    const vs = 1.15, x = CX - 40;
    towTruck(g, { x, y: GY, s: vs, t: 0.1, beacon: false, wheelRot: 1.3, rim: { color: M.rim, dir: [-0.8, -0.5] },
      load: (g) => {
        car(g, { x: 0, y: 0, s: 1, color: '#e9dcc0', classic: true, lights: false, rim: { color: M.rim, dir: [-0.8, -0.5] } });
        for (const sx of [-178, 182]) { seg(g, [[sx - 70, 0], [sx, -50], [sx + 70, 0]], 8, '#ffb020'); }
      } });
    truckBeam(g, x, GY, vs, 1, 0.08);
  });
  blurLayer(g, 8, (g) => roadFront(g, t, cam, { mood: 'dusk', scroll: speed }));
  FX.speedLines(g, t, { cx: E.W * 0.9, cy: E.H * 0.55, count: 40, a: 0.12, inner: 900 });
} });
