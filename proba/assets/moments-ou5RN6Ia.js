import { a1 as h, a8 as rankRows, aJ as RELIC_HERO_BY_ID } from "./index-DAbnkyWY.js";
import { m as mix, R as RARITY_METAL, o as ornament, e as el, r as rhomb, p as path, f as foil, i as inked, a as points, l as lerp$1, b as place$1, c as lookOf, s as stage, d as drawCard, g as relicFace, h as svg, j as restRare, k as iconOnStage, n as io3, q as rays, t as part$1, u as out5, v as sparks$1, w as flight, x as gleam, y as rarityWord, z as numberRow, A as groupLine, U as UI, B as out3, C as back, D as clamp, E as bump, F as uid, S as SMALL$1, G as FUSION_COLOR, H as lettersSvg, I as FUSION_SIGN, J as relicSign, K as SIZE, L as itemPlace, M as FX_TEXT, N as FORM_COLOR, O as FORM_EYES, P as formFace, Q as heroFace, T as colorOf, V as KEYS } from "./app-BS84QFfa.js";
import "./calm-Cp1Ibsqv.js";
const BONE = "#cdc8bd", NIGHT = ["#0a0b13", "#11121e", "#1b1d2f"];
const X$2 = 220, Y$1 = 390;
let backEls = null;
function backStrokes() {
  if (backEls) return backEls;
  const o = [], four = (q, w) => {
    for (const a of [1, -1]) for (const b of [1, -1]) o.push(el(path(q, place$1(X$2, Y$1, a, b)), "l", w));
  };
  four("0,-376 176,-376! 176,-346! 206,-346! 206,0", 4);
  four("0,-360 162,-360! 162,-332! 190,-332! 190,0", 2.8);
  four("186,-366 198,-366! 198,-356", 3);
  const steps = [1, 0.8, 0.62, 0.46];
  steps.forEach((k, i) => o.push(el(`M${X$2} ${Y$1 - 236 * k}L${X$2 + 150 * k} ${Y$1}L${X$2} ${Y$1 + 236 * k}L${X$2 - 150 * k} ${Y$1}Z`, "l", [4, 3.4, 3.4, 3][i])));
  let rungs = "";
  for (const [sx, sy] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) for (let j = 0; j < 3; j++) for (let i = 1; i < 6 - j; i++) {
    const u = i / (6 - j), p = (k) => `${(X$2 + sx * 150 * k * u).toFixed(1)} ${(Y$1 + sy * 236 * k * (1 - u)).toFixed(1)}`;
    rungs += `M${p(steps[j])}L${p(steps[j + 1])}`;
  }
  o.push(el(rungs, "l", 2.6, 0, 1, 0.75));
  let fine = "", lines = "";
  for (const s of [1, -1]) {
    const p = (x, y) => `${(X$2 + x * s).toFixed(1)} ${(Y$1 + y * s).toFixed(1)}`, l = (a, b, c2, d) => `M${p(a, b)}L${p(c2, d)}`;
    for (const m of [1, -1]) {
      const cx = X$2 + m * 118, cy = Y$1 - 262 * s, d = Math.hypot(11, 3), a = (27 * 27 - 22 * 22 + d * d) / (2 * d), hh = Math.sqrt(27 * 27 - a * a), ux = -m * 11 / d, uy = -3 * s / d, px = cx + ux * a, py = cy + uy * a, turn = m * s > 0 ? 1 : 0;
      o.push(el(`M${(px - uy * hh * (turn ? 1 : -1)).toFixed(1)} ${(py + ux * hh * (turn ? 1 : -1)).toFixed(1)}A27 27 0 1 ${turn ? 0 : 1} ${(px + uy * hh * (turn ? 1 : -1)).toFixed(1)} ${(py - ux * hh * (turn ? 1 : -1)).toFixed(1)}A22 22 0 1 ${turn ? 1 : 0} ${(px - uy * hh * (turn ? 1 : -1)).toFixed(1)} ${(py + ux * hh * (turn ? 1 : -1)).toFixed(1)}Z`, "f"));
      fine += l(m * 60, -318, m * 60, -304) + l(m * 53, -311, m * 67, -311) + l(m * 160, -206, m * 160, -192) + l(m * 153, -199, m * 167, -199);
      for (const [r, len] of [[14, 26], [32, 20], [50, 14]]) {
        const q = r * Math.PI / 180, x = m * Math.sin(q) * 92, y = -(236 - Math.sin(q) * 92 * 236 / 150) - 18;
        lines += l(x, y, x + m * Math.sin(q) * len, y - Math.cos(q) * len);
      }
    }
    lines += l(0, -256, 0, -292) + l(0, -304, 0, -314);
  }
  o.push(el(fine, "l", 3), el(lines, "l", 3.2));
  return backEls = o;
}
function cardBack(id, line = BONE) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${NIGHT.map((c2, i) => `<stop offset="${i / 2}" stop-color="${c2}"/>`).join("")}</linearGradient></defs><rect width="440" height="780" fill="url(#${id})"/>${inked(backStrokes(), line, NIGHT[1])}`;
}
function backSign(look, id, t, white = 0, shift = 0.35) {
  if (t <= 0) return "";
  const M = RARITY_METAL[look], at = place$1(X$2, Y$1), big = look === "legendary", W = big ? 93 : 69, H = big ? 146 : 109, paint = white > 0.02 ? mix(M.metal, "#ffffff", white) : `url(#${id})`, p = ornament(look);
  let e;
  if (big) {
    e = [];
    for (const [a, l, b, r, t0] of [[52, 58, 12, 62, 0.3], [128, 58, 12, 62, 0.4], [0, 62, 14, 86, 0.2], [180, 62, 14, 86, 0.45], [90, 54, 12, 66, 0.35]]) for (const s of a % 180 ? [1, -1] : [1]) {
      const q = a * s * Math.PI / 180, x = Math.sin(q) * r, y = -Math.cos(q) * r;
      e.push(el(rhomb(x, y, b, l / 2, l / 2, at, a * s), "o", 4.2, t0, t0 + 0.4), el(rhomb(x, y, b * 0.36, l * 0.24, l * 0.24, at, a * s), "f", 0, t0 + 0.2, t0 + 0.5));
    }
    e.push(el(rhomb(0, 0, 27, 40, 40, at), "o", 5, 0, 0.4), el(rhomb(0, 0, 13, 21, 21, at), "f", 0, 0.2, 0.6));
  } else e = [...look === "rare" ? [1, -1].map((m) => el(path("40,0! 56,-7 82,0! 56,7", place$1(X$2, Y$1, m), true), "f", 0, 0.5)) : [], el(rhomb(0, 0, 34, 52, 52, at), "o", 4.6, 0, 0.6), el(rhomb(0, 0, 15, 25, 25, at), "f", 0, 0.4)];
  return (white > 0.02 ? "" : foil(id, look, shift)) + `<path d="M${X$2} ${Y$1 - H}L${X$2 + W} ${Y$1}L${X$2} ${Y$1 + H}L${X$2 - W} ${Y$1}Z" fill="${NIGHT[1]}" opacity="${Math.min(1, t * 3).toFixed(2)}"/>` + inked(p.edge, paint, M.ground, t) + inked(e, paint, NIGHT[1], t) + inked(p.top, paint, M.ground, t) + inked(p.low, paint, M.ground, t);
}
const CRACK = "M220 -20L232 34L206 78L236 132L214 190L246 240L216 300L238 352L204 398L232 452L210 510L240 560L214 622L230 680L216 786";
const BRANCH = ["M206 78L160 112L138 164L96 190", "M246 240L292 262L310 312L356 336", "M216 300L168 322L150 372L98 396L70 452", "M204 398L150 440L142 500", "M232 452L286 482L298 540L350 566", "M210 510L162 560L150 622L104 650", "M236 132L280 150L300 190", "M214 622L268 650L282 704"];
function crack(t, color, w, op = 1) {
  if (t <= 0 || op <= 0.01) return "";
  const main = [el(CRACK, "l", w, 0, 0.6)], side = BRANCH.map((d, i) => {
    const a = 0.12 + i % 4 * 0.12 + Math.floor(i / 4) * 0.06;
    return el(d, "l", w * 0.7, a, a + 0.4);
  }), all = [...main, ...side];
  return `<g opacity="${op.toFixed(2)}">${inked(all, "#05060b", "", t, 2.8)}${inked(all, color, "", t)}</g>`;
}
const between = (a, b, t) => {
  const q = points(b);
  return points(a).map(([x, y, c2], i) => [lerp$1(x, q[i][0], t), lerp$1(y, q[i][1], t), c2]);
};
const bar = (x0, y0, x1, y1) => `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`;
const GROUND = { simple: "#17140f", rare: "#0d1220", epic: "#130c22", legendary: "#1a1408", cursed: "#18080c" };
const paints = (look, id) => [foil(id, look, 0, -240, -240, 240, 240), `url(#${id})`, GROUND[look], mix(RARITY_METAL[look].metal, GROUND[look], 0.45)];
function chestBack(look, id, a) {
  const [defs, metal, ground, wood] = paints(look, id), m = Math.max(0, a);
  const lid = [el(path(between("-206,0! -206,-52 -188,-104 -146,-132! 146,-132! 188,-104 206,-52 206,0!", "-196,-54! -210,-120 -198,-176 -160,-206! 160,-206! 198,-176 210,-120 196,-54!", a), void 0, true), "o", 5)], planks = [];
  if (a < 0.5) {
    for (const s of [1, -1]) for (const x of [96, 150]) lid.push(el(path(between(`${x},-2 ${x + 1},-60 ${x - 6},-131`, `${x - 4},-56 ${x + 4},-130 ${x - 4},-205`, a), place$1(0, 0, s)), "l", 4));
    lid.push(el(bar(-206 + 8 * a, -14 - 52 * a, 206 - 8 * a, -14 - 52 * a), "l", 4));
    planks.push(el([[-84, -20, -54], [10, 84, -54], [-84, 30, -94], [52, 84, -94]].map(([x0, x1, y]) => bar(x0, y - 72 * a, x1, y - 72 * a)).join(""), "l", 2.8));
  } else {
    lid.push(el(path(between("-190,-4! -188,-60 -172,-100 -138,-120! 138,-120! 172,-100 188,-60 190,-4!", "-180,-52! -190,-116 -180,-164 -148,-190! 148,-190! 180,-164 190,-116 180,-52!", a), void 0, true), "l", 3.6));
    planks.push(el([-96, -48, 48, 96].map((x) => `${bar(x, -186, x * 1.12, -120)}L${(x * 1.1).toFixed(1)} -56`).join(""), "l", 2.6));
  }
  const mouth = m > 0.04 ? `<path d="M-206 0L${-206 + 10 * m} ${-54 * m}L${206 - 10 * m} ${-54 * m}L206 0Z" fill="#05060b"/>` + inked([el(bar(-206, 0, -206 + 10 * m, -54 * m) + bar(206, 0, 206 - 10 * m, -54 * m), "l", 4.6), el(bar(-206 + 10 * m, -54 * m, 206 - 10 * m, -54 * m), "l", 3.6)], metal, ground) : "";
  return defs + inked(lid, metal, ground) + inked(planks, wood, ground) + mouth;
}
function chestFront(look, id) {
  const [defs, metal, ground, wood] = paints(look, id), nail = (x, y) => `M${x - 3.2} ${y}a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0Z`;
  const box = [el("M-206 0L206 0L198 176L-198 176Z", "o", 5), el(bar(-205, 20, 205, 20) + bar(-199, 156, 199, 156), "l", 4)];
  for (const s of [1, -1]) {
    box.push(el([96, 150].map((x) => bar(s * x, 20, s * (x - 3), 156)).join(""), "l", 4), el([[178, 10], [178, 166], [123, 10], [123, 166], [178, 60], [176, 116]].map(([x, y]) => nail(s * x, y)).join(""), "f"));
  }
  const planks = [el([[-86, -48, 66], [48, 86, 66], [-86, -30, 112], [20, 86, 112], [-40, -10, 138]].map(([a, b, y]) => bar(a, y, b, y)).join(""), "l", 2.8)], lock = [el("M-40 -16L40 -16L36 48L0 80L-36 48Z", "o", 4.6)];
  if (look === "simple") lock.push(el(rhomb(0, 24, 12, 17), "o"));
  else if (look === "legendary") lock.push(el(rhomb(0, 22, 13, 28), "o"), el(rhomb(0, 22, 5.5, 14), "f"), ...[1, -1].map((m) => el(rhomb(20, 18, 6.5, 16, 16, place$1(0, 0, m), 32), "o", 3.6)));
  else if (look === "rare") lock.push(el(rhomb(0, 24, 15, 24), "o"), el(rhomb(0, 24, 6, 11), "f"));
  else lock.push(el(path("-3,-2! -16,24! -6,50! -8,34! 0,26! -7,12!", void 0, true), "o", 3.8), el(path("4,0! 1,14! 7,24! 0,36! 3,52! 17,26!", void 0, true), "o", 3.8));
  return defs + inked(box, metal, ground) + inked(planks, wood, ground) + inked(lock, metal, ground);
}
const CHEST = { x: 960, y: 431, width: 360, height: 638, chestY: 836 };
const CHEST_DEAD = 200, CHEST_FLY = 330;
const NO = Infinity;
function chestPlan(look, better) {
  const p = (q) => ({ look, lid: 0, open: 150, rise: 30, up: 190, crack: NO, hush: NO, hushEnd: NO, gold: NO, reveal: 120, words: q.ready - 120, shine: NO, gone: q.turn, great: look === "legendary", edge: q.turn + q.dur * 0.46, ...q });
  if (better) return p({ lid: 120, open: 240, rise: 160, up: 340, crack: 560, hush: 860, hushEnd: 1100, gold: 1100, turn: 1820, dur: 400, reveal: 430, words: 2280, ready: 2500, shine: 2650, gone: 560 });
  if (look === "legendary") return p({ lid: 120, open: 240, rise: 180, up: 400, hush: 760, hushEnd: 1060, turn: 1060, dur: 400, reveal: 480, words: 1580, ready: 1800, shine: 1950, gone: 620 });
  if (look === "simple") return p({ turn: 200, dur: 200, ready: 450 });
  return p({ rise: 40, up: 260, turn: 320, dur: 250, reveal: 200, words: 500, ready: 650, shine: look === "rare" ? 600 : NO });
}
function chestAt(p, t, calm = false) {
  const q = part$1(t, p.rise, p.rise + p.up), wind = p.lid > 0 ? part$1(t, 0, p.lid) : 0, open = t >= p.lid, since = (t - p.lid) / 1e3, hush = p.hush < NO ? out3(part$1(t, p.hush - (p.gold < NO ? 100 : 0), p.hushEnd - 40)) * (1 - out3(part$1(t, p.gold < NO ? p.gold : p.edge, (p.gold < NO ? p.gold : p.edge) + 100))) : 0;
  const w = part$1(t, p.turn, p.turn + p.dur), after = part$1(t, p.edge, p.edge + 300), hold = p.great ? io3(after) : 0, kick = p.gold < NO && t >= p.gold ? 0.075 * Math.exp(-8 * (t - p.gold) / 1e3) : 0, gone = io3(part$1(t, p.gone, p.gone + (p.lid > 0 ? 300 : 140)));
  const o = {
    dark: Math.max(0.55 * hush, 0.32 * hold),
    chest: { op: 1 - gone, lid: open ? back(part$1(t, p.lid, p.lid + p.open), 2.2) : 0, dy: gone * 90, sx: 1, sy: 1, shake: 0 },
    card: { op: clamp(q * 5), y: lerp$1(CHEST.chestY + 40, CHEST.y, back(q, 0.9)), k: lerp$1(0.46, 1, out3(q)) * (1 + kick) * (1 + 0.03 * hush), rot: 5 * bump(q) * (1 - q), turn: w <= 0 ? 0 : w < 0.46 ? 90 * (w / 0.46) ** 3 : -90 + 90 * back((w - 0.46) / 0.54, 0.8), low: q < 0.42 },
    face: w >= 0.46 ? 1 : 0,
    crack: p.crack < NO ? out3(part$1(t, p.crack, p.crack + 300)) : 0,
    crackOp: p.gold < NO ? 1 - io3(part$1(t, p.gold + 220, p.gold + 500)) : 1,
    sign: p.gold < NO ? out3(part$1(t, p.gold - 20, p.gold + 280)) : 0,
    white: p.gold < NO && t >= p.gold ? 1 - part$1(t, p.gold, p.gold + 250) : 0,
    reveal: part$1(t, p.edge + (p.great ? 60 : 0), p.edge + (p.great ? 60 : 0) + p.reveal),
    glow: p.look === "legendary" ? out3(after) : 0,
    line: p.great ? part$1(t, p.edge - 45, p.edge) * (1 - part$1(t, p.edge + 20, p.edge + 200)) : 0,
    words: part$1(t, p.words, p.ready),
    gleam: -1,
    burst: p.gold < NO ? part$1(t, p.gold, p.gold + 700) : 0,
    rays: 0,
    raysOp: 0
  };
  const g = part$1(t, p.shine, p.shine + 800);
  if (g > 0 && g < 1) o.gleam = io3(g);
  if (p.great && t > p.edge) {
    o.rays = out5(part$1(t, p.edge, p.edge + 420));
    o.raysOp = 0.95 * lerp$1(1, 0.42, io3(part$1(t, p.edge + 450, p.edge + 1200)));
  }
  if (!calm) {
    if (p.lid > 0 && !open) {
      o.chest.sy = 1 - 0.07 * io3(wind);
      o.chest.shake = Math.sin(wind * Math.PI * 5) * 3.2 * wind;
    } else if (p.lid > 0) o.chest.sy = 1 + 0.07 * Math.exp(-14 * since) * Math.cos(30 * since);
    o.chest.sx = 2 - o.chest.sy;
    return o;
  }
  o.card = { op: part$1(t, 0, 250), y: CHEST.y, k: 1, rot: 0, turn: 0, low: false };
  o.chest.dy = 0;
  o.chest.op *= 1 - part$1(t, 0, 250);
  o.face = part$1(t, p.turn, p.turn + 250);
  o.crack = 0;
  o.sign = p.crack < NO ? part$1(t, p.crack, p.crack + 400) : 0;
  o.white = o.line = o.burst = o.rays = o.raysOp = 0;
  o.gleam = -1;
  o.reveal = 1;
  o.dark = 0.32 * hold;
  o.glow = p.look === "legendary" ? part$1(t, p.turn, p.turn + 400) : 0;
  return o;
}
function chestCues(p, promised, calm = false) {
  const long = p.lid > 0, own = p.look === "legendary" ? "rarity-legendary" : p.look === "rare" ? "rarity-rare" : p.look === "cursed" ? "rarity-cursed" : "rarity-simple", o = [];
  if (p.ready > 450) o.push({ at: 0, name: "dim", db: -8 });
  o.push({ at: p.lid, name: "chest-open", db: 0 });
  if (!calm && p.ready > 450) o.push({ at: p.rise + 40, name: "card-rise", db: -1 });
  if (p.gold < NO) {
    if (promised === "rare") o.push({ at: p.rise + p.up, name: "mark-steel", db: 0 });
    if (!calm) o.push({ at: p.crack, name: "crack", db: 1 });
    o.push({ at: calm ? p.crack : p.gold, name: own, db: p.great ? -3 : -1 });
  }
  o.push({ at: p.turn, name: "card-turn", db: -2 });
  if (p.great) o.push(...calm ? [] : [{ at: p.edge - 20, name: "suction", db: -3 }], { at: calm ? p.turn : p.edge, name: "hit-turn", db: 2.5 }, { at: p.edge + 60, name: "reveal-lines", db: 6 });
  else if (p.gold === NO) o.push({ at: calm ? p.turn : p.edge, name: own, db: long ? 0 : -1 });
  if (p.shine < NO && !calm) o.push({ at: p.shine, name: "shine", db: 4 });
  return o;
}
const BOX_LOOK = { casket: "simple", wooden: "simple", forged: "rare", golden: "legendary", cursed: "cursed" };
const MOUSE = '<path d="M2 13V10A9 9 0 0 1 11 1V13Z" fill="currentColor"/><path d="M11 1A9 9 0 0 1 20 10V20A9 9 0 0 1 2 20V10A9 9 0 0 1 11 1ZM2 13H20M11 1V13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
function chestMoment(w, stems, c2, landed) {
  const r = c2.find.relic, look = lookOf(r) ?? "simple", said = c2.chest.promised, better = c2.chest.better && said !== null, p = chestPlan(look, better);
  return {
    cls: "rx-levelup rx-chest",
    ready: p.ready,
    dead: CHEST_DEAD,
    leave: CHEST_FLY,
    cues: chestCues(p, said),
    closed: () => landed(r.id),
    build(root, calm) {
      const dark = h("div", "rx-fx-dark", root), m = stage(root), behind = h("div", "rx-fx-rays", m), rear = h("div", "rx-box", m), card = h("div", "rx-cm-card", m), front = h("div", "rx-box", m), line = h("div", "rx-fx-rays rx-fx-line", m), words = h("div", "rx-words rx-cm-words", m), take = h("div", "rx-cm-take", m);
      const box = BOX_LOOK[c2.chest.box], ids = [uid(), uid(), uid(), uid(), uid(), uid()], face = drawCard(card, relicFace(r), CHEST.width), rare = face.children[face.children.length - 1], rear2 = h("div", "rx-cm-back", card), sign = h("div", "", rear2), split = h("div", "", rear2);
      const plain = c2.chest.box === "cursed", old = plain ? "" : backSign(better ? said : look, ids[2], 1), over2 = (q) => svg(560, 900, q, "-60 -60 560 900"), layer = h("div", "", null);
      layer.innerHTML = over2(cardBack(ids[1]));
      rear2.insertBefore(layer, sign);
      front.innerHTML = svg(480, 200, chestFront(box, ids[3]), "-240 -20 480 200");
      restRare({ rare, look });
      say(words, c2);
      h("i", "", take).innerHTML = svg(22, 30, MOUSE);
      h("b", "", take, UI.chest.take);
      h("kbd", "", take, UI.chest.enter);
      const last = {}, put = (k, e, s) => {
        if (last[k] !== s) {
          last[k] = s;
          e.innerHTML = s;
        }
      }, M = RARITY_METAL.legendary, met = RARITY_METAL[look];
      const from = [CHEST.x, CHEST.y], half = [CHEST.width / 2, CHEST.height / 2];
      let done = false, to = null;
      return (t, out) => {
        if (out <= 0 && done) return;
        const L = chestAt(p, t, calm), stay = 1 - io3(clamp(out * 1.6));
        done = t > Math.max(p.ready, p.great ? p.edge + 1200 : 0, p.shine < NO && !calm ? p.shine + 800 : 0) && out <= 0;
        if (out > 0 && !to) {
          to = iconOnStage(w, r.id, window.innerWidth, window.innerHeight);
          stems().play("take-card", -1);
          stems().play("card-fly", -2);
        }
        root.style.setProperty("--rx-veil", (0.83 * (1 - io3(out))).toFixed(3));
        dark.style.opacity = (L.dark * (1 - out)).toFixed(3);
        words.style.opacity = (L.words * stay).toFixed(3);
        take.style.opacity = (t >= p.ready ? stay : 0).toFixed(3);
        const B = L.chest, tr = `translate(${(CHEST.x + B.shake).toFixed(1)}px, ${(CHEST.chestY + 176 + B.dy).toFixed(1)}px) scale(${B.sx.toFixed(3)}, ${B.sy.toFixed(3)})`, on = B.op > 0.01;
        rear.style.display = front.style.display = on ? "" : "none";
        if (on) {
          rear.style.transform = front.style.transform = tr;
          rear.style.opacity = front.style.opacity = B.op.toFixed(3);
          front.style.zIndex = L.card.low ? "2" : "0";
          put("box", rear, svg(480, 420, chestBack(box, ids[0], Math.round(B.lid * 60) / 60), "-240 -240 480 420"));
        }
        put("rays", behind, svg(1920, 1080, L.raysOp * stay > 0.01 && L.rays > 0 ? rays({ x: CHEST.x, y: CHEST.y, w: half[0], h: half[1], reach: 1330, n: 40, color: M.metal, op: L.raysOp * stay, t: L.rays, tail: 0.4 * out, wide: 17, seed: 5, free: 0.72 }) + sparks$1({ x: CHEST.x, y: CHEST.y, n: 60, r0: 240, r1: 1080, t: part$1(t, p.edge, p.edge + 950), color: M.gleam, w: 5.4, seed: 21, sy: 0.8, free: 0.72 }) : (L.burst > 0 && L.burst < 1 ? (p.great ? rays({ x: CHEST.x, y: CHEST.y, w: half[0], h: half[1], reach: 820, n: 24, color: met.metal, op: 0.85 * (1 - io3(part$1(t, p.gold + 200, p.gold + 600))), t: out5(part$1(t, p.gold, p.gold + 400)), tail: 0.7 * io3(part$1(t, p.gold + 150, p.gold + 600)), wide: 11, seed: 7, free: 2 }) : "") + sparks$1({ x: CHEST.x, y: CHEST.y, n: 40, r0: 230, r1: p.great ? 720 : 520, t: L.burst, color: met.gleam, w: 4.4, seed: 11 }) : "") + (calm || p.lid <= 0 ? "" : sparks$1({ x: CHEST.x, y: CHEST.chestY - 20, n: 22, r0: 70, r1: 470, t: part$1(t, p.lid, p.lid + 600), color: RARITY_METAL[box].gleam, w: 4.4, seed: 3, a0: -2.75, a1: -0.4 }))));
        const f = to && out > 0 ? flight(from, to, out, SMALL$1) : null, C = L.card;
        card.style.opacity = C.op.toFixed(3);
        card.style.transform = f ? `translate(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px) rotate(${f.rot.toFixed(1)}deg) scale(${f.k.toFixed(4)})` : `translate(${CHEST.x}px, ${C.y.toFixed(1)}px) rotate(${C.rot.toFixed(2)}deg) scale(${C.k.toFixed(4)})${C.turn ? ` perspective(2300px) rotateY(${C.turn.toFixed(2)}deg)` : ""}`;
        face.style.opacity = L.face.toFixed(3);
        rear2.style.opacity = L.face >= 1 ? "0" : "1";
        if (L.face < 1) {
          put("sign", sign, over2((L.sign < 1 ? calm && L.sign > 0 ? `<g opacity="${(1 - L.sign).toFixed(2)}">${old}</g>` : L.sign > 0 ? "" : old : "") + (L.sign > 0 ? calm ? `<g opacity="${L.sign.toFixed(2)}">${backSign(look, ids[4], 1)}</g>` : backSign(look, ids[4], L.sign, L.white) : "")));
          put("split", split, over2(crack(L.crack, mix("#ffffff", met.metal, L.sign), 4.6, L.crackOp)));
        } else {
          const ink = L.reveal >= 1 ? "" : `circle(${(L.reveal * 580).toFixed(0)}px at 180px 188px)`;
          for (const e of [face.children[0], face.children[1]]) if (e !== rare) e.style.clipPath = ink;
          rare.style.opacity = "";
          gleam(face, L.gleam);
        }
        put("line", line, L.line > 0 ? svg(1920, 1080, `<path d="M960 ${CHEST.y - 640}L${960 + 9 * L.line} ${CHEST.y}L960 ${CHEST.y + 640}L${960 - 9 * L.line} ${CHEST.y}Z" fill="#fff" opacity="${L.line.toFixed(2)}"/>`) : "");
      };
    }
  };
}
function say(words, c2) {
  const r = c2.find.relic, look = lookOf(r), face = relicFace(r), bright = mix(face.color, "#ffffff", 0.7), dim = mix(face.color, "#0a0d18", 0.34);
  words.style.color = mix(face.color, "#ffffff", 0.55);
  if (look) rarityWord(words, look, 17);
  h("p", "", words, r.text);
  for (const x of rankRows(r.now, null)) numberRow(words, x, "was", 22, bright, dim);
  if (c2.find.group) groupLine(words, c2.find.group);
  if (c2.curse) {
    const e = h("div", "rx-cm-curse", words, UI.chest.curse(c2.curse.relic.name));
    h("span", "", e, c2.curse.relic.short);
  }
}
const clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
function seeded(seed) {
  let s = seed * 2654435761 >>> 0;
  return () => {
    s = s + 1831565813 >>> 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const part = (t, a, b) => clamp01((t - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t, p = 3) => 1 - (1 - clamp01(t)) ** p;
const smooth = (t) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
const over = (t, s = 1.7) => {
  const x = clamp01(t) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};
const toClip = (b, t) => t < b.hit ? t * b.clip / b.hit : b.clip + t - b.hit;
const toGame = (b, u) => Math.round(u < b.clip ? Math.max(0, u) * b.hit / b.clip : b.hit + u - b.clip);
const n1 = (v) => String(Math.round(v * 10) / 10);
const pt = (x, y) => `${n1(x)} ${n1(y)}`;
function stroke(d, color, w, from = 0, to = 1, op = 1) {
  if (to <= from || op <= 0.01 || w <= 0.05) return "";
  const piece = from <= 0 && to >= 1 ? "" : ` pathLength="100" stroke-dasharray="0 ${n1(from * 100)} ${n1((to - from) * 100)} 200"`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n1(w)}" stroke-linecap="${piece ? "butt" : "round"}" stroke-linejoin="round"${piece}${op < 1 ? ` opacity="${Math.round(op * 100) / 100}"` : ""}/>`;
}
const edged = (d, color, w, from = 0, to = 1, op = 1) => stroke(d, "#0a0c16", w * 2.1, from, to, op * 0.9) + stroke(d, color, w, from, to, op);
function sparks(e, x, y, n, seed, colors, near, far, life = 620, rx = 1, ry = 0.8) {
  if (e < 0 || e > life) return "";
  const r = seeded(seed), q = easeOut(e / life, 2.6), left = 1 - e / life;
  let o = "";
  for (let k = 0; k < n; k++) {
    const a = (k + 0.15 + r() * 0.7) / n * Math.PI * 2, reach = lerp(near, far, 0.35 + 0.65 * r()), d = lerp(near, reach, q), l = (14 + 60 * r()) * left + 3, cx = Math.cos(a), cy = Math.sin(a);
    o += stroke(`M${pt(x + cx * d * rx, y + cy * d * ry)}L${pt(x + cx * (d + l) * rx, y + cy * (d + l) * ry)}`, colors[k % colors.length], 1.2 + 2.4 * left, 0, 1, Math.min(1, left * 1.6));
  }
  return o;
}
function echo(e, x, y, w, h2, left, right, i = 0) {
  const u = (e - 40 - i * 110) / 520;
  if (u <= 0 || u >= 1) return "";
  const q = easeOut(u, 2.6) * (130 + i * 60), a = w / 2 + q, b = h2 / 2 + q, op = (1 - u) ** 0.6 * (1 - i * 0.2);
  return stroke(`M${pt(x, y - b)}H${n1(x - a)}V${n1(y + b)}H${n1(x)}`, left, 3 * (1 - u) + 0.4, 0, 1, op) + stroke(`M${pt(x, y - b)}H${n1(x + a)}V${n1(y + b)}H${n1(x)}`, right, 3 * (1 - u) + 0.4, 0, 1, op);
}
function flow(p, x0, y0, x1, y1, n, seed, color) {
  if (p <= 0 || p >= 1) return "";
  const r = seeded(seed), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1;
  let o = "";
  for (let k = 0; k < n; k++) {
    const off = (r() - 0.5) * 260, sx = x0 + (r() - 0.5) * 120, sy = y0 + (r() - 0.5) * 190, ex = x1 + (r() - 0.5) * 90, ey = y1 + (r() - 0.5) * 130, late = 0.3 * r(), q = clamp01((p - late) / 0.7);
    o += stroke(`M${pt(sx, sy)}Q${pt((sx + ex) / 2 - dy / l * off, (sy + ey) / 2 + dx / l * off)} ${pt(ex, ey)}`, mix(color, "#ffffff", 0.25), 3, smooth(part(q, 0.35, 1)), smooth(part(q, 0, 0.65)));
  }
  return o;
}
function place(e, x, y, k = 1, turn = 0, op = 1) {
  e.style.opacity = String(Math.round(clamp01(op) * 1e3) / 1e3);
  e.style.visibility = op > 4e-3 ? "visible" : "hidden";
  e.style.transform = `translate(${n1(x)}px, ${n1(y)}px) translate(-50%, -50%) rotate(${n1(turn)}deg) scale(${Math.round(k * 1e4) / 1e4})`;
}
function mask(e, m) {
  e.style.setProperty("-webkit-mask-image", m);
  e.style.setProperty("mask-image", m);
}
const windowAt = (x, y, r, full) => r >= full ? "none" : `radial-gradient(circle at ${n1(x)}% ${n1(y)}%, #000 ${n1(Math.max(0, r - 46))}px, transparent ${n1(Math.max(0.5, r))}px)`;
const wipe = (p) => p >= 1 ? "none" : `inset(-20% ${n1((1 - clamp01(p)) * 100)}% -20% 0)`;
const show = (e, op, dy = 0) => {
  e.style.opacity = String(Math.round(clamp01(op) * 1e3) / 1e3);
  e.style.transform = `translateY(${n1(dy)}px)`;
};
const BEAT = { clip: 1860, hit: 1150 };
const X$1 = 960, Y = 450, SMALL = 308, CARD = { y: 445, w: 389 }, RING = 150, STITCH = [580, 642, 704, 766, 828, 890];
const iconAt = (n) => {
  const [c2, r] = itemPlace(Math.max(0, n));
  return [1920 - 52 - c2 * SIZE.itemX, 1080 - 55 - r * SIZE.itemY];
};
const cue = (at, name, db = 0) => ({ at: toGame(BEAT, at), name, db });
const fusionCues = (cut) => [
  cue(0, "icon-link", -1),
  cue(0, "dim", -8),
  cue(440, "card-out", -3),
  ...STITCH.map((t, i) => cue(t, `stitch-${i + 1}`, -2)),
  cue(940, "ring", -2),
  cue(1500, "thread-tension", 2),
  ...cut ? [cue(1580, "scissors-open", -4)] : [],
  cue(BEAT.clip, "hit-merge", 2.5),
  cue(1950, "reveal-lines", 3),
  cue(2180, "name-ink", 5)
];
function fusionFrame(u, out, calm) {
  const e = u - BEAT.clip, gone = smooth(out);
  const pull = STITCH.slice(1).reduce((s, t) => s + easeOut(part(u, t, t + 100), 2), 0) / 5, far = lerp(338, SMALL / 2, calm ? smooth(part(u, 580, 990)) : pull);
  const small = [40, 110].map((a, i) => {
    const s = i ? 1 : -1, q = part(u, a, a + 460), fly = calm ? 1 : q >= 1 ? 1 : over(smooth(q), 0.9);
    return { x: X$1 + s * far, y: Y, k: lerp(0.1, 1, fly), turn: calm ? 0 : lerp(24 * s, s * 4.5 * (1 - pull), fly), op: (calm ? part(u, a, a + 250) : part(q, 0, 0.12)) * (1 - smooth(part(u, 1100, 1300))), fly };
  });
  const hit = e >= 0, home = calm ? 1 : smooth(part(e, 70, 340));
  return {
    veil: smooth(part(u, 0, 350)) * (1 - gone),
    black: 0.62 * smooth(part(u, 1250, 1800)) * (1 - easeOut(part(e, 0, 500))),
    title: part(u, 180, 620) * (1 - part(out, 0, 0.35)),
    small,
    seam: 1 - part(u, 940, 1120),
    hole: smooth(part(u, 940, 1260)),
    sign: calm ? hit ? 0 : part(u, 1540, 1700) : part(u, 1540, 1640) * (e >= 340 ? 0 : 1),
    signK: hit ? lerp(2.4, CARD.w / 440, home) : 2.4 * (calm ? 1 : lerp(0.5, 1, easeOut(part(u, 1480, 1620)))),
    // apart until the blow, together in 50 ms, a little too far, at rest
    signOpen: calm ? 0 : !hit ? smooth(part(u, 1600, 1760)) + 0.06 * part(u, 1760, 1860) : e < 50 ? lerp(1.06, -0.62, easeOut(e / 50, 2)) : lerp(-0.62, 0, smooth(part(e, 70, 300))),
    signHome: hit ? home : 0,
    white: calm || !hit ? 0 : 0.5 * (1 - easeOut(part(e, 0, 340), 2)),
    card: calm ? part(e, 0, 250) : hit ? easeOut(part(e, 0, 60)) : 0,
    cardK: calm ? 1 : 1 + 0.1 * (1 - over(part(e, 30, 420), 2.2)),
    open: calm ? hit ? 1 : 0 : easeOut(part(e, 50, 620), 2),
    name: calm ? part(e, 0, 250) : part(e, 300, 840),
    line: easeOut(part(e, 420, 720)) * (1 - part(out, 0, 0.3)),
    parts: part(e, 620, 1250) * (1 - part(out, 0, 0.3))
  };
}
function fusionMoment(j) {
  const id = j.made.id, sign = FUSION_SIGN[id], [c1, c2] = FUSION_COLOR[id];
  return {
    cls: "rx-fx rx-fx-fusion",
    ready: toGame(BEAT, 3120),
    dead: 250,
    leave: 450,
    cues: fusionCues(sign.cut),
    build(root, calm) {
      const veil = h("div", "rx-fx-veil", root), black = h("div", "rx-fx-black", root), m = stage(root);
      const title = h("div", "rx-fx-title", m);
      title.innerHTML = lettersSvg(FX_TEXT.fusion, 34, "#e6e4ee");
      const under = h("div", "rx-fx-lines", m), hold = (r) => {
        const e = h("div", "rx-fx-at", m);
        drawCard(e, relicFace(r), SMALL);
        return e;
      };
      const small = [hold(j.base), hold(j.second)];
      const card = h("div", "rx-fx-at", m), kc = drawCard(card, relicFace(j.made), CARD.w), pic = kc.children[0], ink = [kc.children[1], kc.children[2]], flash = h("div", "rx-fx-flash", kc);
      const half = (p, s) => {
        const e = h("div", "rx-fx-part", m);
        e.style.width = `${p.w}px`;
        e.style.height = `${p.h}px`;
        e.style.transformOrigin = `${p.ox * 100}% ${p.oy * 100}%`;
        e.style.backgroundImage = `url(fusion/${id}-${s}.webp)`;
        return e;
      };
      const parts = [half(sign.a, "a"), half(sign.b, "b")], over1 = h("div", "rx-fx-lines", m);
      const text = h("div", "rx-fx-text", m);
      text.style.top = "836px";
      h("b", "", text, j.made.text);
      const made = h("div", "rx-fx-made", m);
      made.style.top = "948px";
      made.innerHTML = svg(190, 74, `<g transform="translate(45 37) scale(1.25)">${relicSign(j.base)}</g><g transform="translate(145 37) scale(1.25)">${relicSign(j.second)}</g>${stroke("M88 37H102M95 30V44", "#a9adbf", 2.6)}`);
      const next = h("div", "rx-fx-next", m, FX_TEXT.next);
      let left = false;
      return (t, out) => {
        const u = toClip(BEAT, t), e = u - BEAT.clip, F = fusionFrame(u, out, calm), [hx, hy] = iconAt(j.at);
        if (out > 0 && !left) {
          left = true;
          j.stems.play("card-fly", -1);
          j.stems.play("slot-place");
        }
        veil.style.opacity = String(F.veil);
        black.style.opacity = String(F.black);
        title.style.opacity = F.title > 0 ? "1" : "0";
        title.style.clipPath = wipe(F.title);
        F.small.forEach((s, i) => {
          const [ix, iy] = iconAt(j.from[i]), q = Math.min(1, s.k), way = calm ? 1 : (s.k - 0.1) / 0.9;
          place(small[i], lerp(ix, s.x, way), lerp(iy, s.y, way) - (calm ? 0 : 150 * Math.sin(Math.PI * q) * (1 - q)), s.k, s.turn, s.op);
          mask(small[i], F.hole <= 0 || calm ? "none" : `linear-gradient(${i ? 90 : 270}deg, rgba(0,0,0,${(1 - F.hole).toFixed(2)}) ${Math.round(F.hole * 120 - 20)}%, #000 ${Math.round(F.hole * 120)}%)`);
        });
        let a = "";
        if (u >= STITCH[0] && F.seam > 0) {
          const n = 6, hh = SMALL * 780 / 880 - 46, p = part(u, STITCH[0], STITCH[5] + 20) * n, xl = F.small[0].x + SMALL / 2 - 15, xr = F.small[1].x - SMALL / 2 + 15;
          for (const [c3, f] of [[c1, 0], [c2, 1]]) {
            const q = Array.from({ length: n + 1 }, (_, i) => [(i + f) % 2 ? xr : xl, Y - hh + 2 * hh * i / n]), k2 = calm ? n : Math.floor(p), w = q.slice(0, k2 + 1);
            if (k2 < n) w.push([lerp(q[k2][0], q[k2 + 1][0], p - k2), lerp(q[k2][1], q[k2 + 1][1], p - k2)]);
            a += edged(`M${w.map(([x, y]) => pt(x, y)).join("L")}`, c3, 3.4, 0, 1, F.seam) + q.slice(0, k2 + 1).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="${c3}" opacity="${F.seam.toFixed(2)}"/>`).join("");
          }
        }
        if (!calm && u >= 940 && u < 1640) for (const [s, c3] of [[-1, c1], [1, c2]]) for (let k2 = 0; k2 < 5; k2++) {
          const r = (RING + 12 * (k2 - 2)) * (1 - 0.55 * smooth(part(u, 1400, 1600))), y0 = Y + [-150, 40, 190, -60, 110][k2], x0 = X$1 + s * (70 + 54 * k2), late = 20 + 35 * (k2 * 2 % 5), q = smooth(part(u, 940 + late, 1240 + late)), op = 1 - part(u, 1500, 1620);
          const ring = `M${pt(X$1, Y - r)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${s > 0 ? 1 : 0} ${pt(X$1, Y + r)}`;
          if (q < 1) a += edged(`M${pt(x0, y0)}C${pt(x0 + s * 60, y0 - 90)} ${pt(X$1 + s * (140 + 16 * k2), Y - r - 70)} ${pt(X$1, Y - r)}`, c3, 3.6, smooth(part(q, 0.45, 1)), smooth(part(q, 0, 0.7)));
          a += edged(ring, c3, 3.6, 0, smooth(part(q, 0.45, 1)), op);
        }
        const sy = sign.cut ? Y - 30 : 0;
        if (!calm && u >= 1500 && e < 300) for (const [s, c3] of [[-1, c1], [1, c2]]) {
          const q = easeOut(part(u, 1500, 1700)), back2 = easeOut(part(e, 0, 280), 2), wave = 46 * (1 - back2) * Math.min(1, back2 * 6);
          if (sign.cut) a += e < 0 ? edged(`M${pt(X$1 + s * 970, sy)}H${(X$1 + s * 970 * (1 - q)).toFixed(1)}`, c3, 3.2) : edged(`M${pt(X$1 + s * 970, sy)}C${pt(X$1 + s * lerp(640, 970, back2), sy - s * wave)} ${pt(X$1 + s * lerp(320, 970, back2), sy + s * wave)} ${pt(X$1 + s * lerp(14, 970, back2), sy)}`, c3, 3.2 * (1 - back2 / 2));
          else if (s === (sign.a.dy < sign.b.dy ? -1 : 1)) {
            const low = Y - 130;
            a += e < 0 ? edged(`M${pt(X$1, -10)}V${(low * q).toFixed(1)}`, c3, 3.2) : edged(`M${pt(X$1, -10)}Q${pt(X$1 + wave, low * 0.45 * (1 - back2))} ${pt(X$1, Math.max(0, low * (1 - back2)))}`, c3, 3.2 * (1 - back2 / 2));
          }
        }
        under.innerHTML = svg(1920, 1080, a);
        const k = F.signK, sx = lerp(X$1, X$1 + (sign.x - 220) * CARD.w / 440, F.signHome), syy = lerp(Y, CARD.y + (sign.y - 390) * CARD.w / 440, F.signHome);
        [sign.a, sign.b].forEach((p, i) => {
          const el2 = parts[i], f = F.signOpen, turn = p.rest + (p.open - p.rest) * f;
          el2.style.opacity = String(F.sign);
          el2.style.visibility = F.sign > 4e-3 ? "visible" : "hidden";
          el2.style.transform = `translate(${(sx + (p.x - sign.x + p.dx * f) * k - p.ox * p.w).toFixed(1)}px, ${(syy + (p.y - sign.y + p.dy * f) * k - p.oy * p.h).toFixed(1)}px) rotate(${turn.toFixed(1)}deg) scale(${k.toFixed(4)})`;
          el2.style.filter = F.white > 0 ? `brightness(${(1 + F.white).toFixed(2)})` : "none";
        });
        const g = calm ? 0 : smooth(out), fx = lerp(X$1, hx, g), fy = lerp(CARD.y, hy, g) - 120 * Math.sin(Math.PI * g);
        place(card, fx, fy, lerp(F.cardK, 0.1, g), 26 * g, F.card * (1 - part(out, 0.92, 1)));
        const R = F.open * 900, wait = !calm && e < 340;
        mask(pic, wait ? `radial-gradient(circle at 50% 24%, transparent 78px, #000 80px, #000 ${Math.max(80, R - 46).toFixed(1)}px, transparent ${Math.max(81, R).toFixed(1)}px)` : windowAt(50, 24, R, 760));
        pic.style.opacity = wait && R < 100 ? "0" : "1";
        ink[0].style.clipPath = `inset(0 ${(100 - 50 * part(F.name, 0, 0.5)).toFixed(1)}% 0 0)`;
        ink[1].style.clipPath = `inset(0 ${(50 - 50 * part(F.name, 0.5, 1)).toFixed(1)}% 0 50%)`;
        flash.style.opacity = String(F.white);
        over1.innerHTML = svg(1920, 1080, calm || out > 0 ? "" : echo(e, X$1, CARD.y, CARD.w, 690, c1, c2) + sparks(e - 30, X$1, CARD.y, 32, 7, [mix(c1, "#ffffff", 0.2), mix(c2, "#ffffff", 0.2)], 260, 860));
        show(text, F.line, calm ? 0 : 8 * (1 - F.line));
        show(made, F.parts);
        show(next, 0.75 * part(t, toGame(BEAT, 3120) + 1200, toGame(BEAT, 3120) + 1700) * (1 - part(out, 0, 0.2)));
      };
    }
  };
}
const POWER = {
  three: { beat: { clip: 2040, hit: 1280 }, height: 725, y: 455, black: 0.8, sparks: 38, echoes: 2, flash: 500, small: 214, hero: 308, heroY: 610, dark: [1500, 1780], eyes: 1720, ready: 3300, leave: 440 },
  five: { beat: { clip: 2360, hit: 1480 }, height: 870, y: 453, black: 0.95, sparks: 54, echoes: 3, flash: 560, small: 165, hero: 222, heroY: 507, dark: [1750, 1900], eyes: 1880, ready: 3700, leave: 460 }
};
const X = 960;
const PLACES = { three: [[960, 215, 0], [519, 562, -4.5], [1414, 562, 5]], five: [[958, 166, 0], [1319, 400, 0], [1184, 780, 0], [737, 780, 0], [598, 400, 0]] };
const STAR = [0, 2, 4, 1, 3, 0];
const CELL = [586, 71];
const c = (P, at, name, db = 0) => ({ at: toGame(P.beat, at), name, db });
function setCues(full) {
  const P = full ? POWER.five : POWER.three;
  return full ? [
    c(P, 20, "blood-link", -1),
    c(P, 40, "dim", -8),
    c(P, 370, "card-out", -4),
    ...[1, 1.4, 1.8, 2.2, 2.6].map((db, i) => c(P, 620 + 96 * i, `star-${i + 1}`, db)),
    c(P, 1130, "blood-flow", -1),
    c(P, 1200, "blood-pulse-1"),
    c(P, 1330, "star-collapse", 3),
    c(P, 1460, "blood-pulse-1", 2),
    c(P, 1880, "eyes-open", 1),
    c(P, P.beat.clip, "hit-set5", 4),
    c(P, 2393, "world-wave", 3),
    c(P, 2920, "name-ink", 3),
    ...[3120, 3170, 3320, 3370, 3520].map((t, i) => c(P, t, `crown-drop-${i + 1}`, i < 3 ? 0 : 1))
  ] : [c(P, 20, "blood-link", -1), c(P, 40, "dim", -8), c(P, 460, "card-out", -3), c(P, 1080, "blood-flow", -4), ...[-3, -2, -1].map((db, i) => c(P, 1160 + 130 * i, `blood-pulse-${i + 1}`, db)), c(P, 1740, "eyes-open"), c(P, P.beat.clip, "hit-set3", 2), c(P, 2400, "name-ink")];
}
function setFrame(u, out, calm, full, n) {
  const P = full ? POWER.five : POWER.three, e = u - P.beat.clip, hit = e >= 0, away = 1 - smooth(out), give0 = full ? 1130 : 800, give1 = full ? 1750 : 1660, step = full ? 40 : 260, life = give1 - give0 - step * (n - 1);
  const small = Array.from({ length: n }, (_, i) => {
    const a = (full ? 50 : 100) + i * 60, q = part(u, a, a + (full ? 400 : 480)), g = give0 + i * step;
    return { k: calm ? 1 : lerp(0.15, 1, over(smooth(q), 0.8)), op: (calm ? part(u, a, a + 250) : part(q, 0, 0.2)) * (1 - smooth(part(u, g + life * 0.3, g + life))), give: part(u, g, g + life) };
  });
  const hero0 = full ? 920 : 300, rise = hit ? calm ? 1 : over(part(e, 0, 330), full ? 1.9 : 1.6) : 0, cardW = P.height * 440 / 780;
  let pulse = 0;
  if (!calm) for (let i = 0; i < 3; i++) pulse = Math.max(pulse, Math.sin(Math.PI * part(u, give0 + 60 + i * step * (full ? 5 : 1), give0 + 340 + i * step * (full ? 5 : 1))));
  const lid = smooth(part(u, P.eyes, P.eyes + 160)) * (full ? 1 - 0.75 * Math.sin(Math.PI * part(u, 2080, 2240)) + 0.35 * part(u, 2240, 2340) : 1);
  return {
    veil: smooth(part(u, 0, 350)) * away,
    black: P.black * smooth(part(u, P.dark[0] - 60, P.dark[1])) * (hit ? lerp(1, full ? 0.72 : 0, easeOut(part(e, 0, full ? 900 : 500))) : 1) * away,
    small,
    hero: smooth(part(u, hero0, hero0 + (full ? 320 : 440))),
    pulse,
    old: 1 - smooth(part(u, P.dark[0], P.dark[1])),
    eyes: hit ? 0 : lid,
    card: hit ? calm ? part(e, 0, 250) : 1 : part(u, P.dark[0], P.dark[1]),
    width: hit ? lerp(P.hero, cardW, rise) : P.hero,
    y: hit ? lerp(P.heroY, P.y, calm ? 1 : easeOut(part(e, 0, 200))) : P.heroY,
    open: hit ? calm ? 1 : easeOut(part(e, 20, 640), 2) : 0,
    glow: calm || !hit ? 0 : 0.42 * Math.sin(Math.PI * part(e, -P.flash * 0.25, P.flash)),
    title: part(e, full ? 550 : 250, full ? 1e3 : 650) * (1 - part(out, 0, 0.3)),
    name: calm ? part(e, 0, 250) : part(e, full ? 400 : 340, full ? 840 : 740),
    text: easeOut(part(e, full ? 800 : 450, full ? 1300 : 750)) * (1 - part(out, 0, 0.3)),
    star: full ? part(u, 620, 1100) : 0,
    ring: full && !calm ? part(e, 20, 1740) : 0
  };
}
function setMoment(j) {
  const P = j.full ? POWER.five : POWER.three, col = FORM_COLOR[j.group.id], light = mix(col, "#ffffff", 0.35), spots = PLACES[j.full ? "five" : "three"], relics = j.relics.slice(0, spots.length), eyes = FORM_EYES[j.hero][j.group.id];
  const ready = j.lead + toGame(P.beat, P.ready), old = j.full ? formFace(j.group, j.hero, false, j.drawn) : heroFace(RELIC_HERO_BY_ID[j.hero]), fresh = formFace(j.group, j.hero, j.full, j.drawn);
  return {
    set: j.group.id,
    full: j.full,
    cls: `rx-fx rx-fx-set${j.full ? " rx-fx-five" : ""}`,
    ready,
    dead: j.lead + 250,
    leave: P.leave,
    cues: setCues(j.full).map((q) => ({ ...q, at: q.at + j.lead })),
    build(root, calm) {
      const veil = h("div", "rx-fx-veil", root), black = h("div", "rx-fx-black", root), m = stage(root), W = P.height * 440 / 780;
      const under = h("div", "rx-fx-lines", m), hold = (f, w) => {
        const at = h("div", "rx-fx-at", m);
        return { at, kc: drawCard(at, f, w) };
      };
      const small = relics.map((r) => hold(relicFace(r), P.small)), before = hold(old, P.hero), tint = h("div", "rx-fx-tint", before.kc);
      tint.style.setProperty("--c", col);
      const flows = h("div", "rx-fx-lines", m), after = hold(fresh, W), kc = after.kc, art = kc.children[0], ink = kc.children[fresh.file ? 1 : 0];
      const night = h("div", "rx-fx-night"), win = h("div", "rx-fx-win");
      kc.insertBefore(night, kc.children[0]);
      if (fresh.file) {
        kc.insertBefore(win, art);
        win.appendChild(art);
      }
      const glow = h("div", "rx-fx-tint", kc), over1 = h("div", "rx-fx-lines", m);
      glow.style.setProperty("--c", light);
      const title = h("div", "rx-fx-title", m);
      title.style.top = j.full ? "922px" : "50px";
      title.innerHTML = lettersSvg(j.full ? FX_TEXT.set5 : FX_TEXT.set3, j.full ? 30 : 34, j.full ? light : "#e6e4ee");
      const text = h("div", "rx-fx-text", m), head = h("b", "", text);
      text.style.top = j.full ? "946px" : "838px";
      if (j.button) h("kbd", "", head, KEYS.form).style.color = light;
      h("span", "", head, j.line);
      h("p", "", text, j.group.formText[j.full ? 1 : 0]);
      const next = h("div", "rx-fx-next", m, FX_TEXT.next);
      const [ex, ey, fx, fy] = eyes, mx = (ex + fx) / 8.8, my = (ey + fy) / 15.6;
      let left = false;
      return (t0, out) => {
        const t = Math.max(0, t0 - j.lead), u = toClip(P.beat, t), e = u - P.beat.clip, F = setFrame(u, out, calm, j.full, relics.length);
        if (out > 0 && !left) {
          left = true;
          j.stems.play("card-fly", -1);
          if (j.full) j.stems.play("world-return");
          j.stems.play("form-ready", j.full ? 2 : 0);
        }
        veil.style.opacity = String(F.veil);
        black.style.opacity = String(F.black);
        let a = "", b = "", o = "";
        if (j.full && relics.length === 5 && F.star > 0 && e < 0) {
          const close = calm ? 0 : smooth(part(u, 1130, 1750)), q = STAR.map((i) => [lerp(spots[i][0], X, close), lerp(spots[i][1], P.heroY, close)]), d = `M${q.map(([x, y]) => pt(x, y)).join("L")}`;
          a += edged(d, col, 3.2, 0, calm ? 1 : F.star, 1 - part(u, 1600, 1780));
        }
        small.forEach((s, i) => {
          const q = F.small[i], [x, y, turn] = spots[i], g2 = calm ? 1 : easeOut(q.k, 2);
          place(s.at, lerp(X, x, g2), lerp(P.heroY, y, g2), q.k, turn, q.op);
          if (!calm) b += flow(q.give, x, y, X, P.heroY, 6, 11 + i, colorOf(relics[i]));
        });
        if (F.ring > 0 && F.ring < 1) {
          const r = easeOut(F.ring, 2) * 1500;
          a += stroke(`M${pt(X - r, 700)}A${pt(r, r * 0.42)} 0 1 0 ${pt(X + r, 700)}A${pt(r, r * 0.42)} 0 1 0 ${pt(X - r, 700)}`, col, 4 * (1 - F.ring) + 1, 0, 1, (1 - F.ring) ** 0.7);
        }
        under.innerHTML = svg(1920, 1080, a);
        flows.innerHTML = svg(1920, 1080, b);
        place(before.at, X, P.heroY + (calm ? 0 : 40 * (1 - F.hero)), calm ? 1 : lerp(0.6, 1, F.hero), 0, F.hero * F.old);
        tint.style.opacity = String(Math.round(F.pulse * 32) / 100);
        const g = calm ? 0 : smooth(out), k = lerp(F.width / W, 0.1, g);
        place(after.at, lerp(X, CELL[0], g), lerp(F.y, CELL[1], g), k, 0, F.card * (1 - part(out, 0.92, 1)));
        night.style.opacity = String(e >= 0 ? 1 - easeOut(part(e, 0, 120)) : j.full ? 1 : 0.55);
        if (fresh.file) mask(win, e >= 0 ? windowAt(mx, my, F.open * W * 2.1, W * 1.9) : F.eyes <= 0.01 ? "linear-gradient(transparent, transparent)" : [[ex, ey], [fx, fy]].map(([x, y]) => `radial-gradient(ellipse ${(40 * W / 440).toFixed(1)}px ${(21 * W * F.eyes / 440).toFixed(1)}px at ${(x / 4.4).toFixed(1)}% ${(y / 7.8).toFixed(1)}%, #000 72%, transparent)`).join(", "));
        ink.style.clipPath = e < 0 ? "inset(0 0 100% 0)" : fresh.file ? wipe(F.name) : "none";
        glow.style.opacity = String(Math.round(F.glow * 1e3) / 1e3);
        if (!calm && out <= 0) {
          for (let i = 0; i < P.echoes; i++) o += echo(e, X, P.y, W, P.height, light, light, i);
          o += sparks(e - 20, X, P.y, P.sparks, j.full ? 5 : 3, [light, col], j.full ? 330 : 280, j.full ? 1050 : 900, 640, 1, 0.75);
          if (j.full) relics.forEach((r, i) => {
            const s = 600 + [0, 50, 200, 250, 400][i], q = part(e, s, s + 260), ang = ((i - 2) * 34 - 90) * (Math.PI / 180), dx = X + Math.cos(ang) * 128, dy = P.y - 246 + Math.sin(ang) * 128, y = lerp(dy - 220, dy, q * q), op = part(q, 0, 0.2) * (1 - part(e, s + 700, s + 1100));
            if (op > 0) o += `<path d="M${pt(dx, y - 13)}C${pt(dx + 3, y - 5)} ${pt(dx + 8, y - 1)} ${pt(dx + 8, y + 5)}A8 8 0 0 1 ${pt(dx - 8, y + 5)}C${pt(dx - 8, y - 1)} ${pt(dx - 3, y - 5)} ${pt(dx, y - 13)}Z" fill="${colorOf(r)}" stroke="#0a0c16" stroke-width="3" opacity="${op.toFixed(2)}"/>`;
          });
        }
        over1.innerHTML = svg(1920, 1080, o);
        title.style.opacity = F.title > 0 ? "1" : "0";
        title.style.clipPath = wipe(F.title);
        show(text, F.text, calm ? 0 : 8 * (1 - F.text));
        show(next, 0.75 * part(t0, ready + 1200, ready + 1700) * (1 - part(out, 0, 0.2)));
      };
    }
  };
}
export {
  chestMoment,
  fusionMoment,
  setMoment
};
