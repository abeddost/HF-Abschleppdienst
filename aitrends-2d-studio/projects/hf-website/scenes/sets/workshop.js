// sets/workshop.js — a car workshop at dawn: the end of the night, the car is safe.
// The open roll-up door (warm interior) is the bright accent; figures are staged in front of it.
import { E, V, mood, layer, backdrop, rr, seg, circle, glow, alpha, shade, mix, linGrad, text, FONTS } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const shopGround = () => E.H * V(0.82, 0.7);

export function workshop(g, t, cam, o = {}) {
  const M = mood(o.mood || 'dusk'), W = mood('interiorWarm'), GY = shopGround(), CX = E.W / 2;
  const doorX = CX + (o.doorX ?? 120), doorW = 620, doorH = V(470, 560);
  layer(g, cam, 0.12, (g) => {                                     // dawn sky over a small town
    backdrop(g, M.sky);
    FX.sun(g, CX - 700, GY - 170, 60, '#fff1dc', M.key, 7);
    FX.clouds(g, { y: GY - 720, h: 260, color: '#ffe0d0', a: 0.1, seed: 6 });
    FX.skyline(g, { x: -E.W, y: GY - 150, w: E.W * 3, minH: 40, maxH: 170, color: mix(M.sky[1], M.dark, 0.7), windowColor: alpha(M.practical, 0.45), lit: 0.1, seed: 12 });
  });
  layer(g, cam, 0.6, (g) => {                                      // the workshop building
    const left = doorX - 520, right = doorX + doorW + 1600, top = GY - V(760, 900);
    const wall = shade(M.wall, -0.2);
    g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(wall, 0.05), wall, shade(wall, -0.45)]); g.fillRect(left, top, right - left, GY - top);
    g.fillStyle = shade(wall, -0.5); g.fillRect(left - 20, top - 24, right - left + 40, 30);
    // sign board
    rr(g, doorX + 40, top + 50, doorW - 80, 86, 10); g.fillStyle = '#14233d'; g.fill();
    text(g, 'KFZ-WERKSTATT', doorX + doorW / 2, top + 95, { size: 44, font: FONTS.title, color: '#ffc21a', spacing: 4 });
    glow(g, doorX + doorW / 2, top + 95, 260, '#ffc21a', 0.12);
    // open roll-up door with a lit interior (lift, tool wall, lamps)
    const dy = GY - doorH;
    g.fillStyle = linGrad(g, 0, dy, 0, GY, [shade(W.wall, 0.25), shade(W.wall, 0.05)]); g.fillRect(doorX, dy, doorW, doorH);
    for (let i = 0; i < 3; i++) { const lx = doorX + 110 + i * 200; rr(g, lx - 50, dy + 30, 100, 10, 4); g.fillStyle = '#fff3d6'; g.fill(); glow(g, lx, dy + 40, 200, W.practical, 0.35); FX.lightCone(g, lx, dy + 40, { angle: Math.PI / 2, spread: 0.9, len: doorH, color: W.practical, a: 0.12 }); }
    g.fillStyle = shade(W.wall, -0.2); for (let i = 0; i < 8; i++) g.fillRect(doorX + 40 + i * 70, dy + 120, 8, 60 + (i % 3) * 20);  // tools
    g.fillStyle = shade(W.floor, -0.1); g.fillRect(doorX + 120, GY - 40, 380, 16); seg(g, [[doorX + 150, GY - 40], [doorX + 150, GY - 250]], 14, shade(W.dark, 0.1)); seg(g, [[doorX + 470, GY - 40], [doorX + 470, GY - 250]], 14, shade(W.dark, 0.1)); // lift
    g.fillStyle = shade(wall, -0.6); g.fillRect(doorX - 16, dy - 26, doorW + 32, 34);   // rolled-up door
    for (let i = 0; i < 4; i++) g.fillRect(doorX - 16, dy - 26 + i * 8, doorW + 32, 2);
    g.strokeStyle = shade(wall, -0.55); g.lineWidth = 14; g.strokeRect(doorX - 7, dy - 7, doorW + 14, doorH + 7);
    glow(g, doorX + doorW / 2, GY - doorH / 2, doorH * 1.1, W.practical, 0.22);
    // office window
    FX.windowFrame(g, { x: doorX - 400, y: GY - 360, w: 280, h: 190, cols: 2, frame: shade(wall, -0.5), bar: 8 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, [W.practical, shade(W.practical, -0.5)]); g.fillRect(x, y, w, h); });
    glow(g, doorX - 260, GY - 265, 260, W.practical, 0.12);
    // wall lamp
    rr(g, doorX - 70, dy + 10, 40, 16, 5); g.fillStyle = '#fff3d6'; g.fill(); glow(g, doorX - 50, dy + 18, 120, W.practical, 0.5);
  });
  layer(g, cam, 0.95, (g) => {                                     // forecourt
    g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 400, [shade(M.floor, 0.05), shade(M.dark, -0.2)]); g.fillRect(-E.W, GY - 10, E.W * 3, E.H * 2);
    FX.floorLines(g, GY, GY + 500, 'rgba(0,0,0,.22)', 0.1);
    FX.pool(g, doorX + doorW / 2, GY + 40, 520, 90, W.practical, 0.32);
  });
  return { GY, CX, M, W, doorX, doorW };
}
