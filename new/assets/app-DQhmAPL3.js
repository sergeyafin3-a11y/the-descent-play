var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { s as specialCooldown01, M as MOVE, A as AI_SPECIAL, R as RELIC_BY_ID, F as FORM_NEED, a as RELIC_GROUP_BY_ID, f as formOf, m as maxRank, S as STAT_CARD_BY_ID, b as strong, G as Group, B as BoxGeometry, C as CircleGeometry, c as ConeGeometry, d as MeshLambertMaterial, e as SphereGeometry, D as DodecahedronGeometry, I as IcosahedronGeometry, g as RingGeometry, h as Mesh, i as CapsuleGeometry, E as EXTRA_WEAPONS, j as blood, Q as Quaternion, V as Vector3, t as tiltToGround, k as ENEMY_TINT, l as SIM_DT, n as InstancedMesh, o as DynamicDrawUsage, p as InstancedBufferAttribute, q as Matrix4, r as Color, u as MeshBasicMaterial, v as CylinderGeometry, T as TetrahedronGeometry, O as OctahedronGeometry, w as BufferGeometry, x as Float32BufferAttribute, y as DoubleSide, z as BackSide, H as TorusGeometry, J as AdditiveBlending, K as hexColor, L as h, N as relicOffers, P as cardId, U as canRisk, W as relicRisk, X as relicReroll, Y as relicPick, Z as toggleStar, _ as relicBlock, $ as chooseRelic, a0 as moveFocus, a1 as clock, a2 as big, a3 as RELIC_HEROES, a4 as runContent, a5 as TEST_MODE, a6 as rankUp, a7 as gainCurse, a8 as gainRelic, a9 as RELIC_HERO_BY_ID, aa as selectRelicHero } from "./index-BtcexTvD.js";
const roman = (n) => ["", "I", "II", "III"][n] ?? String(n);
function relicTexts(w, d) {
  const o = d.weapon?.[w.relics.hero.weapon.id];
  return { text: o?.text ?? d.text, ranks: o?.ranks ?? d.ranks };
}
function relicView(w, h2) {
  const S2 = w.relics, d = h2.def, max = maxRank(d), { text, ranks } = relicTexts(w, d);
  return {
    ranks,
    id: d.id,
    no: d.no,
    name: d.name,
    short: d.short,
    rank: h2.rank,
    maxRank: max,
    tier: d.tier,
    slot: d.slot,
    group: d.group ?? null,
    glyph: d.glyph,
    color: d.color,
    text,
    now: ranks[h2.rank - 1] ?? "",
    next: h2.rank < max ? ranks[h2.rank] ?? null : null,
    price: d.price ?? null,
    star: S2.stars.includes(d.id),
    blocked: S2.blocked.has(d.id)
  };
}
function groupView(w, id) {
  const S2 = w.relics, g = RELIC_GROUP_BY_ID[id], count = S2.countOf(id), stage = S2.form(id);
  return { id, name: g.name, form: g.form, play: g.play, count, need: count < FORM_NEED[0] ? FORM_NEED[0] : FORM_NEED[1], stage, color: g.color, glyph: g.glyph, formText: relicTexts(w, formOf(id)).ranks };
}
function relicsHud(w) {
  const S2 = w.relics, st = S2.st, wi = w.weapons[0];
  const gauges = [];
  const button = [];
  for (const s of Object.values(st)) {
    s.gauges?.(w, gauges);
    s.button?.(w, button);
  }
  return {
    relics: S2.owned.map((h2) => relicView(w, h2)),
    curses: S2.curses.map((h2) => relicView(w, h2)),
    artifact: S2.artifact ? relicView(w, S2.artifact) : null,
    special: { name: S2.hero.weapon.special.name, cd01: wi ? Math.max(0, Math.min(1, specialCooldown01(wi))) : 0, color: S2.hero.weapon.color },
    groups: S2.groups.map((id) => groupView(w, id)),
    gauges,
    button,
    xp: w.player.xp,
    xpNeed: w.player.xpToNext,
    blocks: S2.blocks,
    rerolls: S2.rerolls,
    riskAt: S2.riskAt
  };
}
const countOf = (n, of) => n > of ? String(n) : `${n} из ${of}`;
function relicFound(w, id, rank = 1) {
  const def = RELIC_BY_ID[id];
  if (!def) return null;
  const g = def.slot === "form" ? void 0 : def.group, count = g ? w.relics.owned.filter((h2) => h2.def.group === g).findIndex((h2) => h2.def.id === id) + 1 : 0;
  return { relic: relicView(w, { def, rank }), group: g ? groupView(w, g) : null, count, of: count <= FORM_NEED[0] ? FORM_NEED[0] : FORM_NEED[1] };
}
const shareOf = (left, total) => total > 0 ? Math.max(0, Math.min(1, left / total)) : 0;
function fightView(w) {
  const p = w.player, S2 = w.relics, wi = w.weapons[0], b = w.boss ?? w.miniboss, buttons = [];
  for (const s of Object.values(S2.st)) s.button?.(w, buttons);
  const a = S2.artifact, ab = a && buttons.find((x) => x.id === a.def.id);
  const f2 = buttons.filter((x) => x.id !== a?.def.id).sort((x, y) => x.left - y.left)[0];
  return {
    level: p.level,
    hp: Math.max(0, p.hp),
    maxHp: p.stats.maxHp,
    shield: p.shield,
    xp01: shareOf(p.xp, p.xpToNext),
    dash: { n: p.dashCharges, max: p.stats.dashCharges, rest: shareOf(p.dashRecharge, p.dashRechargeOverride > 0 ? p.dashRechargeOverride : MOVE.dashRecharge) },
    time: w.time,
    floor: w.floor,
    gold: Math.floor(w.gold),
    special: { left: wi ? Math.max(0, wi.specialCd) / Math.max(0.01, w.fx.cdMul) : 0, cd01: wi ? specialCooldown01(wi) : 0, again: S2.shots.list.some((s) => s.kind === "bigOrb" && !s.r && s.life > 0) },
    form: f2 ? { id: f2.id, left: f2.left, cd01: shareOf(f2.left, f2.total) } : null,
    artifact: a ? { relic: a.def, left: ab?.left ?? 0, cd01: ab ? shareOf(ab.left, ab.total) : 0 } : null,
    boss: b ? { name: b.name, hp01: Math.max(0, Math.min(1, b.hp01)) } : null,
    items: S2.owned.map((h2) => h2.def)
  };
}
function mapView(w) {
  const D = w.descent, E = w.enemies, V = w.victory, p = w.player;
  if (D.phase === "falling") return null;
  let boss = null, most = 0;
  if (w.boss || w.miniboss) for (let k = 0; k < E.count; k++) {
    const e = E.active[k];
    if (E.ai[e] === AI_SPECIAL && E.maxHp[e] > most) {
      most = E.maxHp[e];
      boss = { x: E.x[e], z: E.z[e] };
    }
  }
  const v = p.vel, run = Math.hypot(v.x, v.z) > 1, dx = run ? v.x : -Math.sin(w.input.yaw), dz = run ? v.z : -Math.cos(w.input.yaw);
  return {
    chests: w.objects.list.filter((o) => o.kind === "chest" && o.uses > 0 && o.goneT < 0).map((o) => ({ x: o.x, z: o.z })),
    exit: boss ? null : V.active ? { x: V.x, z: V.z } : D.phase === "pit" ? { x: D.pitX, z: D.pitZ } : { x: w.terrain.arena.x, z: w.terrain.arena.z },
    boss,
    hero: { x: p.pos.x, z: p.pos.z, angle: Math.atan2(dx, -dz) }
  };
}
function mapIsland(w) {
  const T = w.terrain, R = T.edgeRadius, N = 72, trees = [];
  for (const d of T.decorations) if ((d.kind === "tree" || d.kind === "pine") && trees.length < 9 && trees.every((t) => Math.hypot(t.x - d.x, t.z - d.z) > 34)) trees.push({ x: d.x, z: d.z });
  return {
    rim: Array.from({ length: N }, (_, k) => {
      const i = Math.round(k / N * R.length) % R.length, a = i / R.length * Math.PI * 2;
      return { x: Math.cos(a) * R[i], z: Math.sin(a) * R[i] };
    }),
    arena: { ...T.arena },
    trees,
    biome: T.biome
  };
}
function runStats(w) {
  const p = w.player, s = p.stats, H = w.relics.hero, more = (v) => `${v < 0 ? "−" : "+"}${Math.abs(Math.round(v * 100))}%`;
  return [
    { name: "Здоровье", value: `${Math.ceil(p.hp)} / ${Math.round(s.maxHp)}` },
    { name: "Урон", value: more(s.damage - 1) },
    { name: "Темп атаки", value: more(s.attackSpeed - 1) },
    { name: "Шанс крита", value: `${Math.round(s.critChance * 100)}%` },
    { name: "Скорость", value: more(s.moveSpeed * MOVE.walkSpeed / H.speed - 1) },
    { name: "Броня", value: String(Math.round(s.armor)) },
    { name: "Убито врагов", value: spaced(w.kills) }
  ];
}
const spaced = (n) => String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
function hudCard(w, c) {
  if (c.type === "stat") {
    const n = w.relics.statCards.get(c.stat.id) ?? 0;
    return { type: "stat", relic: null, id: c.stat.id, name: c.stat.name, glyph: c.stat.glyph, color: STAT_COLOR, text: "", now: n > 0 ? strong(c.stat.text, n) : "", next: c.stat.text, rank: 0, maxRank: 0, star: false, group: null };
  }
  const v = relicView(w, { def: c.relic, rank: c.rank });
  return { type: "relic", relic: v, id: v.id, name: v.name, glyph: v.glyph, color: v.color, text: v.text, now: v.ranks[c.rank - 2] ?? "", next: v.now, rank: c.rank, maxRank: v.maxRank, star: v.star, group: v.group ? groupView(w, v.group) : null };
}
const STAT_COLOR = 16767370;
function hudStatCards(w) {
  return [...w.relics.statCards].map(([id, n]) => {
    const c = STAT_CARD_BY_ID[id];
    return { id, name: c.name, glyph: c.glyph, total: strong(c.text, n) };
  });
}
const UP = new Vector3(0, 1, 0), FLAT = new Quaternion();
const M = new Matrix4(), P = new Vector3(), Q = new Quaternion(), Q2 = new Quaternion(), S = new Vector3(), COL = new Color();
const SIDE = new Vector3(1, 0, 0);
class Pool {
  constructor(geo, mat, cap, order = 0) {
    __publicField(this, "mesh");
    __publicField(this, "n", 0);
    this.cap = cap;
    this.mesh = new InstancedMesh(geo, mat, cap);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
  }
  add(x, y, z, q, sx, sy, sz, color, light = 1) {
    if (this.n >= this.cap) return;
    M.compose(P.set(x, y, z), q, S.set(sx, sy, sz)).toArray(this.mesh.instanceMatrix.array, this.n * 16);
    COL.setHex(color);
    if (light !== 1) COL.multiplyScalar(light);
    COL.toArray(this.mesh.instanceColor.array, this.n * 3);
    this.n++;
  }
  flush() {
    this.mesh.count = this.n;
    this.mesh.visible = this.n > 0;
    if (this.n > 0) {
      this.mesh.instanceMatrix.needsUpdate = true;
      this.mesh.instanceColor.needsUpdate = true;
    }
    this.n = 0;
  }
}
function crescent() {
  const pos = [], idx = [], n = 16, half = 1.25;
  for (let i = 0; i <= n; i++) {
    const a = -half + 2 * half * i / n, k = Math.cos(a / half * (Math.PI / 2)), x = Math.sin(a), z = 0.55 - Math.cos(a);
    pos.push(x, -0.55 * k, z, x * 1.05, 0.05 * k, z - 0.22 * k, x * 0.96, 0.7 * k, z + 0.05 * k);
    if (i < n) for (const o of [0, 1]) {
      const q = i * 3 + o;
      idx.push(q, q + 1, q + 3, q + 1, q + 4, q + 3);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function arrowGeo() {
  const g = new ConeGeometry(0.07, 1.5, 5);
  g.rotateX(-Math.PI / 2);
  return g;
}
function kunaiGeo() {
  const g = new OctahedronGeometry(0.5);
  g.scale(0.28, 0.12, 1.5);
  return g;
}
const basic = (o = {}) => new MeshBasicMaterial({ color: 16777215, ...o });
const glass = (opacity) => basic({ transparent: true, opacity, depthWrite: false, side: DoubleSide });
const SHOTS = {
  arrow: { geo: arrowGeo, mat: () => basic(), size: (s) => 0.7 + s.radius * 0.9, trail: 0.06, width: 0.07, spin: 0 },
  orb: { geo: () => new IcosahedronGeometry(0.28, 1), mat: () => new MeshLambertMaterial({ emissive: 6965904, flatShading: true }), size: (s) => 0.6 + s.radius, trail: 0.09, width: 0.2, spin: 5 },
  bigOrb: { geo: () => new IcosahedronGeometry(1, 1), mat: () => new MeshLambertMaterial({ emissive: 4862064, flatShading: true }), size: (s) => s.radius, trail: 0, width: 0, spin: 4 },
  arc: { geo: crescent, mat: () => glass(0.72), size: (s) => Math.max(0.8, s.radius * 1.2), trail: 0, width: 0, spin: 0 },
  kunai: { geo: kunaiGeo, mat: () => basic(), size: () => 1, trail: 0.05, width: 0.1, spin: 0 },
  splinter: { geo: () => {
    const g = new TetrahedronGeometry(0.24);
    g.scale(0.7, 0.7, 1.7);
    return g;
  }, mat: () => basic(), size: (s) => 0.7 + s.radius * 0.6, trail: 0.04, width: 0.08, spin: 9 },
  stone: { geo: () => new DodecahedronGeometry(0.5), mat: () => new MeshLambertMaterial({ flatShading: true }), size: (s) => Math.max(0.8, s.radius * 1.6), trail: 0, width: 0, spin: 6 },
  coin: { geo: () => {
    const g = new CylinderGeometry(0.24, 0.24, 0.07, 10);
    g.rotateZ(Math.PI / 2);
    return g;
  }, mat: () => new MeshLambertMaterial({ emissive: 6965760 }), size: () => 1, trail: 0.03, width: 0.08, spin: 12 }
};
const KINDS = Object.keys(SHOTS);
class RelicsView {
  constructor() {
    __publicField(this, "group", new Group());
    __publicField(this, "shots", {});
    __publicField(this, "trails", new Pool(new BoxGeometry(1, 1, 1), glass(0.4), 700, 3));
    __publicField(this, "rings");
    __publicField(this, "discs", new Pool(new CircleGeometry(1, 28).rotateX(-Math.PI / 2), glass(0.42), 200, 1));
    __publicField(this, "spikes", new Pool(new ConeGeometry(0.1, 0.8, 4).translate(0, 0.3, 0), new MeshLambertMaterial(), 900));
    __publicField(this, "domes", new Pool(new SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), glass(0.2), 24, 4));
    __publicField(this, "shell");
    __publicField(this, "shellMat", basic({ transparent: true, opacity: 0.5, depthWrite: false, side: BackSide }));
    __publicField(this, "time", 0);
    this.group.name = "relics";
    for (const k of KINDS) {
      this.shots[k] = new Pool(SHOTS[k].geo(), SHOTS[k].mat(), k === "bigOrb" ? 40 : 700, 2);
      this.group.add(this.shots[k].mesh);
    }
    const ring = new RingGeometry(0.95, 1, 48);
    ring.rotateX(-Math.PI / 2);
    this.rings = new Pool(ring, glass(0.85), 400, 2);
    this.shell = new Mesh(new CapsuleGeometry(0.8, 0.7, 4, 14).translate(0, 1, 0), this.shellMat);
    this.shell.visible = false;
    this.shell.renderOrder = 5;
    this.group.add(this.trails.mesh, this.rings.mesh, this.discs.mesh, this.spikes.mesh, this.domes.mesh, this.shell);
    Object.assign(EXTRA_WEAPONS, { archerBow: bowModel, mageStaff: staffModel, ninjaKatana: katanaModel });
    const wounds = Reflect.get(blood, "woundsOf");
    if (wounds) ENEMY_TINT.red = (w, e) => {
      const n = Number(wounds(w, e));
      return n > 0 ? Math.min(1, 0.4 + n * 0.15) : 0;
    };
  }
  clear() {
    for (const p of this.pools()) p.flush();
    this.shell.visible = false;
  }
  pools() {
    return [...KINDS.map((k) => this.shots[k]), this.trails, this.rings, this.discs, this.spikes, this.domes];
  }
  update(w, pos, alpha, dt) {
    this.time += dt;
    const R = w.relics;
    if (R.on && !w.terrain.voidAll) {
      this.fly(w, alpha);
      this.zones(w);
      this.aim(w);
    }
    for (const k of KINDS) this.shots[k].flush();
    this.trails.flush();
    this.rings.flush();
    this.discs.flush();
    this.spikes.flush();
    this.domes.flush();
    const on = R.on && w.player.alive && (R.guard.left > 0 || R.guard.rest > 0), white = R.guard.left > 0;
    this.shell.visible = on;
    if (on) {
      const k = (w.player.sizeScale > 0 ? w.player.sizeScale : 1) * (white ? 1.06 + 0.04 * Math.sin(this.time * 24) : 1);
      this.shell.position.copy(pos);
      this.shell.scale.setScalar(k);
      this.shellMat.color.setHex(white ? 16777215 : 5922926);
      this.shellMat.opacity = white ? 0.5 : 0.3;
    }
  }
  fly(w, alpha) {
    const back = (1 - alpha) * SIM_DT;
    for (const s of w.relics.shots.list) {
      const D = SHOTS[s.kind], k = D.size(s) * (1 + s.grow * s.flown * 0.5), x = s.x - s.dx * s.speed * back, z = s.z - s.dz * s.speed * back;
      Q.setFromAxisAngle(UP, Math.atan2(-s.dx, -s.dz));
      if (D.trail > 0) {
        const l = Math.min(s.flown, s.speed * D.trail + 0.3);
        this.trails.add(x - s.dx * l * 0.5, s.y, z - s.dz * l * 0.5, Q, D.width * k, D.width * k, l, s.color);
      }
      if (D.spin > 0) Q.multiply(Q2.setFromAxisAngle(SIDE, -this.time * D.spin * (s.kind === "bigOrb" ? s.speed / 6 : 1)));
      this.shots[s.kind].add(x, s.y, z, Q, k, k, k, s.kind === "coin" ? 16765514 : s.color, s.kind === "arrow" ? 1.15 : 1);
      if (s.lob > 0) this.ring(w, s.x + s.dx * s.speed * s.life, s.z + s.dz * s.speed * s.life, Math.max(0.6, s.blast), s.color);
      if (s.roll > 0) {
        this.ring(w, x, z, s.roll, s.color);
        if (!s.r) this.ring(w, x, z, s.blast, s.color, 0.55);
      }
    }
  }
  ring(w, x, z, r2, color, light = 1) {
    const g = w.terrain.rawHeight(x, z), up = tiltToGround(w, x, z, g, r2, Q2);
    this.rings.add(x, g + 0.12 + up, z, Q2, r2, 1, r2, color, light);
  }
  aim(w) {
    const R = w.relics, A = R.aim;
    if (!A.on || R.hero.id !== "mage" || !w.player.alive || w.state !== "playing") return;
    const r2 = (R.hero.weapon.explodeRadius ?? 3) * w.player.stats.area * (R.combo > 0 ? 1.5 : 1);
    this.rings.add(A.x, A.y + 0.14 + tiltToGround(w, A.x, A.z, A.y, r2, Q2), A.z, Q2, r2, 1, r2, 15260927);
    this.discs.add(A.x, A.y + 0.14, A.z, FLAT, 0.16, 1, 0.16, 16777215);
  }
  zones(w) {
    for (const z of w.relics.zones.list) {
      const r2 = z.radius * Math.min(1, z.t / 0.3 + 0.15, (z.total - z.t) / 0.12 + 0.3), up = tiltToGround(w, z.x, z.z, z.y, r2, Q2), y = z.y + 0.07 + up;
      if (z.look === "dome") {
        this.domes.add(z.x, z.y, z.z, FLAT, r2, r2, r2, z.color);
        this.rings.add(z.x, y + 0.03, z.z, Q2, r2, 1, r2, z.color);
        continue;
      }
      const pulse = z.look === "hot" ? 0.85 + 0.25 * Math.sin(this.time * 9 + z.x) : 1;
      const color = z.look === "blood" ? 10096418 : z.look === "hot" ? 16738842 : z.color;
      this.discs.add(z.x, y, z.z, Q2, r2, 1, r2, color, pulse);
      this.rings.add(z.x, y + 0.02, z.z, Q2, r2, 1, r2, z.look === "hot" ? 16760906 : z.look === "blood" ? 14698602 : z.color, pulse);
      if (z.look !== "needles") continue;
      const n = Math.min(26, Math.round(5 + r2 * r2 * 1.6));
      for (let k = 0; k < n; k++) {
        const a = k * 2.4 + z.x, d = r2 * 0.93 * Math.sqrt((k + 0.5) / n), x = z.x + Math.cos(a) * d, q = z.z + Math.sin(a) * d;
        this.spikes.add(x, w.terrain.rawHeight(x, q), q, FLAT, 1, 0.8 + 0.4 * (k * 7 % 5) / 4, 1, z.color);
      }
    }
  }
}
function once(make) {
  let m = null;
  return () => (m ?? (m = make())).clone();
}
const lambert = (color, emissive = 0) => new MeshLambertMaterial({ color, emissive });
function put(g, geo, mat, y, z = 0) {
  const m = new Mesh(geo, mat);
  m.position.set(0, y, z);
  m.castShadow = true;
  g.add(m);
  return m;
}
const katanaModel = once(() => {
  const g = new Group(), steel = lambert(15265526, 2764856);
  put(g, new CylinderGeometry(0.035, 0.035, 0.34, 6), lambert(2759200), 0.05);
  put(g, new CylinderGeometry(0.11, 0.11, 0.03, 8), lambert(14200912), 0.23);
  for (let k = 0; k < 4; k++) put(g, new BoxGeometry(0.022, 0.36, 0.075 - k * 6e-3), steel, 0.42 + k * 0.33, 0.014 * k * k).rotation.x = 0.05 + k * 0.045;
  return g;
});
const bowModel = once(() => {
  const g = new Group(), wood = lambert(9067052);
  const arc = new TorusGeometry(0.72, 0.035, 5, 16, 2.1);
  arc.rotateZ(Math.PI / 2 - 1.05);
  arc.rotateY(Math.PI / 2);
  put(g, arc, wood, -0.42);
  put(g, new BoxGeometry(0.012, 0.012, 1.25), basicLine, -0.06);
  put(g, new CylinderGeometry(0.05, 0.05, 0.2, 6).rotateX(Math.PI / 2), lambert(14205072), 0.3);
  return g;
});
const basicLine = new MeshBasicMaterial({ color: 16052448 });
const staffModel = once(() => {
  const g = new Group();
  put(g, new CylinderGeometry(0.035, 0.05, 1.5, 6), lambert(4864604), 0.45);
  put(g, new TorusGeometry(0.17, 0.03, 5, 12, 4.6), lambert(14200912), 1.34);
  put(g, new OctahedronGeometry(0.13), new MeshBasicMaterial({ color: 14203135 }), 1.34);
  const glow = put(g, new IcosahedronGeometry(0.25, 1), new MeshBasicMaterial({ color: 11832575, transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false }), 1.34);
  glow.castShadow = false;
  return g;
});
const ART = "hud/";
const KEYS = { special: "ПКМ", form: "F", artifact: "R", dash: "Shift" };
const INK = "#11162a", BONE = "#f6edd6", FIELD = "#161d38";
const DRAWN = /* @__PURE__ */ new Set([1, 2, 3, 4, 5, 6, 7, 8, 17, 18, 19, 20, 21, 22, 23, 24, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 75, 76, 77, 79, 89, 97, 99, 105, 208, 229, 231]);
const CURSE_ART = { leadBones: "c01", leakyPocket: "c03", foreignRhythm: "c04", hunger: "c05", soapSoles: "c13", bigHead: "c16" };
function artOf(r2) {
  return r2.slot === "curse" ? CURSE_ART[r2.id] ?? null : DRAWN.has(r2.no) ? `i${String(r2.no).padStart(3, "0")}` : null;
}
const TEAL = { light: "#c4f0e4", mid: "#48bba9", field: "#21575e", text: "#7fcfc3" };
const AMBER = { light: "#ffe7a0", mid: "#f0a63c", field: "#573f2e", text: "#f6c277" };
const GROUP_HUE = {
  fall: { light: "#d3dafc", mid: "#8f9cf5", field: "#3a4272", text: "#b1baf8" },
  rush: TEAL,
  blood: { light: "#f9baba", mid: "#f04b4b", field: "#582939", text: "#f58383" },
  thorns: { light: "#deeabb", mid: "#a8c84a", field: "#424f3a", text: "#c4d980" }
};
const RARITY = {
  simple: { frame: "#8e9ab3", text: "#c9d0da", name: "Простая" },
  rare: { frame: "#6fc3f7", text: "#6fc3f7", name: "Редкая" },
  legendary: { frame: "#ffb93a", text: "#ffc23d", name: "Легендарная" },
  cursed: { frame: "#d83a56", text: "#ff8a9a", name: "Проклятая" }
};
const rarityOf = (r2) => r2.slot === "cursed" ? RARITY.cursed : RARITY[r2.tier];
const f$1 = (v) => String(Math.round(v * 100) / 100);
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const poly = (...p) => `M${p.map(([x, y]) => `${f$1(x)} ${f$1(y)}`).join("L")}Z`;
const shape = (d, fill, more = "") => `<path d="${d}" fill="${fill}"${more}/>`;
const contour = (d, w = 1.75, c = INK, join = "miter") => shape(d, c, ` stroke="${c}" stroke-width="${f$1(w * 2)}" stroke-linejoin="${join}" stroke-miterlimit="3"`);
const image = (file, x, y, w, h2, more = "") => `<image href="${ART}${file}.webp" x="${f$1(x)}" y="${f$1(y)}" width="${f$1(w)}" height="${f$1(h2)}"${more}/>`;
const at = (x, y, body, more = "") => `<g transform="translate(${f$1(x)} ${f$1(y)})${more}">${body}</g>`;
function label(s, x, y, size, color, weight = 700, anchor = "start", ink = 0, more = "") {
  return `<text x="${f$1(x)}" y="${f$1(y + size * 0.35)}" font-size="${f$1(size)}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}"${ink > 0 ? ` stroke="${INK}" stroke-width="${f$1(ink * 2)}" stroke-linejoin="round" paint-order="stroke"` : ""}${more}>${escapeText(s)}</text>`;
}
const svg = (w, h2, body, box = `0 0 ${w} ${h2}`) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h2}">${body}</svg>`;
function hex(w) {
  const x = w / 2, y = w / Math.sqrt(3);
  return poly([0, -y], [x, -y / 2], [x, y / 2], [0, y], [-x, y / 2], [-x, -y / 2]);
}
function initials(name) {
  const w = name.split(/[\s-]+/).filter((x) => x.length > 2);
  return (w.length > 1 ? w[0][0] + w[1][0] : name.slice(0, 2)).toUpperCase();
}
function picture(r2, s) {
  const file = artOf(r2), w = s * (96 / 87), h2 = s * (108 / 87);
  return file ? image(file, -w / 2, -h2 / 2, w, h2) : label(initials(r2.name), 0, 0, s * 0.36, "#d3daee", 700, "middle");
}
function relicSign(r2, s, fresh = false) {
  if (r2.slot === "curse") return curseSign(r2, s);
  const c = rarityOf(r2), k = s / 87;
  return (fresh ? shape(hex(s + 9.1), INK) + shape(hex(s + 6.1), "#ffffff") : "") + contour(hex(s), Math.max(1.2, 3 * k)) + shape(hex(s), c.frame) + shape(hex(s - 15 * k), r2.slot === "cursed" ? "#371a33" : FIELD) + picture(r2, s);
}
function curseSign(r2, s) {
  const k = s / 87, p = (d) => poly([-43.5 + d, -49 + d * 1.5], [-22, -39 + d], [22, -39 + d], [43.5 - d, -49 + d * 1.5], [43.5 - d, 27 - d * 0.4], [0, 50 - d * 1.15], [-43.5 + d, 27 - d * 0.4]);
  return `<g transform="scale(${f$1(k)})">${contour(p(0), 3)}${shape(p(0), "#a0449f")}${shape(p(8), "#371a33")}</g>${picture(r2, s)}`;
}
function relicSvg(r2, s) {
  const w = Math.ceil(s * 1.12), h2 = Math.ceil(s * 1.28);
  return svg(w, h2, relicSign(r2, s), `${-w / 2} ${-h2 / 2} ${w} ${h2}`);
}
function drawingSvg(r2, s) {
  const file = artOf(r2), w = Math.round(s * 1.5), h2 = Math.round(s * 1.68);
  return svg(w, h2, file ? image(file, -w / 2, -h2 / 2, w, h2) : relicSign(r2, s * 0.8), `${-w / 2} ${-h2 / 2} ${w} ${h2}`);
}
const groupSign = (g, s, x = -s / 2, y = -s / 2) => image(`g-${g}`, x, y, s, s);
const formSign = (g, s, x = -s / 2, y = -s / 2) => image(g === "blood" || g === "thorns" ? `f-${g}` : `g-${g}`, x, y, s, s);
const heroSpecial = (id) => `s-${id}`;
function statSvg(id, color, s) {
  const c = hexColor(color), line = (d, w = 7) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const up = line("M-26 22L0 -4L26 22M-26 -4L0 -30L26 -4"), plus = line("M0 -28V28M-28 0H28", 11), heart = shape("M0 30C-60 -8 -22 -48 0 -18C22 -48 60 -8 0 30Z", c), shield = shape("M0 -34L30 -24V4C30 22 12 32 0 38C-12 32 -30 22 -30 4V-24Z", c);
  const ring = line("M-28 0A28 28 0 1 0 28 0A28 28 0 1 0 -28 0"), run = line("M-24 -26L0 0L-24 26M4 -26L28 0L4 26"), star = shape("M0 -36L9 -11L36 -9L15 8L22 34L0 19L-22 34L-15 8L-36 -9L-9 -11Z", c), blade = line("M-24 28L22 -26M-28 8L-8 28M22 -26L8 -24M22 -26L20 -12", 8);
  const S2 = {
    damage: blade,
    attackSpeed: run,
    area: ring + shape("M-9 0A9 9 0 1 0 9 0A9 9 0 1 0 -9 0", c),
    critChance: star,
    critDamage: star + plus.replace(c, INK).replace('"11"', '"5"'),
    elite: star,
    moveSpeed: run,
    dash: run,
    maxHp: heart,
    armor: shield,
    regen: plus,
    dodge: line("M-30 -8Q-15 -24 0 -8T30 -8M-30 14Q-15 -2 0 14T30 14"),
    goldGain: ring + line("M0 -10V10", 8),
    pickupRadius: ring,
    jumpPower: up,
    reach: line("M-32 0H32M-20 -14L-34 0L-20 14M20 -14L34 0L20 14")
  };
  return svg(s, s, S2[id.replace("st:", "")] ?? plus, "-44 -44 88 88");
}
function preloadArt() {
  if (typeof Image === "undefined") return;
  const files = [
    ...[...DRAWN].map((n) => `i${String(n).padStart(3, "0")}.webp`),
    ...Object.values(CURSE_ART).map((c) => `${c}.webp`),
    ...["g-fall", "g-rush", "g-blood", "g-thorns", "f-blood", "f-thorns", "s-wanderer", "s-archer", "s-mage", "s-ninja", "s-burst", "boss"].map((x) => `${x}.webp`),
    "panel-items.svg",
    "panel-run.svg",
    "b1.svg",
    "b2.svg",
    "b3.svg",
    "tag.svg"
  ];
  for (const x of files) new Image().src = ART + x;
}
const SIZE = { bar: 340, cell: 56, step: 84, item: 40, itemX: 47, itemY: 52, cols: 7, map: 180, mapH: 164, mapDeep: 12 };
const f = (v) => String(Math.round(v * 10) / 10);
const r = (x, y, w, h2, q) => `M${f(x + q)} ${f(y)}h${f(w - 2 * q)}a${q} ${q} 0 0 1 ${q} ${q}v${f(h2 - 2 * q)}a${q} ${q} 0 0 1 ${-q} ${q}h${f(2 * q - w)}a${q} ${q} 0 0 1 ${-q} ${-q}v${f(2 * q - h2)}a${q} ${q} 0 0 1 ${q} ${-q}Z`;
function levelSign(n) {
  const R = 37, x = R * 0.866, hex2 = (k) => poly([0, -R * k], [x * k, -R * k / 2], [x * k, R * k / 2], [0, R * k], [-x * k, R * k / 2], [-x * k, -R * k / 2]);
  return contour(hex2(1)) + shape(hex2(1), "#48bba9") + shape(hex2(0.86), FIELD) + label(String(n), 0, 0, n > 99 ? 23 : 30, BONE, 700, "middle");
}
function arrowBar(id, w, h2, parts, back, tip) {
  const d = poly([0, 0], [w - tip, 0], [w + 1, h2 / 2], [w - tip, h2], [0, h2]);
  let o = `<clipPath id="${id}"><path d="${d}"/></clipPath>` + shape(d, back) + `<g clip-path="url(#${id})">`;
  for (const [a, b, light, dark] of parts) if (b > a) o += shape(`M${f(a * w)} -1H${f(b * w + (b >= 1 ? 2 : 0))}V${h2 + 1}H${f(a * w)}Z`, light) + shape(`M${f(a * w)} ${f(h2 * 0.66)}H${f(b * w + (b >= 1 ? 2 : 0))}V${h2 + 1}H${f(a * w)}Z`, dark);
  return `${contour(d)}${o}</g>`;
}
function healthBar(hp, max, shield) {
  const low = hp < max * 0.4, w = SIZE.bar, all = Math.max(1, max, hp + shield), a = hp / all, b = Math.min(1, (hp + shield) / all), h2 = low ? 34 : 30, tip = 16;
  const e = 3.6, z = h2 / 30, rim = poly([-e, -e], [w - tip + 1.5, -e], [w + e + 1.8, h2 / 2], [w - tip + 1.5, h2 + e], [-e, h2 + e]);
  let o = low ? contour(rim) + shape(rim, "#f9c3b4") : "";
  o += arrowBar("rxhp", w, h2, [[0, a, low ? "#ff5d4c" : "#e8603f", low ? "#d73d41" : "#c94b3a"], [a, b, BONE, "#ccc2b3"]], low ? "#4a1f35" : "#2f3c66", tip);
  if (shield >= 1 && b > a) {
    o += shape(`M${f(a * w - 0.9)} 0h1.8v${h2}h-1.8Z`, INK) + (b < 0.97 ? shape(`M${f(b * w - 0.9)} 0h1.8v${h2}h-1.8Z`, INK) : "");
    if ((b - a) * w >= 34) o += label(`+${Math.round(shield)}`, (a + Math.min(b, 0.965)) / 2 * w, h2 / 2, 17, INK, 700, "middle");
  }
  const now = String(Math.ceil(hp)), wide = now.length * 16.3 + 4;
  o += label(now, 10, h2 / 2 + 0.5, 27.4 * z, BONE, 700, "start", 2.2) + label(`/ ${Math.round(max)}`, 10 + (wide + 6) * z, h2 / 2 + 2.5, 19, BONE, 600, "start", 2);
  return at(0, low ? -2 : 0, o);
}
const xpBar = (share) => arrowBar("rxxp", SIZE.bar, 11, [[0, share, "#48bba9", "#369d8e"]], "#2f3c66", 4.5);
function dashes(n, max, rest) {
  const d = poly([-10, -5], [5, -5], [11, 0], [5, 5], [-10, 5], [-5, 0]);
  let o = "";
  for (let i = 0; i < max; i++) {
    let b = contour(d) + shape(d, i < n ? "#c4f0e4" : "#34406c");
    if (i === n && rest > 0) {
      const x = -10 + 21 * rest;
      b += shape(x <= 5 ? poly([-10, -5], [x, -5], [x, 5], [-10, 5], [-5, 0]) : poly([-10, -5], [5, -5], [x, -5 + (x - 5) / 6 * 5], [x, 5 - (x - 5) / 6 * 5], [5, 5], [-10, 5], [-5, 0]), "#48bba9");
    }
    o += at(11 + i * 25, 0, b);
  }
  return o + label(KEYS.dash, max * 25 + 6, 0.4, 15, BONE, 600, "start", 1.9);
}
function pill(t, on = true) {
  const w = Math.max(t.length * 11.2 + 14, 24), d = r(-w / 2, -10.5, w, 21, 6);
  return contour(d) + shape(d, on ? BONE : "#3a4670") + label(t, 0, 0, 15.5, on ? INK : "#d3daee", 700, "middle");
}
function cell(pic, key, hue, cd01, left, again = false) {
  const S2 = SIZE.cell, box = r(-S2 / 2, -S2 / 2, S2, S2, 9), inn = r(-S2 / 2 + 3.6, -S2 / 2 + 3.6, S2 - 7.2, S2 - 7.2, 5.6), on = again || cd01 <= 0;
  let o = again ? contour(box, 6.4) + contour(box, 4.6, "#ffffff") : "";
  o += contour(box) + shape(box, on ? hue.light : "#46548a") + shape(inn, on ? again ? hue.mid : hue.field : "#171e3b");
  o += on ? at(0, -4, pic) : `<g opacity=".24">${at(0, -4, pic)}</g>${label(String(Math.max(1, Math.ceil(left))), 0, -4, 33, BONE, 700, "middle", 2)}`;
  if (!again) {
    const bar = r(S2 / 2 + 5, -S2 / 2, 8, S2, 3.4), h2 = S2 * (on ? 1 : 1 - cd01);
    o += contour(bar) + shape(bar, "#2a3560") + (h2 > 1 ? `<clipPath id="rxc${key}"><path d="${bar}"/></clipPath>${shape(`M${S2 / 2 + 4} ${f(S2 / 2 - h2)}h10v${f(h2 + 1)}h-10Z`, on ? hue.light : hue.mid, ` clip-path="url(#rxc${key})"`)}` : "");
  }
  return o + at(0, S2 / 2 + 6, pill(key, on));
}
const cellPicture = (file) => image(file, -22, -21, 44, 44);
const cellRelic = (d) => `<g transform="scale(.86)">${relicPicture(d)}</g>`;
const relicPicture = (d) => image(`i${String(d.no).padStart(3, "0")}`, -36, -40, 72, 81);
const clockText = (s) => {
  const t = Math.max(0, Math.floor(s));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
function bossBar(hp01, last) {
  const w = 520, d = `M0 0H${w - 1}L${w + 1} 8L${w - 1} 16H0Z`, a = hp01 * w, b = Math.max(hp01, last) * w;
  return contour(d) + shape(d, "#2f3c66") + (a > 0 ? shape(`M0 0H${f(a)}V16H0Z`, "#e0405a") + shape(`M0 10.6H${f(a)}V16H0Z`, "#b42c4a") : "") + (b > a + 0.5 ? shape(`M${f(a)} 0H${f(b)}V16H${f(a)}Z`, BONE) + shape(`M${f(a)} 10.6H${f(b)}V16H${f(a)}Z`, "#ccc2b3") + shape(`M${f(a - 0.8)} 0h1.6v16h-1.6Z`, INK) : "");
}
function coins(gold) {
  const c = (q, col) => `<circle r="${q}" fill="${col}"/>`;
  return at(164, 0, c(16.2, INK) + c(14.4, "#e6b24e") + c(10.8, "#c69a49") + shape("M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z", "#3a2c30")) + label(spaced(gold), 141, 0, 27, BONE, 700, "end", 2.3);
}
function itemPlace(n) {
  const c = SIZE.cols;
  return n < 2 * c ? [Math.floor(n / 2), n % 2] : [(n - 2 * c) % c, 2 + Math.floor((n - 2 * c) / c)];
}
const itemRows = (n) => n <= 1 ? n : n <= 14 ? 2 : 2 + Math.ceil((n - 14) / SIZE.cols);
const itemSign = (d, fresh) => relicSign(d, SIZE.item, fresh);
function mapFit(I) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const p of I.rim) {
    x0 = Math.min(x0, p.x);
    x1 = Math.max(x1, p.x);
    z0 = Math.min(z0, p.z);
    z1 = Math.max(z1, p.z);
  }
  const k = Math.min((SIZE.map - 8) / (x1 - x0), (SIZE.mapH - 8) / (z1 - z0));
  return { k, x: SIZE.map / 2 - (x0 + x1) / 2 * k, y: SIZE.mapH / 2 - (z0 + z1) / 2 * k };
}
const onMap = (F, p) => [F.x + p.x * F.k, F.y + p.z * F.k];
const GROUND = { shards: ["#7d9f52", "#93b45e", "#3f7355"], forest: ["#6d8a56", "#83a062", "#8c4358"] };
function islandSvg(I, F) {
  const p = I.rim.map((q) => onMap(F, q)), d = poly(...p), low = poly(...p.map(([x, y]) => [x, y + SIZE.mapDeep])), [ground, lit, tree] = GROUND[I.biome] ?? GROUND.shards;
  const [ax, ay] = onMap(F, I.arena), ar = I.arena.r * F.k;
  let o = contour(low, 2.2, INK, "round") + contour(d, 2.2, INK, "round") + `<g>${shape(d, "#3a3f63", ` stroke="#3a3f63" stroke-width="1" transform="translate(0 ${SIZE.mapDeep})"`)}`;
  o += p.map(([x, y], i) => {
    const [u, v] = p[(i + 1) % p.length];
    return shape(poly([x, y], [u, v], [u, v + SIZE.mapDeep], [x, y + SIZE.mapDeep]), "#3a3f63");
  }).join("") + "</g>";
  o += `<clipPath id="rxisl"><path d="${d}"/></clipPath>` + shape(d, ground) + shape("M0 0H180V30L110 66L40 52L0 92Z", lit, ' clip-path="url(#rxisl)"');
  o += `<circle cx="${f(ax)}" cy="${f(ay)}" r="${f(ar)}" fill="none" stroke="#cdbf98" stroke-width="5" opacity=".9"/>`;
  for (const t of I.trees) {
    const [x, y] = onMap(F, t);
    if (y > 12) o += shape(poly([x, y - 10], [x + 6.5, y + 4], [x - 6.5, y + 4]), tree);
  }
  return o;
}
const MARK = {
  chest: ((b) => contour(b, 2) + shape(b, "#f0b440") + shape("M-8 -1.2H8V.8H-8ZM-1.8 -2.4H1.8V2.6H-1.8Z", INK))(r(-8, -6.5, 16, 13, 2.4)),
  exit: contour("M-9 9L-9 -2C-9 -13 9 -13 9 -2L9 9Z", 2) + shape("M-9 9L-9 -2C-9 -13 9 -13 9 -2L9 9Z", BONE) + shape("M-5 9L-5 -1.6C-5 -7.6 5 -7.6 5 -1.6L5 9Z", "#3fc4b4"),
  hero: ((d) => contour(d, 2) + shape(d, "#ffffff") + '<circle r="4.8" fill="#ff6f3c"/>')("M0 -16.5L6.9 -4A8 8 0 1 1 -6.9 -4Z"),
  boss: image("boss", -20, -20, 40, 40)
};
const healthKey = (v) => `${Math.ceil(v.hp)}|${Math.round(v.maxHp)}|${Math.round(v.shield)}|${Math.round(v.hp / Math.max(1, v.maxHp) * 340)}`;
const NOTE_MS = 2e3, FLASH_MS = 150;
const hudScale = (height) => Math.max(0.85, height / 1080);
class FightHud {
  constructor(layer) {
    __publicField(this, "root");
    __publicField(this, "left");
    __publicField(this, "mid");
    __publicField(this, "right");
    __publicField(this, "corner");
    __publicField(this, "parts");
    __publicField(this, "keys", /* @__PURE__ */ new Map());
    __publicField(this, "cells", []);
    __publicField(this, "map");
    __publicField(this, "marks");
    __publicField(this, "hero");
    __publicField(this, "fit", { k: 1, x: 0, y: 0 });
    __publicField(this, "island", null);
    __publicField(this, "items");
    __publicField(this, "itemEls", /* @__PURE__ */ new Map());
    __publicField(this, "rows", 0);
    __publicField(this, "fresh", "");
    __publicField(this, "notes", []);
    __publicField(this, "note", null);
    __publicField(this, "noteTimer", 0);
    __publicField(this, "bossLag", 1);
    __publicField(this, "k", 0);
    __publicField(this, "wide", -1);
    this.layer = layer;
    this.root = h("div", "rx-hud", layer);
    this.left = h("div", "rx-hud-l", this.root);
    this.mid = h("div", "rx-hud-m", this.root);
    this.right = h("div", "rx-hud-r", this.root);
    this.corner = h("div", "rx-hud-c", this.root);
    const part = (parent, x, y, cls = "") => {
      const e = h("div", `rx-p ${cls}`, parent);
      e.style.left = `${x}px`;
      e.style.top = `${y}px`;
      return e;
    };
    this.parts = {
      level: part(this.left, 24, 27),
      hp: part(this.left, 102, 30),
      xp: part(this.left, 105, 79),
      dash: part(this.left, 106, 98),
      clock: part(this.mid, -90, 26),
      floor: part(this.mid, -90, 70),
      boss: part(this.mid, -300, 107, "rx-boss"),
      bossBar: part(this.mid, -263, 134, "rx-boss"),
      island: part(this.right, -212, 30, "rx-island"),
      coins: part(this.right, -212, 220)
    };
    this.map = this.parts.island;
    h("div", "rx-land", this.map);
    this.marks = h("div", "rx-marks", this.map);
    this.hero = h("div", "rx-mark rx-me", this.map);
    this.hero.innerHTML = svg(48, 48, MARK.hero, "-24 -24 48 48");
    this.items = h("div", "rx-items", this.corner);
  }
  /** Runs `draw` only when `key` is new for this part. */
  once(name, key, draw2) {
    if (this.keys.get(name) !== key) {
      this.keys.set(name, key);
      draw2();
    }
  }
  fitScreen(three) {
    const k = hudScale(window.innerHeight), key = window.innerWidth * 2 + (three ? 1 : 0);
    if (k === this.k && key === this.wide) return;
    this.k = k;
    this.wide = key;
    const half = window.innerWidth / 2, gap = 66 * k, end = (step2) => (three ? 502 + 2 * step2 + 43 : 502 + 84 + 43) * k;
    const tight = end(SIZE.step) + gap > half, step = tight ? 70 : SIZE.step;
    this.root.style.setProperty("--k", String(k));
    this.root.style.setProperty("--step", `${step}px`);
    this.root.style.setProperty("--mid", `${Math.round(Math.max(half, end(step) + gap))}px`);
    this.root.style.setProperty("--half", `${Math.round(half)}px`);
    this.layer.style.setProperty("--k", String(k));
  }
  update(v, hero) {
    this.fitScreen(!!v.form && !!v.artifact);
    const P2 = this.parts;
    this.once("level", String(v.level), () => {
      P2.level.innerHTML = svg(80, 84, levelSign(v.level), "-40 -42 80 84");
    });
    this.once("hp", healthKey(v), () => {
      P2.hp.innerHTML = svg(364, 50, healthBar(v.hp, v.maxHp, v.shield), "-6 -10 364 50");
    });
    this.once("xp", String(Math.round(v.xp01 * SIZE.bar)), () => {
      P2.xp.innerHTML = svg(350, 18, xpBar(v.xp01), "-3 -3 350 18");
    });
    this.once("dash", `${v.dash.n}|${v.dash.max}|${Math.round(v.dash.rest * 21)}`, () => {
      const w = v.dash.max * 25 + 60;
      P2.dash.innerHTML = svg(w, 24, dashes(v.dash.n, v.dash.max, v.dash.rest), `-4 -12 ${w} 24`);
    });
    this.once("clock", clockText(v.time), () => {
      P2.clock.innerHTML = svg(180, 44, label(clockText(v.time), 0, 0, 34, BONE, 700, "middle", 2.2, ' letter-spacing=".8" style="font-variant-numeric: tabular-nums"'), "-90 -22 180 44");
    });
    this.once("floor", String(v.floor), () => {
      P2.floor.innerHTML = svg(180, 26, label(`Этаж ${v.floor}`, 0, 0, 18, BONE, 600, "middle", 2), "-90 -13 180 26");
    });
    this.once("coins", String(v.gold), () => {
      P2.coins.innerHTML = svg(190, 36, coins(v.gold), "0 -18 190 36");
    });
    const b = v.boss;
    this.root.classList.toggle("rx-fight", !!b);
    if (b) {
      this.bossLag = b.hp01 > this.bossLag || !this.keys.get("boss") ? b.hp01 : Math.max(b.hp01, this.bossLag - 22e-4);
      this.once("boss", b.name, () => {
        P2.boss.innerHTML = svg(600, 28, label(b.name, 0, 0, 20, BONE, 700, "middle", 2.3), "-300 -14 600 28");
      });
      this.once("bossHp", `${Math.round(b.hp01 * 520)}|${Math.round(this.bossLag * 520)}`, () => {
        P2.bossBar.innerHTML = svg(526, 22, bossBar(b.hp01, this.bossLag), "-3 -3 526 22");
      });
    } else this.keys.delete("boss");
    let n = 0;
    this.cell(n++, `s${hero}`, v.special.again ? cellPicture("s-burst") : cellPicture(heroSpecial(hero)), KEYS.special, TEAL, v.special.cd01, v.special.left, v.special.again);
    if (v.form) {
      const g = v.form.id.slice(5);
      this.cell(n++, v.form.id, formSign(g, 44, -22, -21), KEYS.form, GROUP_HUE[g] ?? TEAL, v.form.cd01, v.form.left);
    }
    if (v.artifact) {
      const r2 = v.artifact.relic;
      this.cell(n++, r2.id, artOf(r2) ? cellRelic(r2) : label(initials(r2.name), 0, 0, 20, BONE, 700, "middle"), KEYS.artifact, AMBER, v.artifact.cd01, v.artifact.left);
    }
    for (let i = n; i < this.cells.length; i++) this.cells[i].root.classList.add("rx-off");
    for (let i = 0; i < v.items.length; i++) {
      const d = v.items[i], fresh = d.id === this.fresh;
      let q = this.itemEls.get(d.id);
      if (q && q.fresh === fresh) continue;
      if (!q) {
        const el = h("div", "rx-item", this.items), [c, row] = itemPlace(i);
        el.style.right = `${c * SIZE.itemX}px`;
        el.style.bottom = `${row * SIZE.itemY}px`;
        el.dataset.k = `item:${d.id}`;
        this.itemEls.set(d.id, q = { el, fresh });
      }
      q.fresh = fresh;
      q.el.innerHTML = svg(54, 60, itemSign(d, fresh), "-27 -30 54 60");
    }
    const rows = itemRows(v.items.length);
    if (rows !== this.rows) {
      this.rows = rows;
      this.root.style.setProperty("--rows", String(rows));
      this.layer.style.setProperty("--rows", String(rows));
    }
  }
  cell(i, id, pic, key, hue, cd01, left, again = false) {
    let c = this.cells[i];
    if (!c) {
      const root = h("div", "rx-cell", this.left);
      root.style.setProperty("--i", String(i));
      c = { root, art: h("div", "", root), last: "", ready: true };
      h("i", "", root);
      this.cells.push(c);
    }
    c.root.classList.remove("rx-off");
    const ready = cd01 <= 0, q = Math.round(cd01 * SIZE.cell), key2 = `${id}|${again}|${ready}|${ready ? 0 : q}|${ready ? 0 : Math.ceil(left)}`;
    if (key2 === c.last) return;
    if (ready && !c.ready && c.last.startsWith(`${id}|`)) {
      const root = c.root;
      root.classList.add("rx-flash");
      window.setTimeout(() => root.classList.remove("rx-flash"), FLASH_MS);
    }
    c.last = key2;
    c.ready = ready;
    c.art.innerHTML = svg(96, 92, cell(pic, key, hue, ready ? 0 : cd01, left, again), "-38 -38 96 92");
  }
  /** The map: `island` changes with the floor, the marks a few times a second. */
  showMap(v, island, floorKey) {
    this.map.classList.toggle("rx-off", !v);
    if (!v) return;
    this.once("island", floorKey, () => {
      this.island = island();
      this.fit = mapFit(this.island);
      this.map.firstElementChild.innerHTML = svg(188, 184, islandSvg(this.island, this.fit), "-4 -4 188 184");
    });
    const small = v.chests.length > 6 ? " scale(.74)" : "";
    const put2 = (e, x2, y2, turn = "") => {
      e.style.transform = `translate(${x2.toFixed(1)}px, ${y2.toFixed(1)}px)${turn}`;
    };
    const list = [...v.exit ? [{ m: MARK.exit, p: v.exit }] : [], ...v.chests.map((p) => ({ m: MARK.chest, p })), ...v.boss ? [{ m: MARK.boss, p: v.boss }] : []].map((q) => ({ m: q.m, at: onMap(this.fit, q.p) }));
    this.once("marks", list.map((q) => `${q.m.length}:${q.at.map((x2) => x2.toFixed(0)).join()}`).join(";") + small, () => {
      this.marks.textContent = "";
      for (const q of list) {
        const e = h("div", "rx-mark", this.marks);
        e.dataset.k = q.m === MARK.exit ? "exit" : q.m === MARK.chest ? "chest" : "boss";
        e.innerHTML = svg(48, 48, q.m, "-24 -24 48 48");
        put2(e, q.at[0], q.at[1], q.m === MARK.chest ? small : "");
      }
    });
    const [x, y] = onMap(this.fit, v.hero);
    put2(this.hero, x, y, ` rotate(${Math.round(v.hero.angle * 180 / Math.PI)}deg)`);
  }
  // ---------------------------------------------------------------- the note about a find: 2 s, one after the other
  found(f2) {
    const g = f2.group, r2 = f2.relic;
    this.say({ icon: relicSvg(r2, 52), name: r2.name, line: r2.short, score: g ? `${g.name}: ${countOf(f2.count, f2.of)}` : r2.slot === "curse" ? "Проклятие забега" : "", color: g ? GROUP_HUE[g.id].text : "#ff9ad8", key: r2.slot === "artifact" ? KEYS.artifact : "", fresh: r2.id });
  }
  form(g, line, full, button) {
    this.say({ icon: svg(54, 54, formSign(g.id, 54), "-27 -27 54 54"), name: g.form, line, score: full ? `${g.name}: 5 из 5, полная форма` : `${g.name}: 3 из 3`, color: GROUP_HUE[g.id].text, key: button ? KEYS.form : "", fresh: "" });
  }
  say(n) {
    this.notes.push(n);
    if (!this.note) this.next();
  }
  next() {
    const n = this.notes.shift();
    if (!n) return;
    const p = this.note = h("div", "rx-note", this.corner);
    h("div", "rx-note-i", p).innerHTML = n.icon;
    const t = h("div", "", p), name = h("b", "", t, n.name);
    if (n.key) h("kbd", "", name, n.key);
    h("span", "", t, n.line);
    if (n.score) h("em", "", t, n.score).style.color = n.color;
    this.fresh = n.fresh;
    this.noteTimer = window.setTimeout(() => {
      p.remove();
      this.fresh = "";
      this.note = null;
      this.next();
    }, NOTE_MS);
  }
  /** New run. */
  clear() {
    window.clearTimeout(this.noteTimer);
    this.note?.remove();
    this.note = null;
    this.notes = [];
    this.fresh = "";
    this.items.textContent = "";
    this.itemEls.clear();
    this.keys.clear();
    this.bossLag = 1;
    for (const c of this.cells) {
      c.last = "";
      c.ready = true;
    }
  }
}
function kindName(r2) {
  return r2.slot === "curse" ? "Проклятие" : r2.slot === "cursed" ? "Проклятая вещь" : r2.slot === "artifact" ? `Артефакт, клавиша ${KEYS.artifact}` : `${RARITY[r2.tier].name} вещь`;
}
const kindColor = (r2) => r2.slot === "curse" ? "#ff9ad8" : rarityOf(r2).text;
function relicTile(parent, r2, size = 40) {
  const t = h("i", "rx-tile", parent);
  h("span", "", t).innerHTML = relicSvg(r2, size);
  t.title = r2.name;
  t.dataset.r = r2.id;
  if (r2.maxRank > 1 && r2.rank > 1) h("b", "", t, roman(r2.rank));
  if (r2.star) h("u", "", t, "★");
  return t;
}
const signSvg = (g, s) => svg(s, s, groupSign(g, s, 0, 0));
function groupLine(parent, g, short = true) {
  const d = h("div", `rx-group${g.stage > 0 ? " rx-form" : ""}`, parent);
  d.style.setProperty("--rc", GROUP_HUE[g.id].mid);
  h("i", "", d).innerHTML = signSvg(g.id, 18);
  h("span", "", d, g.stage > 0 && short ? g.form : g.name);
  if (g.stage > 0 && !short) h("em", "", d, g.form);
  const p = h("span", "rx-pips", d);
  for (let k = 1; k <= 5; k++) h("i", k <= g.count ? "on" : "", p);
  return d;
}
function barButton(host, parent, key, label2, cls, fn) {
  const b = h("button", `ds-btn ${cls}`, parent);
  b.type = "button";
  if (key) {
    h("kbd", "", b, key);
    b.append(document.createTextNode(` ${label2}`));
  } else b.textContent = label2;
  b.addEventListener("click", () => {
    if (!host.locked()) {
      host.pick();
      fn();
    }
  });
  b.addEventListener("mouseenter", () => host.hover());
  return b;
}
const RELICS_CONTROLS = [
  { key: "WASD", action: "Бег" },
  { key: "Мышь", action: "Камера и прицел" },
  { key: "Пробел", action: "Прыжок" },
  { key: KEYS.dash, action: "Рывок" },
  { key: "C", action: "Подкат, в воздухе удар о землю" },
  { key: "ЛКМ", action: "Бить чаще" },
  { key: KEYS.special, action: "Приём оружия" },
  { key: KEYS.form, action: "Превращение" },
  { key: KEYS.artifact, action: "Артефакт" },
  { key: "E", action: "Сундуки и алтари" },
  { key: "T", action: "Прицел: сам или вручную" },
  { key: "Esc", action: "Пауза, предметы, настройки" }
];
function openRelicLevelUp(host, w, cb) {
  relicOffers(w);
  draw(host, w, cb, false);
}
function draw(host, w, cb, again) {
  const S2 = w.relics, offers = S2.offers;
  cb.shown(offers.map(cardId));
  const m = host.open("levelup", "rx-levelup");
  if (again) host.lockFor(120);
  h("div", "ds-h1", m, `УРОВЕНЬ ${w.player.level}`);
  const sub = h("div", "ds-sub", m);
  const row = h("div", "ds-cards", m);
  let mode = "pick";
  const act = (i, c) => {
    const id = cardId(c);
    if (mode === "pick") {
      if (relicPick(w, i)) {
        cb.did("pick", id);
        cb.done();
      }
      return;
    }
    if (mode === "star") {
      if (c.type !== "relic") return;
      toggleStar(w, id);
      cb.did("star", id);
      draw(host, w, cb, true);
      return;
    }
    if (relicBlock(w, i)) {
      cb.did("block", id);
      draw(host, w, cb, true);
    }
  };
  const cards = offers.map((c, i) => card$1(host, row, i, hudCard(w, c), () => act(i, c)));
  const bar = h("div", "ds-bar", m);
  const risk = canRisk(w);
  const bRisk = barButton(host, bar, String(offers.length + 1), risk ? "Рискнуть: случайная новая вещь вместо карт" : `Рискнуть: снова с уровня ${S2.riskAt}`, "", () => {
    const d = relicRisk(w);
    if (d) {
      cb.did("risk", d.id);
      cb.done();
    }
  });
  bRisk.disabled = !risk;
  if (!risk && w.player.level >= S2.riskAt) bRisk.textContent = "Рискнуть: новых вещей не осталось";
  const bStar = barButton(host, bar, "Z", "Звезда", "", () => setMode("star"));
  bStar.disabled = !offers.some((c) => c.type === "relic");
  const bBlock = barButton(host, bar, "B", `Убрать карту (${S2.blocks})`, "", () => setMode("block"));
  bBlock.disabled = S2.blocks <= 0;
  if (S2.rerolls > 0) barButton(host, bar, "X", `Другие карты (${S2.rerolls})`, "", reroll);
  function reroll() {
    if (relicReroll(w)) {
      cb.did("reroll", null);
      draw(host, w, cb, true);
    }
  }
  function setMode(next) {
    mode = mode === next ? "pick" : next;
    row.classList.toggle("ds-banish", mode === "block");
    row.classList.toggle("rx-mode-star", mode === "star");
    bStar.classList.toggle("ds-on", mode === "star");
    bBlock.classList.toggle("ds-on", mode === "block");
    sub.textContent = mode === "block" ? "Выберите карту, которая больше не появится в этом забеге. B: отмена" : mode === "star" ? "Выберите вещь со звездой: она первой попадёт на карты. Звёзд две. Z: отмена" : offers.some((c) => c.type === "relic") ? "Поднимите ранг вещи или характеристику" : "Поднимите характеристику. Вещи лежат в сундуках";
  }
  setMode("pick");
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n = Number(e.key), k = e.key.toLowerCase(), is = (code, ...keys) => e.code === code || keys.includes(k);
    if (n >= 1 && n <= cards.length) {
      cards[n - 1].click();
      return true;
    }
    if (n === cards.length + 1) {
      bRisk.click();
      return true;
    }
    if (is("KeyZ", "z", "я")) {
      bStar.click();
      return true;
    }
    if (is("KeyB", "b", "и")) {
      bBlock.click();
      return true;
    }
    if (is("KeyX", "x", "ч") && S2.rerolls > 0) {
      host.pick();
      reroll();
      return true;
    }
    if (e.key === "Escape" && mode !== "pick") {
      setMode("pick");
      return true;
    }
    return host.arrows(e, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
}
function card$1(host, row, i, v, onClick) {
  const c = host.card(row, i, v.color, onClick), relic = v.type === "relic";
  if (relic) c.classList.add("rx-can");
  h("div", "ds-rar", c, relic ? `Вещь, ранг ${roman(v.rank)}${v.rank === v.maxRank ? " (последний)" : ""}` : "Характеристика");
  if (v.star) h("div", "rx-star", c, "★");
  h("div", "rx-face", c).innerHTML = v.relic ? relicSvg(v.relic, 72) : statSvg(v.id, v.color, 64);
  h("div", "ds-name", c, v.name);
  if (v.text) h("div", "ds-desc", c, v.text);
  const part = (cls, title, text) => {
    const d = h("div", cls, c);
    h("span", "", d, title);
    d.append(document.createTextNode(text));
  };
  if (relic) {
    if (v.now) part("rx-was", "Сейчас", v.now);
    part("rx-next", "Станет", v.next);
    if (v.group) groupLine(c, v.group);
  } else {
    h("div", "rx-next rx-huge", c, v.next);
    h("div", "ds-desc", c, v.now ? `Уже набрано ${v.now}` : "");
  }
  return c;
}
function openPair(host, w, done2) {
  const c = w.relics.choices[0];
  if (!c) {
    done2();
    return;
  }
  const m = host.open("levelup", "rx-levelup rx-pair");
  h("div", "ds-h1", m, "ДВОЙНОЕ ДНО");
  h("div", "ds-sub", m, "В сундуке две вещи. Возьмите одну, вторая исчезнет");
  const row = h("div", "ds-cards", m);
  const cards = c.list.map((d, i) => card(host, row, i, relicFound(w, d.id, 1 + c.lift), () => {
    chooseRelic(w, i);
    host.close();
    done2();
  }));
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n = Number(e.key);
    if (n >= 1 && n <= cards.length) {
      cards[n - 1].click();
      return true;
    }
    return host.arrows(e, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
}
function card(host, row, i, v, pick) {
  const r2 = v.relic, c = host.card(row, i, r2.color, pick);
  h("div", "ds-rar", c, kindName(r2)).style.color = kindColor(r2);
  h("div", "rx-face", c).innerHTML = relicSvg(r2, 92);
  h("div", "ds-name", c, r2.name);
  h("div", "ds-desc", c, r2.text);
  const now = h("div", "rx-next", c);
  h("span", "", now, `Ранг ${roman(r2.rank)}`);
  now.append(document.createTextNode(r2.now));
  if (v.group) groupLine(c, v.group);
  return c;
}
const PANEL_X = 96, PANEL_W = 1108;
function gridOf(n) {
  return n <= 14 ? { cols: 7, size: 81, dx: 138, dy: 122 } : n <= 27 ? { cols: 9, size: 64, dx: 108, dy: n <= 18 ? 96 : 92 } : { cols: 12, size: 44, dx: 84, dy: n <= 48 ? 71 : 57 };
}
const plural = (n) => n === 1 ? "Ещё одна вещь даст" : `Ещё ${n === 2 ? "две" : "три"} вещи дадут`;
function setLine(g) {
  if (g.count < 3) return `${g.name}: ${g.count} из 3. ${plural(3 - g.count)} облик «${g.form}»`;
  return g.count < 5 ? `${g.name}: ${g.count} из 5. Облик «${g.form}» уже ваш` : `${g.name}: ${g.count}. Полная форма облика «${g.form}»`;
}
let fitOpen = null;
function openPause(host, w, api) {
  const m = host.open("pause", "rx-esc"), stage = h("div", "rx-stage", m);
  const fit = () => {
    stage.style.setProperty("--s", String(Math.min(window.innerWidth / 1920, window.innerHeight / 1080)));
  };
  fit();
  if (fitOpen) window.removeEventListener("resize", fitOpen);
  window.addEventListener("resize", fitOpen = fit);
  const v = relicsHud(w);
  const box = (cls, x2, y, parent = stage, tag = "div") => {
    const e = h(tag, cls, parent);
    e.style.left = `${x2}px`;
    e.style.top = `${y}px`;
    if (tag === "button") e.type = "button";
    return e;
  };
  const text = (cls, x2, y, s, parent = stage) => {
    const e = box(`rx-t ${cls}`, x2, y, parent);
    e.textContent = s;
    return e;
  };
  text("rx-t-h", 960, 56, "Пауза");
  text("rx-t-sub", 960, 106, `Этаж ${w.floor} • ${clockText(w.time)} • Уровень ${w.player.level}`);
  const page = h("div", "rx-pg", stage), setup = h("div", "rx-pg rx-setup rx-off", stage);
  let first = null;
  const panel = (parent, file, x2, width, title) => {
    const p = box("rx-panel", x2 - 12, 120, parent);
    p.style.width = `${width + 40}px`;
    p.style.backgroundImage = `url(${ART}${file}.svg)`;
    text("rx-t-tab", x2 + width / 2, 152, title, parent);
  };
  panel(page, "panel-items", PANEL_X, PANEL_W, "Предметы");
  const all = [...v.relics, ...v.artifact ? [v.artifact] : []], G = gridOf(all.length), about = h("div", "rx-about", page);
  const rule = (x2, y, width, parent = page) => {
    box("rx-rule", x2, y, parent).style.width = `${width}px`;
  };
  rule(PANEL_X + 50, 467, PANEL_W - 100);
  let on = null;
  const choose = (e, tell) => {
    const show = () => {
      if (on === e) return;
      on?.classList.remove("rx-sel");
      on = e;
      e.classList.add("rx-sel");
      about.textContent = "";
      tell();
    };
    e.addEventListener("mouseenter", () => {
      host.hover();
      show();
    });
    e.addEventListener("focus", show);
    e.addEventListener("click", show);
  };
  const X = PANEL_X + 226, line = (cls, x2, y, s) => text(cls, x2, y, s, about);
  const picture2 = (html) => {
    box("rx-pic", PANEL_X + 124, 614, about).innerHTML = html;
  };
  const aboutRelic = (r2) => {
    const curse = r2.slot === "curse";
    picture2(curse ? relicSvg(r2, 104) : drawingSvg(r2, 132));
    line("rx-t-name", X, 522, r2.name);
    const kind = line("rx-t-kind", X, 560, curse ? "Проклятие забега" : r2.slot === "artifact" ? `Артефакт, клавиша ${KEYS.artifact}` : r2.slot === "cursed" ? "Проклятая" : RARE[r2.tier]);
    kind.style.color = kindColor(r2);
    if (r2.maxRank > 1) h("b", "", kind, `Ранг ${roman(r2.rank)}`);
    const body = box("rx-body", X, r2.price ? 592 : 582, about), row = (name, s, cls) => {
      const d = h("div", "rx-two", body);
      h("span", "", d, name);
      h("b", cls, d, s);
    };
    if (r2.price) {
      row("Даёт", r2.text, "rx-good");
      row("Отнимает", r2.price, "rx-bad");
    } else {
      h("p", "", body, r2.text);
      if (r2.now) row("Сейчас", r2.now, "rx-good");
      if (r2.next) row(`Ранг ${roman(r2.rank + 1)}`, r2.next, "");
    }
    const g = v.groups.find((x2) => x2.id === r2.group);
    if (g) footer(g);
  };
  const footer = (g) => {
    rule(PANEL_X + 50, 782, PANEL_W - 100, about);
    box("rx-pic", PANEL_X + 66, 814, about).innerHTML = signSvg(g.id, 26);
    line("rx-t-set", PANEL_X + 92, 814, setLine(g)).style.color = GROUP_HUE[g.id].text;
  };
  const aboutGroup = (g) => {
    picture2(svg(120, 120, formSign(g.id, 120, 0, 0)));
    line("rx-t-name", X, 522, g.form);
    const kind = line("rx-t-kind", X, 560, `Облик набора «${g.name}»`);
    kind.style.color = GROUP_HUE[g.id].text;
    const body = box("rx-body", X, 592, about), row = (name, s, has) => {
      const d = h("div", "rx-two", body);
      h("span", "", d, name);
      h("b", has ? "rx-good" : "", d, s);
    };
    row("3 вещи", g.formText[0], g.stage > 0);
    row("5 вещей", g.formText[1], g.stage > 1);
    footer(g);
  };
  const x0 = PANEL_X + PANEL_W / 2 - (G.cols - 1) * G.dx / 2, y0 = all.length <= 18 ? 258 : 232;
  for (const [i, r2] of all.entries()) {
    const e = box("rx-cellb", x0 + i % G.cols * G.dx, y0 + Math.floor(i / G.cols) * G.dy, page, "button");
    e.style.width = `${G.dx - 14}px`;
    e.style.height = `${G.dy}px`;
    e.dataset.k = `relic:${r2.id}`;
    e.title = "";
    h("i", "", e).innerHTML = relicSvg(r2, G.size);
    if (r2.rank > 1 && r2.maxRank > 1) h("b", "", e, roman(r2.rank));
    choose(e, () => aboutRelic(r2));
    if (i === v.relics.length - 1 || !first) first = e;
  }
  if (all.length === 0) h("p", "rx-empty", about, "Пока пусто. Предметы лежат в сундуках. Они видны на карте, первый стоит недалеко от начала и открывается бесплатно.");
  const RX = 1240, RW = 584, x = RX + 50, side = h("div", "rx-side", page);
  panel(page, "panel-run", RX, RW, "Забег");
  side.style.left = `${x}px`;
  side.style.top = "205px";
  side.style.width = `${RW - 100}px`;
  page.appendChild(side);
  for (const s of runStats(w)) {
    const d = h("div", "rx-st", side);
    h("span", "", d, s.name);
    h("b", "", d, s.value);
  }
  h("hr", "", side);
  const sets = v.groups.filter((g) => g.count > 0).sort((a, b) => b.count - a.count);
  h("h3", "rx-gold", side, "Наборы");
  if (sets.length === 0) h("p", "rx-dim", side, "Три вещи одного набора дают облик.");
  for (const g of sets) {
    const d = h("button", "rx-set", side);
    d.type = "button";
    d.dataset.k = `set:${g.id}`;
    h("i", "", d).innerHTML = signSvg(g.id, 22);
    h("b", "", d, g.name);
    if (g.stage > 0) h("em", "", d, g.form).style.color = GROUP_HUE[g.id].text;
    h("span", "", d, countOf(g.count, g.need));
    choose(d, () => aboutGroup(g));
  }
  if (v.curses.length > 0) {
    h("hr", "", side);
    h("h3", "rx-pink", side, "Проклятия");
    const many = v.curses.length > 2 || sets.length > 4, list = h("div", many ? "rx-curses rx-many" : "rx-curses", side);
    for (const c of v.curses) {
      const d = h("button", "rx-curse", list);
      d.type = "button";
      d.dataset.k = `curse:${c.id}`;
      h("i", "", d).innerHTML = relicSvg(c, 36);
      if (!many) h("b", "", d, c.name);
      choose(d, () => aboutRelic(c));
    }
  }
  settings(setup, host, api);
  const button = (file, bx, width, key, label2, k, fn) => {
    const b = box("rx-b", bx, 938, stage, "button");
    b.style.width = `${width}px`;
    b.style.backgroundImage = `url(${ART}${file}.svg)`;
    b.dataset.k = k;
    if (key) h("kbd", "", b, key);
    const name = h("span", "", b, label2);
    b.addEventListener("click", () => {
      if (!host.locked()) {
        host.pick();
        fn(name);
      }
    });
    b.addEventListener("mouseenter", () => host.hover());
    return b;
  };
  const resume = button("b1", 474, 330, "Esc", "Продолжить", "resume", () => api.resume());
  let open = false, sure = false;
  const flip = button("b2", 840, 250, "", "Настройки", "settings", (name) => {
    open = !open;
    page.classList.toggle("rx-off", open);
    setup.classList.toggle("rx-off", !open);
    name.textContent = open ? "Предметы" : "Настройки";
  });
  const leave = button("b3", 1126, 320, "", "Завершить забег", "quit", (name) => {
    if (!sure) {
      sure = true;
      name.textContent = "Точно завершить?";
      host.lockFor(450);
      return;
    }
    host.close();
    api.quit();
  });
  host.setKeys((e) => {
    if (host.locked()) return false;
    const now = document.activeElement, k = e.key.toLowerCase();
    if (e.key === "Enter" && (now === flip || now === leave || now?.dataset.k === "fullscreen")) return false;
    if (e.key === "Enter" || k === "p" || k === "з") {
      resume.click();
      return true;
    }
    return moveFocus(open ? m : stage, e.key);
  });
  first?.focus({ preventScroll: true });
  window.setTimeout(() => (first ?? resume).focus({ preventScroll: true }), 0);
}
const RARE = { simple: "Простая", rare: "Редкая", legendary: "Легендарная" };
function settings(p, host, api) {
  const s = { ...api.settings }, keys = h("div", "rx-card", p), g = h("div", "rx-keys", keys), box = h("div", "rx-card", p);
  for (const k of RELICS_CONTROLS) {
    h("kbd", "", g, k.key);
    h("span", "", g, k.action);
  }
  const save = () => {
    api.onSettings({ ...s });
    api.settings = { ...s };
  };
  for (const [label2, key] of [["Громкость", "volume"], ["Тряска экрана", "shake"], ["Частицы", "particles"]]) {
    const r22 = h("label", "", box, label2), i2 = h("input", "", r22);
    i2.type = "range";
    i2.min = "0";
    i2.max = "1";
    i2.step = "0.05";
    i2.value = String(s[key]);
    i2.addEventListener("input", () => {
      s[key] = Number(i2.value);
      save();
    });
  }
  const r2 = h("label", "", box, "Цифры урона"), i = h("input", "", r2);
  i.type = "checkbox";
  i.checked = s.numbers;
  i.addEventListener("change", () => {
    s.numbers = i.checked;
    save();
  });
  barButton(host, box, "", "Во весь экран", "", () => api.fullscreen()).dataset.k = "fullscreen";
}
const YOU = [
  [/(^|[^а-яё])(П|п)родержись(?![а-яё])/g, "$1$2родержитесь"],
  [/(^|[^а-яё])(В|в)ыбери(?![а-яё])/g, "$1$2ыберите"],
  [/(^|[^а-яё])(В|в)ыходи(?![а-яё])/g, "$1$2ыходите"],
  [/(^|[^а-яё])(В|в)ойди(?![а-яё])/g, "$1$2ойдите"],
  [/(^|[^а-яё])(П|п)рыгай(?![а-яё])/g, "$1$2рыгайте"],
  [/(^|[^а-яё])(П|п)рыгни(?![а-яё])/g, "$1$2рыгните"],
  [/забрала тебя/g, "забрала вас"]
];
function words(s) {
  if (!s) return s;
  let t = s;
  for (const [a, b] of YOU) t = t.replace(a, b);
  return t.replace(/ [—–] и /g, ", и ").replace(/ [—–] или /g, " или ").replace(/ [—–] /g, ": ").replace(/[—–]/g, "-").replace(/ → /g, ", взамен ");
}
function openRelicResults(host, w, outcome, s, onDone) {
  const v = relicsHud(w), H = w.relics.hero;
  const m = host.open("death", `s3-results rx-results ${outcome === "win" ? "s3-won" : outcome === "death" ? "s3-fell" : ""}`);
  h("div", "s3-title", m, outcome === "win" ? "ВЫ ВЕРНУЛИСЬ ДОМОЙ" : outcome === "death" ? "ВЫ ПОГИБЛИ" : "ЗАБЕГ ОКОНЧЕН");
  h("div", "s3-soft", m, outcome === "win" ? "Бездна отпустила вас. В этот раз." : outcome === "death" ? w.fx.lastDamageCause ? words(`Причина: ${w.fx.lastDamageCause}`) : "Вас забрала бездна." : "Вы закончили забег сами.");
  const cols = h("div", "s3-res", m);
  const a = h("div", "", cols);
  h("h2", "s3-h", a, `${H.name}, ${H.weapon.name.toLowerCase()}`);
  for (const [k, x] of [["Время", clock(s.time)], ["Уровень", String(s.level)], ["Этаж", String(s.floor)], ["Убито врагов", big(s.kills)], ["Нанесено урона", big(s.damageDealt)], ["Открыто сундуков", String(w.objects.openedTotal)]]) {
    const r2 = h("div", "s3-row", a);
    h("span", "", r2, k);
    h("b", "", r2, x);
  }
  const b = h("div", "", cols), all = [...v.artifact ? [v.artifact] : [], ...v.relics];
  h("h2", "s3-h", b, `Вещи: ${all.length}`);
  const tiles = h("div", "rx-tiles", b);
  tiles.style.marginTop = "10px";
  if (all.length === 0) h("span", "s3-dim", tiles, "Ни одной. Вещи лежат в сундуках.");
  for (const r2 of [...all, ...v.curses]) {
    const d = h("div", "", tiles);
    relicTile(d, r2, 34);
    h("span", "", d, r2.name);
  }
  const c = h("div", "", cols);
  h("h2", "s3-h", c, "Группы и превращения");
  const got = v.groups.filter((g) => g.count > 0).sort((x, y) => y.count - x.count);
  if (got.length === 0) h("div", "s3-dim", c, "Три вещи одной группы превращают героя.");
  for (const g of got) groupLine(c, g, false);
  const cards = hudStatCards(w);
  if (cards.length > 0) {
    const t = h("div", "s3-tags", c);
    t.style.marginTop = "12px";
    for (const x of cards) h("span", "", t, `${x.name} ${x.total}`);
  }
  const go = barButton(host, h("div", "ds-bar", m), "Enter", "Новый забег", "ds-primary", () => {
    host.close();
    onDone();
  });
  host.lockFor(900);
  host.setKeys((e) => {
    if (host.locked() || e.key !== "Enter") return false;
    go.click();
    return true;
  });
  window.setTimeout(() => go.focus({ preventScroll: true }), 950);
}
const num = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
function openStart(host, w, api) {
  const m = host.open("start", "rx-start");
  const head = h("div", "rx-head", m);
  h("small", "", h("div", "s3-logo", head, "THE DESCENT"), "НИСХОЖДЕНИЕ");
  h("div", "s3-soft", head, "Выберите героя. Его оружие останется с вами на весь забег, вещи изменят остальное.");
  const row = h("div", "rx-heroes", m);
  let hero = api.hero;
  const cards = RELIC_HEROES.map((d, i) => {
    const c = h("button", "s3-pick", row);
    c.type = "button";
    c.dataset.k = `hero:${d.id}`;
    c.style.setProperty("--rc", hexColor(d.color));
    const n = h("div", "s3-name", c, d.name);
    h("small", "", n, d.weapon.name);
    h("kbd", "", n, String(i + 1));
    h("p", "rx-play", c, d.play);
    const line = (name, text) => {
      const p = h("p", "", c);
      h("b", "", p, `${name}. `);
      p.append(document.createTextNode(text));
    };
    line(d.weapon.name, d.weapon.description);
    line(d.trait.name, d.trait.text);
    line(`ПКМ: ${d.weapon.special.name}`, d.weapon.special.description);
    const s = h("div", "rx-nums", c);
    for (const [k, v] of [["Здоровье", num(d.hp)], ["Бег", `${num(d.speed)} м/с`], ["Рывки", num(d.dashes)]]) {
      const x = h("span", "", s, `${k} `);
      h("b", "", x, v);
    }
    c.addEventListener("click", () => {
      if (!host.locked()) {
        host.pick();
        pick(i);
      }
    });
    c.addEventListener("mouseenter", () => host.hover());
    return c;
  });
  function pick(i) {
    hero = RELIC_HEROES[i].id;
    api.choose(hero);
    cards.forEach((c, k) => c.classList.toggle("s3-on", k === i));
    go.focus({ preventScroll: true });
  }
  const run = h("div", "", m);
  h("div", "rx-h", run, "Группы вещей в этом забеге. Три вещи одной группы превращают вас, пять дают полную форму");
  const list = h("div", "rx-run", run);
  for (const id of runContent(w.seed).groups) {
    const g = RELIC_GROUP_BY_ID[id], c = h("div", "", list);
    c.style.setProperty("--rc", GROUP_HUE[id].text);
    const b = h("b", "", c);
    h("i", "", b).innerHTML = signSvg(id, 20);
    h("span", "", b, `${g.name}: ${g.form}`);
    c.append(document.createTextNode(g.play));
  }
  const keys = h("div", "rx-hint", m);
  for (const k of RELICS_CONTROLS) {
    const x = h("span", "", keys);
    h("kbd", "", x, k.key);
    x.append(document.createTextNode(k.action));
  }
  const foot = h("div", "rx-foot", m);
  const go = barButton(host, foot, "Enter", "Начать забег", "ds-primary", () => {
    host.close();
    api.start();
  });
  go.dataset.k = "start";
  barButton(host, foot, "", "Во весь экран", "", () => api.fullscreen()).dataset.k = "fullscreen";
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n = Number(e.key), at2 = RELIC_HEROES.findIndex((d) => d.id === hero), len = RELIC_HEROES.length;
    if (n >= 1 && n <= len) {
      host.pick();
      pick(n - 1);
      return true;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      host.hover();
      pick((at2 + (e.key === "ArrowRight" ? 1 : -1) + len) % len);
      return true;
    }
    const at0 = document.activeElement;
    if (e.key === "Enter" && (at0 === go || at0?.tagName !== "BUTTON")) {
      go.click();
      return true;
    }
    return false;
  });
  pick(Math.max(0, RELIC_HEROES.findIndex((d) => d.id === hero)));
  window.setTimeout(() => go.focus({ preventScroll: true }), 0);
}
const RELICS_CSS = (
  /* css */
  `
@font-face { font-family: 'Rubik RX'; src: url(hud/rubik-cyrillic.woff2) format('woff2'); font-weight: 300 900; font-display: swap; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
@font-face { font-family: 'Rubik RX'; src: url(hud/rubik-latin.woff2) format('woff2'); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215; }
.rx-hud, .rx-esc { --rx-font: 'Rubik RX', 'Rubik', 'Segoe UI', system-ui, sans-serif; font-family: var(--rx-font); }
.rx-off { display: none !important; }

/* everything of the classic HUD that this mode shows in its own way or not at all */
.rx-on .ds-xpbar, .rx-on .ds-tl, .rx-on .ds-tc, .rx-on .ds-bl, .rx-on .ds-abil, .rx-on .ds-madvig, .rx-on .ds-itembar, .rx-on .ds-powers, .rx-on .s3-souls, .rx-on .s3-meter,
.rx-on .ds-pickup, .rx-on .ds-aim { display: none !important; }
.rx-on .ds-tr { left: 32px; right: auto; top: calc(134px * var(--k, 1)); text-align: left; }
.rx-on .ds-toasts { top: calc(274px * var(--k, 1)); right: calc(32px * var(--k, 1)); }
.rx-on .ds-btn.ds-primary kbd { color: inherit; }
/* the line about a refused mouse capture: at the lower edge, never over a menu or the finds */
.rx-page .locknote { bottom: 40px; width: min(460px, 34vw); box-sizing: border-box; }
.rx-page:has(.ds-overlay) .locknote, .rx-page:has(.rx-esc) .rx-hud { display: none; }
/* a long prompt leaves room for the note about a find */
.rx-on .ds-prompt { max-width: clamp(420px, calc(100vw - 800px), 820px); clip-path: none; }

/* ------------------------------------------------------------- fight: every group holds on to its own edge */
.rx-hud { position: absolute; inset: 0; pointer-events: none; }
.rx-hud > div { position: absolute; width: 0; height: 0; transform: scale(var(--k, 1)); }
.rx-hud text { font-family: var(--rx-font); }
.rx-hud svg { display: block; overflow: visible; }
.rx-hud-l { left: 0; top: 0; } .rx-hud-m { left: var(--mid, 50%); top: 0; } .rx-hud-r { left: 100%; top: 0; } .rx-hud-c { left: 100%; top: 100%; }
.rx-p { position: absolute; }
.rx-boss { display: none; margin-left: calc((var(--half, 0px) - var(--mid, 0px)) / var(--k, 1)); }
.rx-fight .rx-boss { display: block; }
.rx-cell { position: absolute; left: calc(464px + var(--i) * var(--step, 84px)); top: 22px; }
.rx-cell > i { position: absolute; left: 10px; top: 10px; width: 56px; height: 56px; border-radius: 9px; background: #fff; opacity: 0; }
.rx-cell.rx-flash > i { opacity: .95; }
.rx-land { position: absolute; left: -4px; top: -4px; }
.rx-mark { position: absolute; left: -24px; top: -24px; width: 48px; height: 48px; }
.rx-items { position: absolute; right: 25px; bottom: 25px; }
.rx-item { position: absolute; width: 54px; height: 60px; }
.rx-note { position: absolute; right: 32px; bottom: calc(94px + (max(var(--rows, 0), 1) - 1) * 52px); box-sizing: border-box; min-height: 70px; display: flex; align-items: center; gap: 9px; padding: 9px 22px 10px 12px; white-space: nowrap;
  color: #dbe1f2; background: #1a2242; border: 1.75px solid #11162a; border-radius: 12px; font: 500 17px/1.2 var(--rx-font); animation: rx-in .12s ease-out; }
.rx-note-i { width: 59px; display: grid; place-items: center; }
.rx-note b { display: flex; align-items: center; gap: 12px; margin-bottom: 2px; font-size: 22px; font-weight: 700; line-height: 25px; color: #f6edd6; }
.rx-note span { display: block; line-height: 24px; } .rx-note em { display: block; font-style: normal; font-weight: 600; line-height: 24px; }
.rx-note kbd { min-width: 24px; box-sizing: border-box; padding: 0 6px; text-align: center; font: 700 15.5px/21px var(--rx-font) !important; color: #11162a !important; background: #f6edd6; border-radius: 6px; }
@keyframes rx-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* ------------------------------------------------------------- pause: a stage of 1920x1080 */
.ds-overlay.rx-esc { display: block; padding: 0; overflow: hidden; background: rgba(19, 26, 48, .6); }
.rx-stage { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; margin: -540px 0 0 -960px; transform: scale(var(--s, 1)); color: #dfe3f0; font: 500 21px/29px var(--rx-font); }
.rx-stage button { appearance: none; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; outline: none; }
.rx-stage svg { display: block; }
.rx-stage i { font-style: normal; } .rx-stage b { font-weight: 600; }
.rx-pg, .rx-about { position: absolute; left: 0; top: 0; }
.rx-t { position: absolute; white-space: nowrap; transform: translateY(-50%); line-height: 1.2; }
.rx-t-h, .rx-t-sub { transform: translate(-50%, -50%); paint-order: stroke; -webkit-text-stroke: 4px #11162a; color: #dfe6f6; }
.rx-t-h { font-size: 54px; font-weight: 800; color: #fff3dc; -webkit-text-stroke-width: 8px; }
.rx-t-tab { transform: translate(-50%, -50%); font-size: 22px; font-weight: 700; color: #fff3dc; }
.rx-panel { position: absolute; height: 786px; background: 0 0 / 100% 100% no-repeat; }
.rx-rule { position: absolute; height: 2px; margin-top: -1px; background: #34446f; }
.rx-cellb { position: absolute; transform: translate(-50%, -50%); margin-top: 4px; border-radius: 12px; }
.rx-cellb > i { position: absolute; left: 50%; top: calc(50% - 9px); transform: translate(-50%, -50%); }
.rx-cellb > b { position: absolute; left: 0; right: 0; bottom: 3px; text-align: center; font-size: 19px; font-weight: 700; line-height: 20px; color: #c3cfec; }
.rx-cellb.rx-sel, .rx-stage .rx-curse.rx-sel, .rx-stage .rx-set.rx-sel { background: #33416f; box-shadow: 0 0 0 1.5px #ffe7a0; }
.rx-cellb.rx-sel > b { color: #fff6e2; }
.rx-pic { position: absolute; transform: translate(-50%, -50%); }
.rx-t-name { font-size: 34px; font-weight: 700; color: #fff6e2; }
.rx-t-kind { font-size: 19px; font-weight: 600; } .rx-t-kind b { margin-left: 20px; color: #fff6e2; }
.rx-body { position: absolute; width: 836px; }
.rx-body p { margin: 0 0 18px; padding-top: 3px; }
.rx-two { display: grid; grid-template-columns: 120px minmax(0, 1fr); margin-bottom: 7px; } .rx-two > span { font-size: 20px; color: #9fb0d6; } .rx-two > b { color: #fff6e2; }
.rx-two > b.rx-good { color: #a4e8d6; } .rx-two > b.rx-bad { color: #ff9d94; }
.rx-t-set { font-size: 20px; font-weight: 600; }
.rx-empty { position: absolute; left: 322px; top: 560px; width: 760px; margin: 0; color: #9fb0d6; }
.rx-side { position: absolute; }
.rx-st { display: flex; justify-content: space-between; height: 37px; line-height: 37px; } .rx-st > b { font-size: 22px; font-weight: 700; color: #fff6e2; }
.rx-side hr { height: 2px; margin: 14px 0 0; border: 0; background: #34446f; }
.rx-side h3 { margin: 18px 0 5px; font: 700 22px/30px var(--rx-font); } .rx-gold { color: #f0d384; } .rx-pink { color: #ff9ad8; } .rx-dim { margin: 0; color: #9fb0d6; }
.rx-stage .rx-set { display: flex; align-items: center; width: calc(100% + 16px); height: 35px; margin: 0 -8px; padding: 0 8px; border-radius: 9px; font-size: 20px; }
.rx-set > i { width: 34px; } .rx-set > b { color: #fff6e2; } .rx-set > em { margin-left: 14px; font-style: normal; font-size: 19px; } .rx-set > span { margin-left: auto; font-weight: 600; }
.rx-stage .rx-curse { display: flex; align-items: center; width: calc(100% + 28px); height: 50px; margin: 0 -14px; padding: 0 14px 0 9px; border-radius: 11px; font-size: 20px; }
.rx-curse > i { width: 55px; } .rx-curse > b { color: #fff6e2; }
.rx-curses.rx-many { display: flex; flex-wrap: wrap; gap: 4px 8px; margin: 0 -6px; } .rx-stage .rx-many .rx-curse { width: 54px; height: 54px; margin: 0; padding: 0; justify-content: center; } .rx-many .rx-curse > i { width: auto; }
.rx-stage .rx-b { position: absolute; display: flex; align-items: center; justify-content: center; gap: 12px; height: 68px; font-size: 24px; font-weight: 700; color: #fff8e6;
  box-sizing: content-box; border: 6px solid transparent; margin: -6px; background: border-box 0 0 / 100% 100% no-repeat; }
.rx-stage .rx-b:hover, .rx-stage .rx-b:focus-visible { filter: brightness(1.18); }
.rx-stage .rx-b > kbd { box-sizing: border-box; width: 50px; height: 28px; padding: 0; text-align: center; font: 700 16px/27px var(--rx-font); color: #1a2240; background: url(hud/tag.svg) center / 100% 100% no-repeat; }
.rx-setup { left: 96px; top: 190px; width: 1728px; display: flex; gap: 36px; align-items: flex-start; }
.rx-card { flex: 1; padding: 34px 40px; background: #1a2342; border: 3px solid #5b6c98; border-radius: 14px; box-shadow: 0 0 0 3px #11162a, 10px 12px 0 rgba(17, 22, 42, .5); }
.rx-keys { display: grid; grid-template-columns: auto 1fr; gap: 14px 24px; align-items: center; }
.rx-keys > kbd { justify-self: start; min-width: 34px; box-sizing: border-box; padding: 2px 11px; text-align: center; font: 700 18px/26px var(--rx-font); color: #11162a; background: #f6edd6; border-radius: 7px; }
.rx-card > label { display: flex; align-items: center; justify-content: space-between; height: 56px; } .rx-card input[type=range] { width: 340px; accent-color: #48bba9; } .rx-card input[type=checkbox] { width: 26px; height: 26px; accent-color: #48bba9; }
.rx-stage .rx-card .ds-btn { clip-path: none; margin-top: 22px; padding: 12px 24px; font: 700 21px var(--rx-font); color: #fff8e6; background: #26325c; border: 2px solid #5b6c98; border-radius: 9px; }

/* ------------------------------------------------------------- shared by the temporary screens */
.rx-tile { position: relative; flex: none; display: grid; place-items: center; font-style: normal; }
.rx-tile svg { display: block; }
.rx-tile > b { position: absolute; right: -2px; bottom: -3px; min-width: 16px; padding: 0 3px; text-align: center; font: 400 11px/15px var(--ds-display); color: #fff; background: #141a2c; border-radius: 6px; }
.rx-tile > u { position: absolute; left: -4px; top: -7px; font-size: 13px; line-height: 1; text-decoration: none; color: var(--ds-gold); text-shadow: 0 1px 2px #000; }
.rx-group { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 800; }
.rx-group > i, .rx-run b > i { font-style: normal; line-height: 0; }
.rx-pips { display: flex; gap: 3px; }
.rx-pips > i { width: 11px; height: 9px; background: rgba(255, 255, 255, .16); }
.rx-pips > i.on { background: var(--rc); }
.rx-pips > i:nth-child(3) { margin-right: 6px; }
.rx-group em { font-style: normal; color: var(--rc); }
.rx-face { line-height: 0; min-height: 84px; display: flex; align-items: center; }

/* ------------------------------------------------------------- start */
.ds-overlay.rx-start { background: var(--s3-screen); justify-content: safe center; gap: 14px; padding: 18px 32px 34px; }
.rx-start > * { width: 100%; max-width: 1320px; }
.rx-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; }
.rx-start .s3-logo { font-size: 30px; }
.rx-heroes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--s3-gap); }
.rx-heroes .s3-pick { gap: 8px; align-items: stretch; border-top: 3px solid var(--rc); padding: 12px 14px; }
.rx-heroes .s3-name small { font: 700 13px var(--ds-body); color: var(--rc); }
.rx-heroes .s3-name kbd { margin-left: auto; font-size: 14px; color: var(--s3-text-dim); }
.rx-heroes p { margin: 0; font-size: 14px; line-height: 1.32; color: var(--s3-text-soft); }
.rx-heroes p b { color: var(--s3-text); }
.rx-heroes .rx-play { color: var(--s3-text); font-weight: 600; }
.rx-nums { display: flex; gap: 14px; margin-top: auto; padding-top: 6px; font-size: 13px; color: var(--s3-text-dim); }
.rx-nums b { color: var(--s3-text); }
.rx-h { font: 400 16px var(--ds-display); margin: 0 0 6px; }
.rx-run { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 8px; }
.rx-run > div { padding: 7px 11px; background: var(--s3-surface); border-left: 3px solid var(--rc); font-size: 13px; line-height: 1.3; color: var(--s3-text-soft); }
.rx-run b { display: flex; align-items: center; gap: 8px; margin-bottom: 3px; font-size: 14px; color: var(--rc); }
.rx-hint { display: flex; flex-wrap: wrap; gap: 5px 18px; font-size: 14px; color: var(--s3-text-soft); }
.rx-hint kbd { margin-right: 6px; }
.rx-start .rx-foot { display: flex; justify-content: center; align-items: center; gap: 14px; }

/* ------------------------------------------------------------- level up */
.rx-levelup .ds-card { width: 290px; min-height: 320px; }
.rx-levelup .ds-rar { padding-right: 24px; }
.rx-was { font-size: 14px; font-weight: 600; color: var(--ds-dim); }
.rx-next { font-size: 16px; font-weight: 800; color: #fff; }
.rx-next.rx-huge { font: 400 30px/1.1 var(--ds-display); color: var(--rc); }
.rx-next span, .rx-was span { display: block; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--ds-dim); }
.rx-pair .ds-card { width: 320px; }
.rx-pair .rx-face { justify-content: center; padding: 10px 0; }
.rx-mode-star .ds-card.rx-can { outline: 2px dashed var(--ds-gold); outline-offset: 3px; }
.rx-mode-star .ds-card:not(.rx-can) { filter: brightness(.45); }
.rx-star { position: absolute !important; right: 34px; top: 9px; color: var(--ds-gold); font-size: 19px; }

/* ------------------------------------------------------------- results */
.rx-results .s3-res { width: min(1180px, 100%); grid-template-columns: 260px minmax(0, 1.5fr) minmax(0, 1fr); }
.rx-results .rx-tiles { display: flex; flex-wrap: wrap; gap: 8px 12px; }
.rx-results .rx-tiles > div { display: flex; align-items: center; gap: 11px; width: calc(50% - 6px); font-weight: 700; font-size: 14px; }
.rx-results .rx-group { padding: 5px 0; font-size: 15px; }
.rx-results .rx-group > .rx-pips { margin-left: auto; }
@media (max-width: 1000px) { .rx-heroes { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rx-results .s3-res { grid-template-columns: 1fr; } }
@media (min-width: 1700px) { .rx-start, .rx-levelup { zoom: 1.2; } }
`
);
let done = false;
function injectRelicsStyles() {
  if (done) return;
  done = true;
  const s = document.createElement("style");
  s.id = "ds-relics-styles";
  s.textContent = RELICS_CSS;
  document.head.append(s);
}
const KEY = "descent.relics.v1";
function lastHero() {
  try {
    const id = JSON.parse(window.localStorage?.getItem(KEY) ?? "{}").hero;
    if (id && id in RELIC_HERO_BY_ID) return id;
  } catch {
  }
  return "wanderer";
}
function saveHero(hero) {
  if (TEST_MODE.on) return;
  try {
    window.localStorage?.setItem(KEY, JSON.stringify({ hero }));
  } catch {
  }
}
class RelicsApp {
  constructor(w, ui, root, hooks) {
    __publicField(this, "view", new RelicsView());
    __publicField(this, "hud");
    __publicField(this, "hero", lastHero());
    /** Same place as MetaApp.session: a tester's key was used (nothing to pay here). */
    __publicField(this, "session", { cheat: () => {
    } });
    /** Words of the shared modules as this mode says them. */
    __publicField(this, "words", words);
    __publicField(this, "mapT", 0);
    __publicField(this, "altarText", { title: "АЛТАРЬ СИЛЫ", sub: "Вы удержали круг. Выберите усиление, оно останется до конца забега.", kind: "Дар алтаря" });
    this.w = w;
    this.ui = ui;
    this.hooks = hooks;
    injectRelicsStyles();
    preloadArt();
    root.classList.add("rx-page");
    const lock = root.querySelector(".locknote");
    if (lock?.textContent) lock.textContent = words(lock.textContent);
    root.querySelector(".ds-root")?.classList.add("rx-on");
    this.hud = new FightHud(root.querySelector(".ds-hud") ?? root);
  }
  /** Same place as the soul choice of the classic game: a pair of «Двойное дно» waits for the player. */
  get soulPending() {
    return this.w.relics.choices.length > 0;
  }
  /** Start screen. `onStart` runs when the world is ready for world.start(). */
  openCamp(onStart) {
    const w = this.w, H = this.hooks;
    this.ui.showDescentHint("");
    this.hud.clear();
    this.testHandle();
    openStart(this.ui.host, w, {
      hero: this.hero,
      choose: (id) => {
        this.hero = id;
        if (w.relics.hero.id !== id) selectRelicHero(w, id);
      },
      start: () => {
        saveHero(this.hero);
        selectRelicHero(w, this.hero);
        w.reset(w.seed);
        H.worldReset();
        onStart(w.relics.hero.weapon.id);
      },
      fullscreen: () => H.fullscreen()
    });
  }
  runProps() {
    return { test_all: false, camp_levels: 0 };
  }
  frame() {
  }
  showSoulChoice(done2) {
    openPair(this.ui.host, this.w, done2);
  }
  fillHud(v) {
    v.abilities = [];
    v.items = [];
    v.powers = [];
    v.souls = [];
    v.heroMeter = null;
    const w = this.w;
    this.hud.update(fightView(w), w.relics.hero.id);
    if (this.mapT-- <= 0) {
      this.mapT = 3;
      this.hud.showMap(mapView(w), () => mapIsland(w), `${w.seed}|${w.floor}|${w.terrain.biome}`);
    }
  }
  /** Finds and transformations from the simulation. True = something great happened (sound). */
  event(e) {
    if (e.kind === "relic") {
      const r2 = relicFound(this.w, e.id, e.rank);
      if (r2) this.hud.found(r2);
      return false;
    }
    if (e.kind !== "form") return false;
    const v = relicsHud(this.w), g = v.groups.find((x) => x.id === e.group), full = e.rank >= 2;
    if (g) {
      const d = formOf(g.id);
      this.hud.form(g, full && d.shortFull || d.short, full, v.button.some((b) => b.id === d.id));
    }
    return true;
  }
  showLevelUp(done2) {
    openRelicLevelUp(this.ui.host, this.w, { shown: (ids) => this.hooks.offered(ids), did: (a, id) => this.hooks.chose(a, id), done: done2 });
  }
  showPause() {
    const H = this.hooks;
    openPause(this.ui.host, this.w, { settings: { ...H.settings() }, onSettings: (s) => H.applySettings(s), resume: () => H.resume(), quit: () => H.quitRun(), fullscreen: () => H.fullscreen() });
  }
  showResults(outcome, s, done2) {
    openRelicResults(this.ui.host, this.w, outcome, s, done2);
  }
  /** ?test only: window.descentTest.relics gives relics without chests (screenshots, checks by hand). */
  testHandle() {
    const T = window.descentTest;
    if (!TEST_MODE.on || !T) return;
    const w = this.w;
    T.relics = {
      give: (...ids) => ids.map((id) => gainRelic(w, id, "test")),
      curse: (id) => gainCurse(w, id, "test"),
      rank: (id) => rankUp(w, id, "test"),
      level: (n = 1) => {
        w.player.level += n;
        w.levelUp.pending += n;
      },
      hud: () => relicsHud(w)
    };
  }
}
export {
  RelicsApp
};
