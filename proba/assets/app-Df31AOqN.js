const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./moments-jWVi9Q1O.js","./index-Cs5CETDl.js","./calm-Cp1Ibsqv.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { G as Group, M as MeshBasicMaterial, D as DoubleSide, A as AdditiveBlending, R as RingGeometry, a as AI_SNAIL, S as SNAIL, b as Matrix4, V as Vector3, Q as Quaternion, C as Color, t as tiltToGround, I as InstancedMesh, c as DynamicDrawUsage, d as InstancedBufferAttribute, e as Shape, f as Vector2, g as ShapeGeometry, B as BoxGeometry, h as clearCrescent, i as CircleGeometry, j as ConeGeometry, k as MeshLambertMaterial, l as SphereGeometry, m as DodecahedronGeometry, n as IcosahedronGeometry, o as Mesh, p as CapsuleGeometry, E as EXTRA_WEAPONS, q as blood, F as FILL, r as CLEAR, s as ENEMY_TINT, u as SIM_DT, v as CylinderGeometry, T as TetrahedronGeometry, O as OctahedronGeometry, w as BackSide, x as TorusGeometry, y as spaced, z as h, H as roman, J as countOf, K as relicOffers, L as cardId, N as hudCard, P as canRisk, U as rankRows, W as relicRisk, X as relicReroll, Y as relicPick, Z as toggleStar, _ as relicBlock, $ as fusionAsk, a0 as relicFound, a1 as fuse, a2 as leaveFusions, a3 as chooseRelic, a4 as relicsHud, a5 as runStats, a6 as moveFocus, a7 as clock, a8 as big, a9 as hudStatCards, aa as TEST_MODE, ab as RELIC_HEROES, ac as runContent, ad as RELIC_GROUP_BY_ID, ae as __vitePreload, af as FUSIONS, ag as fightView, ah as calm, ai as mapView, aj as mapIsland, ak as formOf, al as inGroup, am as offerFusions, an as rankUp, ao as gainCurse, ap as gainRelic, aq as RELIC_HERO_BY_ID, ar as selectRelicHero, as as shelter, at as FUSION_RULES } from "./index-Cs5CETDl.js";
import { c as calmFx, s as setCalmFx } from "./calm-Cp1Ibsqv.js";
const TRACKS = 6, WAVES = 3, NOTES = 96, FADE = 2.2, LIFT = 0.14;
const COLOR = new Color(14262527);
const M$1 = new Matrix4(), P$1 = new Vector3(), Q$1 = new Quaternion(), S$1 = new Vector3(), C = new Color(), UP$1 = new Vector3(0, 1, 0);
function noteShape() {
  const s = new Shape();
  s.absellipse(-0.1, 0, 0.13, 0.1, 0, Math.PI * 2, false, 0.4);
  const stem = new Shape([[0, 0.02], [0.05, 0.02], [0.05, 0.36], [0.2, 0.24], [0.2, 0.34], [0.05, 0.48], [0, 0.48]].map(([x, y]) => new Vector2(x, y)));
  return new ShapeGeometry([s, stem], 8);
}
function pool(geo, mat, cap, order) {
  const m = new InstancedMesh(geo, mat, cap);
  m.instanceMatrix.setUsage(DynamicDrawUsage);
  m.instanceColor = new InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(DynamicDrawUsage);
  m.count = 0;
  m.visible = false;
  m.frustumCulled = false;
  m.renderOrder = order;
  return m;
}
class SnailMusic {
  constructor() {
    __publicField(this, "group", new Group());
    // light is added, so a ring fades by getting dark
    __publicField(this, "rings", pool(new RingGeometry(0.97, 1, 72).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide }), TRACKS * (WAVES + 1), 2));
    __publicField(this, "notes", pool(noteShape(), new MeshBasicMaterial({ side: DoubleSide }), NOTES, 3));
    __publicField(this, "tracks", Array.from({ length: TRACKS }, () => ({ uid: -1, x: 0, y: 0, z: 0, level: 0, seen: false })));
    __publicField(this, "time", 0);
    this.group.name = "snailMusic";
    this.group.add(this.rings, this.notes);
  }
  clear() {
    for (const t of this.tracks) {
      t.uid = -1;
      t.level = 0;
    }
    this.rings.count = this.notes.count = 0;
    this.rings.visible = this.notes.visible = false;
  }
  update(w, dt) {
    this.time += dt;
    const E = w.enemies, F2 = w.relics.snailDoll;
    if (!w.relics.on || w.terrain.voidAll) {
      this.clear();
      return;
    }
    for (const t of this.tracks) t.seen = false;
    for (const e of F2.snails) {
      if (!E.isAlive(e) || E.ai[e] !== AI_SNAIL || E.st[e] !== 1) continue;
      let t = this.tracks.find((q) => q.uid === E.uid[e]);
      if (!t) {
        t = this.tracks.reduce((a, b) => b.level < a.level ? b : a);
        t.uid = E.uid[e];
        t.level = 0;
      }
      t.seen = true;
      t.x = E.x[e];
      t.y = E.y[e];
      t.z = E.z[e];
    }
    let n2 = 0;
    for (const t of this.tracks) {
      t.level = Math.max(0, Math.min(1, t.level + (t.seen ? dt : -dt) * FADE));
      if (t.level <= 0) continue;
      const g = w.terrain.rawHeight(t.x, t.z), k = t.level * t.level * (3 - 2 * t.level);
      n2 = this.ring(w, n2, t, g, SNAIL.radius, 0.55 * k);
      for (let q = 0; q < WAVES; q++) {
        const u = (this.time * 0.45 + q / WAVES) % 1;
        n2 = this.ring(w, n2, t, g, 1 + (SNAIL.radius - 1) * u, 0.75 * k * Math.sin(Math.PI * Math.min(1, u * 1.15)));
      }
    }
    this.show(this.rings, n2);
    n2 = 0;
    if (F2.snails.length) for (let k = 0; k < E.count && n2 < NOTES; k++) {
      const i = E.active[k];
      if (F2.pace(w, i) <= 1) continue;
      const a = this.time * 3 + i * 1.7, h2 = (E.types[E.type[i]]?.height ?? 1) * (E.scale[i] || 1);
      M$1.compose(P$1.set(E.x[i], E.y[i] + E.alt[i] + h2 + 0.45 + 0.12 * Math.sin(a * 2), E.z[i]), Q$1.setFromAxisAngle(UP$1, Math.sin(a) * 0.5 + w.input.yaw), S$1.setScalar(0.9));
      M$1.toArray(this.notes.instanceMatrix.array, n2 * 16);
      COLOR.toArray(this.notes.instanceColor.array, n2 * 3);
      n2++;
    }
    this.show(this.notes, n2);
  }
  ring(w, n2, t, g, r, light) {
    if (light <= 0.01) return n2;
    const up = tiltToGround(w, t.x, t.z, g, r, Q$1);
    M$1.compose(P$1.set(t.x, g + LIFT + up, t.z), Q$1, S$1.set(r, 1, r)).toArray(this.rings.instanceMatrix.array, n2 * 16);
    C.copy(COLOR).multiplyScalar(light).toArray(this.rings.instanceColor.array, n2 * 3);
    return n2 + 1;
  }
  show(m, n2) {
    m.count = n2;
    m.visible = n2 > 0;
    if (n2) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
    }
  }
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
  arc: { geo: () => clearCrescent(true), mat: () => glass(0.9), size: (s) => Math.max(0.8, s.radius * 1.2), trail: 0, width: 0, spin: 0 },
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
    /** The faint wall behind the bright ridge of the blade's wave (clearStrikes.ts). */
    __publicField(this, "wallMat", basic({ transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide }));
    __publicField(this, "walls", new Pool(clearCrescent(false), this.wallMat, 200, 2));
    __publicField(this, "discs", new Pool(new CircleGeometry(1, 28).rotateX(-Math.PI / 2), glass(0.42), 200, 1));
    __publicField(this, "spikes", new Pool(new ConeGeometry(0.1, 0.8, 4).translate(0, 0.3, 0), new MeshLambertMaterial(), 900));
    __publicField(this, "domes", new Pool(new SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), glass(0.2), 24, 4));
    __publicField(this, "shell");
    __publicField(this, "shellMat", basic({ transparent: true, opacity: 0.5, depthWrite: false, side: BackSide }));
    __publicField(this, "music", new SnailMusic());
    __publicField(this, "time", 0);
    this.group.name = "relics";
    this.group.add(this.music.group);
    for (const k of KINDS) {
      this.shots[k] = new Pool(SHOTS[k].geo(), SHOTS[k].mat(), k === "bigOrb" ? 40 : 700, 2);
      this.group.add(this.shots[k].mesh);
    }
    const ring2 = new RingGeometry(0.95, 1, 48);
    ring2.rotateX(-Math.PI / 2);
    this.rings = new Pool(ring2, glass(0.85), 400, 2);
    this.shell = new Mesh(new CapsuleGeometry(0.8, 0.7, 4, 14).translate(0, 1, 0), this.shellMat);
    this.shell.visible = false;
    this.shell.renderOrder = 5;
    this.group.add(this.trails.mesh, this.walls.mesh, this.rings.mesh, this.discs.mesh, this.spikes.mesh, this.domes.mesh, this.shell);
    Object.assign(EXTRA_WEAPONS, { archerBow: bowModel, mageStaff: staffModel, ninjaKatana: katanaModel });
    const wounds = Reflect.get(blood, "woundsOf");
    if (wounds) ENEMY_TINT.red = (w, e) => {
      const n2 = Number(wounds(w, e));
      return n2 > 0 ? Math.min(1, 0.4 + n2 * 0.15) : 0;
    };
  }
  clear() {
    this.music.clear();
    for (const p of this.pools()) p.flush();
    this.shell.visible = false;
  }
  pools() {
    return [...KINDS.map((k) => this.shots[k]), this.trails, this.walls, this.rings, this.discs, this.spikes, this.domes];
  }
  update(w, pos, alpha, dt) {
    this.time += dt;
    const R = w.relics;
    this.music.update(w, dt);
    if (R.on && !w.terrain.voidAll) {
      this.fly(w, alpha);
      this.zones(w);
      this.aim(w);
    }
    if (this.walls.n) this.wallMat.opacity = FILL.ask(CLEAR.fill.arc, this.walls.n);
    for (const k of KINDS) this.shots[k].flush();
    this.trails.flush();
    this.walls.flush();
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
    const back2 = (1 - alpha) * SIM_DT;
    for (const T of w.relics.st.fusion.threads) if (T.on) {
      const dx = T.bx - T.ax, dz = T.bz - T.az, l = Math.hypot(dx, dz), n2 = Math.max(1, Math.min(10, Math.ceil(l / 2.5)));
      Q.setFromAxisAngle(UP, Math.atan2(-dx, -dz));
      for (let k = 0; k < n2; k++) {
        const u = (k + 0.5) / n2, x = T.ax + dx * u, z = T.az + dz * u;
        this.trails.add(x, Math.max(T.ay + (T.by - T.ay) * u, w.terrain.rawHeight(x, z) + 0.4), z, Q, 0.12, 0.12, l / n2 + 0.05, k * 2 < n2 ? 15262975 : 16757850, 1.6);
      }
    }
    for (const s of w.relics.shots.list) {
      const D = SHOTS[s.kind], k = D.size(s) * (1 + s.grow * s.flown * 0.5), x = s.x - s.dx * s.speed * back2, z = s.z - s.dz * s.speed * back2;
      Q.setFromAxisAngle(UP, Math.atan2(-s.dx, -s.dz));
      if (D.trail > 0) {
        const l = Math.min(s.flown, s.speed * D.trail + 0.3);
        this.trails.add(x - s.dx * l * 0.5, s.y, z - s.dz * l * 0.5, Q, D.width * k, D.width * k, l, s.color);
      }
      if (D.spin > 0) Q.multiply(Q2.setFromAxisAngle(SIDE, -this.time * D.spin * (s.kind === "bigOrb" ? s.speed / 6 : 1)));
      this.shots[s.kind].add(x, s.y, z, Q, k, k, k, s.kind === "coin" ? 16765514 : s.color, s.kind === "arrow" ? 1.15 : 1);
      if (s.kind === "arc") this.walls.add(x, s.y, z, Q, k, k, k, s.color);
      if (s.lob > 0) this.ring(w, s.x + s.dx * s.speed * s.life, s.z + s.dz * s.speed * s.life, Math.max(0.6, s.blast), s.color);
      if (s.roll > 0) {
        this.ring(w, x, z, s.roll, s.color);
        if (!s.r) this.ring(w, x, z, s.blast, s.color, 0.55);
      }
    }
  }
  ring(w, x, z, r, color, light = 1) {
    const g = w.terrain.rawHeight(x, z), up = tiltToGround(w, x, z, g, r, Q2);
    this.rings.add(x, g + 0.12 + up, z, Q2, r, 1, r, color, light);
  }
  aim(w) {
    const R = w.relics, A = R.aim;
    if (!A.on || R.hero.id !== "mage" || !w.player.alive || w.state !== "playing") return;
    const r = (R.hero.weapon.explodeRadius ?? 3) * w.player.stats.area * (R.combo > 0 ? 1.5 : 1);
    this.rings.add(A.x, A.y + 0.14 + tiltToGround(w, A.x, A.z, A.y, r, Q2), A.z, Q2, r, 1, r, 15260927);
    this.discs.add(A.x, A.y + 0.14, A.z, FLAT, 0.16, 1, 0.16, 16777215);
  }
  zones(w) {
    for (const z of w.relics.zones.list) {
      const r = z.radius * Math.min(1, z.t / 0.3 + 0.15, (z.total - z.t) / 0.12 + 0.3), up = tiltToGround(w, z.x, z.z, z.y, r, Q2), y = z.y + 0.07 + up;
      if (z.look === "dome") {
        this.domes.add(z.x, z.y, z.z, FLAT, r, r, r, z.color);
        this.rings.add(z.x, y + 0.03, z.z, Q2, r, 1, r, z.color);
        continue;
      }
      const pulse = z.look === "hot" ? 0.85 + 0.25 * Math.sin(this.time * 9 + z.x) : 1;
      const color = z.look === "blood" ? 10096418 : z.look === "hot" ? 16738842 : z.color;
      this.discs.add(z.x, y, z.z, Q2, r, 1, r, color, pulse);
      this.rings.add(z.x, y + 0.02, z.z, Q2, r, 1, r, z.look === "hot" ? 16760906 : z.look === "blood" ? 14698602 : z.color, pulse);
      if (z.look !== "needles") continue;
      const n2 = Math.min(26, Math.round(5 + r * r * 1.6));
      for (let k = 0; k < n2; k++) {
        const a = k * 2.4 + z.x, d = r * 0.93 * Math.sqrt((k + 0.5) / n2), x = z.x + Math.cos(a) * d, q = z.z + Math.sin(a) * d;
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
  const glow2 = put(g, new IcosahedronGeometry(0.25, 1), new MeshBasicMaterial({ color: 11832575, transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false }), 1.34);
  glow2.castShadow = false;
  return g;
});
const RARITY = ["dim", "rarity-simple", "rarity-rare", "rarity-legendary", "rarity-cursed", "suction", "shine", "hover", "hover-legendary", "take-card", "card-fly", "card-land"];
const STEM_FILES = {
  cards: ["level-up", "card-deal-1", "card-deal-2", "card-deal-3", "rank-seal", ...RARITY],
  chest: ["item-appear", "chest-open", "chest-draw", "chest-creak", "card-rise", "mark-steel", "crack", "card-turn", "hit-turn", "reveal-lines", ...RARITY],
  fusion: ["icon-link", "dim", "card-out", "stitch-1", "stitch-2", "stitch-3", "stitch-4", "stitch-5", "stitch-6", "ring", "thread-tension", "scissors-open", "hit-merge", "reveal-lines", "name-ink", "card-fly", "slot-place"],
  set: [
    "item-appear",
    "card-fly",
    "card-land",
    "blood-link",
    "dim",
    "card-out",
    "blood-flow",
    "blood-pulse-1",
    "blood-pulse-2",
    "blood-pulse-3",
    "eyes-open",
    "hit-set3",
    "name-ink",
    "form-ready",
    "star-1",
    "star-2",
    "star-3",
    "star-4",
    "star-5",
    "star-collapse",
    "hit-set5",
    "world-wave",
    "crown-drop-1",
    "crown-drop-2",
    "crown-drop-3",
    "crown-drop-4",
    "crown-drop-5",
    "world-return",
    "rarity-legendary"
  ]
};
const STEM_NAMES = new Set(Object.values(STEM_FILES).flat());
const LEAD = { "card-deal-1": 0.255, "card-deal-2": 0.255, "card-deal-3": 0.255, "rank-seal": 0.42, suction: 0.45, "card-out": 0.36 };
const BLOWS = {
  "rarity-legendary": { power: 1, from: 0.19, to: 0.1 },
  "hit-merge": { power: 2, from: 0.13, to: 0.07 },
  "hit-turn": { power: 3, from: 0.1, to: 0.06 },
  "hit-set3": { power: 4, from: 0.19, to: 0.1 },
  "hit-set5": { power: 5, from: 0.36, to: 0.2 }
};
const CALM_OFF = /* @__PURE__ */ new Set(["crack", "chest-creak", "snip", "blood-pulse-1", "blood-pulse-2", "blood-pulse-3", "room-tone", "card-fly", "card-out"]);
const CALM_AS = { "hit-set3": "rarity-legendary", "hit-set5": "rarity-legendary" };
const DETUNE = { hover: 0.04, "hover-legendary": 0.04, "card-deal-1": 0.02, "card-deal-2": 0.02, "card-deal-3": 0.02, "take-card": 0.02 };
const OLD = {
  "level-up": ["levelUp", 1, 1],
  hover: ["uiHover", 1, 1],
  "hover-legendary": ["uiHover", 1, 1],
  "take-card": ["uiPick", 1, 1],
  "chest-open": ["chestOpen", 0.7, 1.3],
  "form-ready": ["levelUp", 0.7, 0.7],
  "rarity-legendary": ["levelUp", 0.7, 0.7],
  "hit-turn": ["levelUp", 0.7, 0.7],
  "hit-merge": ["levelUp", 0.7, 0.7],
  "hit-set3": ["levelUp", 0.7, 0.7],
  "hit-set5": ["levelUp", 0.7, 0.7]
};
const SILENT = { load() {
}, play() {
}, cues: () => () => {
}, setVolume() {
} };
const MIX = {
  trim: 0,
  dark: -6,
  darkIn: 0.3,
  hush: 0.15,
  hushIn: 0.06,
  back: 0.6,
  under: -24,
  gone: 0.02,
  calmUnder: -6,
  calmBlow: -8,
  calmCut: 80,
  calmAttack: 0.04,
  hoverGap: 0.08,
  playGap: 0.12,
  same: 0.4,
  blowGap: 0.2,
  cut: 0.06,
  parallel: 4
};
const LIMIT = { threshold: -2, ratio: 20, attack: 1e-3, release: 0.09, makeup: -0.6 * 2 * (1 - 1 / 20) };
const amp = (db) => 10 ** (db / 20);
class Line {
  constructor(param) {
    __publicField(this, "p", [{ t: 0, v: 1 }]);
    this.param = param;
    param.value = 1;
  }
  at(t) {
    const p = this.p, i = p.findIndex((x) => x.t > t);
    if (i < 0) return p[p.length - 1].v;
    if (i === 0) return p[0].v;
    const a = p[i - 1], b = p[i];
    return a.v + (b.v - a.v) * (t - a.t) / (b.t - a.t);
  }
  /** From `t` on: to `v` within `dur`, everything planned later is forgotten. */
  to(t, v, dur) {
    const a = this.at(t);
    this.p = [...this.p.filter((x) => x.t < t), { t, v: a }, { t: t + Math.max(1e-3, dur), v }];
    return this;
  }
  write(now) {
    const v = this.at(now), later = this.p.filter((x) => x.t > now);
    this.param.cancelScheduledValues(now);
    this.param.setValueAtTime(v, now);
    for (const x of later) this.param.linearRampToValueAtTime(x.v, x.t);
    this.p = [{ t: now, v }, ...later];
  }
}
function createStems(sfx, folder = "stems/") {
  const raw = /* @__PURE__ */ new Map(), ready = /* @__PURE__ */ new Map(), asked = /* @__PURE__ */ new Set(), queue = [];
  const jobs = /* @__PURE__ */ new Set(), played = /* @__PURE__ */ new Map();
  let chain = null, waves = [], duck = null, owner = null;
  let slider = 1, running = 0, refused = 0, waiting = false, blow = { at: -9, power: 0 };
  const level = () => sfx.level * slider;
  function ask(names) {
    for (const n2 of names) if (STEM_NAMES.has(n2) && !asked.has(n2)) {
      asked.add(n2);
      queue.push(n2);
    }
    pump();
  }
  const load = (group) => ask(STEM_FILES[group]);
  function pump() {
    while (running < MIX.parallel && queue.length > 0) {
      running++;
      void fetchOne(queue.shift()).then(() => {
        running--;
        pump();
      });
    }
  }
  async function fetchOne(name) {
    try {
      if (refused >= 3) throw new Error("no Ogg here");
      const r = await fetch(`${folder}${name}.ogg`);
      if (!r.ok) throw new Error(String(r.status));
      raw.set(name, await r.arrayBuffer());
      await decode(name);
    } catch {
      raw.delete(name);
    }
  }
  async function decode(name) {
    const g = sfx.graph, bytes = raw.get(name);
    if (!bytes) return;
    if (!g) {
      later();
      return;
    }
    raw.delete(name);
    try {
      ready.set(name, await new Promise((ok, no) => {
        const p = g.ctx.decodeAudioData(bytes, ok, no);
        p?.then(ok, no);
      }));
      refused = 0;
      for (const j of jobs) if (j.name === name && !j.voice) start(j);
    } catch {
      if (ready.size === 0) refused++;
    }
  }
  function later() {
    if (waiting) return;
    waiting = true;
    const t = setTimeout(() => {
      waiting = false;
      if (sfx.graph) for (const n2 of [...raw.keys()]) void decode(n2);
      else if (raw.size > 0) later();
    }, 300);
    t.unref?.();
  }
  function open() {
    const g = sfx.graph;
    if (!g || level() <= 0) return null;
    if (!duck) {
      const d = g.ctx.createGain();
      duck = { ctx: g.ctx, line: new Line(d.gain) };
      g.muffle.disconnect();
      g.muffle.connect(d);
      d.connect(g.out);
    }
    if (chain) {
      volume();
      return chain;
    }
    const { ctx } = g, trim = ctx.createGain(), limit = ctx.createDynamicsCompressor(), out = ctx.createGain();
    trim.gain.value = amp(MIX.trim);
    limit.threshold.value = LIMIT.threshold;
    limit.knee.value = 0;
    limit.ratio.value = LIMIT.ratio;
    limit.attack.value = LIMIT.attack;
    limit.release.value = LIMIT.release;
    out.gain.value = amp(LIMIT.makeup) * level();
    trim.connect(limit);
    limit.connect(out);
    out.connect(ctx.destination);
    return chain = { level: level(), ctx, trim, limit, out };
  }
  function volume() {
    if (!chain || chain.level === level()) return;
    chain.level = level();
    chain.out.gain.setTargetAtTime(amp(LIMIT.makeup) * chain.level, chain.ctx.currentTime, 0.03);
  }
  function idle() {
    if (jobs.size > 0 || !chain) return;
    for (const w of waves) w.node.disconnect();
    waves = [];
    chain.trim.disconnect();
    chain.limit.disconnect();
    chain.out.disconnect();
    chain = null;
  }
  function newWave(c, from) {
    const node = c.ctx.createGain(), w = { from, node, line: new Line(node.gain) };
    node.connect(c.trim);
    waves.push(w);
    waves.sort((a, b) => a.from - b.from);
    return w;
  }
  function waveNow(c, now) {
    return waves.filter((w) => w.from <= now && w.line.at(now) > 0.99).pop() ?? newWave(c, now);
  }
  function done2(j) {
    if (j.over) return;
    j.over = true;
    jobs.delete(j);
    if (j.timer !== null) clearTimeout(j.timer);
    if (j.voice) {
      j.voice.src.onended = null;
      for (const n2 of j.voice.nodes) n2.disconnect();
    }
    idle();
  }
  function old(name) {
    const o = OLD[name];
    if (o) sfx.play(o[0], { volume: o[1] * slider, pitch: o[2] });
  }
  function start(j) {
    const c = chain, buf = ready.get(j.name);
    if (!c || !buf || j.over) return;
    if (j.timer !== null) {
      clearTimeout(j.timer);
      j.timer = null;
    }
    const { ctx } = c, now = ctx.currentTime, b = BLOWS[j.name], calm2 = calmFx(), wobble = DETUNE[j.name] ?? 0;
    const rate = 1 + (Math.random() * 2 - 1) * wobble, begin = j.at - (LEAD[j.name] ?? 0) / rate, t = Math.max(now, begin), skip = Math.max(0, (t - begin) * rate);
    if (skip >= buf.duration - 0.02) {
      done2(j);
      return;
    }
    const src = ctx.createBufferSource(), gain = ctx.createGain(), v = amp(j.db + (b && calm2 ? MIX.calmBlow : 0)), nodes = [src, gain];
    src.buffer = buf;
    src.playbackRate.value = rate;
    src.connect(gain);
    if (b && calm2) {
      const f2 = ctx.createBiquadFilter();
      f2.type = "highpass";
      f2.frequency.value = MIX.calmCut;
      f2.Q.value = 0.7;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(v, t + MIX.calmAttack);
      gain.connect(f2);
      f2.connect(j.wave.node);
      nodes.push(f2);
    } else {
      gain.gain.value = v;
      gain.connect(j.wave.node);
    }
    j.voice = { src, gain, nodes, start: t };
    src.onended = () => done2(j);
    src.start(t, skip);
    if (!b) return;
    hush(c, j, calm2);
    for (const k of j.list?.jobs ?? []) if (k.at > j.at && k.voice && BLOWS[k.name]) hush(c, k, calm2);
  }
  function hush(c, j, calm2) {
    const b = BLOWS[j.name], now = c.ctx.currentTime, at2 = Math.max(now, j.at), from = Math.max(now, at2 - b.from), d = duck.line;
    for (const w of waves) {
      if (w.from >= j.wave.from || w === j.wave) continue;
      w.line.to(from, calm2 ? MIX_CALM_UNDER : MIX_UNDER, b.from - b.to);
      if (!calm2) w.line.to(at2, 0, MIX.gone);
      w.line.write(now);
    }
    if (calm2) return;
    d.to(Math.max(now, at2 - MIX.hush), 0, MIX.hushIn).to(at2, (j.list ?? owner)?.dark ? amp(MIX.dark) : 1, MIX.back).write(now);
  }
  const calmName = (name, calm2) => !calm2 ? name : CALM_OFF.has(name) ? null : CALM_AS[name] ?? name;
  function add(name, at2, db, wave, list, now) {
    const j = { name, at: at2, db, wave, list, voice: null, timer: null, over: false };
    jobs.add(j);
    list?.jobs.push(j);
    if (ready.has(name)) {
      start(j);
      return j;
    }
    ask([name]);
    j.timer = setTimeout(() => {
      j.timer = null;
      old(name);
      done2(j);
    }, Math.max(0, at2 - now) * 1e3);
    return j;
  }
  function play(asks, db = 0) {
    const c = open(), name = calmName(asks, calmFx());
    if (!c) return;
    const now = c.ctx.currentTime, key = asks.startsWith("hover") ? "hover" : name ?? "";
    if (!name || now - (played.get(key) ?? -9) < (key === "hover" ? MIX.hoverGap : MIX.playGap)) {
      idle();
      return;
    }
    for (const j of jobs) if (j.list && key !== "hover" && j.name === name && Math.abs(j.at - now) < MIX.same) return;
    const b = BLOWS[name];
    if (b && Math.abs(now - blow.at) < MIX.blowGap && b.power <= blow.power) {
      idle();
      return;
    }
    played.set(key, now);
    if (!ready.has(name)) {
      ask([name]);
      old(name);
      idle();
      return;
    }
    if (b) blow = { at: now, power: b.power };
    add(name, now + (LEAD[name] ?? 0), db, b ? newWave(c, now) : waveNow(c, now), null, now);
  }
  function cues(list) {
    const c = open();
    if (!c || list.length === 0) return () => {
    };
    const calm2 = calmFx(), now = c.ctx.currentTime, me = { jobs: [], dark: false };
    let plan = list.map((q) => ({ name: calmName(q.name, calm2), at: now + q.at / 1e3, db: q.db ?? 0 })).filter((q) => q.name !== null).sort((a, b) => a.at - b.at || Number(b.name in BLOWS) - Number(a.name in BLOWS));
    plan = plan.filter((q) => {
      const p = played.get(q.name);
      return p === void 0 || q.at - p >= MIX.same;
    });
    plan = plan.filter((q) => {
      const b = BLOWS[q.name];
      return !b || !plan.some((o) => {
        const x = BLOWS[o.name];
        return o !== q && x && Math.abs(o.at - q.at) < MIX.blowGap && (x.power > b.power || x.power === b.power && plan.indexOf(o) < plan.indexOf(q));
      });
    });
    if (owner) release(owner, now);
    owner = me;
    let wave = waveNow(c, now);
    for (const q of plan) {
      const b = BLOWS[q.name];
      if (b) {
        wave = newWave(c, q.at);
        blow = { at: q.at, power: b.power };
      }
      if (q.name === "dim") {
        me.dark = true;
        duck.line.to(q.at, amp(MIX.dark), MIX.darkIn).write(now);
      }
      add(q.name, q.at, q.db, wave, me, now);
    }
    idle();
    return () => stop(me);
  }
  function release(l, now) {
    if (owner !== l) return;
    owner = null;
    duck?.line.to(now, 1, MIX.back).write(now);
  }
  function stop(l) {
    const c = chain;
    if (duck) release(l, duck.ctx.currentTime);
    if (!c) return;
    const now = c.ctx.currentTime;
    let struck = false;
    for (const j of [...l.jobs]) {
      if (j.over || j.at <= now) continue;
      if (BLOWS[j.name]) struck = true;
      if (j.voice && j.voice.start < now) fade(j, now);
      else {
        quit(j);
        done2(j);
      }
    }
    l.jobs.length = 0;
    if (!struck || !chain) return;
    blow = { at: -9, power: 0 };
    for (const w of waves) {
      w.line.to(now, w.line.at(now), 1e-3).write(now);
      if (w.from > now) w.from = now;
    }
    waves.sort((a, b) => a.from - b.from);
  }
  function quit(j) {
    try {
      j.voice?.src.stop();
    } catch {
    }
  }
  function fade(j, now) {
    const v = j.voice, g = v.gain.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(0, now + MIX.cut);
    v.src.stop(now + MIX.cut + 0.01);
  }
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
    if (!document.hidden || !chain) return;
    const now = chain.ctx.currentTime;
    if (owner) release(owner, now);
    for (const j of [...jobs]) if (j.voice && j.voice.start <= now) fade(j, now);
    else {
      quit(j);
      done2(j);
    }
  });
  const safe = (fn, no) => (...a) => {
    try {
      return fn(...a);
    } catch (e) {
      console.warn("[descent] effect sound", e);
      return no;
    }
  };
  return {
    load: safe(load, void 0),
    play: safe(play, void 0),
    cues: (list) => safe(safe(cues, () => {
    })(list), void 0),
    setVolume(v) {
      slider = Math.max(0, Math.min(1, v));
      volume();
    }
  };
}
const MIX_UNDER = amp(MIX.under), MIX_CALM_UNDER = amp(MIX.calmUnder);
const FUSION_COLOR = { scissors: ["#d3d0e0", "#d99445"], anvil: ["#d8e8f2", "#a4aebd"], bloodfall: ["#f08fa8", "#a4aebd"] };
const blade = (rest, open) => ({ x: 216, y: 189.5, w: 84.3, h: 210.8, ox: 0.5, oy: 0.514, rest, open, dx: 0, dy: 0 });
const block = (x, y, w, h2, dy) => ({ x: x + w / 2, y: y + h2 / 2, w, h: h2, ox: 0.5, oy: 0.5, rest: 0, open: 0, dx: 0, dy });
const FUSION_SIGN = {
  scissors: { x: 216, y: 189.5, cut: true, a: blade(-27, -56), b: blade(27, 56) },
  anvil: { x: 220, y: 186, cut: false, a: block(167, 111, 127, 58.5, -46), b: block(138, 174, 163.5, 86.5, 10) },
  bloodfall: { x: 220, y: 186, cut: false, a: block(147, 177, 145.5, 90.5, 10), b: block(177, 104, 86.5, 80.5, -52) }
};
const FORM_EYES = {
  wanderer: { blood: [178, 371, 267, 375], thorns: [178, 431, 271, 431], rush: [146, 440, 238, 422], fall: [181, 451, 269, 449] },
  archer: { blood: [171, 306, 171, 306], thorns: [171, 308, 171, 308], rush: [226, 303, 226, 303], fall: [171, 306, 171, 306] },
  mage: { blood: [190, 333, 248, 299], thorns: [194, 333, 255, 297], rush: [246, 347, 310, 315], fall: [208, 333, 264, 308] },
  ninja: { blood: [188, 422, 282, 422], thorns: [188, 426, 278, 429], rush: [273, 428, 273, 428], fall: [181, 368, 260, 368] }
};
const FX_TEXT = {
  fusion: "Слияние",
  set3: "Превращение",
  set5: "Полная форма",
  next: "Нажмите, чтобы продолжить",
  ask: {
    title: "Слияние",
    hint: "Страж повержен. Два предмета можно соединить в один, навсегда",
    join: "Соединить",
    leave: "Оставить как есть",
    leaveText: "Оба предмета останутся у вас. Соединить их снова предложит следующий страж.",
    parts: (a, b) => `Из вещей «${a}» и «${b}», их больше не будет`
  },
  made: (a, b) => `Слияние вещей «${a}» и «${b}». Уровни его не улучшают.`
};
const RELIC_COLOR = {
  1: "#b4c4d6",
  2: "#efe4cc",
  3: "#8fc0f2",
  4: "#e63e3e",
  5: "#f2ab86",
  6: "#f08fa8",
  7: "#b79cf5",
  8: "#ff6f7d",
  17: "#d9a878",
  18: "#a6a0c8",
  19: "#8a93f0",
  20: "#d07cf0",
  21: "#e3bd84",
  22: "#a9d86e",
  23: "#ff8c4c",
  24: "#8fe0ff",
  33: "#46d0e8",
  34: "#e6dc5c",
  35: "#d6be7a",
  36: "#4aa3f5",
  37: "#c48a56",
  38: "#8fe8c4",
  39: "#e07f55",
  40: "#ffd84a",
  41: "#d8e8f2",
  42: "#a4aebd",
  43: "#b9e046",
  44: "#ffa02e",
  45: "#ff86c8",
  46: "#f79a55",
  47: "#c9b7a0",
  48: "#ff7458",
  75: "#f7c65a",
  76: "#d3d0e0",
  77: "#d9964a",
  79: "#4fc98c",
  89: "#6fd08a",
  97: "#ff4fa0",
  99: "#f0405c",
  105: "#dca63a",
  208: "#ff6a3a",
  229: "#f7c65a",
  231: "#3fcfc4"
};
const PLAIN = { relic: "#b8bdd4", cursed: "#e0708a" };
const CURSE_COLOR = "#e58ad0", STAT_CARD_COLOR = "#b2e588";
const CURSE_ART = { leadBones: "c01", leakyPocket: "c03", foreignRhythm: "c04", hunger: "c05", soapSoles: "c13", bigHead: "c16" };
const STAT_ART = {
  damage: "uron",
  attackSpeed: "temp",
  area: "razmer",
  critChance: "krit",
  critDamage: "kriturn",
  elite: "boss",
  moveSpeed: "beg",
  dash: "ryvok",
  maxHp: "zdorove",
  armor: "bronya",
  regen: "lechenie",
  dodge: "uklon",
  goldGain: "monety",
  pickupRadius: "podbor",
  jumpPower: "pryzhok",
  reach: "dalnost"
};
const FORM_COLOR = { blood: "#ff3f58", thorns: "#a6dc5c", rush: "#7cc4f2", fall: "#b98cf5" };
const HERO_COLOR = { wanderer: "#ff7d62", archer: "#86a9ff", mage: "#c59bff", ninja: "#f2c462" };
const RARITY_METAL = {
  simple: { shade: "#8d8a86", metal: "#bcb8b0", gleam: "#e9e5da", ground: "#15151a", word: "#bcb8b0" },
  rare: { shade: "#3f7fd6", metal: "#6fb0ff", gleam: "#dcefff", ground: "#0b1528", word: "#6fb0ff" },
  legendary: { shade: "#c07f1c", metal: "#ffc84a", gleam: "#fff6cf", ground: "#1c1405", word: "#ffc84a" },
  cursed: { shade: "#b3122e", metal: "#ff3f58", gleam: "#ffb3b3", ground: "#1b060b", word: "#ff6476" }
};
const ART = "hud/";
const INK = "#0a0c16", BONE = "#f1ead8", TEAL = "#7fdccb", GOLD = "#f7c65a";
const GROUP_COLOR = { fall: "#c9a2f2", rush: "#8fb9d9", blood: "#ff6f6f", thorns: "#a9d86e" };
const three = (no) => String(no).padStart(3, "0");
const artOf = (r) => r.slot === "curse" ? CURSE_ART[r.id] ?? null : r.no in RELIC_COLOR ? `i${three(r.no)}` : null;
const cardArt = (r, rank) => r.slot === "curse" || !(r.no in RELIC_COLOR) ? null : `k-${three(r.no)}${rank >= 3 ? "-3" : ""}`;
const statArt = (id) => {
  const f2 = STAT_ART[id.replace("st:", "")];
  return f2 ? `k-${f2}` : null;
};
const colorOf = (r) => r.slot === "fusion" ? FUSION_COLOR[r.id]?.[0] ?? PLAIN.relic : r.slot === "curse" ? CURSE_COLOR : RELIC_COLOR[r.no] ?? (r.slot === "cursed" ? PLAIN.cursed : PLAIN.relic);
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const hex2 = (c) => `#${c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, t) => {
  const p = rgb(a), q = rgb(b);
  return hex2(p.map((v, i) => v + (q[i] - v) * t));
};
function tone(c, l, sat) {
  const [r, g, b] = rgb(c).map((v) => v / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, L = (hi + lo) / 2;
  const s = sat(d === 0 ? 0 : L > 0.5 ? d / (2 - hi - lo) : d / (hi + lo)), h2 = d === 0 ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const C2 = (1 - Math.abs(2 * l - 1)) * s, x = C2 * (1 - Math.abs(h2 % 2 - 1)), m = l - C2 / 2, p = h2 < 1 ? [C2, x, 0] : h2 < 2 ? [x, C2, 0] : h2 < 3 ? [0, C2, x] : h2 < 4 ? [0, x, C2] : h2 < 5 ? [x, 0, C2] : [C2, 0, x];
  return hex2(p.map((v) => (v + m) * 255));
}
const field = (c, l = 0.115) => tone(c, l, (s) => Math.min(s * 0.65, 0.42));
function cardGround(c, stat = false) {
  if (stat) return ["#132219", "#1b3a26", "#28552f"];
  const s = (k) => (v) => Math.max(0.1, Math.min(0.62, v * 0.62)) * k;
  return [tone(c, 0.085, s(0.8)), tone(c, 0.14, s(0.9)), tone(c, 0.235, s(1))];
}
const f$1 = (v) => String(Math.round(v * 100) / 100);
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const poly = (...p) => `M${p.map(([x, y]) => `${f$1(x)} ${f$1(y)}`).join("L")}Z`;
const shape = (d, fill, more = "") => `<path d="${d}" fill="${fill}"${more}/>`;
const line$1 = (d, color, w, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f$1(w)}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const halo = (d, w = 1.75) => shape(d, INK, ` stroke="${INK}" stroke-width="${f$1(w * 2)}" stroke-linejoin="round"`);
const image = (file, x, y, w, h2, more = "") => `<image href="${ART}${file}.webp" x="${f$1(x)}" y="${f$1(y)}" width="${f$1(w)}" height="${f$1(h2)}"${more}/>`;
const at = (x, y, body, scale = 1, more = "") => `<g transform="translate(${f$1(x)} ${f$1(y)})${scale === 1 ? "" : ` scale(${f$1(scale)})`}"${more}>${body}</g>`;
const label = (s, x, y, size, color, weight = 700, anchor = "start") => `<text x="${f$1(x)}" y="${f$1(y + size * 0.35)}" font-size="${f$1(size)}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${escapeText(s)}</text>`;
const svg = (w, h2, body, box = `0 0 ${w} ${h2}`) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h2}">${body}</svg>`;
const notched = (x, y, w, h2, r) => {
  const a = (X, Y) => `A${f$1(r)} ${f$1(r)} 0 0 0 ${f$1(X)} ${f$1(Y)}`;
  return `M${f$1(x + r)} ${f$1(y)}H${f$1(x + w - r)}${a(x + w, y + r)}V${f$1(y + h2 - r)}${a(x + w - r, y + h2)}H${f$1(x + r)}${a(x, y + h2 - r)}V${f$1(y + r)}${a(x + r, y)}Z`;
};
function frameImage(line1, ground, r = 15, w = 2.8, arcs = true) {
  const S2 = 80, i = 5, q = r * 0.44, arc = (x, y, sx, sy) => `<path d="M${x + sx * q} ${y}A${q} ${q} 0 0 ${sx * sy > 0 ? 1 : 0} ${x} ${y + sy * q}" fill="none" stroke="${line1}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`;
  const e = S2 - i, s = `<svg xmlns="http://www.w3.org/2000/svg" width="${S2}" height="${S2}"><path d="${notched(i, i, S2 - 2 * i, S2 - 2 * i, r)}" fill="${ground}" stroke="${INK}" stroke-width="${w + 3}"/><path d="${notched(i, i, S2 - 2 * i, S2 - 2 * i, r)}" fill="none" stroke="${line1}" stroke-width="${w}"/>${arcs ? arc(i, i, 1, 1) + arc(e, i, -1, 1) + arc(i, e, 1, -1) + arc(e, e, -1, -1) : ""}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
}
const IN = "L15.94 11.23L14.91 10.57L10.36 13.41L3.82 16.56L-0.16 19.35L-1.60 17.93L-12.72 11.74L-15.10 10.62L-15.19 10.67L-17.64 9.93L-16.88 9.45L-17.24 -1.59L-16.98 -9.60L-10.20 -12.95L-10.25 -13.03L-8.58 -15.49L-7.92 -14.49L-2.29 -18.38L0.12 -19.34L9.99 -13.44L12.09 -12.30L13.25 -13.37L13.79 -11.45L13.72 -11.39L16.98 -9.50L17.15 -4.62L16.67 9.47L16.60 9.51L16.68 9.57Z".replace("L", "M");
const HEX = {
  out: "M0.05 -22.87L-9.17 -17.94L-13.94 -14.36L-19.93 -11.35L-19.92 -8.14L-20.13 -1.96L-19.99 8.72L-19.95 11.43L-17.17 12.83L-6.43 19.24L0.14 22.86L5.67 20.10L17.44 13.19L20.08 11.65L20.20 6.35L20.33 0.74L19.82 -8.43L20.09 -11.47L14.46 -15.17L7.75 -18.34Z",
  ring: `M-20.01 0.35L-20.10 0.35L-19.99 8.72L-19.95 11.43L-17.17 12.83L-6.43 19.24L-3.28 20.97L-3.27 20.88L-0.74 21.16L-0.85 22.31L0.14 22.86L5.67 20.10L17.44 13.19L20.08 11.65L20.20 6.35L20.33 0.74L19.88 -7.45L18.58 -6.89L19.86 -9.78L19.95 -9.82L20.09 -11.47L14.46 -15.17L7.75 -18.34L0.05 -22.87L-9.17 -17.94L-13.94 -14.36L-19.93 -11.35L-19.92 -8.14L-20.13 -1.96L-20.13 -1.83L-18.93 -1.78Z${IN}`
};
const SPIKED = {
  out: "M-10.69 -20.77L-12.38 -15.53L-13.94 -14.36L-19.93 -11.35L-19.92 -8.14L-20.11 -2.59L-23.40 -1.15L-20.08 2.49L-19.99 8.72L-19.95 11.43L-17.17 12.83L-12.28 15.75L-12.69 19.62L-7.65 18.51L-6.43 19.24L0.14 22.86L5.67 20.10L7.96 18.76L10.69 20.77L12.13 16.31L17.44 13.19L20.08 11.65L20.20 6.35L20.29 2.51L23.40 1.15L20.15 -2.40L19.82 -8.43L20.09 -11.47L14.46 -15.17L12.32 -16.18L12.69 -19.62L7.51 -18.48L0.05 -22.87L-7.83 -18.66Z",
  ring: `M-10.69 -20.77L-12.38 -15.53L-13.94 -14.36L-19.93 -11.35L-19.92 -8.14L-20.11 -2.59L-23.40 -1.15L-20.08 2.49L-19.99 8.72L-19.95 11.43L-17.17 12.83L-12.28 15.75L-12.69 19.62L-7.65 18.51L-6.43 19.24L-3.28 20.97L-3.27 20.88L-0.74 21.16L-0.85 22.31L0.14 22.86L5.67 20.10L7.96 18.76L10.69 20.77L12.13 16.31L17.44 13.19L20.08 11.65L20.20 6.35L20.29 2.51L23.40 1.15L20.15 -2.40L19.88 -7.45L18.58 -6.89L19.86 -9.78L19.95 -9.82L20.09 -11.47L14.46 -15.17L12.32 -16.18L12.69 -19.62L7.51 -18.48L0.05 -22.87L-7.83 -18.66Z${IN}`
};
const PENNANT = {
  out: "M-20.08 -22.85L-19.57 -13.15L-19.82 -3.33L-20.17 2.26L-19.89 8.99L-10.00 15.93L-4.37 20.41L-0.07 23.04L4.53 19.22L7.87 17.10L16.61 11.44L20.07 9.17L19.74 7.15L20.04 -4.52L19.81 -15.46L20.43 -18.75L19.90 -23.10L14.01 -21.14L7.46 -19.86L0.11 -17.63L-10.10 -20.65Z",
  ring: "M-19.89 8.99L-10.00 15.93L-4.37 20.41L-0.07 23.04L4.53 19.22L7.87 17.10L9.39 16.12L9.34 16.04L10.86 13.72L11.49 14.76L16.61 11.44L20.07 9.17L19.74 7.15L20.04 -4.52L19.81 -15.46L20.43 -18.75L19.90 -23.10L14.01 -21.14L9.07 -20.17L8.63 -19.17L6.77 -19.57L6.81 -19.66L0.11 -17.63L-10.10 -20.65L-20.08 -22.85L-19.57 -13.15L-19.82 -3.33L-20.17 2.26L-20.03 5.54L-19.94 5.50L-18.71 7.13L-19.94 7.66ZM17.96 -15.68L16.77 -14.66L16.46 -8.94L16.49 -5.52L16.73 7.26L8.96 13.15L4.20 16.33L4.22 16.43L2.78 18.56L2.58 17.42L0.16 19.03L-2.99 17.21L-10.45 11.09L-16.66 7.16L-16.56 -4.31L-16.54 -8.57L-16.60 -10.64L-17.86 -11.37L-16.74 -12.54L-16.66 -12.49L-16.86 -18.79L-8.74 -16.69L-8.79 -16.78L-7.50 -17.44L-6.80 -16.14L-3.13 -14.88L0.01 -14.22L5.00 -15.21L16.99 -18.93L16.94 -17.92L17.01 -17.98Z"
};
const frameOf = (r) => r.slot === "curse" ? PENNANT : r.slot === "cursed" ? SPIKED : HEX;
function initials(name) {
  const w = name.split(/[\s-]+/).filter((x) => x.length > 2);
  return (w.length > 1 ? w[0][0] + w[1][0] : name.slice(0, 2)).toUpperCase();
}
function bareSign(r) {
  if (r.slot === "fusion") return `<image href="fusion/${r.id}-i.webp" x="-24" y="-27" width="48" height="54"/>`;
  const file = artOf(r);
  return !file ? label(initials(r.name), 0, r.slot === "curse" ? -1 : 0, 15, colorOf(r), 700, "middle") : r.slot === "curse" ? image(file, -12.5, -13.5, 25, 25) : image(file, -24, -27, 48, 54);
}
function relicSign(r, look = "plain") {
  const F2 = frameOf(r), c = colorOf(r), on = look === "on";
  if (r.slot === "fusion") return (look === "plain" ? "" : halo(F2.out, on ? 3.6 : 4.3) + shape(F2.out, "none", ` stroke="${on ? c : "#ffffff"}" stroke-width="${on ? 6 : 5}" stroke-linejoin="round"`)) + bareSign(r);
  return (look === "plain" ? halo(F2.out) : halo(F2.out, look === "on" ? 3.6 : 2.6 + 1.7) + shape(F2.out, "none", ` stroke="${on ? c : "#ffffff"}" stroke-width="${on ? 4.6 : 3.4}" stroke-linejoin="round"`) + (on ? shape(F2.out, INK, ` stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) : "")) + shape(F2.out, on ? c : field(c)) + (on ? "" : shape(F2.ring, c, ' fill-rule="evenodd"')) + (on ? `<g style="filter: brightness(.16)">${bareSign(r)}</g>` : bareSign(r));
}
function relicSvg(r, s, look = "plain") {
  const w = Math.round(56 * s), h2 = Math.round(62 * s);
  return svg(w, h2, relicSign(r, look), "-28 -31 56 62");
}
const groupSign = (g, s, x = -s / 2, y = -s / 2) => image(`g-${g}`, x, y, s, s);
const formSign = (g, s) => g === "blood" || g === "thorns" ? image(`f-${g}`, -s / 2, -s / 2, s, s) : groupSign(g, s * 0.78);
const heroSpecial = (id) => `s-${id}`;
function preloadArt() {
  if (typeof Image === "undefined") return;
  const nos = Object.keys(RELIC_COLOR).map((n2) => three(Number(n2))), load = (names) => {
    for (const x of names) new Image().src = `${ART}${x}.webp`;
  };
  load([...nos.map((n2) => `i${n2}`), ...Object.values(CURSE_ART), ...["fall", "rush", "blood", "thorns"].map((g) => `g-${g}`), "f-blood", "f-thorns", ...["wanderer", "archer", "mage", "ninja", "burst"].map((x) => `s-${x}`), "m-hero", "m-chest", "m-exit", "m-boss"]);
  window.setTimeout(() => load([...Object.values(STAT_ART).map((x) => `k-${x}`), ...nos.flatMap((n2) => n2 === "097" || n2 === "099" || n2 === "105" ? [`k-${n2}`] : [`k-${n2}`, `k-${n2}-3`])]), 1500);
}
const KEYS = { special: "ПКМ", form: "F", artifact: "R", dash: "Shift" };
const KIND = { simple: "Простой предмет", rare: "Редкий предмет", legendary: "Легендарный предмет" };
const UI = {
  /** Language of the words and of the pictures that hold some (`title-ribbon-ru`). */
  lang: "ru",
  start: {
    ribbon: "Нисхождение",
    go: "Начать",
    choose: "Выбрать",
    digits: "или 1, 2, 3, 4",
    more: "Наборы и клавиши",
    moreKey: "I",
    back: "К героям",
    hp: "Здоровье",
    speed: "Скорость",
    damage: "Урон",
    perSecond: "м/с",
    seconds: "с",
    rate: (hits) => `× ${hits} в с`,
    sets: "Наборы забега",
    keys: "Клавиши",
    setsRule: "Три вещи одного набора превращают вас, пять дают полную форму."
  },
  floor: (n2) => `Этаж ${n2}`,
  runCurse: "Проклятие забега",
  kind: (slot, tier) => slot === "curse" ? "Проклятие забега" : slot === "cursed" ? "Проклятый предмет" : slot === "fusion" ? "Слияние" : slot === "artifact" ? `Артефакт, клавиша ${KEYS.artifact}` : KIND[tier],
  /** The word under a card, said of «предмет». */
  rarity: { simple: "Простой", rare: "Редкий", legendary: "Легендарный", cursed: "Проклятый" },
  /** A chest shows its find: how to take it, and the curse that comes with a cursed chest. */
  chest: { take: "Взять", enter: "Enter", curse: (name) => `Проклятие забега: ${name}` },
  setFull: (name) => `${name}: 5 из 5, полная форма`,
  /** The card of a transformation: a line above what it does. */
  formCard: { three: "Вы превратились", five: "Полная форма" },
  setDone: (name) => `${name}: 3 из 3`,
  level: {
    title: "Повышение уровня",
    total: "Уже набрано",
    risk: "Рискнуть: случайный новый предмет вместо карт",
    riskLater: (level) => `Рискнуть: снова с уровня ${level}`,
    riskEmpty: "Рискнуть: новых предметов не осталось",
    /** The same words on the button, on the marked card and on the pause screen. */
    often: "Предлагать чаще",
    block: (n2) => `Убрать карту (${n2})`,
    reroll: (n2) => `Другие карты (${n2})`,
    hintBlock: "Выберите карту, которая больше не появится в этом забеге. B: отмена",
    // core/relics/levels.ts: the marked one comes first at every level until its last rank; two take turns; a third takes the place of the first
    hintOften: "Предмет будет на картах каждого уровня до последнего ранга. Отметить можно два: они чередуются, третий заменит первый. Z: отмена"
  },
  pair: { title: "Двойное дно", hint: "В сундуке два предмета. Возьмите один, второй исчезнет" },
  pause: {
    title: "Пауза",
    items: "Предметы",
    run: "Забег",
    sets: "Наборы",
    curses: "Проклятия",
    rank: (r) => `Ранг ${r}`,
    onRank: (r) => `на ранге ${r}`,
    sub: (floor, time, level) => `Этаж ${floor} · ${time} · Уровень ${level}`,
    gives: "Даёт",
    takes: "Отнимает",
    noLevels: "Уровни его не улучшают.",
    three: "3 вещи",
    five: "5 вещей",
    form: "Облик",
    formOf: (set) => `Облик набора «${set}»`,
    noSets: "Три вещи одного набора дают облик.",
    empty: "Пока пусто. Предметы лежат в сундуках. Они видны на карте, первый стоит недалеко от начала и открывается бесплатно.",
    resume: "Продолжить",
    settings: "Настройки",
    quit: "Завершить забег",
    sure: "Точно завершить?",
    setHave: (form, key) => `Облик «${form}» уже ваш${key ? `, клавиша ${key}` : ""}`,
    setFull: (form) => `Полная форма облика «${form}»`,
    setMore: (left, form) => `${left === 1 ? "Ещё одна вещь даст" : `Ещё ${left === 2 ? "две" : "три"} вещи дадут`} облик «${form}»`
  },
  options: { volume: "Громкость", sounds: "Звуки интерфейса", calm: "Спокойные эффекты", shake: "Тряска экрана", particles: "Частицы", numbers: "Цифры урона", fullscreen: "Во весь экран" }
};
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
const n$1 = (v) => String(Math.round(v * 10) / 10);
const G = {
  А: [66, "0,100 33,0! 66,100", "11,67 55,68"],
  Б: [58, "54,0! 2,1! 0,100! 34,100 56,90 58,72 50,55 32,49 1,50"],
  В: [58, "1,0! 0,100! 34,100 56,90 58,73 50,56 32,48 2,48", "1,1! 30,0 48,8 50,26 42,42 28,48"],
  Г: [50, "50,0! 1,1! 0,100"],
  Д: [76, "0,118! 1,100! 75,100! 76,118", "12,100 20,66 24,1! 62,0! 63,100"],
  Е: [52, "52,0! 1,1! 0,100! 53,99", "1,49 44,48"],
  З: [56, "2,14 14,2 32,0 50,10 52,28 42,43 20,48!", "20,48! 44,53 56,70 52,90 34,100 14,98 0,84"],
  И: [64, "1,0! 0,100! 64,1! 63,100"],
  Й: [64, "1,0! 0,100! 64,1! 63,100", "18,-26 32,-17 46,-27"],
  К: [58, "1,0 0,100", "54,0 34,38 2,50!", "20,46 40,62 58,100"],
  Л: [66, "0,100 12,92 20,60 24,1! 64,0! 66,100"],
  М: [76, "0,100 5,0! 38,64! 71,0! 76,100"],
  Н: [62, "1,0 0,100", "62,0 61,100", "1,49 61,48"],
  О: [64, "O"],
  П: [62, "0,100 1,1! 62,0! 61,100"],
  Р: [56, "0,100 1,1! 32,0 53,10 56,28 50,46 32,55 1,55"],
  С: [60, "59,20 48,4 30,0 10,8 1,30 0,66 9,91 30,100 49,96 60,80"],
  Т: [62, "0,1 62,0", "31,1 30,100"],
  У: [62, "0,0 32,58!", "62,0 36,60 22,88 4,100"],
  Ф: [76, "38,-6 38,106", "38,16 14,20 0,48 14,80 38,84 62,80 76,48 62,20 38,16"],
  Ч: [56, "0,0 2,34 14,52 34,54 55,48", "56,0 55,100"],
  Ш: [82, "1,0! 0,100! 82,99! 81,0", "41,1 41,99"],
  Ы: [80, "1,0! 0,100! 30,100 50,90 52,72 44,54 26,47 1,48", "80,0 79,100"],
  Ь: [56, "1,0! 0,100! 32,100 54,91 56,73 48,54 30,47 1,48"],
  Ъ: [70, "0,1! 16,0! 15,100! 46,100 68,91 70,73 62,54 44,47 16,48"],
  Я: [58, "57,100 56,1! 26,0 6,9 2,28 9,46 26,54 56,54", "30,55 16,74 0,100"],
  Э: [58, "1,20 12,4 30,0 50,9 58,32 58,66 50,90 30,100 11,96 0,80", "20,49 57,48"],
  Ж: [84, "42,0 42,100", "3,0 16,34 42,50!", "42,50! 22,60 0,100", "81,0 68,34 42,50!", "42,50! 62,60 84,100"],
  Ё: [52, "52,0! 1,1! 0,100! 53,99", "1,49 44,48", "14,-22 14.6,-21", "38,-22 38.6,-21"],
  Х: [58, "1,0 57,100", "56,0 0,100"],
  Ц: [72, "1,0! 0,100! 72,99! 72,118", "58,0 58,99"],
  Ю: [88, "1,0 0,100", "1,49 28,49", "58,0 34,12 28,49 34,88 58,100 82,88 88,49 82,12 58,0"],
  Щ: [92, "1,0! 0,100! 92,99! 92,118", "40,1 40,99", "78,0 78,99"],
  F: [48, "50,0! 1,1! 0,100", "1,48 42,47"],
  R: [58, "0,100 1,1! 32,0 53,10 56,28 50,46 32,55 1,55", "28,55 58,100"],
  S: [56, "52,16 42,3 28,0 10,6 3,24 12,40 30,48 48,58 55,76 46,94 28,100 10,96 0,82"],
  H: [62, "1,0 0,100", "62,0 61,100", "1,49 61,48"],
  E: [52, "52,0! 1,1! 0,100! 53,99", "1,49 44,48"],
  C: [60, "59,20 48,4 30,0 10,8 1,30 0,66 9,91 30,100 49,96 60,80"],
  T: [62, "0,1 62,0", "31,1 30,100"],
  I: [30, "15,0 15,100", "1,0 29,0", "1,100 29,100"],
  V: [56, "0,0 28,100! 56,0"],
  X: [56, "0,0 56,100", "56,0 0,100"],
  B: [58, "1,0! 0,100! 34,100 56,90 58,73 50,56 32,48 2,48", "1,1! 30,0 48,8 50,26 42,42 28,48"],
  Z: [56, "1,1 55,0! 0,100! 56,99"],
  ":": [8, "4,30 4.4,31", "4,74 4.4,75"],
  "/": [44, "44,-4 0,104"],
  "-": [34, "0,52 34,51"],
  "−": [40, "0,52 40,51"],
  "·": [8, "4,51 4.4,52"],
  ".": [6, "3,97 3.4,98"],
  ",": [8, "6,94 0,116"],
  "+": [56, "28,24 28,80", "0,52 56,51"],
  "×": [48, "3,30 45,74", "45,30 3,74"],
  "?": [52, "2,18 14,3 28,0 46,8 50,26 42,42 28,52 27,68", "27,97 27.4,98"],
  "%": [80, "72,0 10,100", "%"],
  " ": [34],
  " ": [26],
  "0": [58, "O"],
  "1": [30, "0,22 26,0! 26,100"],
  "2": [58, "2,24 8,6 28,0 48,7 54,26 44,50 0,100! 58,99"],
  "3": [56, "2,14 14,2 32,0 50,10 52,28 42,43 20,48!", "20,48! 44,53 56,70 52,90 34,100 14,98 0,84"],
  "4": [58, "40,0! 0,68! 58,67", "42,36 41,100"],
  "5": [56, "52,0! 8,1! 4,46! 28,38 50,48 56,70 46,92 26,100 2,90"],
  "6": [56, "46,2 20,22 2,62 10,92 30,100 50,90 55,68 44,50 26,46 6,58"],
  "7": [52, "0,1! 52,0! 16,100"],
  "8": [56, "28,46 8,34 6,14 28,0 50,14 48,34 28,46 4,62 2,86 28,100 54,86 52,62 28,46"],
  "9": [56, "10,98 36,78 54,38 46,8 26,0 6,10 1,32 12,50 30,54 50,42"]
};
const TAB = 60, GAP = 24;
function smooth(p, closed, start) {
  const L = p.length, get = (i) => closed ? p[(i + L) % L] : p[Math.max(0, Math.min(L - 1, i))];
  let o = start ? `M${n$1(p[0][0])} ${n$1(p[0][1])}` : "";
  for (let i = 0; i < (closed ? L : L - 1); i++) {
    const a = get(i - 1), b = get(i), c = get(i + 1), d = get(i + 2), t1 = Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])), t2 = Math.sqrt(Math.hypot(c[0] - b[0], c[1] - b[1])), t3 = Math.sqrt(Math.hypot(d[0] - c[0], d[1] - c[1]));
    const h1 = (k) => t1 < 0.01 ? b[k] : (t1 * t1 * c[k] - t2 * t2 * a[k] + (2 * t1 * t1 + 3 * t1 * t2 + t2 * t2) * b[k]) / (3 * t1 * (t1 + t2));
    const h2 = (k) => t3 < 0.01 ? c[k] : (t3 * t3 * b[k] - t2 * t2 * d[k] + (2 * t3 * t3 + 3 * t3 * t2 + t2 * t2) * c[k]) / (3 * t3 * (t3 + t2));
    o += `C${n$1(h1(0))} ${n$1(h1(1))} ${n$1(h2(0))} ${n$1(h2(1))} ${n$1(c[0])} ${n$1(c[1])}`;
  }
  return o + (closed ? "Z" : "");
}
function stroke(s) {
  let run = [], o = "", first = true;
  for (const q of s.split(" ")) {
    const cut = q.endsWith("!"), [x, y] = (cut ? q.slice(0, -1) : q).split(",").map(Number);
    run.push([x, y]);
    if (cut && run.length > 1) {
      o += smooth(run, false, first);
      first = false;
      run = [[x, y]];
    }
  }
  return run.length > 1 ? o + smooth(run, false, first) : o;
}
const oval = (w) => smooth([[0.5, 0], [0.86, 9], [1, 34], [0.99, 68], [0.85, 92], [0.5, 100], [0.14, 92], [0, 66], [0.01, 32], [0.15, 8]].map(([a, y]) => [a * w, y]), true, true);
const ring = (x, y) => `M${x - 14} ${y}A14 19 0 1 0 ${x + 14} ${y}A14 19 0 1 0 ${x - 14} ${y}Z`;
const made$1 = /* @__PURE__ */ new Map();
function glyph(c) {
  let d = made$1.get(c);
  if (d === void 0) {
    const [w, ...s] = G[c];
    made$1.set(c, d = s.map((q) => q === "O" ? oval(w) : q === "%" ? ring(14, 20) + ring(66, 80) : stroke(q)).join(""));
  }
  return d;
}
const caps = (s) => s.toUpperCase();
const drawn = (s) => [...caps(s)].every((c) => c in G);
const digit = (c) => c >= "0" && c <= "9";
function letterWidth(s, h2, tab = false, gap = GAP) {
  let w = -gap;
  for (const c of caps(s)) w += (tab && digit(c) ? TAB : G[c]?.[0] ?? 62) + gap;
  return Math.max(0, w * h2) / 100;
}
function letters(s, x, y, h2, color, o = {}) {
  const w = letterWidth(s, h2, o.tab, o.gap), k = h2 / 100, line2 = (o.line ?? Math.max(1.7, h2 * 0.115)) / k, x0 = x - (o.anchor === "middle" ? w / 2 : o.anchor === "end" ? w : 0);
  const fade = o.opacity !== void 0 ? ` opacity="${o.opacity}"` : "";
  if (!drawn(s)) {
    const t = escapeText(s), size = Math.min(h2 * 1.36, h2 * 1.36 * w / Math.max(1, s.length * h2 * 0.86));
    return `<text x="${n$1(x0 + w / 2)}" y="${n$1(y + size * 0.35)}" font-size="${n$1(size)}" font-weight="700" fill="${color}" text-anchor="middle"${o.halo ? ` stroke="${INK}" stroke-width="${n$1(o.halo * 2)}" stroke-linejoin="round" paint-order="stroke"` : ""}${fade}>${t}</text>`;
  }
  let at2 = 0, d = "";
  for (const c of caps(s)) {
    const cw = G[c][0], tab = o.tab && digit(c), p = glyph(c);
    if (p) d += `<path transform="translate(${n$1(at2 + (tab ? (TAB - cw) / 2 : 0))} 0)" d="${p}"/>`;
    at2 += (tab ? TAB : cw) + (o.gap ?? GAP);
  }
  const g = (c, sw) => `<g stroke="${c}" stroke-width="${n$1(sw)}">${d}</g>`;
  return `<g transform="translate(${n$1(x0)} ${n$1(y - h2 / 2)}) scale(${Math.round(k * 1e4) / 1e4})" fill="none" stroke-linecap="round" stroke-linejoin="round"${fade}><desc>${escapeText(s)}</desc>${o.halo ? g(INK, line2 + 2 * o.halo / k) : ""}${g(color, line2)}</g>`;
}
function lettersSvg(s, h2, color, max = Infinity, o = {}) {
  const fit = Math.min(h2, h2 * max / Math.max(1, letterWidth(s, h2, o.tab, o.gap))), w = Math.ceil(letterWidth(s, fit, o.tab, o.gap)) + 6, H = Math.ceil(fit * 1.1) + 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-3} ${-H / 2} ${w} ${H}" width="${w}" height="${H}">${letters(s, 0, 0, fit, color, { ...o, anchor: "start" })}</svg>`;
}
const SIZE = { bar: 340, cellW: 58, cellH: 78, step: 84, itemX: 47, itemY: 52, cols: 7, map: 180, mapH: 164, mapDeep: 11 };
const f = (v) => String(Math.round(v * 10) / 10);
const levelSign = (n2) => at(0, 0, halo(HEX.out, 1.9) + shape(HEX.out, field(TEAL, 0.129)) + shape(HEX.ring, TEAL, ' fill-rule="evenodd"'), 1.6) + letters(String(n2), 0, 0, n2 > 99 ? 20 : 25, BONE, { anchor: "middle", line: 3 });
function frameBar(w, h2, parts2, back2, frame2, r, lw, gap) {
  const d = notched(0, 0, w, h2, r), x = gap, W = w - 2 * gap;
  const q = Math.max(1, r - 2.4), top = gap, low = h2 - gap;
  let o = shape(d, INK, ` stroke="${INK}" stroke-width="${f(lw + 4.6)}"`) + shape(notched(x, gap, W, h2 - 2 * gap, q), back2);
  for (const [a, b, c] of parts2) if (b > a) {
    const x0 = f(x + a * W), x1 = f(x + b * W), l = a <= 0 && (b - a) * W > 2 * q ? q : 0, e = b >= 1 && (b - a) * W > 2 * q ? q : 0, bite = (X, Y, R) => R > 0 ? `A${f(R)} ${f(R)} 0 0 0 ${f(X)} ${f(Y)}` : "";
    o += shape(`M${f(Number(x0) + l)} ${top}H${f(Number(x1) - e)}${bite(Number(x1), top + e, e)}V${f(low - e)}${bite(Number(x1) - e, low, e)}H${f(Number(x0) + l)}${bite(Number(x0), low - l, l)}V${f(top + l)}${bite(Number(x0) + l, top, l)}Z`, c);
  }
  return o + shape(d, "none", ` stroke="${frame2}" stroke-width="${lw}"`);
}
const HP = { frame: "#ff7a62", fill: "#d8503c", back: "#3b1712", lowFrame: "#ffc2b0", lowFill: "#e8412f", lowBack: "#3a0d12" };
function healthBar(hp, max, shield) {
  const low = hp < max * 0.4, w = SIZE.bar, all = Math.max(1, max, hp + shield), a = hp / all, b = Math.min(1, (hp + shield) / all), h2 = low ? 34 : 30, W = w - 8.4;
  let o = frameBar(w, h2, [[0, a, low ? HP.lowFill : HP.fill], [a, b, BONE]], low ? HP.lowBack : HP.back, low ? HP.lowFrame : HP.frame, 6, 2.6, 4.2);
  if (shield >= 1 && b > a) {
    const wide = letterWidth(`+${Math.round(shield)}`, 12.5);
    o += shape(`M${f(4.2 + a * W - 0.8)} 4.2h1.6v${f(h2 - 8.4)}h-1.6Z`, INK);
    if ((b - a) * W >= wide + 6) o += letters(`+${Math.round(shield)}`, 4.2 + (a + b) / 2 * W, h2 / 2, 12.5, INK, { anchor: "middle", line: 2.2 });
  }
  const now = String(Math.ceil(hp)), nh = low ? 19.5 : 18;
  o += letters(now, 14, h2 / 2, nh, BONE, { halo: 2, line: 2.9 }) + letters(`/${Math.round(max)}`, 14 + letterWidth(now, nh) + 9, h2 / 2 + 1.5, 12.5, BONE, { halo: 1.8, line: 1.8 });
  return at(0, low ? -2 : 0, o);
}
const xpBar = (share) => frameBar(SIZE.bar, 11, [[0, share, TEAL]], field(TEAL, 0.129), mix(TEAL, INK, 0.12), 3.6, 2, 2.6);
const ARROW$1 = "M-10 -6L3 -6L12 0L3 6L-10 6L-5 0Z";
function dashes(n2, max, rest) {
  let o = "";
  for (let i = 0; i < max; i++) {
    let b = halo(ARROW$1, 1.9) + shape(ARROW$1, i < n2 ? TEAL : "#223049");
    if (i === n2 && rest > 0) {
      const x = -10 + 22 * rest;
      b += shape(x <= 3 ? `M-10 -6H${f(x)}V6H-10L-5 0Z` : `M-10 -6L3 -6L${f(x)} ${f(-6 + (x - 3) / 9 * 6)}V${f(6 - (x - 3) / 9 * 6)}L3 6L-10 6L-5 0Z`, mix(TEAL, INK, 0.36));
    }
    o += at(10 + i * 25, 0, b);
  }
  return o + letters(KEYS.dash, max * 25 + 5, 0, 10.5, BONE, { halo: 2 });
}
const RUN = ((w, h2, r) => {
  const a = (x, y) => `A${r} ${r} 0 0 0 ${x} ${y}`;
  return `M${w / 2} ${h2}H${r}${a(0, h2 - r)}V${r}${a(r, 0)}H${w - r}${a(w, r)}V${h2 - r}${a(w - r, h2)}Z`;
})(SIZE.cellW, SIZE.cellH, 7);
function cell(pic, key, color, cd01, left, again = false) {
  const W = SIZE.cellW, H = SIZE.cellH, d = notched(0, 0, W, H, 7), on = again || cd01 <= 0, dim = mix(color, "#10131f", 0.62), c = on ? color : dim, sign = at(W / 2, 28, pic);
  let o = again ? shape(notched(-6, -6, W + 12, H + 12, 8), INK) + shape(notched(-3, -3, W + 6, H + 6, 8), INK, ` stroke="#ffffff" stroke-width="2.8"`) : shape(d, INK, ` stroke="${INK}" stroke-width="7.4"`);
  o += shape(d, again ? color : on ? field(color, 0.129) : "#10131f") + (on ? sign : `<g opacity=".2">${sign}</g>`);
  if (again) return o + line$1(`M0 56H${W}`, INK, 2.2) + letters(key, W / 2, 67.2, 11.5, field(color, 0.129), { anchor: "middle", line: 2 });
  o += line$1(`M0 56H${W}`, c, 2.6) + shape(d, "none", ` stroke="${c}" stroke-width="3"`) + letters(key, W / 2, 67.2, 11.5, on ? mix(color, "#ffffff", 0.55) : mix(color, "#10131f", 0.42), { anchor: "middle", line: 2 });
  if (!on) o += line$1(RUN, color, 3.2, ` pathLength="100" stroke-dasharray="${f((1 - cd01) * 100)} 200"${cd01 >= 0.995 ? ' opacity="0"' : ""}`) + letters(String(Math.max(1, Math.ceil(left))), W / 2, 28, 29, BONE, { anchor: "middle", halo: 2.4, line: 3.2 });
  return o;
}
const cellPicture = (file) => image(file, -26, -26, 52, 52);
const clockText = (s) => {
  const t = Math.max(0, Math.floor(s));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
function bossBar(hp01, last) {
  const b = Math.max(hp01, last);
  return frameBar(520, 16, [[0, hp01, "#d42b48"], [hp01, b, BONE]], "#33101b", "#ff5f74", 5, 2.4, 3.4);
}
function coins(gold) {
  const star = "M0 -8.6L2.1 -2.1L8.6 0L2.1 2.1L0 8.6L-2.1 2.1L-8.6 0L-2.1 -2.1Z";
  return at(166, 0, `<circle r="14.6" fill="${INK}"/><circle r="11.4" fill="${field(GOLD)}" stroke="${GOLD}" stroke-width="2.8"/>${shape(star, GOLD)}`) + letters(spaced(gold), 144, 0, 19, BONE, { anchor: "end", halo: 2.4, line: 2.6, tab: true });
}
function itemPlace(n2) {
  const c = SIZE.cols;
  return n2 < 2 * c ? [Math.floor(n2 / 2), n2 % 2] : [(n2 - 2 * c) % c, 2 + Math.floor((n2 - 2 * c) / c)];
}
const itemRows = (n2) => n2 <= 1 ? n2 : n2 <= 14 ? 2 : 2 + Math.ceil((n2 - 14) / SIZE.cols);
const itemSign = (d, fresh) => relicSign(d, fresh ? "fresh" : "plain");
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
const onMap = (F2, p) => [F2.x + p.x * F2.k, F2.y + p.z * F2.k];
const MAP_LINE = "#a9cfee", MAP_GROUND = field(MAP_LINE, 0.135), MAP_DIM = mix(MAP_LINE, MAP_GROUND, 0.45);
function islandSvg(I, F2) {
  const p = I.rim.map((q) => onMap(F2, q)), D = SIZE.mapDeep, d = poly(...p), low = poly(...p.map(([x, y]) => [x, y + D])), side = mix(MAP_GROUND, INK, 0.35);
  const wall = p.map(([x, y], i) => {
    const [u, v] = p[(i + 1) % p.length];
    return poly([x, y], [u, v], [u, v + D], [x, y + D]);
  }).join("");
  let o = halo(low, 3) + halo(wall, 3) + halo(d, 3.4) + shape(low, side) + shape(wall, side) + shape(d, MAP_GROUND);
  const mid = SIZE.mapH / 2;
  o += line$1(p.filter(([, y], i) => i % 4 === 0 && y > mid).map(([x, y]) => `M${f(x)} ${f(y + 3)}v${D - 4}`).join(""), MAP_DIM, 1.6) + line$1(d, MAP_LINE, 2.6);
  const [ax, ay] = onMap(F2, I.arena);
  o += `<circle cx="${f(ax)}" cy="${f(ay)}" r="${f(I.arena.r * F2.k)}" fill="none" stroke="${MAP_DIM}" stroke-width="1.8" stroke-dasharray="6 5" stroke-linecap="round"/>`;
  for (const t of I.trees) {
    const [x, y] = onMap(F2, t);
    if (y > 14) o += line$1(`M${f(x - 5)} ${f(y + 4)}L${f(x)} ${f(y - 7)}L${f(x + 5)} ${f(y + 4)}`, MAP_DIM, 1.8);
  }
  return o;
}
const mark = (file) => image(file, -18, -18, 36, 36);
const MARK = { chest: mark("m-chest"), exit: mark("m-exit"), hero: mark("m-hero"), boss: mark("m-boss") };
const healthKey = (v) => `${Math.ceil(v.hp)}|${Math.round(v.maxHp)}|${Math.round(v.shield)}|${Math.round(v.hp / Math.max(1, v.maxHp) * 340)}`;
const FREE_COLOR = "#a5ec6c";
const LID = "M-9.5 -4.5L-7.6 -11.2H7.6L9.5 -4.5Z", BOX = "M-9.5 -1H9.5V8.6H-9.5Z", RING = 17.2;
const FREE_MARK = `<circle r="${RING}" fill="${INK}" fill-opacity=".72" stroke="${INK}" stroke-width="6.4"/><circle r="${RING}" fill="none" stroke="${FREE_COLOR}" stroke-width="2.6"/><path d="${LID}${BOX}" fill="${FREE_COLOR}" stroke="${FREE_COLOR}" stroke-width="1.4" stroke-linejoin="round"/><path d="M-2.4 -1V3.4H2.4V-1Z" fill="${INK}"/>`;
const freeChests = (w) => w.objects.list.filter((o) => o.kind === "chest" && o.free && o.uses > 0 && o.goneT < 0);
const isFree = (free, p) => free.some((q) => q.x === p.x && q.z === p.z);
const FREE_CSS = `
.rx-free > i { position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; box-sizing: border-box; border: 2.5px solid ${FREE_COLOR}; border-radius: 50%; opacity: 0; animation: rx-free 1.8s ease-out infinite; }
@keyframes rx-free { 0% { transform: scale(.85); opacity: .9; } 70%, 100% { transform: scale(1.5); opacity: 0; } }
.rx-calm .rx-free > i { animation: none; }
`;
const READ = {
  /** s */
  least: 4.5,
  most: 7,
  notice: 2.4,
  /** letters a second */
  pace: 22
};
const readTime = (letters2) => Math.max(READ.least, Math.min(READ.most, READ.notice + letters2 / READ.pace));
const FLASH_MS = 150;
const NOTE = { most: 3, pitch: 110, low: 94, under: 274, lines: 140, least: 4.5, hurry: 3, beside: 0.8, out: 160 };
const noteRoom = (height, rows) => Math.max(1, Math.min(NOTE.most, Math.floor((height / hudScale(height) - NOTE.under - NOTE.lines - NOTE.low - (Math.max(rows, 1) - 1) * SIZE.itemY) / NOTE.pitch)));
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
    __publicField(this, "bossMark", null);
    __publicField(this, "fit", { k: 1, x: 0, y: 0 });
    __publicField(this, "island", null);
    __publicField(this, "items");
    __publicField(this, "itemEls", /* @__PURE__ */ new Map());
    __publicField(this, "rows", 0);
    __publicField(this, "fresh", "");
    __publicField(this, "landed", "");
    /** Notes on the screen, the oldest first, and those that wait for a place. */
    __publicField(this, "notes", []);
    __publicField(this, "wait", []);
    __publicField(this, "held", false);
    __publicField(this, "last", 0);
    __publicField(this, "bossLag", 1);
    __publicField(this, "k", 0);
    __publicField(this, "wide", -1);
    this.layer = layer;
    this.root = h("div", "rx-hud", layer);
    this.left = h("div", "rx-hud-l", this.root);
    this.mid = h("div", "rx-hud-m", this.root);
    this.right = h("div", "rx-hud-r", this.root);
    this.corner = h("div", "rx-hud-c", this.root);
    const part2 = (parent, x, y, cls = "") => {
      const e = h("div", `rx-p ${cls}`, parent);
      e.style.left = `${x}px`;
      e.style.top = `${y}px`;
      return e;
    };
    this.parts = {
      level: part2(this.left, 19, 21),
      hp: part2(this.left, 102, 30),
      xp: part2(this.left, 105, 79),
      dash: part2(this.left, 106, 99),
      clock: part2(this.mid, -90, 26),
      floor: part2(this.mid, -90, 70),
      boss: part2(this.mid, -300, 107, "rx-boss"),
      bossBar: part2(this.mid, -265, 132, "rx-boss"),
      island: part2(this.right, -212, 30, "rx-island"),
      coins: part2(this.right, -212, 220)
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
  fitScreen(three2) {
    const k = hudScale(window.innerHeight), key = window.innerWidth * 2 + (three2 ? 1 : 0);
    if (k === this.k && key === this.wide) return;
    this.k = k;
    this.wide = key;
    const half = window.innerWidth / 2, gap = 66 * k, end = (step2) => (three2 ? 502 + 2 * step2 + 35 : 502 + 84 + 35) * k;
    const tight = end(SIZE.step) + gap > half, step = tight ? 70 : SIZE.step;
    this.root.style.setProperty("--k", String(k));
    this.root.style.setProperty("--step", `${step}px`);
    this.root.style.setProperty("--mid", `${Math.round(Math.max(half, end(step) + gap))}px`);
    this.root.style.setProperty("--half", `${Math.round(half)}px`);
    this.layer.style.setProperty("--k", String(k));
  }
  update(v, hero) {
    this.fitScreen(!!v.form && !!v.artifact);
    this.runNotes(v.time);
    const P2 = this.parts;
    this.once("level", String(v.level), () => {
      P2.level.innerHTML = svg(90, 96, levelSign(v.level), "-45 -48 90 96");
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
      P2.clock.innerHTML = svg(180, 44, letters(clockText(v.time), 0, 0, 27, BONE, { anchor: "middle", tab: true, halo: 2.6 }), "-90 -22 180 44");
    });
    this.once("floor", String(v.floor), () => {
      P2.floor.innerHTML = svg(180, 26, letters(UI.floor(v.floor), 0, 0, 13, BONE, { anchor: "middle", halo: 2.2 }), "-90 -13 180 26");
    });
    this.once("coins", String(v.gold), () => {
      P2.coins.innerHTML = svg(190, 36, coins(v.gold), "0 -18 190 36");
    });
    const b = v.boss;
    this.root.classList.toggle("rx-fight", !!b);
    if (b) {
      this.bossLag = b.hp01 > this.bossLag || !this.keys.get("boss") ? b.hp01 : Math.max(b.hp01, this.bossLag - 22e-4);
      this.once("boss", b.name, () => {
        P2.boss.innerHTML = svg(600, 28, letters(b.name, 0, 0, 15.5, BONE, { anchor: "middle", halo: 2.3 }), "-300 -14 600 28");
      });
      this.once("bossHp", `${Math.round(b.hp01 * 520)}|${Math.round(this.bossLag * 520)}`, () => {
        P2.bossBar.innerHTML = svg(530, 26, bossBar(b.hp01, this.bossLag), "-5 -5 530 26");
      });
    } else this.keys.delete("boss");
    let n2 = 0;
    this.cell(n2++, `s${hero}`, v.special.again ? cellPicture("s-burst") : cellPicture(heroSpecial(hero)), KEYS.special, TEAL, v.special.cd01, v.special.left, v.special.again);
    if (v.form) {
      const g = v.form.id.slice(5);
      this.cell(n2++, v.form.id, formSign(g, 52), KEYS.form, GROUP_COLOR[g] ?? TEAL, v.form.cd01, v.form.left);
    }
    if (v.artifact) {
      const r = v.artifact.relic;
      this.cell(n2++, r.id, `<g transform="scale(1.35)">${bareSign(r)}</g>`, KEYS.artifact, colorOf(r), v.artifact.cd01, v.artifact.left);
    }
    for (let i = n2; i < this.cells.length; i++) this.cells[i].root.classList.add("rx-off");
    for (let i = 0; i < v.items.length; i++) {
      const d = v.items[i], fresh = this.isFresh(d.id);
      let q = this.itemEls.get(d.id);
      if (q && q.fresh === fresh && q.at === i) continue;
      if (!q) {
        const el2 = h("div", "rx-item", this.items);
        el2.dataset.k = `item:${d.id}`;
        this.itemEls.set(d.id, q = { el: el2, fresh, at: -1 });
      }
      if (q.at !== i) {
        const [c, row] = itemPlace(i);
        q.at = i;
        q.el.style.right = `${c * SIZE.itemX}px`;
        q.el.style.bottom = `${row * SIZE.itemY}px`;
      }
      q.fresh = fresh;
      q.el.classList.toggle("rx-item-in", d.id === this.landed);
      q.el.innerHTML = svg(54, 60, itemSign(d, fresh), "-27 -30 54 60");
    }
    if (this.itemEls.size > v.items.length) {
      for (const [id, q] of this.itemEls) if (!v.items.some((d) => d.id === id)) {
        q.el.remove();
        this.itemEls.delete(id);
      }
    }
    const rows = itemRows(v.items.length);
    if (rows !== this.rows) {
      this.rows = rows;
      this.root.style.setProperty("--rows", String(rows));
      this.layer.style.setProperty("--rows", String(rows));
    }
  }
  cell(i, id, pic, key, color, cd01, left, again = false) {
    let c = this.cells[i];
    if (!c) {
      const root = h("div", "rx-cell", this.left);
      root.style.setProperty("--i", String(i));
      c = { root, art: h("div", "", root), last: "", ready: true };
      h("i", "", root);
      this.cells.push(c);
    }
    c.root.classList.remove("rx-off");
    const ready = cd01 <= 0, q = Math.round(cd01 * 90), key2 = `${id}|${again}|${ready}|${ready ? 0 : q}|${ready ? 0 : Math.ceil(left)}`;
    if (key2 === c.last) return;
    if (ready && !c.ready && c.last.startsWith(`${id}|`)) {
      const root = c.root;
      root.classList.add("rx-flash");
      window.setTimeout(() => root.classList.remove("rx-flash"), FLASH_MS);
    }
    c.last = key2;
    c.ready = ready;
    c.art.innerHTML = svg(74, 94, cell(pic, key, color, ready ? 0 : cd01, left, again), "-8 -8 74 94");
  }
  /** The map: `island` changes with the floor, the marks a few times a second. `free` = chests that cost nothing, they get a mark of their own (freeMark.ts). */
  showMap(v, island, floorKey, free = []) {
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
    const list = [...v.exit ? [{ m: MARK.exit, p: v.exit }] : [], ...v.chests.filter((p) => !isFree(free, p)).map((p) => ({ m: MARK.chest, p })), ...v.chests.filter((p) => isFree(free, p)).map((p) => ({ m: FREE_MARK, p })), ...v.boss ? [{ m: MARK.boss, p: v.boss }] : []].map((q) => ({ m: q.m, at: onMap(this.fit, q.p) }));
    this.once("marks", list.map((q) => `${q.m.length}:${q.m === MARK.boss ? "" : q.at.map((x2) => x2.toFixed(0)).join()}`).join(";") + small, () => {
      this.marks.textContent = "";
      for (const q of list) {
        const e = h("div", "rx-mark", this.marks);
        e.dataset.k = q.m === MARK.exit ? "exit" : q.m === MARK.chest ? "chest" : q.m === FREE_MARK ? "free" : "boss";
        e.innerHTML = svg(48, 48, q.m, "-24 -24 48 48");
        if (q.m === MARK.boss) this.bossMark = e;
        if (q.m === FREE_MARK) {
          e.classList.add("rx-free");
          h("i", "", e);
        }
        put2(e, q.at[0], q.at[1], q.m === MARK.chest ? small : q.m === FREE_MARK ? " scale(.86)" : "");
      }
    });
    if (v.boss && this.bossMark) {
      const [bx, by] = onMap(this.fit, v.boss);
      put2(this.bossMark, bx, by);
    }
    this.map.classList.toggle("rx-calm", calmFx());
    const [x, y] = onMap(this.fit, v.hero);
    put2(this.hero, x, y, ` rotate(${Math.round(v.hero.angle * 180 / Math.PI)}deg)`);
  }
  // ---------------------------------------------------------------- the notes about finds: the newest at the icons, older ones above
  found(f2) {
    const g = f2.group, r = f2.relic, curse = r.slot === "curse", rank = r.rank > 1 && r.maxRank > 1 ? UI.pause.rank(roman(r.rank)) : "";
    this.say({ id: r.id, icon: relicSvg(r, 1.36), name: r.name, line: r.short, score: [g ? `${g.name}: ${countOf(f2.count, f2.of)}` : curse ? UI.runCurse : "", rank].filter(Boolean).join(" · "), color: colorOf(r), tint: g ? GROUP_COLOR[g.id] : colorOf(r), key: r.slot === "artifact" ? KEYS.artifact : "", fresh: r.id });
  }
  /** A card has flown into the corner: its icon takes it. */
  accept(id) {
    this.fresh = this.landed = id;
    window.setTimeout(() => {
      if (this.landed === id) {
        if (this.fresh === id) this.fresh = "";
        this.landed = "";
      }
    }, 500);
  }
  form(g, line2, full, button) {
    this.say({ id: `form:${g.id}`, icon: svg(66, 66, formSign(g.id, 66), "-33 -33 66 66"), name: g.form, line: line2, score: full ? UI.setFull(g.name) : UI.setDone(g.name), color: GROUP_COLOR[g.id], tint: GROUP_COLOR[g.id], key: button ? KEYS.form : "", fresh: "" });
  }
  /** Its icon in the corner is bright while its note is there. */
  isFresh(id) {
    if (id === this.fresh) return true;
    for (const q of this.notes) if (q.n.fresh === id) return true;
    return false;
  }
  say(n2) {
    const on = this.notes.find((q) => q.n.id === n2.id), k = this.wait.findIndex((q) => q.id === n2.id);
    if (on) {
      on.n = n2;
      on.t = 0;
      on.time = this.timeOf(n2);
      fillNote(on.el, n2);
      return;
    }
    if (k >= 0) this.wait[k] = n2;
    else this.wait.push(n2);
    this.feed();
  }
  timeOf(n2) {
    return Math.min(READ.most, readTime(n2.name.length + n2.line.length + n2.score.length) + NOTE.beside * this.notes.length);
  }
  /** Waiting notes come up while there is room; an old one that had its time to be read makes room. */
  feed() {
    const soon = this.wait.reduce((n2, q) => n2 + (q.fresh && !this.itemEls.has(q.fresh) ? 1 : 0), this.notes.reduce((n2, q) => n2 + (q.n.fresh && !this.itemEls.has(q.n.fresh) ? 1 : 0), 0));
    const room = noteRoom(window.innerHeight, Math.max(this.rows, itemRows(this.itemEls.size + soon)));
    while (this.wait.length > 0) {
      if (this.notes.length >= room) {
        if (this.notes[0].t < (this.wait.length > 3 ? NOTE.hurry : NOTE.least)) return;
        this.drop(0);
        continue;
      }
      const n2 = this.wait.shift(), time = this.timeOf(n2), el2 = h("div", "rx-note", this.corner);
      fillNote(el2, n2);
      this.notes.push({ n: n2, el: el2, t: 0, time });
      this.stack();
    }
  }
  drop(i) {
    const [q] = this.notes.splice(i, 1);
    q.el.classList.add("rx-note-out");
    window.setTimeout(() => q.el.remove(), NOTE.out);
    this.stack();
  }
  /** Only when a note comes or goes: they slide by `transform`, nothing is laid out anew. */
  stack() {
    const n2 = this.notes.length;
    for (let i = 0; i < n2; i++) this.notes[i].el.style.setProperty("--n", String(n2 - 1 - i));
    this.layer.style.setProperty("--notes", String(n2));
  }
  /** Every frame with the clock of the run: it stands still under a level-up, a moment and the pause, and so do the notes. */
  runNotes(time) {
    const dt = Math.max(0, Math.min(0.1, time - this.last));
    this.last = time;
    if (this.held || dt === 0) return;
    for (let i = this.notes.length - 1; i >= 0; i--) {
      const q = this.notes[i];
      q.t += dt;
      if (q.t >= q.time) this.drop(i);
    }
    if (this.wait.length > 0) this.feed();
  }
  /** A moment stands in front of the notes: their time stands still, or the player would miss a find. */
  hold(on) {
    this.held = on;
  }
  /** New run. */
  clear() {
    for (const q of this.notes) q.el.remove();
    this.notes.length = 0;
    this.wait = [];
    this.held = false;
    this.last = 0;
    this.fresh = this.landed = "";
    this.stack();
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
function fillNote(p, n2) {
  p.textContent = "";
  p.style.borderImageSource = frameImage(n2.color, field(n2.color), 11);
  h("div", "rx-note-i", p).innerHTML = n2.icon;
  const t = h("div", "", p), name = h("b", "", t);
  h("i", "", name).innerHTML = lettersSvg(n2.name, 18, mix(n2.color, "#ffffff", 0.35), 420);
  if (n2.key) h("kbd", "", name, n2.key).style.color = mix(n2.color, "#ffffff", 0.35);
  h("span", "", t, n2.line);
  if (n2.score) h("em", "", t, n2.score).style.color = n2.tint;
}
const relicFace = (r) => r.slot === "fusion" ? { name: r.name, color: colorOf(r), two: FUSION_COLOR[r.id], file: `fusion/${r.id}`, rank: 0, double: false, stat: false, sign: "" } : { name: r.name, color: colorOf(r), file: cardArt(r, r.rank), rank: r.maxRank > 1 ? r.rank : 0, double: r.rank >= 3, stat: false, sign: `<g transform="translate(220 330) scale(4.4)">${r.slot === "curse" ? relicSign(r) : bareSign(r)}</g>` };
const statFace = (id, name) => ({ name, color: STAT_CARD_COLOR, file: statArt(id), rank: 0, double: false, stat: true, sign: "" });
const formArt = (hero, g, full) => `forms/${hero}-${g}${full ? "-5" : ""}`;
const formFace = (g, hero, full = g.stage > 1, drawn2 = true) => ({ name: g.form, color: FORM_COLOR[g.id], file: drawn2 ? formArt(hero, g.id, full) : null, rank: 0, double: false, stat: false, nameY: 723, sign: `<g transform="translate(220 330) scale(4.4)">${formSign(g.id, 52)}</g>` });
const artUrl = (file) => `${file.includes("/") ? "" : ART}${file}.webp`;
function nameLines(name, double) {
  const max = double ? 358 : 366, tall = /[ЙЁйё]/.test(name), top = double ? tall ? 35 : 39 : tall ? 38 : 42, one = Math.min(top, 100 * max / letterWidth(name, 100, false, 22));
  const mid = (double ? 727 : 731) + (tall ? 3 : 0);
  if (one >= 27 || !name.includes(" ")) return [{ text: name, y: mid, h: one }];
  const w = name.split(" ");
  let cut = 1, best = Infinity;
  for (let i = 1; i < w.length; i++) {
    const long = Math.max(letterWidth(w.slice(0, i).join(" "), 100), letterWidth(w.slice(i).join(" "), 100));
    if (long < best) {
      best = long;
      cut = i;
    }
  }
  const size = Math.min(22, 100 * max / best);
  return [{ text: w.slice(0, cut).join(" "), y: double ? 712 : 714, h: size }, { text: w.slice(cut).join(" "), y: double ? 741 : 747, h: size }];
}
function rankSign(n2) {
  if (n2 < 1 || n2 > 3) return "";
  let d = "";
  for (let i = 0; i < n2; i++) {
    const x = 220 + (i - (n2 - 1) / 2) * 21.5;
    d += `M${x} 36.2V76.3M${x - 6.7} 36.2H${x + 6.7}M${x - 6.7} 76.3H${x + 6.7}`;
  }
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/>`;
}
const plain = (double) => {
  const a = double ? 20 : 13, r = 34, b = 440 - a, e = double ? 760 : 767, arc = (x, y) => `A${r} ${r} 0 0 0 ${x} ${y}`;
  return `<g fill="none" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round">${double ? '<path d="M9 9H431V771H9Z"/>' : ""}<path d="M${a + r} ${a}H${b - r}${arc(b, a + r)}V${e}H${a}V${a + r}${arc(a + r, a)}Z"/><path d="M${a} 694H${b}"/><circle cx="220" cy="330" r="142" stroke-dasharray="1 15" stroke-linecap="round"/></g>`;
};
function cardInk(c) {
  const dy = c.nameY ? c.nameY - 731 : 0, name = nameLines(c.name, c.double).map((l) => letters(l.text, 220, l.y + dy, l.h, "currentColor", { anchor: "middle", gap: drawn(l.text) ? 22 : void 0, line: Math.min(4.4, l.h * 0.13) })).join("");
  return (c.file ? "" : plain(c.double) + c.sign) + rankSign(c.rank) + name;
}
function drawCard(parent, c, width) {
  const e = h("div", "rx-kc", parent), [a, b, d] = cardGround(c.color, c.stat), set = (k, v) => e.style.setProperty(k, v);
  set("--w", `${width}px`);
  set("--c", c.color);
  set("--ch", mix(c.color, "#ffffff", 0.42));
  set("--cp", mix(c.color, "#ffffff", 0.7));
  for (const [k, t] of [["g", 0], ["h", 0.13], ["p", 0.24]]) [a, b, d].forEach((x, i) => set(`--${k}${i}`, mix(x, c.color, t)));
  if (c.two) {
    e.classList.add("rx-kc-two");
    const half = (x, at2) => {
      const [p, q, r] = cardGround(x);
      return `linear-gradient(180deg, ${p}, ${q} 50%, ${r}) ${at2} / 50.2% 100% no-repeat`;
    };
    e.style.background = `${half(c.two[0], "left")}, ${half(c.two[1], "right")}`;
    h("div", "rx-kc-pic", e).style.backgroundImage = `url(${artUrl(c.file)})`;
    c.two.forEach((x, i) => {
      const n2 = h("div", "rx-kc-ink", e);
      n2.innerHTML = svg(440, 780, cardInk(c));
      n2.style.color = x;
      n2.style.clipPath = i ? "inset(0 0 0 50%)" : "inset(0 50% 0 0)";
    });
    h("div", "rx-kc-rare", e);
    return e;
  }
  if (c.file) {
    const m = h("div", "rx-kc-art", e), u = `url(${artUrl(c.file)})`;
    m.style.setProperty("-webkit-mask-image", u);
    m.style.setProperty("mask-image", u);
    m.dataset.art = u;
  }
  h("div", "rx-kc-ink", e).innerHTML = svg(440, 780, cardInk(c));
  h("div", "rx-kc-rare", e);
  return e;
}
function oftenMark(kc) {
  const m = h("div", "rx-star");
  m.textContent = UI.level.often;
  kc.insertBefore(m, kc.children[kc.children.length - 1]);
}
const FORM_CARD = { click: 0.6, quiet: 0.6, seen: 2.5, load: 1.5, top: 176, words: 205, low: 24, most: 330 };
const formCardWidth = (height) => Math.min(FORM_CARD.most, Math.floor((height / hudScale(height) - FORM_CARD.top - FORM_CARD.words - FORM_CARD.low) * 440 / 780));
class FormCards {
  constructor(layer) {
    __publicField(this, "root");
    __publicField(this, "files", /* @__PURE__ */ new Map());
    __publicField(this, "queue", []);
    __publicField(this, "on", null);
    __publicField(this, "last", 0);
    __publicField(this, "quiet", 0);
    __publicField(this, "asked", 0);
    this.root = h("div", "rx-fcs", layer);
    window.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || !this.on || this.on.t < FORM_CARD.click || e.target?.closest?.(".ds-overlay")) return;
      this.leave();
    });
  }
  /** One relic before a form: its picture is asked for now, so the fight loads no picture that the run does not need. */
  expect(g, hero) {
    if (g.count === 2 || g.count === 4) this.load(formArt(hero, g.id, g.count === 4));
  }
  /** The picture has not been lost on its way: the moment of the set (setFx.ts) draws a plain card otherwise. */
  drawn(g, hero, full) {
    const f2 = formArt(hero, g, full);
    this.load(f2);
    return this.files.get(f2) !== "lost";
  }
  load(file) {
    if (this.files.has(file)) return;
    if (typeof Image === "undefined") {
      this.files.set(file, "ok");
      return;
    }
    const i = new Image();
    this.files.set(file, "load");
    i.onload = () => this.files.set(file, "ok");
    i.onerror = () => this.files.set(file, "lost");
    i.src = artUrl(file);
  }
  /** A transformation has happened. False = the card waits, something small should tell it now. */
  add(g, hero, line2, full, button, calm2) {
    this.queue = this.queue.filter((q) => q.g.id !== g.id);
    this.queue.push({ g, hero, line: line2, full, button });
    this.load(formArt(hero, g.id, full));
    this.quiet = calm2 ? FORM_CARD.quiet : 0;
    this.asked = 0;
    return calm2;
  }
  /** Every frame with the clock of the simulation. */
  update(time, calm2) {
    const dt = Math.max(0, Math.min(0.1, time - this.last));
    this.last = time;
    if (this.on) {
      this.on.t += dt;
      if (!calm2 && this.on.t < FORM_CARD.seen) this.queue.unshift(this.on.job);
      if (!calm2 || this.on.t >= this.on.time) this.leave();
      return;
    }
    this.quiet = calm2 ? this.quiet + dt : 0;
    const q = this.queue[0];
    if (!q || this.quiet < FORM_CARD.quiet) return;
    const state = this.files.get(formArt(q.hero, q.g.id, q.full));
    if (state === "load" && (this.asked += dt) < FORM_CARD.load) return;
    this.queue.shift();
    this.asked = 0;
    this.show(q, state !== "lost");
  }
  show(q, drawn2) {
    const c = FORM_COLOR[q.g.id], light = mix(c, "#ffffff", 0.4), e = h("div", "rx-fc", this.root);
    drawCard(e, formFace(q.g, q.hero, q.full, drawn2), formCardWidth(window.innerHeight));
    const t = h("div", "rx-fc-t", e), head = h("small", "", t, q.full ? UI.formCard.five : UI.formCard.three);
    head.style.color = light;
    if (q.button) h("kbd", "", head, KEYS.form);
    h("b", "", t, q.line);
    const text = q.g.formText[q.full ? 1 : 0];
    h("p", "", t, text);
    this.on = { el: e, job: q, t: 0, time: readTime(q.line.length + text.length) };
  }
  leave() {
    const e = this.on?.el;
    if (!e) return;
    this.on = null;
    this.quiet = 0;
    e.classList.add("rx-fc-out");
    window.setTimeout(() => e.remove(), 220);
  }
  /** New run. */
  clear() {
    this.on?.el.remove();
    this.on = null;
    this.queue = [];
    this.quiet = 0;
    this.last = 0;
  }
}
const lookOf = (r) => r.slot === "curse" || r.slot === "form" ? null : r.slot === "cursed" ? "cursed" : r.tier;
const clamp = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
const part = (t, a, b) => clamp((t - a) / (b - a));
const out3 = (x) => 1 - (1 - x) ** 3;
const out5 = (x) => 1 - (1 - x) ** 5;
const io3 = (x) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s = 1.15) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const bump = (x) => Math.sin(Math.PI * clamp(x));
const lerp = (a, b, t) => a + (b - a) * t;
const n = (v) => String(Math.round(v * 10) / 10);
function dice(seed) {
  let s = seed * 2654435761 >>> 0;
  return (a, b) => {
    s = s + 1831565813 >>> 0;
    let q = Math.imul(s ^ s >>> 15, 1 | s);
    q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q;
    return a + (b - a) * (((q ^ q >>> 14) >>> 0) / 4294967296);
  };
}
const points = (q) => q.split(" ").map((p) => {
  const cut = p.endsWith("!"), [x, y] = (cut ? p.slice(0, -1) : p).split(",").map(Number);
  return [x, y, cut];
});
const place = (x, y, mirror = 1, flip = 1) => (a, b) => [x + a * mirror, y + b * flip];
const stay = (x, y) => [x, y];
function path(q, m = stay, closed = false) {
  let p = typeof q === "string" ? points(q) : q;
  if (closed) {
    const i = Math.max(0, p.findIndex((x) => x[2]));
    p = [...p.slice(i), ...p.slice(0, i), p[i]];
  }
  return stroke(p.map(([x, y, c]) => {
    const [a, b] = m(x, y);
    return `${n(a)},${n(b)}${c ? "!" : ""}`;
  }).join(" ")) + (closed ? "Z" : "");
}
const el = (d, k = "l", w = 4.2, a = 0, b = 1, op = 1) => ({ d, k, w, a, b, op });
function rhomb(x, y, a, up, down = up, m = stay, rot = 0) {
  const r = rot * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), p = (u, v) => {
    const [X, Y] = m(x + u * c - v * s, y + u * s + v * c);
    return `${n(X)} ${n(Y)}`;
  };
  return `M${p(0, -up)}Q${p(a * 0.26, -up * 0.26)} ${p(a, 0)}Q${p(a * 0.26, down * 0.26)} ${p(0, down)}Q${p(-a * 0.26, down * 0.26)} ${p(-a, 0)}Q${p(-a * 0.26, -up * 0.26)} ${p(0, -up)}Z`;
}
function inked(els, paint, ground, t = 1, w = 1) {
  let o = "";
  for (const e of els) {
    const f2 = part(t, e.a, e.b);
    if (f2 <= 0) continue;
    const op = e.op < 1 ? ` opacity="${e.op}"` : "";
    if (e.k === "f") {
      o += `<path d="${e.d}" fill="${paint}" stroke="none" opacity="${n(f2 * e.op * 100) === "100" ? 1 : (f2 * e.op).toFixed(2)}"/>`;
      continue;
    }
    o += `<path d="${e.d}" stroke-width="${n(e.w * w)}"${e.k === "o" ? ` fill="${ground}"${f2 < 0.5 ? ` fill-opacity="${(f2 * 2).toFixed(2)}"` : ""}` : ""}${f2 < 1 ? ` pathLength="1" stroke-dasharray="${f2.toFixed(3)} 2"` : ""}${op}/>`;
  }
  return o ? `<g fill="none" stroke="${paint}" stroke-linecap="round" stroke-linejoin="round">${o}</g>` : "";
}
let made = 0;
const uid = () => `rxm${made = (made + 1) % 1e6}`;
function foil(id, look, shift = 0, x0 = -20, y0 = -40, x1 = 460, y1 = 820) {
  const { shade: a, metal: b, gleam: c } = RARITY_METAL[look], dx = (x1 - x0) * 0.55, dy = (y1 - y0) * 0.55, x = x0 + dx * 2 * shift, y = y0 + dy * 2 * shift;
  const S2 = look === "simple" || look === "cursed" ? [[0, b], [0.5, a], [1, b]] : [[0, b], [0.1, a], [0.22, b], [0.3, c], [0.36, b], [0.52, a], [0.66, b], [0.74, c], [0.8, b], [1, b]];
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="${n(x)}" y1="${n(y)}" x2="${n(x + dx)}" y2="${n(y + dy)}">${S2.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join("")}</linearGradient></defs>`;
}
const pair = (f2) => [f2(1), f2(-1)];
function topOf(look) {
  const at2 = (m) => place(220, 0, m), c = at2(1);
  if (look === "simple") return [el(rhomb(0, 0, 14, 17, 17, c), "o"), ...pair((m) => el(path("24,0 52,0", at2(m))))];
  if (look === "rare") return [
    ...pair((m) => el(path("24,8 50,9 96,0! 60,-13 26,-10", at2(m), true), "o", 4.2, 0.2, 0.8)),
    ...pair((m) => el(path("34,0 60,-2 78,-1", at2(m)), "l", 3.4, 0.6)),
    ...pair((m) => el(rhomb(112, 0, 7, 8, 8, at2(m)), "f", 0, 0.8)),
    el(rhomb(0, -3, 22, 31, 28, c), "o", 4.6, 0, 0.5),
    el(rhomb(0, -3, 9, 14, 12, c), "f", 0, 0.4, 0.7)
  ];
  if (look === "legendary") return [
    ...pair((m) => el(path("30,14 64,17 104,10 146,0! 112,-7 74,-8 34,-4", at2(m), true), "o", 4.2, 0.25, 0.7)),
    ...pair((m) => el(path("44,5 80,5 116,2", at2(m)), "l", 3.2, 0.55, 0.85)),
    ...pair((m) => el(rhomb(160, 0, 8, 9, 9, at2(m)), "f", 0, 0.8)),
    ...[[66, 34, 8.5, 0.38], [38, 43, 10, 0.26]].flatMap(([a, l, b, t]) => {
      const r = a * Math.PI / 180, x = Math.sin(r) * (19 + l * 0.52), y = -2 - Math.cos(r) * (10 + l * 0.52);
      return [...pair((m) => el(rhomb(x, y, b, l * 0.52, l * 0.52, at2(m), a), "o", 4.2, t, t + 0.35)), ...pair((m) => el(rhomb(x, y, b * 0.3, l * 0.27, l * 0.27, at2(m), a), "f", 0, t + 0.25, t + 0.5))];
    }),
    el(rhomb(0, -7, 21, 41, 33, c), "o", 4.8, 0, 0.45),
    el(rhomb(0, -7, 9.5, 21, 16, c), "f", 0, 0.35, 0.6)
  ];
  return [
    ...pair((m) => el(path("26,2 52,-3 78,2 104,-1", at2(m)), "l", 4.2, 0.1, 0.7)),
    ...[[40, -1, 6, -13], [56, -3, 5, 12], [74, 1, 6, -12], [90, 1, 5, 10]].flatMap(([x, y, dx, dy]) => pair((m) => el(path(`${x - 4},${y}! ${x + dx},${y + dy}! ${x + 5},${y}!`, at2(m)), "l", 3.6, 0.4))),
    el(path("-3,-34! -22,-3! -7,24! -10,9! -1,1! -9,-12!", c, true), "o", 4.2, 0, 0.5),
    el(path("5,-30! 1,-12! 9,-1! -1,10! 3,29! 25,0!", c, true), "o", 4.2, 0, 0.5)
  ];
}
function lowOf(look) {
  const y = look === "legendary" ? 784 : 780, at2 = (m) => place(220, y, m, -1), c = at2(1);
  if (look === "simple") return [el(rhomb(0, 0, 8, 9, 9, c), "o", 3.8)];
  if (look === "rare") return [el(rhomb(0, 0, 12, 14, 14, c), "o", 3.8), el(rhomb(0, 0, 4, 5, 5, c), "f"), ...pair((m) => el(path("18,0 34,-3 58,0", at2(m)), "l", 3.8))];
  if (look === "legendary") return [...pair((m) => el(path("22,2 44,-6 62,0! 48,6 24,3", at2(m), true), "o", 3.6)), ...pair((m) => el(rhomb(76, 0, 6, 7, 7, at2(m)), "f")), el(rhomb(0, 0, 15, 18, 18, c), "o", 4), el(rhomb(0, 0, 6, 8, 8, c), "f")];
  return [el(rhomb(0, 0, 11, 13, 13, c), "o", 3.8), el(path("3,-12! -3,-3! 3,3! -2,12", c), "l", 3), ...pair((m) => el(path("17,0 44,0", at2(m)), "l", 3.8)), ...pair((m) => el(path("26,0! 31,8", at2(m)), "l", 3.4))];
}
function edgeOf(look) {
  const o = [];
  if (look === "rare") for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const at2 = place(mx > 0 ? 0 : 440, my > 0 ? 0 : 780, mx, my);
    o.push(el(path("-3,66 -3,-3! 66,-3", at2), "l", 4.2, 0.3), el(rhomb(-3, 79, 5, 6.5, 6.5, at2), "f", 0, 0.8), el(rhomb(79, -3, 6.5, 5, 5, at2), "f", 0, 0.8));
  }
  if (look === "legendary") for (const m of [1, -1]) {
    const at2 = place(m > 0 ? 0 : 440, 0, m);
    o.push(el(path("48,-4! 26,-4! 26,-11! -11,-11! -11,26! -4,26! -4,754! -11,754! -11,791! 26,791! 26,784! 130,784!", at2), "l", 5, 0.1), el(rhomb(0, 0, 6.5, 6.5, 6.5, at2), "f", 0, 0.25, 0.5), el(rhomb(0, 780, 6.5, 6.5, 6.5, at2), "f", 0, 0.8));
  }
  return o;
}
const parts = /* @__PURE__ */ new Map();
function ornament(look) {
  let p = parts.get(look);
  if (!p) parts.set(look, p = { top: topOf(look), low: lowOf(look), edge: edgeOf(look) });
  return p;
}
function rareLayer(look, id, top = 1, edge = top, shift = 0.35, white = 0) {
  if (top <= 0 && edge <= 0) return "";
  const M2 = RARITY_METAL[look], p = ornament(look), solid = white > 0.02, paint = solid ? mix(M2.metal, "#ffffff", white) : `url(#${id})`;
  return (solid ? "" : foil(id, look, shift)) + inked(p.edge, paint, M2.ground, edge) + inked(p.top, paint, M2.ground, top, 1 + 0.5 * white) + inked(p.low, paint, M2.ground, edge * 3 - 2);
}
function glow(t, color = RARITY_METAL.legendary.metal, whole = false) {
  const X = 246, Y = 416, N = 44, per = 4 * (X + Y);
  let thin = "", wide = "";
  if (t <= 0) return "";
  for (let i = 0; i < N; i++) {
    const s = (i + 0.5) / N * per, l = (i % 2 ? 38 : 16) * clamp(t);
    const [x, y] = s < X ? [s, -Y] : s < X + 2 * Y ? [X, -Y + s - X] : s < 3 * X + 2 * Y ? [X - (s - X - 2 * Y), Y] : s < 3 * X + 4 * Y ? [-X, Y - (s - 3 * X - 2 * Y)] : [-X + s - 3 * X - 4 * Y, -Y];
    if (!whole && (y > 300 && Math.abs(x) < 215 || y < -300 && Math.abs(x) < 150)) continue;
    const r = Math.hypot(x * 1.25, y * 0.8), d = `M${n(220 + x)} ${n(390 + y)}l${n(x * 1.25 * l / r)} ${n(y * 0.8 * l / r)}`;
    if (i % 2) wide += d;
    else thin += d;
  }
  return `<g fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"><path d="${thin}" opacity=".68"/><path d="${wide}" opacity=".9"/></g>`;
}
function rays(o) {
  if (o.t <= 0 || o.op <= 0.01) return "";
  const R = dice(o.seed);
  let fill = "", thin = "";
  for (let i = 0; i < o.n; i++) {
    const a = 2 * Math.PI * (i + 0.5) / o.n, c = Math.cos(a), s = Math.sin(a), big2 = i % 2 === 0, reach = o.reach * (big2 ? 1 : 0.62) * R(0.86, 1.05);
    if (s > o.free) continue;
    const r0 = Math.min(o.w / Math.max(1e-6, Math.abs(c)), o.h / Math.max(1e-6, Math.abs(s))) + 34, b = r0 + (reach - r0) * o.tail, e = r0 + (reach - r0) * o.t, p = (r, k = 0) => `${n(o.x + c * r - s * k)} ${n(o.y + s * r + c * k)}`;
    if (e - b < 2) continue;
    if (big2) {
      const m = b + (e - b) * 0.16;
      fill += `M${p(b)}L${p(m, o.wide / 2)}L${p(e)}L${p(m, -o.wide / 2)}Z`;
    } else for (const [f2, g] of [[0, 0.72], [0.8, 0.86], [0.94, 0.95]]) thin += `M${p(b + (e - b) * f2)}L${p(b + (e - b) * g)}`;
  }
  return `<path d="${fill}" fill="${o.color}" opacity="${o.op.toFixed(2)}"/><path d="${thin}" fill="none" stroke="${o.color}" stroke-width="3.7" stroke-linecap="round" opacity="${(o.op * 0.8).toFixed(2)}"/>`;
}
function sparks(o) {
  if (o.t <= 0 || o.t >= 1) return "";
  const R = dice(o.seed), a0 = o.a0 ?? 0, a1 = o.a1 ?? 2 * Math.PI, sy = o.sy ?? 1;
  let d = "";
  for (let i = 0; i < o.n; i++) {
    const a = a0 + (a1 - a0) * (i + R(0.2, 0.8)) / o.n, far = o.r1 * R(0.55, 1), q = clamp(o.t / R(0.8, 1)), h2 = out3(q), b = Math.max(0, out3(clamp(q - 0.35 * (1 - q * 0.4)))), c = Math.cos(a), s = Math.sin(a) * sy, r = (v) => o.r0 + (far - o.r0) * v;
    if (h2 - b < 0.012 || Math.sin(a) > (o.free ?? 2)) continue;
    d += `M${n(o.x + c * r(b))} ${n(o.y + s * r(b))}L${n(o.x + c * r(h2))} ${n(o.y + s * r(h2))}`;
  }
  return `<path d="${d}" fill="none" stroke="${o.color}" stroke-width="${n(o.w * (1 - o.t * 0.35))}" stroke-linecap="round" opacity="${Math.min(1, (1 - o.t) * 3).toFixed(2)}"/>`;
}
function flight(from, to, q, small) {
  const e = clamp(q) ** 2.1, a = (1 - e) ** 2, b = 2 * e * (1 - e), c = e * e, mx = (from[0] + to[0]) / 2 + 60, my = Math.min(from[1], to[1]) - 170;
  return { x: a * from[0] + b * mx + c * to[0], y: a * from[1] + b * my + c * to[1], k: lerp(1, small, e ** 0.8), rot: 16 * bump(e) };
}
const LEVEL_FX = {
  choose: 250,
  step: 60,
  rise: 300,
  deep: 190,
  top: 300,
  hush: 480,
  blow: 760,
  third: 1e3,
  back: 1120,
  shine: 1180,
  end: 2e3,
  plain: 420,
  calm: 400,
  /** The step to the middle, only for rank III and legendary. */
  great: 420,
  fly: 330,
  fade: 200
};
const F = LEVEL_FX;
const levelEnds = (cards, calm2 = false) => calm2 ? F.calm : cards.some((c) => c.look === "legendary") ? F.end : cards.some((c) => c.look === "rare" || c.look === "cursed" || c.third) ? 860 : F.plain;
function cardAt(cards, i, t, calm2 = false) {
  const c = cards[i], leg = c.look === "legendary", great = cards.some((x) => x.look === "legendary");
  if (calm2) return { y: 0, k: 1, rot: 0, op: part(t, 0, 250), light: 1, words: part(t, 0, 250), top: 1, edge: 1, white: 0, shift: 0.35, glow: leg ? out3(part(t, 100, F.calm)) : 0, gleam: -1, third: 0, thirdOp: 0 };
  const t0 = i * F.step, q = part(t, t0, t0 + F.rise), hush = great && !leg ? out3(part(t, F.hush, F.blow - 40)) * (1 - io3(part(t, F.back, F.back + 380))) : 0;
  const pre = leg ? bump(part(t, F.blow - 200, F.blow + 30)) : 0, kick = leg && t >= F.blow ? 0.055 * Math.exp(-9 * (t - F.blow) / 1e3) : 0, topAt = leg ? F.blow - 40 : F.top, line2 = leg ? F.third : 340;
  const gleamAt = leg ? F.shine : c.look === "rare" ? 340 : Infinity, g = part(t, gleamAt, gleamAt + (leg ? 720 : 480)), edgeQ = leg ? io3(part(t, F.blow + 40, F.blow + 500)) : out3(part(t, topAt, topAt + 340));
  return {
    y: (1 - back(q)) * F.deep + 7 * pre,
    k: 1 - 0.022 * pre + kick,
    rot: (i - (cards.length - 1) / 2) * 4 * (1 - out3(q)),
    op: clamp(q * 3.4),
    light: 1 - 0.62 * hush,
    words: part(t, t0 + 100, t0 + 220) * (1 - 0.62 * hush),
    top: c.look === null ? 0 : c.look === "simple" ? 1 : out3(part(t, topAt, topAt + 340)),
    edge: c.look === null ? 0 : c.look === "simple" ? 1 : edgeQ,
    white: leg && t >= F.blow - 40 ? 1 - part(t, F.blow, F.blow + 350) : 0,
    shift: 0.35 + (leg ? 0.3 : 0.5) * (out3(g) - 1),
    glow: leg ? out3(part(t, F.blow + 20, F.blow + 400)) : 0,
    gleam: g > 0 && g < 1 ? io3(g) : -1,
    third: c.third ? io3(part(t, line2, line2 + 380)) : 0,
    thirdOp: c.third ? 1 - part(t, line2 + 380, line2 + 700) : 0
  };
}
function stageAt(cards, t, x, y, w, hh, calm2 = false) {
  if (calm2 || !cards.some((c) => c.look === "legendary")) return { dark: 0, rays: "" };
  const M2 = RARITY_METAL.legendary, dark = 0.38 * out3(part(t, F.hush, F.blow - 40)) * (1 - io3(part(t, F.back, F.back + 400)));
  return { dark, rays: t < F.blow ? "" : rays({ x, y, w, h: hh, reach: 1180, n: 28, color: M2.metal, op: 0.9 * (1 - io3(part(t, F.blow + 300, F.blow + 940))), t: out5(part(t, F.blow, F.blow + 420)), tail: 0.75 * io3(part(t, F.blow + 250, F.blow + 940)), wide: 13, seed: 2, free: 0.86 }) + sparks({ x, y: y - hh, n: 34, r0: 60, r1: 520, t: part(t, F.blow, F.blow + 750), color: M2.gleam, w: 5, seed: 8, sy: 0.62 }) };
}
function greatAt(t, from, w, hh) {
  const g = out5(part(t, 0, 300)), M2 = RARITY_METAL.legendary, k = (1 + 0.17 * g) * (1 - 0.05 * bump(part(t, -40, 90)));
  return {
    x: lerp(from[0], 960, g),
    y: lerp(from[1], 540, g),
    k,
    white: part(t, 0, 60) * (1 - out3(part(t, 90, F.great))),
    others: 1 - part(t, 0, 160),
    dark: 0.34 * out3(part(t, 0, 150)),
    rays: rays({ x: 960, y: 540, w: w * 1.17, h: hh * 1.17, reach: 1240, n: 32, color: M2.metal, op: 0.75, t: out5(part(t, 20, 340)), tail: 0, wide: 15, seed: 5, free: 2 })
  };
}
function levelCues(cards, calm2 = false, chest = false) {
  const o = [chest ? { at: 0, name: "chest-open", db: -3 } : { at: 0, name: "level-up", db: -4 }, { at: 0, name: "dim", db: -8 }], has = (l) => cards.some((c) => c.look === l);
  cards.slice(0, 3).forEach((_, i) => o.push({ at: calm2 ? 100 : i * F.step + 210, name: `card-deal-${i + 1}`, db: i === 1 ? -1 : -2 }));
  if (has("cursed")) o.push({ at: calm2 ? 0 : F.top, name: "rarity-cursed", db: -1 });
  else if (has("rare")) o.push({ at: calm2 ? 0 : F.top + 40, name: "rarity-rare", db: -1 });
  if (has("legendary")) o.push(...calm2 ? [{ at: 100, name: "rarity-legendary", db: 3 }] : [{ at: F.blow - 20, name: "suction", db: -1 }, { at: F.blow, name: "rarity-legendary", db: 3 }, { at: F.shine, name: "shine", db: 4 }]);
  const leg = cards.some((c) => c.third && c.look === "legendary");
  if (!calm2 && cards.some((c) => c.third)) o.push({ at: (leg ? F.third : 340) + 380, name: "rank-seal", db: 1 });
  return o;
}
const setHtml = (e, s) => {
  if (e.rxHtml !== s) {
    e.rxHtml = s;
    e.innerHTML = s;
  }
};
const LAYER = "-60 -60 560 900";
function restRare(p) {
  if (p.look) setHtml(p.rare, svg(560, 900, (p.look === "legendary" ? glow(1) : "") + rareLayer(p.look, uid()), LAYER));
}
const THIRD = "M220 9H9V771H220M220 9H431V771H220";
class LevelFx {
  /** `before` = the row of cards: darkness and rays go under it. */
  constructor(stage2, before, cards, at2, stems, chest = false) {
    __publicField(this, "dark");
    __publicField(this, "behind");
    __publicField(this, "calm", calmFx());
    __publicField(this, "ids");
    __publicField(this, "quiet", () => {
    });
    __publicField(this, "over", false);
    __publicField(this, "turn", 0);
    /** A press during the step ends it. */
    __publicField(this, "finish", () => {
    });
    this.stage = stage2;
    this.cards = cards;
    this.at = at2;
    this.stems = stems;
    this.chest = chest;
    this.dark = h("div", "rx-fx-dark", null);
    this.behind = h("div", "rx-fx-rays", null);
    stage2.insertBefore(this.dark, before);
    stage2.insertBefore(this.behind, before);
    this.ids = cards.map(() => uid());
  }
  /** Plays the entrance once. `again` = the same screen with another card: everything stands at once. */
  enter(again) {
    if (again) {
      this.rest();
      return;
    }
    const end = levelEnds(this.cards, this.calm);
    this.quiet = this.stems.cues(levelCues(this.cards, this.calm, this.chest));
    this.run(end, (t) => this.draw(t), () => this.rest());
  }
  run(end, draw2, done2) {
    let t = 0, last = performance.now();
    const turn = this.turn;
    const frame2 = (now) => {
      if (this.over || turn !== this.turn || !this.stage.isConnected) return;
      t += Math.max(0, Math.min(50, now - last));
      last = now;
      if (t >= end) {
        done2();
        return;
      }
      draw2(t);
      requestAnimationFrame(frame2);
    };
    draw2(0);
    requestAnimationFrame(frame2);
  }
  draw(t) {
    const leg = this.cards.findIndex((c) => c.look === "legendary"), P2 = this.at, S2 = stageAt(this.cards, t, P2.x(Math.max(0, leg)), P2.y, P2.w, P2.h, this.calm);
    this.dark.style.opacity = S2.dark.toFixed(3);
    setHtml(this.behind, S2.rays && svg(1920, 1080, S2.rays));
    this.cards.forEach((c, i) => {
      const L = cardAt(this.cards, i, t, this.calm), s = c.root.style;
      s.transform = L.y || L.rot || L.k !== 1 ? `translateY(${L.y.toFixed(1)}px) rotate(${L.rot.toFixed(2)}deg) scale(${L.k.toFixed(4)})` : "";
      s.opacity = L.op < 1 ? L.op.toFixed(3) : "";
      c.words.style.opacity = L.words < 1 ? L.words.toFixed(3) : "";
      c.kc.style.filter = L.light < 1 ? `brightness(${L.light.toFixed(3)})` : "";
      if (c.look) this.metal(c, i, L);
      gleam(c.kc, L.gleam);
    });
  }
  metal(c, i, L) {
    const line2 = L.third > 0 && L.thirdOp > 0 ? `<path d="${THIRD}" fill="none" stroke="#ffffff" stroke-width="5" pathLength="1" stroke-dasharray="${(L.third / 2).toFixed(3)} ${(0.5 - L.third / 2).toFixed(3)}" opacity="${L.thirdOp.toFixed(2)}"/>` : "";
    setHtml(c.rare, svg(560, 900, glow(L.glow) + rareLayer(c.look, this.ids[i], L.top, L.edge, L.shift, L.white) + line2, LAYER));
  }
  /** Nothing moves any more: no frame is asked for, no extra element is left. */
  rest() {
    this.dark.style.opacity = "0";
    setHtml(this.behind, "");
    for (const c of this.cards) {
      c.root.style.transform = "";
      c.root.style.opacity = "";
      c.words.style.opacity = "";
      c.kc.style.filter = "";
      gleam(c.kc, -1);
      restRare(c);
    }
  }
  /** The screen goes without a card being taken (gift, star, other cards): nothing planned sounds any more, the game is loud again. */
  stop() {
    this.quiet();
    this.over = true;
  }
  /** Card `i` is taken and flies from where it stands. */
  leave(i, then) {
    this.quiet();
    this.over = true;
    then(this.calm ? null : { x: this.at.x(i), y: this.at.y, k: 1 });
  }
  /** Card `i` is taken. The great ones step to the middle first; `then` gets the place the card flies from (null = it does not fly). */
  take(i, then) {
    const c = this.cards[i];
    this.at;
    this.leave(i, (from) => {
      if (!from || !(c.third || c.look === "legendary")) then(from);
      else this.step(i, then);
    });
  }
  step(i, then) {
    const c = this.cards[i], P2 = this.at;
    this.turn++;
    this.over = false;
    this.rest();
    c.kc.style.transition = "none";
    const from = [P2.x(i), P2.y], draw2 = (t) => {
      const G2 = greatAt(t, from, P2.w, P2.h);
      this.dark.style.opacity = G2.dark.toFixed(3);
      setHtml(this.behind, svg(1920, 1080, G2.rays));
      this.cards.forEach((q, j) => {
        if (j !== i) q.root.style.opacity = G2.others.toFixed(3);
      });
      c.words.style.opacity = G2.others.toFixed(3);
      c.kc.style.transform = `translate(${(G2.x - from[0]).toFixed(1)}px, ${(G2.y - from[1]).toFixed(1)}px) scale(${G2.k.toFixed(4)})`;
      c.kc.style.filter = G2.white > 0.01 ? `brightness(${(1 + G2.white * 1.1).toFixed(3)})` : "";
    };
    let gone = false;
    const end = () => {
      if (gone) return;
      gone = true;
      this.over = true;
      c.kc.style.filter = "";
      then({ x: 960, y: 540, k: 1.17 });
    };
    this.finish = end;
    this.run(F.great, draw2, end);
  }
}
function gleam(kc, at2) {
  if (at2 < 0) {
    kc.rxGleam?.remove();
    kc.rxGleam = void 0;
    return;
  }
  let e = kc.rxGleam;
  if (!e) {
    const art = kc.children[0], mask = art?.dataset.art;
    if (!mask) return;
    e = kc.rxGleam = h("div", "rx-kc-gleam", null);
    e.style.setProperty("-webkit-mask-image", mask);
    e.style.setProperty("mask-image", mask);
    kc.insertBefore(e, kc.children[1] ?? null);
  }
  e.style.backgroundPosition = `${(100 - at2 * 100).toFixed(1)}% 0`;
}
function rarityWord(parent, look, size = 15) {
  h("div", "rx-rarity", parent).innerHTML = lettersSvg(UI.rarity[look], size, RARITY_METAL[look].word, Infinity, { gap: 34, line: size * 0.155 });
}
function relicTile(parent, r, size) {
  const t = h("i", "rx-tile", parent);
  h("span", "", t).innerHTML = relicSvg(r, size);
  t.title = r.name;
  t.dataset.r = r.id;
  if (r.maxRank > 1 && r.rank > 1) h("b", "", t, roman(r.rank));
  return t;
}
const signSvg = (g, s) => svg(s, s, groupSign(g, s, 0, 0));
function groupLine(parent, g, short = true) {
  const d = h("div", `rx-group${g.stage > 0 ? " rx-form" : ""}`, parent);
  d.style.setProperty("--rc", GROUP_COLOR[g.id]);
  h("i", "", d).innerHTML = signSvg(g.id, 18);
  h("span", "", d, g.stage > 0 && short ? g.form : g.name);
  if (g.stage > 0 && !short) h("em", "", d, g.form);
  const p = h("span", "rx-pips", d);
  for (let k = 1; k <= 5; k++) h("i", k <= g.count ? "on" : "", p);
  return d;
}
const ARROW = svg(26, 16, '<path d="M2 8H24M17 2.4L24 8L17 13.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>');
function numberRow(parent, r, order, size, bright, dim, tail = "") {
  const d = h("div", "rx-num", parent), word = (s, cls = "") => {
    if (s) h("span", cls, d, s);
  }, num2 = (s, on) => {
    h("i", on ? "rx-n-on" : "rx-n-off", d).innerHTML = lettersSvg(s, on ? size : size * 0.84, on ? bright : dim);
  };
  const arrow = () => {
    h("i", "rx-n-arrow", d).innerHTML = ARROW;
  };
  word(r.before, r.value ? "" : "rx-n-text");
  if (r.value) {
    if (order === "was" && r.ref) {
      num2(r.ref, false);
      arrow();
    }
    num2(r.value, true);
    word(r.after, r.after.startsWith("-") ? "rx-n-tight" : "");
    if (order === "will" && r.ref) {
      arrow();
      num2(r.ref, false);
      word(tail);
    }
  }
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
let fitOpen = null;
function stage(m) {
  const s = h("div", "rx-stage", m), fit = () => {
    s.style.setProperty("--s", String(Math.min(window.innerWidth / 1920, window.innerHeight / 1080)));
  };
  fit();
  if (fitOpen) window.removeEventListener("resize", fitOpen);
  window.addEventListener("resize", fitOpen = fit);
  return s;
}
const LEVEL = { card: 116, width: 360, height: 638, column: 456, gap: 30 };
function openRelicLevelUp(host, w, cb) {
  relicOffers(w);
  draw(host, w, cb, false);
}
function draw(host, w, cb, again) {
  const S2 = w.relics, offers = S2.offers;
  cb.shown(offers.map(cardId));
  const root = host.open("levelup", "rx-levelup rx-deal"), m = stage(root);
  host.lockFor(again ? 120 : LEVEL_FX.choose);
  h("div", "rx-title", m).innerHTML = lettersSvg(UI.level.title, 30, "#eceaf2");
  const row = h("div", "ds-cards", m), sub = h("div", "rx-hint", m);
  let mode = "pick";
  const act = (i, c) => {
    const id = cardId(c);
    if (mode === "pick") {
      if (relicPick(w, i)) {
        cb.did("pick", id);
        leave(i, c);
      }
      return;
    }
    if (mode === "star") {
      if (c.type !== "relic") return;
      toggleStar(w, id);
      cb.did("star", id);
      redraw();
      return;
    }
    if (relicBlock(w, i)) {
      cb.did("block", id);
      redraw();
    }
  };
  const shown = offers.map((c, i) => card$1(host, row, i, hudCard(w, c), () => act(i, c))), cards = shown.map((c) => c.root);
  const fx = new LevelFx(m, row, shown, rowPlace(offers.length, LEVEL.column + LEVEL.gap), cb.stems ?? SILENT);
  function redraw() {
    fx.stop();
    draw(host, w, cb, true);
  }
  function leave(i, c) {
    host.lockFor(LEVEL_FX.great);
    host.setKeys((e) => {
      if (e.key !== "Enter" && e.key !== "Escape") return false;
      fx.finish();
      return true;
    });
    root.addEventListener("mousedown", (e) => {
      if (e.button === 0) fx.finish();
    });
    fx.take(i, (from) => {
      if (from) cb.fly?.(shown[i].kc, c.type === "relic" ? cardId(c) : null, from);
      cb.done();
    });
  }
  const bar = h("div", "ds-bar", m);
  const risk = canRisk(w);
  const bRisk = barButton(host, bar, String(offers.length + 1), risk ? UI.level.risk : w.player.level >= S2.riskAt ? UI.level.riskEmpty : UI.level.riskLater(S2.riskAt), "rx-risk", () => {
    const d = relicRisk(w);
    if (d) {
      cb.did("risk", d.id);
      fx.stop();
      cb.done();
    }
  });
  bRisk.disabled = !risk;
  const bStar = barButton(host, bar, "Z", UI.level.often, "", () => setMode("star"));
  bStar.disabled = !offers.some((c) => c.type === "relic");
  const bBlock = barButton(host, bar, "B", UI.level.block(S2.blocks), "", () => setMode("block"));
  bBlock.disabled = S2.blocks <= 0;
  if (S2.rerolls > 0) barButton(host, bar, "X", UI.level.reroll(S2.rerolls), "", reroll);
  function reroll() {
    if (relicReroll(w)) {
      cb.did("reroll", null);
      redraw();
    }
  }
  function setMode(next) {
    mode = mode === next ? "pick" : next;
    row.classList.toggle("rx-mode-block", mode === "block");
    row.classList.toggle("rx-mode-star", mode === "star");
    bStar.classList.toggle("rx-on-btn", mode === "star");
    bBlock.classList.toggle("rx-on-btn", mode === "block");
    hint();
  }
  function hint(m2 = mode) {
    sub.textContent = m2 === "block" ? UI.level.hintBlock : m2 === "star" ? UI.level.hintOften : "";
  }
  for (const [b, m2] of [[bStar, "star"], [bBlock, "block"]]) {
    b.addEventListener("mouseenter", () => {
      if (mode === "pick") hint(m2);
    });
    b.addEventListener("mouseleave", () => hint());
  }
  setMode("pick");
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n2 = Number(e.key), k = e.key.toLowerCase(), is = (code, ...keys) => e.code === code || keys.includes(k);
    if (n2 >= 1 && n2 <= cards.length) {
      cards[n2 - 1].click();
      return true;
    }
    if (n2 === cards.length + 1) {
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
  fx.enter(again);
}
const rowPlace = (n2, step) => ({ x: (i) => 960 + (i - (n2 - 1) / 2) * step, y: LEVEL.card + LEVEL.height / 2, w: LEVEL.width / 2, h: LEVEL.height / 2 });
function bigCard(host, row, i, face, width, look, onClick) {
  const [r, g, b] = rgb(face.color), root = host.card(row, i, r << 16 | g << 8 | b, onClick), light = mix(face.color, "#ffffff", 0.55);
  const kc = drawCard(root, face, width), rare = kc.children[kc.children.length - 1];
  if (look) {
    kc.classList.add(`rx-r-${look}`);
    root.dataset.rare = look;
  }
  const words2 = h("div", "rx-words", root);
  words2.style.color = light;
  if (look) rarityWord(words2, look);
  return { root, kc, words: words2, rare, look, third: look !== null && face.rank >= 3, light, bright: mix(face.color, "#ffffff", 0.7), dim: mix(face.color, "#0a0d18", 0.34) };
}
function card$1(host, row, i, v, onClick) {
  const c = bigCard(host, row, i, v.relic ? relicFace(v.relic) : statFace(v.id, v.name), LEVEL.width, v.relic && lookOf(v.relic), onClick);
  if (v.type === "relic") c.root.classList.add("rx-can");
  if (v.star) oftenMark(c.kc);
  if (v.type === "relic") {
    h("p", "", c.words, v.text);
    const rows = rankRows(v.next, v.now || null).filter((r) => !r.same);
    rows.forEach((r) => numberRow(c.words, r, "was", rows.length > 1 ? 20 : 25, c.bright, c.dim));
    return c;
  }
  const [add] = rankRows(v.next, null), [sum] = rankRows(v.total, v.now || null), big2 = h("div", "rx-big", c.words);
  h("i", "", big2).innerHTML = lettersSvg(add.value, 40, c.bright);
  if (add.after) h("span", "", big2, add.after);
  if (sum.ref) numberRow(c.words, { ...sum, before: UI.level.total, after: "" }, "was", 22, c.bright, c.dim);
  return c;
}
function openFusionAsk(host, w, chosen, done2) {
  const list = fusionAsk(w), T = FX_TEXT.ask;
  if (list.length === 0) {
    w.relics.st.fusion.waiting = [];
    done2();
    return;
  }
  const m = stage(host.open("levelup", "rx-levelup rx-fuse"));
  host.lockFor(700);
  h("div", "rx-title", m).innerHTML = lettersSvg(T.title, 34, "#eceaf2");
  const row = h("div", "ds-cards", m), hint = h("div", "rx-hint", m, T.hint);
  hint.dataset.k = "fusion-hint";
  const cards = list.map((d, i) => {
    const r = relicFound(w, d.id).relic, c = bigCard(host, row, i, relicFace(r), LEVEL.width, null, () => {
      host.close();
      chosen(d.id, () => fuse(w, d.id));
      done2();
    });
    h("div", "rx-kind", c.words, T.join);
    h("p", "", c.words, r.text);
    h("p", "", c.words, T.parts(r.parts[0].name, r.parts[1].name));
    return c.root;
  });
  const parts2 = [...new Set(list.flatMap((d) => [d.fusion.base, d.fusion.second]))].map((id) => w.relics.get(id).def), gap = parts2.length > 2 ? 118 : 150;
  const sign = parts2.map((d, i) => `<g transform="translate(${220 + (i - (parts2.length - 1) / 2) * gap} 330) scale(${parts2.length > 2 ? 2.1 : 2.7})">${relicSign(d)}</g>`).join("");
  const keep = bigCard(host, row, list.length, { name: T.leave, color: "#a9adbf", file: null, rank: 0, double: false, stat: false, sign }, LEVEL.width, null, () => {
    leaveFusions(w);
    host.close();
    done2();
  });
  h("div", "rx-kind", keep.words, T.leave);
  h("p", "", keep.words, T.leaveText);
  cards.push(keep.root);
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n2 = Number(e.key);
    if (n2 >= 1 && n2 <= cards.length) {
      cards[n2 - 1].click();
      return true;
    }
    return host.arrows(e, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
}
function iconAt(w, id, W, H) {
  const k = hudScale(H), S2 = w.relics;
  if (S2.artifact?.def.id === id) return [(465 + SIZE.step * (Object.values(S2.st).some((s) => {
    const b = [];
    s.button?.(w, b);
    return b.some((x) => x.id !== id);
  }) ? 2 : 1) + 37) * k, 71 * k];
  const [c, r] = itemPlace(Math.max(0, S2.owned.findIndex((o) => o.def.id === id)));
  return [W - (52 + c * SIZE.itemX) * k, H - (55 + r * SIZE.itemY) * k];
}
const stageScale = (W, H) => Math.min(W / 1920, H / 1080);
function iconOnStage(w, id, W, H) {
  const [x, y] = iconAt(w, id, W, H), s = stageScale(W, H);
  return [960 + (x - W / 2) / s, 540 + (y - H / 2) / s];
}
const SMALL = 0.11;
class CardFlights {
  constructor(root, w, stems, landed) {
    __publicField(this, "layer");
    __publicField(this, "n", 0);
    __publicField(this, "run", 0);
    this.w = w;
    this.stems = stems;
    this.landed = landed;
    this.layer = h("div", "rx-fly", root);
  }
  /** Takes the card out of its screen. `id` null = a stat, it has no icon and fades where it is. */
  start(kc, id, from) {
    const W = window.innerWidth, H = window.innerHeight, s = stageScale(W, H), p0 = [W / 2 + (from.x - 960) * s, H / 2 + (from.y - 540) * s], p1 = id ? iconAt(this.w, id, W, H) : p0, ms = id ? LEVEL_FX.fly : LEVEL_FX.fade, run = this.run;
    kc.style.transition = "none";
    kc.style.opacity = "";
    this.layer.append(kc);
    this.n++;
    if (id) this.stems().play("card-fly", -2);
    let t = 0, last = performance.now();
    const end = () => {
      kc.remove();
      if (run !== this.run) return;
      this.n--;
      if (id) {
        this.stems().play("card-land", 1);
        this.landed(id);
      }
    };
    const draw2 = () => {
      const q = part(t, 0, ms), f2 = id ? flight(p0, p1, q, SMALL / from.k) : { x: p0[0], y: p0[1], k: 1 - 0.12 * q, rot: 0 };
      kc.style.transform = `translate(${f2.x.toFixed(1)}px, ${f2.y.toFixed(1)}px) translate(-50%, -50%) rotate(${f2.rot.toFixed(1)}deg) scale(${(f2.k * from.k * s).toFixed(4)})`;
      if (!id) kc.style.opacity = (1 - q).toFixed(3);
    };
    const frame2 = (now) => {
      if (run !== this.run) {
        kc.remove();
        return;
      }
      t += Math.max(0, Math.min(50, now - last));
      last = now;
      if (t >= ms) {
        end();
        return;
      }
      draw2();
      requestAnimationFrame(frame2);
    };
    draw2();
    requestAnimationFrame(frame2);
  }
  get flying() {
    return this.n;
  }
  /** New run. */
  clear() {
    this.run++;
    this.n = 0;
    this.layer.textContent = "";
  }
}
function openMoment(host, stems, m, done2) {
  const calm2 = calmFx(), root = host.open("levelup", `rx-moment ${m.cls}`), draw2 = m.build(root, calm2);
  let t = 0, out = -1, last = performance.now(), over = false;
  const quiet = stems.cues(m.cues), leave = calm2 ? 0 : m.leave;
  const end = () => {
    if (over) return;
    over = true;
    quiet();
    host.close();
    m.closed?.();
    done2();
  };
  const press = () => {
    if (over || t < m.dead || out >= 0) return;
    if (t < m.ready) {
      t = m.ready;
      quiet();
      draw2(t, 0);
      return;
    }
    host.pick();
    if (leave <= 0) {
      end();
      return;
    }
    out = 0;
  };
  const frame2 = (now) => {
    if (over) return;
    if (!root.isConnected) {
      over = true;
      quiet();
      return;
    }
    const dt = Math.max(0, Math.min(100, now - last));
    last = now;
    if (out >= 0) {
      out += dt / leave;
      if (out >= 1) {
        end();
        return;
      }
    } else t += dt;
    draw2(t, Math.max(0, out));
    requestAnimationFrame(frame2);
  };
  root.addEventListener("mousedown", (e) => {
    if (e.button === 0) press();
  });
  host.setKeys((e) => {
    if (e.repeat || e.key !== "Enter" && e.key !== "Escape") return false;
    press();
    return true;
  });
  draw2(0, 0);
  requestAnimationFrame(frame2);
}
function openPair(host, w, done2, fly, stems = SILENT) {
  const c = w.relics.choices[0];
  if (!c) {
    done2();
    return;
  }
  const m = stage(host.open("levelup", "rx-levelup rx-pair rx-deal"));
  h("div", "rx-title", m).innerHTML = lettersSvg(UI.pair.title, 30, "#eceaf2");
  const row = h("div", "ds-cards", m);
  h("div", "rx-hint", m, UI.pair.hint);
  host.lockFor(LEVEL_FX.choose);
  let taken = false;
  const shown = c.list.map((d, i) => card(host, row, i, relicFound(w, d.id, 1 + c.lift), () => {
    if (taken) return;
    taken = true;
    const got = chooseRelic(w, i);
    fx.leave(i, (from) => {
      host.close();
      if (from && got) fly?.(shown[i].kc, got.id, from);
      done2();
    });
  })), cards = shown.map((x) => x.root), fx = new LevelFx(m, row, shown, rowPlace(shown.length, LEVEL.column + 90), stems, true);
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n2 = Number(e.key);
    if (n2 >= 1 && n2 <= cards.length) {
      cards[n2 - 1].click();
      return true;
    }
    return host.arrows(e, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
  fx.enter(false);
}
function card(host, row, i, v, pick) {
  const r = v.relic, c = bigCard(host, row, i, relicFace(r), LEVEL.width, lookOf(r), pick);
  if (r.slot === "artifact") h("div", "rx-kind", c.words, UI.kind(r.slot, r.tier));
  h("p", "", c.words, r.text);
  for (const x of rankRows(r.now, null)) numberRow(c.words, x, "was", 20, c.bright, c.dim);
  if (v.group) groupLine(c.words, v.group);
  return c;
}
const ESC = { top: 150, height: 730, left: 96, leftW: 790, card: 914, cardW: 412, right: 1354, rightW: 470, rule: 336, body: 420, foot: 582, buttons: 944 };
function gridOf(n2) {
  return n2 <= 14 ? { cols: 7, scale: 1.62, dx: 102, dy: 112, y: 118, rank: 53 } : n2 <= 27 ? { cols: 9, scale: 1.2, dx: 81, dy: 82, y: 106, rank: 38.5 } : { cols: 12, scale: n2 <= 48 ? 0.98 : 0.84, dx: 60, dy: n2 <= 48 ? 61 : 50, y: n2 <= 48 ? 98 : 90, rank: 0 };
}
function openPause(host, w, api) {
  const m = host.open("pause", "rx-esc"), stage$1 = stage(m), v = relicsHud(w), P2 = UI.pause;
  const box = (cls, x, y, parent = stage$1, tag = "div") => {
    const e = h(tag, cls, parent);
    e.style.left = `${x}px`;
    e.style.top = `${y}px`;
    if (tag === "button") e.type = "button";
    return e;
  };
  const text = (cls, x, y, s, parent = stage$1) => {
    const e = box(`rx-t ${cls}`, x, y, parent);
    e.textContent = s;
    return e;
  };
  const ink = (cls, x, y, s, size, color, max = Infinity, parent = stage$1) => {
    const e = box(`rx-t ${cls}`, x, y, parent);
    e.innerHTML = lettersSvg(s, size, color, max);
    return e;
  };
  ink("rx-t-mid", 960, 58, P2.title, 38, "#eceaf2");
  text("rx-t-mid rx-t-sub", 960, 112, P2.sub(w.floor, clockText(w.time), w.player.level));
  const page = h("div", "rx-pg", stage$1), setup = h("div", "rx-pg rx-setup rx-off", stage$1);
  let first = null;
  const panel = (parent, x, width, title2) => {
    const p = box("rx-panel", x, ESC.top, parent);
    p.style.width = `${width}px`;
    p.style.height = `${ESC.height}px`;
    box("rx-rule rx-rule-hi", 5, 58, p).style.width = `${width - 10}px`;
    ink("rx-t-mid", width / 2, 33, title2, 20, "#eceaf2", width - 60, p);
    return p;
  };
  const rule = (x, y, width, parent) => {
    box("rx-rule", x, y, parent).style.width = `${width}px`;
  };
  const left = panel(page, ESC.left, ESC.leftW, P2.items), about = h("div", "rx-about", left), show = box("rx-shown", ESC.card, ESC.top, page);
  const all = [...v.relics, ...v.artifact ? [v.artifact] : []], G2 = gridOf(all.length);
  rule(38, ESC.rule, ESC.leftW - 76, left);
  let on = null, off = null;
  const choose = (e, tell, mark2) => {
    const pick = () => {
      if (on === e) return;
      on?.classList.remove("rx-sel");
      off?.();
      on = e;
      off = mark2 ? () => mark2(false) : null;
      e.classList.add("rx-sel");
      mark2?.(true);
      about.textContent = "";
      show.textContent = "";
      show.classList.remove("rx-notyet");
      tell();
    };
    e.addEventListener("mouseenter", () => {
      host.hover();
      pick();
    });
    e.addEventListener("focus", pick);
    e.addEventListener("click", pick);
  };
  const face = (f2) => drawCard(show, f2, ESC.cardW);
  const head = (name, color, kind, rank = "") => {
    const d = box("rx-head2", 48, 384, about);
    h("i", "", d).innerHTML = lettersSvg(name, 30, mix(color, "#ffffff", 0.35), 320);
    h("span", "", d, kind);
    if (rank) h("b", "", d, rank);
  };
  const two = (body, name, s, cls) => {
    const d = h("div", "rx-two", body);
    h("span", "", d, name);
    h("b", cls, d, s);
  };
  const setLine = (g, y, more) => {
    rule(38, y, ESC.leftW - 76, about);
    box("rx-pic", 63, y + (more ? 47 : 40), about).innerHTML = signSvg(g.id, 32);
    text("rx-t-set", 94, y + (more ? 45 : 40), `${g.name}: ${countOf(g.count, g.need)}`, about).style.color = GROUP_COLOR[g.id];
    if (more) text("rx-t-set2", 94, y + 77, g.count < 3 ? P2.setMore(3 - g.count, g.form) : g.count < 5 ? P2.setHave(g.form, v.button.some((b) => b.id === `form:${g.id}`) ? KEYS.form : "") : P2.setFull(g.form), about);
  };
  const aboutRelic = (r) => {
    const kc = face(relicFace(r));
    if (r.star && r.rank < r.maxRank) oftenMark(kc);
    head(r.name, colorOf(r), UI.kind(r.slot, r.tier), r.maxRank > 1 ? P2.rank(roman(r.rank)) : "");
    const body = box(`rx-body${r.text.length + (r.price?.length ?? 0) > 112 ? " rx-long" : ""}`, 48, ESC.body, about);
    if (r.price) {
      two(body, P2.gives, r.text, "rx-good");
      two(body, P2.takes, r.price, "rx-bad");
      if (r.slot === "cursed") {
        rule(38, 646, ESC.leftW - 76, about);
        text("rx-t-set2", 48, 684, P2.noLevels, about);
      }
    } else {
      h("p", "", body, r.text);
      const rows = rankRows(r.now, r.next), nums = h("div", "rx-nums2", body), last = rows.reduce((q, x, i) => x.ref ? i : q, -1);
      rows.forEach((x, i) => numberRow(nums, x, "will", rows.length > 1 ? 20 : 25, "#eceaf2", "#9aa2bf", i === last ? P2.onRank(roman(r.rank + 1)) : ""));
      if (r.next && last < 0) {
        const d = h("div", "rx-num", nums);
        h("span", "", d, `${P2.rank(roman(r.rank + 1))}: ${r.next}`);
      }
    }
    if (r.parts.length) text("rx-t-set2", 48, 706, FX_TEXT.made(r.parts[0].name, r.parts[1].name), about);
    const g = v.groups.find((x) => x.id === r.group);
    if (g) setLine(g, ESC.foot, true);
  };
  const aboutGroup = (g) => {
    face(formFace(g, w.relics.hero.id));
    show.classList.toggle("rx-notyet", g.stage === 0);
    head(g.form, FORM_COLOR[g.id], P2.formOf(g.name));
    const body = box(`rx-body${g.formText.join("").length > 230 ? " rx-long" : ""}`, 48, ESC.body, about);
    two(body, P2.three, g.formText[0], g.stage > 0 ? "rx-good" : "");
    two(body, P2.five, g.formText[1], g.stage > 1 ? "rx-good" : "");
    setLine(g, 650, false);
  };
  const x0 = ESC.leftW / 2 - (G2.cols - 1) * G2.dx / 2;
  for (const [i, r] of all.entries()) {
    const e = box("rx-cellb", x0 + i % G2.cols * G2.dx, G2.y + Math.floor(i / G2.cols) * G2.dy, left, "button"), pic = h("i", "", e), look = (sel) => {
      pic.innerHTML = relicSvg(r, G2.scale, sel ? "on" : "plain");
    };
    e.style.width = `${G2.dx}px`;
    e.style.height = `${Math.round(54 * G2.scale)}px`;
    e.dataset.k = `relic:${r.id}`;
    e.title = "";
    look(false);
    if (r.rank > 1 && r.maxRank > 1) {
      const b = h("b", G2.rank ? "" : "rx-corner", e);
      b.style.top = `${G2.rank ? 27 * G2.scale + G2.rank : 27 * G2.scale + 15}px`;
      b.innerHTML = lettersSvg(roman(r.rank), G2.rank > 50 ? 12 : G2.rank ? 9.5 : 8.5, "#dfe2ee", Infinity, G2.rank ? {} : { halo: 2.4 });
    }
    choose(e, () => aboutRelic(r), look);
    if (i === v.relics.length - 1 || !first) first = e;
  }
  if (all.length === 0) h("p", "rx-empty", about, P2.empty);
  const side = h("div", "rx-side", panel(page, ESC.right, ESC.rightW, P2.run));
  for (const s of runStats(w)) {
    const d = h("div", "rx-st", side);
    h("span", "", d, s.name);
    h("b", "", d).innerHTML = lettersSvg(s.value, 17, "#eceaf2");
  }
  h("hr", "", side);
  const sets = v.groups.filter((g) => g.count > 0).sort((a, b) => b.count - a.count), title = (s, c) => {
    h("h3", "", side).innerHTML = lettersSvg(s, 16, c);
  };
  title(P2.sets, "#eceaf2");
  if (sets.length === 0) h("p", "rx-dim", side, P2.noSets);
  for (const g of sets) {
    const d = h("button", "rx-set", side);
    d.type = "button";
    d.dataset.k = `set:${g.id}`;
    h("i", "", d).innerHTML = signSvg(g.id, 27);
    h("b", "", d, g.name).style.color = GROUP_COLOR[g.id];
    if (g.stage > 0) h("em", "", d, g.form);
    h("span", "", d, countOf(g.count, g.need));
    choose(d, () => aboutGroup(g));
  }
  if (v.curses.length > 0) {
    h("hr", "", side);
    title(P2.curses, "#e58ad0");
    const many = v.curses.length > 2 || sets.length > 4, list = h("div", many ? "rx-curses rx-many" : "rx-curses", side);
    for (const c of v.curses) {
      const d = h("button", "rx-curse", list);
      d.type = "button";
      d.dataset.k = `curse:${c.id}`;
      h("i", "", d).innerHTML = svg(38, 38, bareSign(c), "-13 -14 26 26");
      if (!many) h("b", "", d, c.name);
      choose(d, () => aboutRelic(c));
    }
  }
  settings(setup, host, api, (x, width) => {
    const p = box("rx-panel", x, ESC.top, setup);
    p.style.width = `${width}px`;
    p.style.height = `${ESC.height}px`;
    return h("div", "rx-card", p);
  });
  const button = (bx, width, key, label2, k, fn) => {
    const b = box(`rx-b${key ? " rx-b-main" : ""}`, bx, ESC.buttons, stage$1, "button");
    b.style.width = `${width}px`;
    b.dataset.k = k;
    if (key) h("kbd", "", b, key);
    const name = h("span", "", b), write = (s) => {
      name.innerHTML = lettersSvg(s, 19, "#eceaf2", width - (key ? 116 : 44));
    };
    write(label2);
    b.addEventListener("click", () => {
      if (!host.locked()) {
        host.pick();
        fn(write);
      }
    });
    b.addEventListener("mouseenter", () => host.hover());
    return b;
  };
  const resume = button(478, 330, "Esc", P2.resume, "resume", () => api.resume());
  let open = false, sure = false;
  const flip = button(840, 240, "", P2.settings, "settings", (name) => {
    open = !open;
    page.classList.toggle("rx-off", open);
    setup.classList.toggle("rx-off", !open);
    name(open ? P2.items : P2.settings);
  });
  const leave = button(1112, 330, "", P2.quit, "quit", (name) => {
    if (!sure) {
      sure = true;
      name(P2.sure);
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
    return moveFocus(open ? m : stage$1, e.key);
  });
  first?.focus({ preventScroll: true });
  window.setTimeout(() => (first ?? resume).focus({ preventScroll: true }), 0);
}
function settings(p, host, api, panel) {
  const s = { ...api.settings }, O = UI.options, g = h("div", "rx-keys", panel(ESC.left, 846)), box = panel(978, 846);
  for (const k of RELICS_CONTROLS) {
    h("kbd", "", g, k.key);
    h("span", "", g, k.action);
  }
  const save2 = () => {
    api.onSettings({ ...s });
    api.settings = { ...s };
  };
  const sounds = () => {
    const r2 = h("label", "", box, O.sounds), i2 = h("input", "", r2);
    i2.type = "range";
    i2.min = "0";
    i2.max = "1";
    i2.step = "0.05";
    i2.value = String(api.own.sounds);
    i2.dataset.k = "set:sounds";
    i2.addEventListener("input", () => api.own.setSounds(Number(i2.value), false));
    i2.addEventListener("change", () => api.own.setSounds(Number(i2.value), true));
  };
  for (const [label2, key] of [[O.volume, "volume"], [O.shake, "shake"], [O.particles, "particles"]]) {
    const r2 = h("label", "", box, label2), i2 = h("input", "", r2);
    i2.type = "range";
    i2.min = "0";
    i2.max = "1";
    i2.step = "0.05";
    i2.value = String(s[key]);
    i2.addEventListener("input", () => {
      s[key] = Number(i2.value);
      save2();
    });
    if (key === "volume") sounds();
  }
  const r = h("label", "", box, O.numbers), i = h("input", "", r);
  i.type = "checkbox";
  i.checked = s.numbers;
  i.addEventListener("change", () => {
    s.numbers = i.checked;
    save2();
  });
  const cr = h("label", "", box, O.calm), c = h("input", "", cr);
  c.type = "checkbox";
  c.checked = api.own.calm;
  c.dataset.k = "set:calm";
  c.addEventListener("change", () => api.own.setCalm(c.checked));
  const b = h("button", "rx-full", box, O.fullscreen);
  b.type = "button";
  b.dataset.k = "fullscreen";
  b.addEventListener("click", () => {
    if (!host.locked()) {
      host.pick();
      api.fullscreen();
    }
  });
  b.addEventListener("mouseenter", () => host.hover());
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
    const r = h("div", "s3-row", a);
    h("span", "", r, k);
    h("b", "", r, x);
  }
  const b = h("div", "", cols), all = [...v.artifact ? [v.artifact] : [], ...v.relics];
  h("h2", "s3-h", b, `Вещи: ${all.length}`);
  const tiles = h("div", "rx-tiles", b);
  tiles.style.marginTop = "10px";
  if (all.length === 0) h("span", "s3-dim", tiles, "Ни одной. Вещи лежат в сундуках.");
  for (const r of [...all, ...v.curses]) {
    const d = h("div", "", tiles);
    relicTile(d, r, 0.8);
    h("span", "", d, r.name);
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
const KEY = "descent.relics.v1";
function readSaved() {
  try {
    const s = JSON.parse(window.localStorage?.getItem(KEY) ?? "{}") ?? {}, out = {};
    if (typeof s.hero === "string") out.hero = s.hero;
    if (typeof s.ui === "number" && s.ui >= 0 && s.ui <= 1) out.ui = s.ui;
    if (typeof s.calm === "boolean") out.calm = s.calm;
    return out;
  } catch {
    return {};
  }
}
function save(part2) {
  if (TEST_MODE.on) return;
  try {
    window.localStorage?.setItem(KEY, JSON.stringify({ ...readSaved(), ...part2 }));
  } catch {
  }
}
const START = { card: 308, cardY: 251, step: 352, left: 278, strip: 828, go: 780, goY: 968, goW: 360 };
const PANEL$1 = "#12152a", NIGHT = "#07080f", WHITE = "#ffffff";
const num = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
const heroFace = (d) => ({ name: d.name, color: HERO_COLOR[d.id], file: `start/h-${d.id}`, rank: 0, double: false, stat: false, nameY: 723, sign: "" });
const heroNumbers = (d) => [
  { name: UI.start.hp, value: num(d.hp), unit: "" },
  { name: UI.start.speed, value: num(d.speed), unit: UI.start.perSecond },
  { name: UI.start.damage, value: num(d.weapon.damage), unit: UI.start.rate(num(1 / d.weapon.cooldown)) }
];
const CLOCK = svg(22, 22, '<circle cx="11" cy="11" r="9.5" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M11 6V11L15 13.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>');
function openStart(host, w, api) {
  const m = host.open("start", "rx-start"), st = stage(m), S2 = UI.start;
  const box = (cls, x, y, parent = st) => {
    const e = h("div", cls, parent);
    e.style.left = `${x}px`;
    e.style.top = `${y}px`;
    return e;
  };
  const press = (b, fn) => {
    b.addEventListener("click", () => {
      if (!host.locked()) {
        host.pick();
        fn();
      }
    });
    b.addEventListener("mouseenter", () => host.hover());
    return b;
  };
  const logo = box("rx-logo", 676, 4);
  for (const [file, alt] of [[`title-ribbon-${UI.lang}`, S2.ribbon], ["title", "The Descent"]]) {
    const i = h("img", "", logo);
    i.alt = alt;
    i.src = `start/${file}.webp`;
  }
  const row = box("rx-heroes", START.left, START.cardY);
  let hero = api.hero;
  const cards = RELIC_HEROES.map((d, i) => {
    const b = h("button", "rx-hero", row), c = HERO_COLOR[d.id], ground = cardGround(c), k = drawCard(b, heroFace(d), START.card);
    b.type = "button";
    b.dataset.k = `hero:${d.id}`;
    b.style.left = `${i * START.step}px`;
    b.setAttribute("aria-label", d.name);
    const look = (n2, line2, g) => {
      k.style.setProperty(`--l-${n2}`, line2);
      ground.forEach((x, j) => k.style.setProperty(`--${n2}${j}`, g(x)));
    };
    look("r", mix(c, ground[1], 0.13), (x) => mix(x, NIGHT, 0.18));
    look("o", mix(c, WHITE, 0.12), (x) => mix(x, c, 0.05));
    look("s", mix(c, WHITE, 0.34), (x) => mix(x, c, 0.16));
    look("t", mix(c, WHITE, 0.7), (x) => mix(x, c, 0.24));
    k.style.setProperty("--glow", c);
    return press(b, () => pick(i));
  });
  const info = box("rx-info rx-off", START.left, START.cardY);
  const panel = (title) => {
    const p = h("div", "", info);
    p.style.borderImageSource = frameImage("#c9cde0", PANEL$1, 15);
    h("h3", "", p).innerHTML = lettersSvg(title, 18, "#eceaf2");
    return h("div", "", p);
  };
  const about = panel(""), sets = panel(S2.sets), keys = panel(S2.keys), groups = runContent(w.seed).groups;
  h("p", "rx-dim", sets, S2.setsRule);
  const list = h("div", "rx-run", sets);
  for (const id of groups) {
    const g = RELIC_GROUP_BY_ID[id], c = h("div", "", list), b = h("b", "", c);
    b.style.color = GROUP_COLOR[id];
    h("i", "", b).innerHTML = signSvg(id, 26);
    h("span", "", b, `${g.name}: ${g.form}`);
    h("p", "", c, g.play);
  }
  keys.classList.add("rx-keys2");
  for (const k of RELICS_CONTROLS) {
    h("kbd", "", keys, k.key);
    h("span", "", keys, k.action);
  }
  const strip = box("rx-strip", START.left, START.strip), mark2 = h("i", "rx-strip-mark", strip), body = h("div", "", strip);
  const go = press(h("button", "rx-go", st), () => {
    host.close();
    api.start();
  });
  go.type = "button";
  go.dataset.k = "start";
  go.style.left = `${START.go}px`;
  go.style.top = `${START.goY}px`;
  h("kbd", "", go, "Enter");
  h("span", "", go).innerHTML = lettersSvg(S2.go, 22, WHITE);
  const hint = box("rx-start-l", START.left, START.goY);
  for (const cls of ["rx-back", ""]) h("kbd", cls, hint).innerHTML = ARROW;
  h("span", "", hint, S2.choose);
  h("span", "rx-dim", hint, S2.digits);
  const links = box("rx-start-r", START.go + START.goW, START.goY), more = press(h("button", "", links), () => flip()), full = press(h("button", "", links), () => {
    api.fullscreen();
    go.focus({ preventScroll: true });
  });
  more.type = full.type = "button";
  more.dataset.k = "info";
  full.dataset.k = "fullscreen";
  full.textContent = UI.options.fullscreen;
  const signs = h("i", "", more), moreKey = h("kbd", "", more), moreText = h("span", "", more);
  signs.innerHTML = groups.map((id) => signSvg(id, 24)).join("");
  let open = false;
  function flip() {
    open = !open;
    row.classList.toggle("rx-off", open);
    info.classList.toggle("rx-off", !open);
    moreKey.textContent = open ? "Esc" : S2.moreKey;
    moreText.textContent = open ? S2.back : S2.more;
    go.focus({ preventScroll: true });
  }
  open = true;
  flip();
  function pick(i) {
    const d = RELIC_HEROES[i], c = HERO_COLOR[d.id], line2 = mix(c, WHITE, 0.34), pale = mix(c, WHITE, 0.72), sp = d.weapon.special;
    hero = d.id;
    api.choose(hero);
    cards.forEach((e, k) => {
      e.classList.toggle("rx-sel", k === i);
      e.setAttribute("aria-pressed", String(k === i));
    });
    strip.style.borderImageSource = frameImage(line2, PANEL$1, 13);
    strip.style.color = line2;
    mark2.style.left = `${i * START.step + START.card / 2}px`;
    body.textContent = "";
    h("p", "rx-strip-play", body, d.card.play);
    const pic = h("div", "rx-strip-cell", body);
    h("div", "", pic).innerHTML = svg(74, 94, cell("", KEYS.special, line2, 0, 0), "-8 -8 74 94");
    const sign = h("i", "", pic), u = `url(${ART}${heroSpecial(d.id)}.webp)`;
    sign.style.setProperty("-webkit-mask-image", u);
    sign.style.setProperty("mask-image", u);
    const act = h("div", "rx-strip-act", body), head = h("div", "", act);
    h("i", "", head).innerHTML = lettersSvg(sp.name, 19, pale, 300);
    h("i", "rx-dim", head).innerHTML = CLOCK;
    h("i", "", head).innerHTML = lettersSvg(num(sp.cooldown), 17, "#f1f0f7");
    h("span", "rx-dim", head, S2.seconds);
    h("p", "", act, d.card.special);
    const nums = h("div", "rx-strip-nums", body);
    for (const n2 of heroNumbers(d)) {
      const e = h("div", "", nums), v = h("div", "", e);
      h("i", "", v).innerHTML = lettersSvg(n2.value, 30, pale);
      if (n2.unit) h("span", "rx-dim", v, n2.unit);
      h("span", "rx-dim", e, n2.name);
    }
    about.previousElementSibling.innerHTML = lettersSvg(d.name, 18, pale);
    about.textContent = "";
    h("p", "", about, d.play);
    for (const [name, text] of [[d.weapon.name, d.weapon.description], [d.trait.name, d.trait.text], [`${KEYS.special}: ${sp.name}`, sp.description]]) {
      h("b", "", about, name).style.color = line2;
      h("p", "", about, text);
    }
    go.style.borderImageSource = frameImage(line2, mix(PANEL$1, c, 0.26), 11);
    go.style.setProperty("--hover", frameImage(WHITE, mix(PANEL$1, c, 0.4), 11));
    go.focus({ preventScroll: true });
  }
  host.setKeys((e) => {
    if (host.locked()) return false;
    const n2 = Number(e.key), at2 = RELIC_HEROES.findIndex((d) => d.id === hero), len = RELIC_HEROES.length, k = e.key.toLowerCase();
    if (n2 >= 1 && n2 <= len) {
      host.pick();
      pick(n2 - 1);
      return true;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      host.hover();
      pick((at2 + (e.key === "ArrowRight" ? 1 : -1) + len) % len);
      return true;
    }
    if (e.code === "KeyI" || k === "i" || k === "ш" || open && e.key === "Escape") {
      host.pick();
      flip();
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
const FUSION_CSS = (
  /* css */
  `
.rx-kc-pic { background: center / 100% 100% no-repeat; }
.rx-stage .ds-card:hover > .rx-kc-two, .rx-stage .ds-card:focus-visible > .rx-kc-two { filter: brightness(1.18); }
.ds-overlay.rx-fx { display: block; padding: 0; overflow: hidden; background: none; backdrop-filter: none; animation: none; --rx-font: 'Nunito RX', 'Nunito', 'Segoe UI', system-ui, sans-serif; font-family: var(--rx-font); cursor: pointer; }
.rx-fx .rx-stage { pointer-events: none; }
.rx-fx-veil, .rx-fx-black { position: absolute; inset: 0; background: rgb(12, 15, 27); opacity: 0; } .rx-fx-veil { background: rgba(12, 15, 27, .82); } .rx-fx-black { background: rgb(6, 7, 12); }
.rx-fx-at { position: absolute; left: 0; top: 0; visibility: hidden; will-change: transform, opacity; } .rx-fx-at > .rx-kc { box-shadow: 0 0 0 3px ${INK}, 0 10px 40px rgba(5, 7, 15, .5); }
.rx-fx-lines { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
.rx-fx-part { position: absolute; left: 0; top: 0; background: center / 100% 100% no-repeat; visibility: hidden; }
.rx-fx-flash { background: #fff; opacity: 0; } .rx-fx-tint { background: var(--c); opacity: 0; }
.rx-fx-win > * { position: absolute; inset: 0; } .rx-fx-night { background: rgb(6, 7, 12); opacity: 0; }
.rx-fx-title { position: absolute; left: 0; right: 0; top: 50px; height: 0; display: flex; justify-content: center; align-items: center; } .rx-fx-title > svg { flex: none; }
.rx-fx-text { position: absolute; left: 50%; width: 1080px; margin-left: -540px; text-align: center; color: #eceaf2; font-size: 21px; line-height: 28px; opacity: 0; text-shadow: 0 1px 8px #05070f; }
.rx-fx-text > b { display: flex; align-items: center; justify-content: center; gap: 14px; font-size: 26px; line-height: 36px; font-weight: 700; } .rx-fx-text p { margin: 4px 0 0; color: #c3c8dc; }
.rx-fx-text > b > kbd { height: 32px; min-width: 34px; font-size: 18px; line-height: 27px; border-color: currentColor; }
.rx-fx-made { position: absolute; left: 0; right: 0; height: 74px; margin-top: -37px; display: flex; justify-content: center; opacity: 0; }
.rx-fx-next { position: absolute; left: 0; right: 0; top: 1040px; text-align: center; font-size: 18px; line-height: 24px; color: #9aa2bf; opacity: 0; }
/* the question: two or three cards */
.rx-fuse .rx-hint { top: 1040px; font-size: 21px; } .rx-fuse .ds-cards { gap: 60px; } .rx-fuse .rx-words p { font-size: 21px; } .rx-fuse .rx-kind { font-size: 19px; line-height: 25px; opacity: 1; color: #eceaf2; font-weight: 700; }
`
);
const line = (px) => `box-shadow: 0 0 0 ${px - 2.4}px ${INK}, 0 0 0 ${px}px var(--ch), 0 0 34px 6px color-mix(in srgb, var(--c) 32%, transparent);`;
const FX_CSS = (
  /* css */
  `
/* the ornament hangs over the edges by 60 units of the card on every side */
.rx-kc-rare > svg { position: absolute; left: calc(var(--w) * -60 / 440); top: calc(var(--w) * -60 / 440); width: calc(var(--w) * 560 / 440); height: calc(var(--w) * 900 / 440); overflow: visible; }
.rx-kc-gleam { pointer-events: none; -webkit-mask: center / 100% 100% no-repeat; mask: center / 100% 100% no-repeat; background: linear-gradient(114deg, transparent 43%, #fff 48.5% 51.5%, transparent 57%) 100% 0 / 300% 100% no-repeat; }
.rx-stage .ds-card:hover > .rx-kc.rx-r-rare, .rx-stage .ds-card:focus-visible > .rx-kc.rx-r-rare, .rx-stage .ds-card:hover > .rx-kc.rx-r-cursed, .rx-stage .ds-card:focus-visible > .rx-kc.rx-r-cursed { ${line(11.5)} }
.rx-stage .ds-card:hover > .rx-kc.rx-r-legendary, .rx-stage .ds-card:focus-visible > .rx-kc.rx-r-legendary { ${line(17.2)} }
.rx-mode-block .ds-card:hover > .rx-kc[class], .rx-mode-block .ds-card:focus-visible > .rx-kc[class] { box-shadow: none; }
.rx-rarity { display: flex; justify-content: center; height: 19px; margin-bottom: 9px; line-height: 0; }
.rx-deal .ds-card { animation: none; }
.rx-fx-dark { position: absolute; inset: 0; background: #05060b; opacity: 0; pointer-events: none; } .rx-stage > .rx-fx-dark { inset: -2000px; }
.rx-fx-rays { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }

/* a card on its way to the finds: over the HUD, the game runs below */
.rx-fly { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 5; } .rx-fly > .rx-kc { position: absolute; left: 0; top: 0; } .rx-fly svg { display: block; overflow: visible; }
.rx-item.rx-item-in { animation: rx-item-in .5s cubic-bezier(.2, 1.5, .4, 1); }
@keyframes rx-item-in { from { transform: scale(1.95); } to { transform: none; } }

/* the chest */
.ds-overlay.rx-chest { background: rgba(10, 13, 24, var(--rx-veil, .83)); cursor: pointer; }
.rx-stage > .rx-box { position: absolute; left: -240px; top: -416px; width: 480px; transform-origin: 240px 416px; } .rx-stage > .rx-box ~ .rx-box { top: -196px; transform-origin: 240px 196px; }
.rx-cm-card { position: absolute; left: -180px; top: -319px; width: 360px; height: 638px; z-index: 1; will-change: transform; } .rx-cm-card > .rx-kc { position: absolute; inset: 0; box-shadow: 0 0 0 3px ${INK}; }
.rx-cm-back, .rx-cm-back > div { position: absolute; inset: 0; } .rx-cm-back > div > svg { position: absolute; left: -49.1px; top: -49.1px; width: 458.2px; height: 736.4px; }
.rx-fx-line { z-index: 2; }
.rx-stage > .rx-cm-words { position: absolute; left: 610px; top: 772px; width: 700px; margin: 0; text-align: center; font-size: 21px; line-height: 28px; } .rx-cm-words .rx-rarity { height: 22px; }
.rx-cm-words .rx-group { justify-content: center; margin-top: 4px; font-size: 18px; color: var(--rc); }
.rx-cm-curse { margin-top: 5px; font-weight: 700; color: #ff6476; } .rx-cm-curse > span { margin-left: 12px; font-weight: 600; color: #c3c8dc; }
.rx-cm-take { position: absolute; left: 0; right: 0; top: 1026px; display: flex; align-items: center; justify-content: center; gap: 14px; color: #eceaf2; opacity: 0; } .rx-cm-take > b { font-size: 22px; }
`
);
const LINE = "#c9cde0", PANEL = "#12152a", EDGE = 24;
const frame = (line2, ground, r = 15) => `border: ${EDGE}px solid transparent; border-image: ${frameImage(line2, ground, r)} ${EDGE} fill / ${EDGE}px; box-sizing: border-box;`;
const RELICS_CSS = (
  /* css */
  `
@font-face { font-family: 'Nunito RX'; src: url(hud/nunito-cyrillic.woff2) format('woff2'); font-weight: 200 1000; font-display: swap; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
@font-face { font-family: 'Nunito RX'; src: url(hud/nunito-latin.woff2) format('woff2'); font-weight: 200 1000; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02DA, U+02DC, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2044, U+20AC, U+2122, U+2212, U+2215; }
.rx-hud, .rx-esc, .rx-levelup, .rx-start { --rx-font: 'Nunito RX', 'Nunito', 'Segoe UI', system-ui, sans-serif; font-family: var(--rx-font); }
.rx-off { display: none !important; }

/* everything of the classic HUD that this mode shows in its own way or not at all */
.rx-on .ds-xpbar, .rx-on .ds-tl, .rx-on .ds-tc, .rx-on .ds-bl, .rx-on .ds-abil, .rx-on .ds-madvig, .rx-on .ds-itembar, .rx-on .ds-powers, .rx-on .s3-souls, .rx-on .s3-meter,
.rx-on .ds-pickup, .rx-on .ds-aim { display: none !important; }
.rx-on .ds-tr { left: 32px; right: auto; top: calc(134px * var(--k, 1)); text-align: left; }
.rx-on .ds-toasts { top: calc(274px * var(--k, 1)); right: calc(32px * var(--k, 1)); /* ends above the notes: what does not fit is the oldest line */
  max-height: max(${NOTE.lines}px * var(--k, 1), 100vh - (${NOTE.under + NOTE.low}px + (max(var(--rows, 0), 1) - 1) * ${SIZE.itemY}px + var(--notes, 0) * ${NOTE.pitch}px) * var(--k, 1)); justify-content: flex-end; overflow: hidden; }
.rx-on .ds-toast { flex: none; }
.rx-on .ds-btn.ds-primary kbd { color: inherit; }
/* the line about a refused mouse capture: at the lower edge, never over a menu or the finds */
.rx-page .locknote { bottom: 40px; width: min(460px, 34vw); box-sizing: border-box; }
.rx-page:has(.ds-overlay) .locknote, .rx-page:has(.rx-esc) .rx-hud, .rx-page:has(.rx-esc) .rx-fcs { display: none; }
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
.rx-cell { position: absolute; left: calc(465px + var(--i) * var(--step, 84px)); top: 24px; }
.rx-cell > i { position: absolute; left: 8px; top: 8px; width: 58px; height: 78px; border-radius: 7px; background: #fff; opacity: 0; }
.rx-cell.rx-flash > i { opacity: .95; }
.rx-land { position: absolute; left: -4px; top: -4px; }
.rx-mark { position: absolute; left: -24px; top: -24px; width: 48px; height: 48px; }
.rx-items { position: absolute; right: 25px; bottom: 25px; }
.rx-item { position: absolute; width: 54px; height: 60px; }
.rx-note { position: absolute; right: 32px; bottom: calc(${NOTE.low}px + (max(var(--rows, 0), 1) - 1) * ${SIZE.itemY}px); box-sizing: border-box; min-height: 104px; display: flex; align-items: center; gap: 12px; padding: 0 2px 0 0; white-space: nowrap;
  color: #eceaf2; border: 12px solid transparent; border-right-width: 24px; border-image-slice: 24 fill; border-image-width: 24px; font: 600 20px/1.2 var(--rx-font); transform: translateY(calc(var(--n, 0) * ${-110}px)); transition: transform .18s ease-out, opacity .16s ease-in; animation: rx-note-in .16s ease-out; }
.rx-note.rx-note-out { opacity: 0; } .rx-page:has(.ds-overlay) .rx-note { visibility: hidden; }
@keyframes rx-note-in { from { opacity: 0; } to { opacity: 1; } }
.rx-note-i { width: 76px; display: grid; place-items: center; }
.rx-note b { display: flex; align-items: center; gap: 12px; height: 28px; margin-bottom: 1px; } .rx-note b > i { display: block; }
.rx-note span { display: block; line-height: 26px; } .rx-note em { display: block; font-style: normal; font-weight: 700; line-height: 26px; }
.rx-note kbd { min-width: 26px; box-sizing: border-box; padding: 0 6px; text-align: center; font: 800 15px/20px var(--rx-font) !important; background: none; border: 2px solid currentColor; border-radius: 6px; }

/* ------------------------------------------------------------- the card of a transformation: at the left edge, under the health */
.rx-fcs { position: absolute; left: 0; top: 0; width: 0; height: 0; pointer-events: none; transform: scale(var(--k, 1)); --rx-font: 'Nunito RX', 'Nunito', 'Segoe UI', system-ui, sans-serif; font-family: var(--rx-font); }
.rx-fc { position: absolute; left: 32px; top: 176px; width: 344px; display: flex; flex-direction: column; align-items: center; gap: 9px; animation: rx-fc-in .3s cubic-bezier(.2, .9, .3, 1); }
.rx-fc.rx-fc-out { opacity: 0; transform: translateX(-60px); transition: opacity .2s ease-in, transform .2s ease-in; }
.rx-fc > .rx-kc { box-shadow: 0 0 0 3px ${INK}, 0 8px 26px rgba(5, 7, 15, .55); } .rx-fc svg { display: block; overflow: visible; }
.rx-fc-t { width: 100%; box-sizing: border-box; padding: 8px 14px 10px; color: #eceaf2; background: rgba(10, 12, 22, .86); border-radius: 7px; font: 600 18px/23px var(--rx-font); }
.rx-fc-t p { margin: 0; } .rx-fc-t small { display: flex; align-items: center; justify-content: space-between; font: 700 17px/26px var(--rx-font); }
.rx-fc-t b { display: block; font: 800 20px/25px var(--rx-font); }
.rx-fc-t kbd { min-width: 26px; box-sizing: border-box; padding: 0 6px; text-align: center; font: 800 15px/20px var(--rx-font) !important; background: none; border: 2px solid currentColor; border-radius: 6px; }
@keyframes rx-fc-in { from { opacity: 0; transform: translateX(-120%); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .rx-fc { animation: none; } }

/* ------------------------------------------------------------- a stage of 1920x1080: pause, level-up */
.ds-overlay.rx-esc, .ds-overlay.rx-levelup { display: block; padding: 0; overflow: hidden; background: rgba(9, 11, 22, .78); }
.ds-overlay.rx-levelup { background: rgba(10, 13, 24, .83); }
.rx-stage { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; margin: -540px 0 0 -960px; transform: scale(var(--s, 1)); color: #dfe2ee; font: 600 21px/29px var(--rx-font); }
.rx-stage button { appearance: none; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; outline: none; }
.rx-stage svg { display: block; overflow: visible; }
.rx-stage i { font-style: normal; } .rx-stage b { font-weight: 700; }
.rx-pg, .rx-about { position: absolute; left: 0; top: 0; }
.rx-t { position: absolute; white-space: nowrap; transform: translateY(-50%); line-height: 1.2; }
.rx-t.rx-t-mid { transform: translate(-50%, -50%); }
.rx-t-sub { font-size: 22px; color: #c3c8dc; }
.rx-panel { position: absolute; ${frame(LINE, PANEL)} }
.rx-panel > * { margin: -${EDGE}px 0 0 -${EDGE}px; }
.rx-rule { position: absolute; height: 2px; background: ${LINE}; opacity: .28; }
.rx-rule-hi { height: 2.8px; opacity: 1; }
.rx-cellb { position: absolute; }
.rx-stage .rx-cellb { margin: -${EDGE}px 0 0 -${EDGE}px; transform: translate(-50%, -50%); }
.rx-cellb > i { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }
.rx-cellb > b { position: absolute; left: 50%; transform: translate(-50%, -50%); } .rx-cellb > b.rx-corner { left: calc(50% + 15px); }
.rx-shown { position: absolute; } .rx-shown .rx-kc { box-shadow: 0 0 0 3px ${INK}; } .rx-shown.rx-notyet .rx-kc { opacity: .5; }
.rx-pic { position: absolute; transform: translate(-50%, -50%); }
.rx-head2 { position: absolute; display: flex; align-items: center; gap: 24px; height: 50px; margin-top: -25px; white-space: nowrap; }
.rx-head2 > span { color: #9aa2bf; } .rx-head2 > b { color: #eceaf2; }
.rx-body { position: absolute; width: 694px; font-size: 24px; line-height: 34px; } .rx-body.rx-long { font-size: 20px; line-height: 26px; }
.rx-body p { margin: 0 0 8px; }
.rx-nums2 { display: flex; flex-wrap: wrap; gap: 0 34px; }
.rx-num { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 0 9px; min-height: 36px; font-size: 21px; line-height: 28px; }
.rx-nums2 .rx-num > span { color: #9aa2bf; } .rx-nums2 .rx-num > .rx-n-text { color: #eceaf2; }
.rx-n-tight { margin-left: -7px; } .rx-n-arrow { opacity: .7; }
.rx-two { display: grid; grid-template-columns: 120px minmax(0, 1fr); margin-bottom: 6px; font-size: 22px; line-height: 31px; } .rx-long .rx-two { font-size: 20px; line-height: 26px; } .rx-two > span { color: #9aa2bf; } .rx-two > b { font-weight: 600; }
.rx-two > b.rx-good { color: #a4e8d6; } .rx-two > b.rx-bad { color: #ff9d94; }
.rx-t-set { font-weight: 700; } .rx-t-set2 { color: #dfe2ee; }
.rx-empty { position: absolute; left: 48px; top: 380px; width: 694px; margin: 0; font-size: 24px; line-height: 34px; color: #9aa2bf; }
.rx-side { position: absolute; left: 34px; top: 75px; width: 402px; }
.rx-st { display: flex; justify-content: space-between; align-items: center; height: 35px; }
.rx-side hr { height: 2px; margin: 15px 0 0; border: 0; background: ${LINE}; opacity: .28; }
.rx-side h3 { margin: 16px 0 5px; line-height: 0; } .rx-dim { margin: 0; color: #9aa2bf; }
.rx-stage .rx-set, .rx-stage .rx-curse { display: flex; align-items: center; width: calc(100% + 20px); margin: 0 -10px; padding: 0 10px; border-radius: 7px; }
.rx-stage .rx-set { height: 36px; } .rx-set > i { width: 41px; } .rx-set > em { margin-left: 14px; font-style: normal; } .rx-set > span { margin-left: auto; }
.rx-stage .rx-curse { height: 43px; } .rx-curse > i { width: 49px; } .rx-stage .rx-curse > b { font-weight: 600; }
.rx-stage .rx-curse.rx-sel, .rx-stage .rx-set.rx-sel { background: #262b4c; box-shadow: 0 0 0 1.5px ${LINE}; }
.rx-curses.rx-many { display: flex; flex-wrap: wrap; gap: 4px 6px; margin: 0 -6px; } .rx-stage .rx-many .rx-curse { width: 48px; height: 46px; margin: 0; padding: 0; justify-content: center; } .rx-many .rx-curse > i { width: auto; }
.rx-stage .rx-b { position: absolute; display: flex; align-items: center; justify-content: center; gap: 14px; height: 62px; ${frame(LINE, PANEL, 11)} }
.rx-stage .rx-b-main, .rx-stage .rx-b:hover, .rx-stage .rx-b:focus-visible { border-image-source: ${frameImage(LINE, "#262b4c", 11)}; }
.rx-stage .rx-b:hover, .rx-stage .rx-b:focus-visible { border-image-source: ${frameImage("#ffffff", "#31375f", 11)}; }
.rx-stage kbd { box-sizing: border-box; min-width: 28px; height: 26px; padding: 0 9px; text-align: center; font: 800 15px/22px var(--rx-font); color: #eceaf2; background: none; border: 2px solid ${LINE}; border-radius: 6px; }
.rx-card { position: absolute; left: 0; top: 0; right: -${EDGE}px; padding: 44px 48px; box-sizing: border-box; }
.rx-keys { display: grid; grid-template-columns: auto 1fr; gap: 20px 26px; align-items: center; } .rx-keys > kbd { justify-self: start; }
.rx-card > label { display: flex; align-items: center; justify-content: space-between; height: 60px; } .rx-card input[type=range] { width: 380px; accent-color: #7fdccb; } .rx-card input[type=checkbox] { width: 26px; height: 26px; accent-color: #7fdccb; }
.rx-stage .rx-full { margin-top: 24px; height: 58px; padding: 0 12px; ${frame(LINE, PANEL, 11)} display: flex; align-items: center; } .rx-stage .rx-full:hover, .rx-stage .rx-full:focus-visible { border-image-source: ${frameImage("#ffffff", "#31375f", 11)}; }

/* ------------------------------------------------------------- the big card, 440x780 units; --w = its width */
.rx-kc { position: relative; width: var(--w); height: calc(var(--w) * 780 / 440); color: var(--c); background: linear-gradient(180deg, var(--g0), var(--g1) 50%, var(--g2)); }
.rx-kc > * { position: absolute; inset: 0; }
.rx-kc-art { background-color: currentColor; -webkit-mask: center / 100% 100% no-repeat; mask: center / 100% 100% no-repeat; }
.rx-kc-ink > svg { width: 100%; height: 100%; } .rx-kc-rare { pointer-events: none; }

/* ------------------------------------------------------------- level-up */
.rx-title { position: absolute; left: 0; right: 0; top: 42px; display: flex; justify-content: center; transform: translateY(-50%); }
.rx-levelup .ds-cards { position: absolute; left: 0; right: 0; top: 116px; max-width: none; gap: 30px; flex-wrap: nowrap; }
.rx-stage .ds-card { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 0; width: 456px; min-height: 0; padding: 0; text-align: center; background: none; clip-path: none; filter: none !important; box-shadow: none; overflow: visible; }
.rx-again .ds-card { animation: none; }
.rx-stage .ds-card:hover, .rx-stage .ds-card:focus-visible, .rx-stage .ds-card.ds-sel { transform: none; background: none; }
.rx-stage .ds-card::before, .rx-stage .ds-card::after { display: none; }
.rx-stage .ds-card .ds-key { /* under the corner: the ornament needs the upper edge */ right: auto; left: 52px; top: 658px; width: 26px; font: 800 17px/24px var(--rx-font); color: #9aa2bf; }
.rx-stage .ds-card > .rx-kc { transition: transform .12s ease-out; box-shadow: 0 0 0 3px ${INK}; }
.rx-stage .ds-card:hover > .rx-kc, .rx-stage .ds-card:focus-visible > .rx-kc { transform: translateY(-18px); color: var(--ch); background: linear-gradient(180deg, var(--h0), var(--h1) 50%, var(--h2)); box-shadow: 0 0 0 5.6px ${INK}, 0 0 0 8px var(--ch), 0 0 34px 6px color-mix(in srgb, var(--c) 32%, transparent); }
.rx-stage .ds-card:active > .rx-kc { transform: translateY(-6px); color: var(--cp); background: linear-gradient(180deg, var(--p0), var(--p1) 50%, var(--p2)); }
.rx-words { width: 456px; margin-top: 22px; font-size: 20px; line-height: 27px; }
.rx-words p { margin: 0 0 6px; }
.rx-words .rx-num { font-size: 20px; min-height: 33px; } .rx-kind { margin-bottom: 4px; font-size: 17px; line-height: 22px; opacity: .8; }
.rx-big { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 0 14px; min-height: 66px; font-size: 22px; }
.rx-words .rx-group { justify-content: center; margin-top: 5px; font-size: 18px; color: var(--rc); }
.rx-kc > .rx-star { /* above the strip of the name, 694 of 780 */ inset: auto; left: 50%; bottom: calc(var(--w) * 94 / 440); transform: translateX(-50%); padding: 4px 14px 5px; white-space: nowrap; font: 800 18px/24px var(--rx-font); color: ${INK}; background: #f7c65a; border-radius: 7px; box-shadow: 0 0 0 3px ${INK}; }
.rx-mode-star .ds-card:not(.rx-can) { opacity: .35; }
.rx-mode-star .rx-can > .rx-kc { outline: 3px dashed #f7c65a; outline-offset: 7px; }
.rx-mode-block .ds-card:hover > .rx-kc, .rx-mode-block .ds-card:focus-visible > .rx-kc { transform: translateY(14px); color: #9a9eb0; background: linear-gradient(180deg, #0d0e14, #12141c 50%, #191b26); opacity: .6; box-shadow: none; outline: 3px dashed #9a9eb0; outline-offset: 7px; }
.rx-stage .ds-bar { position: absolute; left: 0; right: 0; top: 994px; gap: 16px; }
.rx-stage .ds-btn { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 4px; font: 700 18px/20px var(--rx-font); color: #dfe2ee; clip-path: none; transform: none; border-style: solid; ${frame(LINE, PANEL, 9)} border-width: 12px 14px; border-image-slice: 24 24 fill; }
.rx-stage .ds-btn > kbd { height: 24px; font-size: 14px; line-height: 20px; margin: 0; }
.rx-stage .ds-btn.rx-risk { color: #dcc2f7; }
.rx-stage .ds-btn:hover, .rx-stage .ds-btn:focus-visible, .rx-stage .ds-btn.rx-on-btn { background: none; transform: none; border-image-source: ${frameImage("#ffffff", "#31375f", 9)}; }
.rx-stage .ds-btn:disabled { opacity: .4; }
.rx-stage .rx-hint { position: absolute; left: 0; right: 0; top: 1047px; display: block; text-align: center; font-size: 20px; line-height: 27px; color: #c3c8dc; }
.rx-pair .rx-hint { top: 1040px; font-size: 21px; } .rx-pair .ds-cards { gap: 90px; }

/* ------------------------------------------------------------- shared by the temporary screens */
.rx-tile { position: relative; flex: none; display: grid; place-items: center; font-style: normal; }
.rx-tile svg { display: block; }
.rx-tile > b { position: absolute; right: -2px; bottom: -3px; min-width: 16px; padding: 0 3px; text-align: center; font: 400 11px/15px var(--ds-display); color: #fff; background: #141a2c; border-radius: 6px; }
.rx-group { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 800; }
.rx-group > i { font-style: normal; line-height: 0; }
.rx-pips { display: flex; gap: 3px; }
.rx-pips > i { width: 11px; height: 9px; background: rgba(255, 255, 255, .16); }
.rx-pips > i.on { background: var(--rc); }
.rx-pips > i:nth-child(3) { margin-right: 6px; }
.rx-group em { font-style: normal; color: var(--rc); }

/* ------------------------------------------------------------- start: the live world above, darker towards the lower edge */
.ds-overlay.rx-start { display: block; padding: 0; overflow: hidden; background: linear-gradient(180deg, rgba(11, 14, 28, 0) 22%, rgba(11, 14, 28, .1) 38%, rgba(11, 14, 28, .33) 60%, rgba(11, 14, 28, .56) 80%, rgba(11, 14, 28, .68)); }
.rx-start .rx-stage > div { position: absolute; } .rx-start .rx-dim { color: #a6adc8; }
.rx-logo { width: 568px; height: 212px; } .rx-logo > img { position: absolute; inset: 0; width: 100%; height: 100%; }
.rx-stage .rx-hero { position: absolute; top: 0; }
.rx-hero > .rx-kc { transition: transform .12s ease-out; color: var(--l-r); background: linear-gradient(180deg, var(--r0), var(--r1) 50%, var(--r2)); box-shadow: 0 0 0 3px ${INK}, 0 8px 30px 6px rgba(5, 7, 15, .5); }
/* the card moves, not the button: under a button that rises the mouse would lose it at the lower edge */
.rx-hero:hover > .rx-kc, .rx-hero:focus-visible > .rx-kc { transform: translateY(-8px); color: var(--l-o); background: linear-gradient(180deg, var(--o0), var(--o1) 50%, var(--o2)); }
.rx-hero.rx-sel { z-index: 1; }
.rx-hero.rx-sel > .rx-kc { transform: translateY(-18px); color: var(--l-s); background: linear-gradient(180deg, var(--s0), var(--s1) 50%, var(--s2)); box-shadow: 0 0 0 6.7px ${INK}, 0 0 0 9.3px var(--l-s), 0 0 0 11px ${INK}, 0 0 36px 9px color-mix(in srgb, var(--glow) 60%, transparent); }
.rx-hero:active > .rx-kc { transform: translateY(-6px); color: var(--l-t); background: linear-gradient(180deg, var(--t0), var(--t1) 50%, var(--t2)); }
.rx-strip, .rx-info > div, .rx-stage .rx-go { ${frame(LINE, PANEL, 13)} }
.rx-strip { width: 1364px; height: 112px; filter: drop-shadow(0 6px 14px rgba(5, 7, 15, .5)); } .rx-strip > div { position: absolute; left: -${EDGE}px; top: -${EDGE}px; width: 1364px; height: 112px; }
.rx-strip-mark { position: absolute; top: -${EDGE - 5}px; width: 18px; height: 18px; margin: -9px 0 0 -${EDGE + 9}px; transform: rotate(45deg) scale(.86); background: currentColor; box-shadow: 0 0 0 5px ${PANEL}; transition: left .16s ease-out; z-index: 1; }
.rx-strip > div > * { position: absolute; top: 0; height: 112px; box-sizing: border-box; margin: 0; }
.rx-strip-play { left: 44px; width: 330px; display: flex; align-items: center; font-size: 24px; line-height: 32px; color: #f1f0f7; }
.rx-strip-cell { left: 390px; width: 116px; } .rx-strip-cell::before, .rx-strip-nums::before { content: ''; position: absolute; left: 0; top: 24px; bottom: 24px; width: 2px; background: currentColor; opacity: .32; }
.rx-strip-cell > div { position: absolute; left: 26px; top: 9px; } .rx-strip-cell > i { position: absolute; left: 37px; top: 19px; width: 52px; height: 52px; background: currentColor; -webkit-mask: center / 100% 100% no-repeat; mask: center / 100% 100% no-repeat; }
.rx-strip-act { left: 506px; width: 440px; padding-top: 22px; font-size: 21px; line-height: 26px; font-weight: 500; color: #e2e4f0; } .rx-strip-act > div { display: flex; align-items: center; gap: 8px; height: 30px; } .rx-strip-act > div > i:nth-child(2) { margin-left: 14px; } .rx-strip-act > div > i > svg { display: block; } .rx-strip-act p { margin: 6px 0 0; }
.rx-strip-nums { left: 960px; width: 384px; display: grid; grid-template-columns: 112px 122px 150px; text-align: center; } .rx-strip-nums > div { padding-top: 25px; font-size: 20px; line-height: 26px; } .rx-strip-nums > div > div { display: flex; align-items: flex-end; justify-content: center; gap: 5px; height: 38px; margin-bottom: 9px; } .rx-strip-nums > div > div > span { font-size: 19px; line-height: 22px; white-space: nowrap; }
.rx-stage .rx-go { position: absolute; display: flex; align-items: center; justify-content: center; gap: 18px; width: 360px; height: 66px; }
.rx-stage .rx-go:hover { border-image-source: var(--hover); } .rx-stage .rx-go kbd { border-color: currentColor; color: #f1f0f7; }
.rx-start-l, .rx-start-r { display: flex; align-items: center; gap: 10px; height: 66px; text-shadow: 0 1px 6px #05070f, 0 0 14px #05070f; }
.rx-start-l > kbd { display: grid; place-items: center; width: 36px; height: 28px; padding: 0; } .rx-start-l > kbd > svg { width: 20px; } .rx-start-l > .rx-back > svg { transform: scaleX(-1); }
.rx-start-r { width: 502px; justify-content: flex-end; gap: 28px; } .rx-stage .rx-start-r > button { display: flex; align-items: center; gap: 10px; height: 40px; white-space: nowrap; color: #e2e4f0; text-shadow: inherit; border-radius: 6px; }
.rx-start-r > button > i { display: flex; gap: 4px; } .rx-stage .rx-start-r > button:hover, .rx-stage .rx-start-r > button:focus-visible { color: #fff; text-decoration: underline; text-underline-offset: 6px; }
.rx-info { width: 1364px; height: 546px; display: grid; grid-template-columns: 428px 440px 460px; gap: 18px; }
.rx-info > div { height: 546px; } .rx-info h3 { margin: 4px 6px 12px; } .rx-info > div > div { padding: 0 6px; font-size: 20px; line-height: 26px; } .rx-info p { margin: 0 0 10px; } .rx-info b { display: flex; align-items: center; gap: 10px; }
.rx-info .rx-run p { font-size: 19px; line-height: 25px; }
.rx-info .rx-keys2 { display: grid; grid-template-columns: auto 1fr; gap: 9px 14px; align-items: center; font-size: 19px; } .rx-keys2 > kbd { justify-self: start; }

/* ------------------------------------------------------------- results */
.rx-results .s3-res { width: min(1180px, 100%); grid-template-columns: 260px minmax(0, 1.5fr) minmax(0, 1fr); }
.rx-results .rx-tiles { display: flex; flex-wrap: wrap; gap: 8px 12px; }
.rx-results .rx-tiles > div { display: flex; align-items: center; gap: 11px; width: calc(50% - 6px); font-weight: 700; font-size: 14px; }
.rx-results .rx-group { padding: 5px 0; font-size: 15px; }
.rx-results .rx-group > .rx-pips { margin-left: auto; }
@media (max-width: 1000px) { .rx-results .s3-res { grid-template-columns: 1fr; } }
`
);
let done = false;
function injectRelicsStyles() {
  if (done) return;
  done = true;
  const s = document.createElement("style");
  s.id = "ds-relics-styles";
  s.textContent = RELICS_CSS + FX_CSS + FUSION_CSS + FREE_CSS;
  document.head.append(s);
}
function lastHero() {
  const id = readSaved().hero;
  return id && id in RELIC_HERO_BY_ID ? id : "wanderer";
}
class RelicsApp {
  constructor(w, ui, root, hooks) {
    __publicField(this, "view", new RelicsView());
    __publicField(this, "hud");
    __publicField(this, "forms");
    __publicField(this, "hero", lastHero());
    /** Same place as MetaApp.session: a tester's key was used (nothing to pay here). */
    __publicField(this, "session", { cheat: () => {
    } });
    /** Moments that stop the world and wait to be shown, in order (chest, fusion, set). */
    __publicField(this, "moments", []);
    /** Sounds of the effects. */
    __publicField(this, "stems", SILENT);
    __publicField(this, "sounds", 1);
    __publicField(this, "inMoment", false);
    __publicField(this, "tapped", null);
    __publicField(this, "gift", false);
    /** The last `event` is shown by a moment: that one sounds. */
    __publicField(this, "owned", false);
    /** The code of the moments (moments.ts), null until it is here: finds and sets are told by the notes then. */
    __publicField(this, "show", null);
    /** Words of the shared modules as this mode says them. */
    __publicField(this, "words", words);
    /** Seconds a line of the game stays (reading.ts). */
    __publicField(this, "readTime", (text) => readTime(text.length));
    __publicField(this, "mapT", 0);
    __publicField(this, "flights");
    /** The find of a cursed chest that still waits for its curse (same tick); null when nothing waits. */
    __publicField(this, "cursed", null);
    __publicField(this, "altarText", { title: "АЛТАРЬ СИЛЫ", sub: "Вы удержали круг. Выберите усиление, оно останется до конца забега.", kind: "Дар алтаря" });
    this.w = w;
    this.ui = ui;
    this.hooks = hooks;
    injectRelicsStyles();
    preloadArt();
    const own = readSaved();
    this.sounds = own.ui ?? 1;
    if (own.calm !== void 0) setCalmFx(own.calm);
    if (hooks.sfx) {
      this.stems = createStems(hooks.sfx);
      this.stems.setVolume(this.sounds);
    }
    root.classList.add("rx-page");
    const lock = root.querySelector(".locknote");
    if (lock?.textContent) lock.textContent = words(lock.textContent);
    root.querySelector(".ds-root")?.classList.add("rx-on");
    const layer = root.querySelector(".ds-hud") ?? root;
    this.hud = new FightHud(layer);
    this.forms = new FormCards(layer);
    this.flights = new CardFlights(root.querySelector(".ds-root") ?? root, w, () => this.stems, (id) => this.hud.accept(id));
  }
  /** Same place as the soul choice of the classic game: a pair of «Двойное дно» or a moment waits for the player. */
  get soulPending() {
    return this.w.relics.choices.length > 0 || this.moments.length > 0 || this.w.relics.st.fusion.waiting.length > 0;
  }
  /** Start screen. `onStart` runs when the world is ready for world.start(). */
  openCamp(onStart) {
    const w = this.w, H = this.hooks;
    this.ui.showDescentHint("");
    this.hud.clear();
    this.forms.clear();
    this.moments.length = 0;
    this.inMoment = false;
    this.gift = false;
    this.cursed = null;
    this.flights.clear();
    this.testHandle();
    openStart(this.ui.host, w, {
      hero: this.hero,
      choose: (id) => {
        this.hero = id;
        if (w.relics.hero.id !== id) selectRelicHero(w, id);
      },
      start: () => {
        save({ hero: this.hero });
        this.stems.load("cards");
        this.stems.load("chest");
        selectRelicHero(w, this.hero);
        w.reset(w.seed);
        H.worldReset();
        void this.loadMoments();
        onStart(w.relics.hero.weapon.id);
      },
      fullscreen: () => H.fullscreen()
    });
  }
  /** The moments are not part of the first load. No code (yet, or the net is gone): the game goes on without them, the next run asks again. */
  async loadMoments() {
    if (!this.show) try {
      this.show = await __vitePreload(() => import("./moments-jWVi9Q1O.js"), true ? __vite__mapDeps([0,1,2]) : void 0, import.meta.url);
    } catch (e) {
      console.warn("[descent] no moments", e);
    }
  }
  runProps() {
    return { test_all: false, camp_levels: 0 };
  }
  frame() {
  }
  showSoulChoice(done2) {
    const w = this.w, pair2 = w.relics.choices.length > 0, m = pair2 ? void 0 : this.moments.shift();
    if (m) {
      this.stand(true);
      openMoment(this.ui.host, this.stems, m, () => {
        this.stand(false);
        shelter(w, FUSION_RULES.shelter);
        done2();
      });
    } else if (pair2) {
      openPair(this.ui.host, w, () => {
        this.took();
        this.gift = true;
        done2();
      }, (e, id, from) => this.flights.start(e, id, from), this.stems);
    } else openFusionAsk(this.ui.host, w, (id, change) => {
      this.took();
      this.fused(id, change);
    }, done2);
  }
  /** Makes the fusion and shows it. */
  fused(id, change) {
    const w = this.w, f2 = FUSIONS.find((d) => d.id === id).fusion, was = w.relics.owned.map((h2) => h2.def.id), part2 = (x) => relicFound(w, x, w.relics.rank(x)).relic, base = part2(f2.base), second = part2(f2.second);
    if (!change()) return;
    if (!this.show) {
      this.hud.found(relicFound(w, id));
      this.stems.play("item-appear", -2);
      return;
    }
    this.moments.push(this.show.fusionMoment({ made: relicFound(w, id).relic, base, second, from: [was.indexOf(f2.base), was.indexOf(f2.second)], at: w.relics.owned.findIndex((h2) => h2.def.id === id), stems: this.stems }));
  }
  /** One relic is missing for a set or a fusion: its sounds and pictures are asked for now. */
  prepare(id, count) {
    if (count === 2 || count === 4) this.stems.load("set");
    const S2 = this.w.relics;
    for (const { id: made2, fusion: f2 } of FUSIONS) {
      if (!f2 || f2.base !== id && f2.second !== id || S2.has(made2)) continue;
      const other = f2.base === id ? f2.second : f2.base;
      if (!S2.has(other) && (S2.dropped.has(other) || !S2.pool.some((d) => d.id === other))) continue;
      this.stems.load("fusion");
      if (typeof Image !== "undefined") for (const x of ["", "-a", "-b", "-i"]) new Image().src = `fusion/${made2}${x}.webp`;
    }
  }
  /** A moment covers the notes: they wait. */
  stand(on) {
    this.inMoment = on;
    this.hud.hold(on);
  }
  // ---------------------------------------------------------------- sounds. A moment owns its own (Moment.cues and its way out),
  // so does the screen of the cards (levelFx.ts): one sound for one thing.
  /** The mouse or an arrow on a card or a button outside of the cards. The card has the focus only after this call. */
  hover() {
    queueMicrotask(() => {
      this.stems.play(document.activeElement?.dataset?.rare === "legendary" ? "hover-legendary" : "hover");
    });
  }
  /** A press on a button. A taken card has its own sound: `took` comes after this call and before the microtask. */
  tap() {
    const q = this.tapped = { inMoment: this.inMoment };
    queueMicrotask(() => {
      if (this.tapped === q) {
        this.tapped = null;
        if (!q.inMoment || calmFx()) this.hooks.sfx?.play("uiPick", { volume: this.sounds });
      }
    });
  }
  /** A card was taken: its sound in the place of the press. */
  took() {
    if (this.tapped) {
      this.tapped = null;
      this.stems.play("take-card");
    }
  }
  /** `event` with its sound: a find, a transformation. When a moment will show it, the moment sounds. */
  told(e) {
    this.owned = false;
    const great = this.event(e), gift = this.gift;
    if (e.kind === "relic") this.gift = false;
    if (this.owned) return;
    if (great) this.stems.play("form-ready", e.kind === "form" && e.rank >= 2 ? 2 : 0);
    else {
      if (!gift) this.stems.play("chest-open", -3);
      this.stems.play("item-appear", -2);
    }
  }
  fillHud(v) {
    v.abilities = [];
    v.items = [];
    v.powers = [];
    v.souls = [];
    v.heroMeter = null;
    const w = this.w;
    this.cursed = null;
    this.hud.update(fightView(w), w.relics.hero.id);
    this.forms.update(w.time, calm(w));
    if (this.mapT-- <= 0) {
      this.mapT = 3;
      this.hud.showMap(mapView(w), () => mapIsland(w), `${w.seed}|${w.floor}|${w.terrain.biome}`, freeChests(w));
    }
  }
  /** Finds and transformations from the simulation. True = something great happened (sound). */
  event(e) {
    const w = this.w, hero = w.relics.hero.id;
    if (e.kind === "relic") {
      const r = relicFound(w, e.id, e.rank);
      if (!r) return false;
      if (this.chest(e, r)) this.owned = true;
      else this.hud.found(r);
      if (r.group) this.forms.expect(r.group, hero);
      this.prepare(e.id, r.group?.count ?? 0);
      return false;
    }
    if (e.kind !== "form") return false;
    const v = relicsHud(w), g = v.groups.find((x) => x.id === e.group), full = e.rank >= 2;
    if (g) {
      const d = formOf(g.id), line2 = full && d.shortFull || d.short, button = v.button.some((b) => b.id === d.id);
      if (this.show && calm(w)) {
        const relics = w.relics.owned.filter((h2) => inGroup(h2.def, g.id) > 0).reverse().map((h2) => relicFound(w, h2.def.id, h2.rank).relic), rest = this.moments.filter((m) => m.set !== g.id);
        this.moments.splice(0, this.moments.length, ...rest);
        this.owned = true;
        this.moments.push(this.show.setMoment({ hero, group: g, full, relics, line: line2, button, drawn: this.forms.drawn(g.id, hero, full), lead: rest.length > 0 ? 150 : 0, stems: this.stems }));
      } else if (!this.forms.add(g, hero, line2, full, button, calm(w))) this.hud.form(g, line2, full, button);
    }
    return true;
  }
  /** A find of a chest is shown by the chest itself, on a stopped world; in the fall and in the fight with a boss or a guard only
   * by the note, and so are finds from elsewhere. True = no note. */
  chest(e, r) {
    const c = e.chest, w = this.w;
    if (r.relic.slot === "curse") {
      const q = this.cursed;
      this.cursed = null;
      if (q) q.curse = r;
      return !!q;
    }
    this.cursed = null;
    if (!c || c.from === "fall" || !calm(w) || !this.show) return false;
    const find = { find: relicFound(w, e.id, c.rank) ?? r, chest: c, curse: null };
    this.moments.push(this.show.chestMoment(w, () => this.stems, find, (id) => this.hud.accept(id)));
    if (c.box === "cursed") this.cursed = find;
    return true;
  }
  showLevelUp(done2) {
    openRelicLevelUp({ ...this.ui.host, hover: () => this.stems.play("hover") }, this.w, {
      shown: (ids) => this.hooks.offered(ids),
      did: (a, id) => {
        if (a === "pick") this.took();
        if (a === "risk") this.gift = true;
        this.hooks.chose(a, id);
      },
      done: done2,
      stems: this.stems,
      fly: (e, id, from) => this.flights.start(e, id, from)
    });
  }
  showPause() {
    const H = this.hooks;
    const own = {
      sounds: this.sounds,
      calm: calmFx(),
      setCalm: (on) => {
        setCalmFx(on);
        save({ calm: on });
      },
      setSounds: (v, released) => {
        this.sounds = v;
        this.stems.setVolume(v);
        if (released) {
          save({ ui: v });
          this.stems.play("card-land");
        }
      }
    };
    openPause(this.ui.host, this.w, { own, settings: { ...H.settings() }, onSettings: (s) => {
      H.applySettings(s);
      this.stems.setVolume(this.sounds);
    }, resume: () => H.resume(), quit: () => H.quitRun(), fullscreen: () => H.fullscreen() });
  }
  showResults(outcome, s, done2) {
    this.stand(false);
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
      level: (n2 = 1) => {
        w.player.level += n2;
        w.levelUp.pending += n2;
      },
      hud: () => relicsHud(w),
      fuse: () => offerFusions(w, true)
    };
  }
}
const app = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RelicsApp
}, Symbol.toStringTag, { value: "Module" }));
export {
  groupLine as A,
  out3 as B,
  back as C,
  clamp as D,
  bump as E,
  uid as F,
  FUSION_COLOR as G,
  lettersSvg as H,
  FUSION_SIGN as I,
  relicSign as J,
  SIZE as K,
  itemPlace as L,
  FX_TEXT as M,
  FORM_COLOR as N,
  FORM_EYES as O,
  formFace as P,
  heroFace as Q,
  RARITY_METAL as R,
  SMALL as S,
  colorOf as T,
  UI as U,
  KEYS as V,
  app as W,
  points as a,
  place as b,
  lookOf as c,
  drawCard as d,
  el as e,
  foil as f,
  relicFace as g,
  svg as h,
  inked as i,
  restRare as j,
  iconOnStage as k,
  lerp as l,
  mix as m,
  io3 as n,
  ornament as o,
  path as p,
  rays as q,
  rhomb as r,
  stage as s,
  part as t,
  out5 as u,
  sparks as v,
  flight as w,
  gleam as x,
  rarityWord as y,
  numberRow as z
};
