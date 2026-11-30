// sets/road.js — a country road at night (or dusk) on the edge of a forest, like the website's film.
// road(g, t, cam, { mood, scroll, loop, lamps, rain }) -> { GY, CX, M }
// scroll (units/s) moves the world to the left for driving shots. With loop = L every layer's spacing
// divides the distance travelled in L seconds, so t % L repeats exactly.
import { E, V, mood, layer, backdrop, rng, seg, circle, rr, glow, alpha, shade, mix, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { delineator } from './props.js';

export const roadGround = () => E.H * V(0.8, 0.7);

// spacing close to `approx` that tiles the distance travelled in one loop exactly
function tile(approx, travel) { if (!travel) return approx; return travel / Math.max(1, Math.round(travel / approx)); }
// call fn(x, index) for repeating items across [-W, 2W], scrolled by `off`
function repeat(off, spacing, fn) {
  const first = Math.floor((off - E.W) / spacing);
  for (let i = first; i * spacing - off < E.W * 2; i++) fn(i * spacing - off, i);
}

export function road(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = roadGround(), CX = E.W / 2;
  const scroll = o.scroll || 0, L = o.loop || 0, tt = L ? t % L : t;
  const travel = (d) => (L ? L * scroll * d : 0);
  const off = (d) => tt * scroll * d;
  const night = (o.mood || 'night') === 'night';

  layer(g, cam, 0.1, (g) => {                                     // sky
    backdrop(g, M.sky);
    if (night) { FX.stars(g, t, { count: 160, area: [-200, 0, E.W + 400, GY - 300], seed: 5 }); FX.moon(g, CX + V(560, 260), V(170, 300), 34, '#e8ecff'); }
    else FX.sun(g, CX - 520, GY - 250, 54, '#fff1dc', M.key, 6);
    glow(g, CX, GY - 120, 900, M.fog, 0.18);
  });
  layer(g, cam, 0.25, (g) => {                                    // far hills
    FX.hills(g, { y: GY - 210, amp: 90, color: mix(M.sky[0], M.dark, 0.55), seed: 4 });
  });
  layer(g, cam, 0.45, (g) => {                                    // far forest edge
    const d = 0.45, sp = tile(120, travel(d)), r = rng(21);
    const col = mix(M.dark, M.sky[1], 0.18);
    g.fillStyle = col; g.fillRect(-E.W, GY - 150, E.W * 3, 80);
    repeat(off(d), sp, (x, i) => { const k = ((i * 7919) % 97) / 97; FX.pine(g, x, GY - 90, 0.9 + k * 0.6, col); FX.pine(g, x + sp * 0.5, GY - 95, 0.7 + ((i * 31) % 13) / 30, col); });
    void r;
  });
  layer(g, cam, 0.7, (g) => {                                     // near forest + verge
    const d = 0.7, sp = tile(260, travel(d));
    const col = shade(M.dark, -0.35);
    repeat(off(d), sp, (x, i) => { const k = ((i * 4793) % 89) / 89; FX.pine(g, x, GY - 60, 1.3 + k * 0.7, col); if (i % 3 === 0) FX.tree(g, x + sp * 0.45, GY - 58, 1.1 + k * 0.3, col); });
    g.fillStyle = linGrad(g, 0, GY - 70, 0, GY - 40, [shade(M.grass, -0.6), shade(M.grass, -0.45)]); g.fillRect(-E.W, GY - 70, E.W * 3, 40);
    FX.fog(g, GY - 200, 160, M.fog, 0.22);
  });
  if (o.lamps !== false) layer(g, cam, 0.9, (g) => {               // sodium street lamps
    const d = 0.9, sp = tile(o.lampGap || 1150, travel(d));
    repeat(off(d) - (o.lampShift || 0), sp, (x) => {
      FX.lampPost(g, x, GY - 40, V(470, 560), { color: '#0c0e16', light: M.practical, a: 0.2 });
      FX.pool(g, x + 40, GY + 30, 330, 60, M.practical, 0.22);
    });
  });
  layer(g, cam, 1, (g) => {                                       // the road
    const top = GY - 44, bot = GY + V(150, 200);
    g.fillStyle = linGrad(g, 0, top, 0, bot, [shade(M.road, -0.15), M.road, shade(M.road, -0.35)]); g.fillRect(-E.W, top, E.W * 3, bot - top);
    g.fillStyle = alpha('#e8ecf6', 0.55); g.fillRect(-E.W, top + 6, E.W * 3, 4);                       // far edge line
    const sp = tile(240, travel(1));
    repeat(off(1), sp, (x) => { g.fillStyle = alpha('#e8ecf6', 0.6); g.fillRect(x, GY + 62, 120, 7); }); // centre dashes
    g.fillStyle = alpha('#e8ecf6', 0.5); g.fillRect(-E.W, bot - 16, E.W * 3, 5);                       // near edge line
    // wet sheen
    g.fillStyle = linGrad(g, 0, GY, 0, bot, [alpha(M.key, 0.05), alpha(M.key, 0)]); g.fillRect(-E.W, GY, E.W * 3, bot - GY);
    g.fillStyle = linGrad(g, 0, bot, 0, E.H + 200, [shade(M.grass, -0.55), shade(M.dark, -0.5)]); g.fillRect(-E.W, bot, E.W * 3, E.H * 2);
  });
  return { GY, CX, M, near: GY + V(150, 200) };
}

// near-side delineator posts + grass, drawn after the characters (in front of them)
export function roadFront(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = roadGround(), L = o.loop || 0, tt = L ? t % L : t, scroll = o.scroll || 0;
  const d = 1.2, travel = L ? L * scroll * d : 0, sp = tile(700, travel);
  layer(g, cam, d, (g) => {
    repeat(tt * scroll * d + (o.postShift || 0), sp, (x) => delineator(g, x, GY + V(250, 300), 1.6, 0.5));
  });
  if (o.rain) FX.rain(g, t, { count: 220, color: M.rim, a: 0.22, seed: 7 });
  FX.dust(g, t, { count: 26, color: M.practical, a: 0.25, seed: 9 });
}
