const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./moments-B5dNxWFT.js","./index-Dw4iyCX6.js","./calm-Cp1Ibsqv.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { C as Color, B as BufferGeometry, a as BufferAttribute, G as Group, M as MeshBasicMaterial, D as DoubleSide, A as AdditiveBlending, R as RingGeometry, b as AI_SNAIL, S as SNAIL, c as Matrix4, V as Vector3, Q as Quaternion, t as tiltToGround, I as InstancedMesh, d as DynamicDrawUsage, e as InstancedBufferAttribute, f as Shape, g as Vector2, h as ShapeGeometry, F as Float32BufferAttribute, i as MeshLambertMaterial, j as DodecahedronGeometry, k as IcosahedronGeometry, l as BoxGeometry, m as ConeGeometry, O as Object3D, E as Euler, n as Mesh, o as DataTexture, p as SRGBColorSpace, L as LinearFilter, q as Sprite, r as SpriteMaterial, P as PlaneGeometry, s as lightShape, u as LIGHT_STEP, v as LOOKS, w as SIM_DT, x as clearCrescent, y as CircleGeometry, z as SphereGeometry, H as CylinderGeometry, T as TorusGeometry, J as drops, K as CanvasTexture, N as CapsuleGeometry, U as EXTRA_WEAPONS, W as blood$1, X as FILL, Y as CLEAR, Z as ENEMY_TINT, _ as ExtrudeGeometry, $ as TetrahedronGeometry, a0 as OctahedronGeometry, a1 as BackSide, a2 as spaced, a3 as h, a4 as roman, a5 as countOf, a6 as relicOffers, a7 as cardId, a8 as hudCard, a9 as canRisk, aa as rankRows, ab as relicRisk, ac as relicReroll, ad as relicPick, ae as toggleStar, af as relicBlock, ag as fusionAsk, ah as relicFound, ai as fuse, aj as leaveFusions, ak as chooseRelic, al as sets, am as items, an as moveFocus, ao as runStats, ap as arms, aq as statKey, ar as relicsHud, as as clock, at as big$1, au as hudStatCards, av as TEST_MODE, aw as RELIC_HEROES, ax as runContent, ay as RELIC_GROUP_BY_ID, az as ARSENAL_HEROES, aA as GROWTH, aB as __vitePreload, aC as FUSIONS, aD as fightView, aE as dropTypes, aF as calm, aG as mapView, aH as mapIsland, aI as formOf, aJ as inGroup, aK as offerFusions, aL as rankUp, aM as gainCurse, aN as gainRelic, aO as RELIC_HERO_BY_ID, aP as selectRelicHero, aQ as shelter, aR as FUSION_RULES } from "./index-Dw4iyCX6.js";
import { c as calmFx, s as setCalmFx } from "./calm-Cp1Ibsqv.js";
const RAW = {
  arrow: {
    v: [
      35,
      0,
      -650,
      11,
      33,
      -650,
      11,
      33,
      550,
      35,
      0,
      550,
      -28,
      21,
      -650,
      -28,
      21,
      550,
      -28,
      -21,
      -650,
      -28,
      -21,
      550,
      11,
      -33,
      -650,
      11,
      -33,
      550,
      0,
      0,
      850,
      0,
      50,
      550,
      -90,
      0,
      550,
      0,
      -50,
      550,
      90,
      0,
      550,
      0,
      160,
      -500,
      12,
      80,
      -550,
      0,
      160,
      -750,
      0,
      0,
      -700,
      0,
      0,
      -400,
      139,
      -80,
      -500,
      63,
      -50,
      -550,
      139,
      -80,
      -750,
      -139,
      -80,
      -500,
      -75,
      -30,
      -550,
      -139,
      -80,
      -750
    ],
    i: [
      0,
      1,
      2,
      0,
      2,
      3,
      1,
      4,
      5,
      1,
      5,
      2,
      4,
      6,
      7,
      4,
      7,
      5,
      6,
      8,
      9,
      6,
      9,
      7,
      8,
      0,
      3,
      8,
      3,
      9,
      8,
      6,
      4,
      8,
      4,
      1,
      8,
      1,
      0,
      3,
      2,
      5,
      3,
      5,
      7,
      3,
      7,
      9,
      10,
      11,
      12,
      13,
      10,
      12,
      13,
      14,
      10,
      14,
      11,
      10,
      13,
      12,
      11,
      13,
      11,
      14,
      15,
      16,
      17,
      16,
      18,
      17,
      16,
      19,
      18,
      19,
      16,
      15,
      15,
      17,
      18,
      15,
      18,
      19,
      20,
      21,
      22,
      21,
      18,
      22,
      21,
      19,
      18,
      19,
      21,
      20,
      20,
      22,
      18,
      20,
      18,
      19,
      23,
      24,
      25,
      24,
      18,
      25,
      24,
      19,
      18,
      19,
      24,
      23,
      23,
      25,
      18,
      23,
      18,
      19
    ],
    pal: [
      8409917,
      8344380,
      8672831,
      8475709,
      8541502,
      8607038,
      7358517,
      7226932,
      7490102,
      7818552,
      7949881,
      7752760,
      10924484,
      10200503,
      10134711,
      11056071,
      9608111,
      9147561,
      16442036,
      14309946,
      11421231,
      16311735,
      13850168,
      13587767,
      14441275,
      12824465,
      15588014,
      15389608,
      15521194,
      15457969,
      14572604,
      12799795,
      15192230,
      15522735,
      15588528
    ],
    c: [0, 1, 2, 2, 0, 3, 4, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 19, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34]
  },
  kunai: {
    v: [
      0,
      -40,
      50,
      0,
      0,
      420,
      -100,
      0,
      50,
      0,
      40,
      50,
      0,
      0,
      -60,
      100,
      0,
      50,
      -30,
      0,
      -50,
      -9,
      29,
      -50,
      -9,
      29,
      -300,
      -30,
      0,
      -300,
      24,
      18,
      -50,
      24,
      18,
      -300,
      24,
      -18,
      -50,
      24,
      -18,
      -300,
      -9,
      -29,
      -50,
      -9,
      -29,
      -300
    ],
    i: [
      0,
      1,
      2,
      1,
      3,
      2,
      3,
      4,
      2,
      4,
      0,
      2,
      4,
      5,
      0,
      5,
      1,
      0,
      5,
      3,
      1,
      5,
      4,
      3,
      6,
      7,
      8,
      6,
      8,
      9,
      7,
      10,
      11,
      7,
      11,
      8,
      10,
      12,
      13,
      10,
      13,
      11,
      12,
      14,
      15,
      12,
      15,
      13,
      14,
      6,
      9,
      14,
      9,
      15,
      14,
      12,
      10,
      14,
      10,
      7,
      14,
      7,
      6,
      9,
      8,
      11,
      9,
      11,
      13,
      9,
      13,
      15
    ],
    pal: [
      10200504,
      10858691,
      10661312,
      10595519,
      10661055,
      10003124,
      10266297,
      11187657,
      14441019,
      14244154,
      14441275,
      15097662,
      15294527,
      14047289,
      14112825,
      14769469,
      14638140,
      13653304,
      13193782,
      12406067,
      14900797,
      14703676
    ],
    c: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 8]
  }
};
const SIZE$1 = { arrow: 0.64, kunai: 0.71 };
function shotMesh(kind, scale = 1) {
  const R = RAW[kind], k = SIZE$1[kind] * scale / 1e3, P2 = new Float32Array(R.i.length * 3), C2 = new Float32Array(R.i.length * 3), col = new Color();
  R.i.forEach((q2, n2) => {
    P2[n2 * 3] = -R.v[q2 * 3] * k;
    P2[n2 * 3 + 1] = R.v[q2 * 3 + 1] * k;
    P2[n2 * 3 + 2] = -R.v[q2 * 3 + 2] * k;
    col.setHex(R.pal[R.c[n2 / 3 | 0]]).toArray(C2, n2 * 3);
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(P2, 3));
  g.setAttribute("color", new BufferAttribute(C2, 3));
  g.computeVertexNormals();
  return g;
}
const TRACKS = 6, WAVES = 3, NOTES = 96, FADE = 2.2, LIFT = 0.14;
const COLOR = new Color(14262527);
const M$1 = new Matrix4(), P$2 = new Vector3(), Q$1 = new Quaternion(), S$1 = new Vector3(), C$1 = new Color(), UP$1 = new Vector3(0, 1, 0);
function noteShape() {
  const s2 = new Shape();
  s2.absellipse(-0.1, 0, 0.13, 0.1, 0, Math.PI * 2, false, 0.4);
  const stem = new Shape([[0, 0.02], [0.05, 0.02], [0.05, 0.36], [0.2, 0.24], [0.2, 0.34], [0.05, 0.48], [0, 0.48]].map(([x, y]) => new Vector2(x, y)));
  return new ShapeGeometry([s2, stem], 8);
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
    for (const e2 of F2.snails) {
      if (!E.isAlive(e2) || E.ai[e2] !== AI_SNAIL || E.st[e2] !== 1) continue;
      let t = this.tracks.find((q2) => q2.uid === E.uid[e2]);
      if (!t) {
        t = this.tracks.reduce((a2, b2) => b2.level < a2.level ? b2 : a2);
        t.uid = E.uid[e2];
        t.level = 0;
      }
      t.seen = true;
      t.x = E.x[e2];
      t.y = E.y[e2];
      t.z = E.z[e2];
    }
    let n2 = 0;
    for (const t of this.tracks) {
      t.level = Math.max(0, Math.min(1, t.level + (t.seen ? dt : -dt) * FADE));
      if (t.level <= 0) continue;
      const g = w.terrain.rawHeight(t.x, t.z), k = t.level * t.level * (3 - 2 * t.level);
      n2 = this.ring(w, n2, t, g, SNAIL.radius, 0.55 * k);
      for (let q2 = 0; q2 < WAVES; q2++) {
        const u = (this.time * 0.45 + q2 / WAVES) % 1;
        n2 = this.ring(w, n2, t, g, 1 + (SNAIL.radius - 1) * u, 0.75 * k * Math.sin(Math.PI * Math.min(1, u * 1.15)));
      }
    }
    this.show(this.rings, n2);
    n2 = 0;
    if (F2.snails.length) for (let k = 0; k < E.count && n2 < NOTES; k++) {
      const i = E.active[k];
      if (F2.pace(w, i) <= 1) continue;
      const a2 = this.time * 3 + i * 1.7, h2 = (E.types[E.type[i]]?.height ?? 1) * (E.scale[i] || 1);
      M$1.compose(P$2.set(E.x[i], E.y[i] + E.alt[i] + h2 + 0.45 + 0.12 * Math.sin(a2 * 2), E.z[i]), Q$1.setFromAxisAngle(UP$1, Math.sin(a2) * 0.5 + w.input.yaw), S$1.setScalar(0.9));
      M$1.toArray(this.notes.instanceMatrix.array, n2 * 16);
      COLOR.toArray(this.notes.instanceColor.array, n2 * 3);
      n2++;
    }
    this.show(this.notes, n2);
  }
  ring(w, n2, t, g, r, light) {
    if (light <= 0.01) return n2;
    const up = tiltToGround(w, t.x, t.z, g, r, Q$1);
    M$1.compose(P$2.set(t.x, g + LIFT + up, t.z), Q$1, S$1.set(r, 1, r)).toArray(this.rings.instanceMatrix.array, n2 * 16);
    C$1.copy(COLOR).multiplyScalar(light).toArray(this.rings.instanceColor.array, n2 * 3);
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
const OWN_EDGE = 12124144;
const M = new Matrix4(), P$1 = new Vector3(), S = new Vector3(), COL = new Color();
const basic = (o2 = {}) => new MeshBasicMaterial({ color: 16777215, ...o2 });
const glass = (opacity) => basic({ transparent: true, opacity, depthWrite: false, side: DoubleSide });
const solid = (o2 = {}) => new MeshLambertMaterial({ flatShading: true, ...o2 });
function dashRing(n2, inner, share) {
  const pos = [], idx = [], S2 = 5;
  for (let i = 0; i < n2; i++) for (let k = 0; k <= S2; k++) {
    const a2 = (i + k / S2 * share) / n2 * Math.PI * 2, c2 = Math.cos(a2), q2 = Math.sin(a2), at2 = pos.length / 3;
    pos.push(c2 * inner, 0, q2 * inner, c2, 0, q2);
    if (k < S2) idx.push(at2, at2 + 1, at2 + 2, at2 + 1, at2 + 3, at2 + 2);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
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
  add(x, y, z, q2, sx, sy, sz, color, light = 1) {
    if (this.n >= this.cap) return;
    M.compose(P$1.set(x, y, z), q2, S.set(sx, sy, sz)).toArray(this.mesh.instanceMatrix.array, this.n * 16);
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
const age01 = (f2, b2) => Math.max(0, Math.min(1, (f2.t - b2.t0) / Math.max(1e-3, b2.life)));
const ink = 2236726, steel = 12244967, mint = 10026984, gold = 16761163;
const q = new Quaternion(), axis = new Vector3(1, 0, 0), dir = new Vector3(), euler = new Euler();
const flat = new Quaternion(), tau$2 = Math.PI * 2;
class Pieces {
  constructor(capacity = 1) {
    __publicField(this, "group", new Group());
    __publicField(this, "stone");
    __publicField(this, "light");
    __publicField(this, "block");
    __publicField(this, "line");
    __publicField(this, "point");
    __publicField(this, "circle");
    __publicField(this, "haze");
    __publicField(this, "pools");
    this.stone = new Pool(new DodecahedronGeometry(1), solid(), 160 * capacity);
    this.light = new Pool(new IcosahedronGeometry(1, 1), basic(), 192 * capacity);
    this.block = new Pool(new BoxGeometry(), solid(), 128 * capacity);
    this.line = new Pool(new BoxGeometry(), basic(), 192 * capacity);
    this.point = new Pool(new ConeGeometry(1, 1, 6).rotateZ(-Math.PI / 2), solid(), 128 * capacity);
    this.circle = new Pool(dashRing(24, 0.93, 0.8), glass(0.78), 48 * capacity);
    this.haze = new Pool(new IcosahedronGeometry(1), glass(0.24), 96 * capacity);
    this.pools = [this.stone, this.light, this.block, this.line, this.point, this.circle, this.haze];
    for (const p2 of this.pools) this.group.add(p2.mesh);
  }
  clear() {
    for (const p2 of this.pools) p2.flush();
  }
  ball(x, y, z, r, c2, sy = r, sz = r, a2 = 0, glow2 = false) {
    (glow2 ? this.light : this.stone).add(x, y, z, q.setFromAxisAngle(Object3D.DEFAULT_UP, -a2), r, sy, sz, c2);
  }
  fog(x, y, z, r, c2, sy = r) {
    this.haze.add(x, y, z, flat, r, sy, r, c2);
  }
  box(x, y, z, l, h2, w, c2, a2 = 0, tilt = 0, roll = 0) {
    this.block.add(x, y, z, q.setFromEuler(euler.set(roll, -a2, tilt, "YZX")), l, h2, w, c2);
  }
  bar(x, y, z, tx, ty, tz, r, c2, tip = false) {
    dir.set(tx - x, ty - y, tz - z);
    const l = dir.length();
    if (l < 1e-3) return;
    (tip ? this.point : this.line).add(
      (x + tx) / 2,
      (y + ty) / 2,
      (z + tz) / 2,
      q.setFromUnitVectors(axis, dir.normalize()),
      l,
      r,
      r,
      c2
    );
  }
  ring(x, y, z, r, c2) {
    this.circle.add(x, y, z, flat, r, 1, r, c2);
  }
  sparks(x, y, z, u, c2, r = 1) {
    for (let i = 0; i < 7; i++) {
      const a2 = i * tau$2 / 7, d2 = r * (0.2 + 0.8 * u);
      this.ball(
        x + Math.cos(a2) * d2,
        y + Math.sin(Math.PI * u) * (0.4 + i % 3 * 0.25),
        z + Math.sin(a2) * d2,
        0.11 * (1 - u),
        c2,
        void 0,
        void 0,
        0,
        true
      );
    }
  }
  shot(s2, id, f2) {
    const x = s2.x, y = s2.y, z = s2.z, dx = s2.dx, dz = s2.dz, a2 = Math.atan2(dz, dx), r = s2.radius;
    const c2 = s2.returning ? 16749785 : mint;
    const trail = (l, w, color) => this.bar(x, y, z, x - dx * l, y, z - dz * l, w, color);
    if (id === "shadow") {
      this.bar(x - dx, y, z - dz, x, y, z, 0.078, 12883443);
      this.bar(x, y, z, x + dx * 0.46, y, z + dz * 0.46, 0.21, 15320575, true);
    } else if (id === "axe") {
      this.box(x, y, z, 1.82, 0.14, 0.15, 8999729, f2.t * 15);
      this.box(x + 0.68 * Math.cos(f2.t * 15), y, z + 0.68 * Math.sin(f2.t * 15), 0.62, 0.49, 1.24, steel, f2.t * 15);
      trail(1, 0.125, mint);
    } else if (id === "mirrorShield") {
      this.ball(x, y, z, 0.62, steel, 0.17, 0.62, a2);
      this.ring(x, y + 0.14, z, 0.59, c2);
    } else if (id === "golem" && s2.blast) {
      this.ball(x, y + Math.sin(Math.PI * Math.min(1, s2.flown / 16)), z, 0.78, 7761031, 0.72, 0.69, f2.t * 10);
      this.fog(x - dx * 0.7, y, z - dz * 0.7, 0.32, steel);
    } else if (id === "rockets" && s2.blast) {
      this.box(x, y, z, 0.82, 0.34, 0.34, steel, a2);
      this.bar(x + dx * 0.33, y, z + dz * 0.33, x + dx * 0.83, y, z + dz * 0.83, 0.24, 12665163, true);
      this.box(x - dx * 0.34, y, z - dz * 0.34, 0.24, 0.13, 0.8, 12403030, a2);
      this.bar(
        x - dx * 0.4,
        y,
        z - dz * 0.4,
        x - dx * (1 + 0.19 * Math.sin(f2.t * 43)),
        y,
        z - dz * (1 + 0.19 * Math.sin(f2.t * 43)),
        0.18,
        16763731,
        true
      );
      this.fog(x - dx * 0.84, y, z - dz * 0.84, 0.32, 16741937);
    } else if (id === "knives") {
      this.bar(x - dx * 0.3, y, z - dz * 0.3, x + dx * 0.65, y, z + dz * 0.65, r * 0.67, 13957887, true);
      this.box(x - dx * 0.31, y, z - dz * 0.31, 0.11, 0.14, 0.56, gold, a2);
      trail(0.67, 0.105, 7753801);
    } else if (id === "billiard") {
      this.ball(x, y, z, r * 1.35, ink);
      this.ball(x, y + r * 1.08, z, r * 0.65, 16121855, 0.095, void 0, 0, true);
      this.ring(x, y + r * 0.25, z, r * 1.44, 7012301);
      trail(1, 0.08, 7012301);
    } else if (s2.blast) {
      this.ball(x, y, z, r * 1.32, id === "flamethrower" ? 16750658 : 3557225);
      this.ring(x, y, z, r * 1.43, mint);
      trail(0.9, 0.13, 16759910);
    } else {
      const rifle = id === "rifle", pellet = id === "blunderbuss";
      const tint = rifle ? 11140351 : pellet ? 16759929 : id === "turret" ? 8060847 : c2;
      this.ball(x, y, z, r * 0.67, tint, r * 0.38, r * 0.38, a2, true);
      trail(rifle ? 1.38 : pellet ? 0.52 : 0.83, r * 0.24, tint);
    }
  }
}
function model(id, draw2) {
  return () => {
    const p2 = new Pieces();
    p2.group.name = id;
    return {
      group: p2.group,
      clear() {
        p2.clear();
      },
      update(f2, g, blows, marks, shots) {
        for (const s2 of shots) p2.shot(s2, id, f2);
        for (const b2 of blows)
          if (b2.kind === "burst") {
            const u = Math.max(0, (f2.t - b2.t0) / b2.life), y = f2.ground(b2.x, b2.z) + 0.4;
            p2.ring(b2.x, y, b2.z, b2.r * Math.sqrt(u), mint);
            p2.sparks(b2.x, y, b2.z, u, gold, b2.r);
          }
        draw2(p2, f2, g, blows, marks, shots);
        p2.clear();
      }
    };
  };
}
const STEEL = {
  knives: model("knives", () => {
  }),
  billiard: model("billiard", () => {
  }),
  millstones: model("millstones", (p2, f2, g, blows, marks) => {
    for (const b2 of blows)
      if (b2.kind === "meteor") {
        const u = age01(f2, b2), y = f2.ground(b2.tx, b2.tz);
        p2.ball(b2.tx, y + 0.56, b2.tz, 1.14 * (1 - u), 7096407);
        p2.sparks(b2.tx, y + 0.36, b2.tz, u, 16750138, b2.r);
        p2.ring(b2.tx, y + 0.23, b2.tz, b2.r * Math.sqrt(u), mint);
      }
    for (const m of marks) {
      if (m.kind !== "stone" || m.t0 !== marks[marks.length - 1].t0) continue;
      const y = f2.ground(m.x, m.z) + 0.95, r = m.r;
      p2.ball(m.x, y, m.z, r, 9208726, r * 0.54, r, f2.t * 6);
      p2.ring(m.x, y + 0.13, m.z, r * 1.1, mint);
      p2.box(m.x, y + 0.35, m.z, 1.66 * r, 0.09, 0.19, ink, f2.t * 6);
      p2.ball(m.x, y + 0.38, m.z, 0.16, gold);
    }
  }),
  gong: model("gong", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), y = f2.ground(b2.x, b2.z) + 1.85 + Math.sin(u * 3.14) * 0.45;
      p2.ball(b2.x, y, b2.z, 1.03, gold, 1.03, 0.18, f2.yaw);
      p2.ball(b2.x, y, b2.z, 0.65, 8798506, 0.65, 0.25, f2.yaw);
      p2.ball(b2.x, y, b2.z, 0.32, 16768640);
      p2.ring(b2.x, y - 1.42, b2.z, b2.r * Math.min(1, u * 2), mint);
    }
  }),
  axe: model("axe", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), a2 = Math.atan2(b2.tz - b2.z, b2.tx - b2.x) + (u - 0.5) * b2.a;
      const x = b2.x + Math.cos(a2) * b2.r * 0.84, z = b2.z + Math.sin(a2) * b2.r * 0.84, y = f2.ground(x, z) + 1;
      p2.bar(b2.x, f2.ground(b2.x, b2.z) + 1, b2.z, x, y, z, 0.15, 9197364);
      p2.box(x, y, z, 0.61, 0.38, 1.8, steel, a2);
      p2.box(x, y + 0.05, z, 0.88, 0.48, 0.62, ink, a2);
      for (const sign2 of [-1, 1])
        p2.box(x - Math.sin(a2) * sign2 * 0.92, y, z + Math.cos(a2) * sign2 * 0.92, 0.93, 0.28, 0.49, mint, a2 + sign2 * 0.2);
    }
  }),
  mirrorShield: model("mirrorShield", (p2, f2, g, blows) => {
    if (!g) return;
    const b2 = blows[blows.length - 1], a2 = b2 ? Math.atan2(b2.tz - b2.z, b2.tx - b2.x) : f2.t * 2;
    const r = b2 ? 1.4 + Math.sin(age01(f2, b2) * Math.PI) : 1.4, x = f2.hero.x + Math.cos(a2) * r, z = f2.hero.z + Math.sin(a2) * r, y = f2.hero.y + 1.25;
    p2.ball(x, y, z, 0.16, 4346742, 0.87, 0.7, a2);
    p2.ball(x, y, z, 0.21, 8187647, 0.72, 0.56, a2);
    p2.box(x, y, z, 0.48, 0.47, 0.47, 15990783, a2, 0, 0.785);
  }),
  boots: model("boots", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), y = f2.ground(b2.x, b2.z) + 0.23 + 2 * Math.max(0, 0.35 - u), a2 = b2.a;
      p2.box(b2.x, y, b2.z, 2, 0.41, 1.16, ink, a2);
      p2.box(b2.x, y + 0.31, b2.z, 1.85, 0.49, 1.05, 10508600, a2);
      p2.box(b2.x - 0.5 * Math.cos(a2), y + 0.76, b2.z - 0.5 * Math.sin(a2), 0.97, 0.91, 1.05, 7617584, a2);
      p2.ring(b2.x, y, b2.z, b2.r * Math.sqrt(u), mint);
    }
  }),
  roller: model("roller", (p2, f2, g, blows) => {
    const b2 = blows[blows.length - 1];
    if (!b2) return;
    const u = age01(f2, b2), x = b2.x + (b2.tx - b2.x) * u, z = b2.z + (b2.tz - b2.z) * u, y = f2.ground(x, z) + 0.94;
    for (let i = -1; i <= 1; i++) p2.box(x, y, z, 1.9, 1.9, 2 * b2.r, i ? 7632019 : 9343147, b2.a, i * 1.047 - f2.t * 12);
    for (const k of [-0.72, 0.72])
      p2.box(x - Math.sin(b2.a) * b2.r * k, y, z + Math.cos(b2.a) * b2.r * k, 2.38, 2.38, 0.22, ink, b2.a, -f2.t * 12);
  }),
  golem: model("golem", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      if (b2.kind !== "slam") continue;
      const u = age01(f2, b2), x = b2.tx, z = b2.tz, y = f2.ground(x, z) + Math.max(0, 2 - 3 * u);
      const a2 = b2.a + Math.PI, dx = Math.cos(a2), dz = Math.sin(a2);
      const rock = (d2, s2, h2, r, c2, ry = r, rz = r) => p2.ball(x + d2 * dx - s2 * dz, y + h2, z + d2 * dz + s2 * dx, r, c2, ry, rz, a2);
      const stone = 6446708, lit = 10064804, dark = 3421256;
      rock(0, 0, 1.42, 0.84, dark, 0.99, 1.17);
      rock(0, 0, 1.87, 0.88, stone, 0.68, 1.32);
      rock(0.16, 0, 2.77, 0.67, lit, 0.68, 0.78);
      rock(0.74, 0, 2.69, 0.2, dark, 0.31, 0.66);
      rock(0.8, 0, 1.76, 0.18, mint, 0.34, 0.29);
      rock(0.38, 0, 3.21, 0.48, stone, 0.2, 0.61);
      for (const s2 of [-1, 1]) {
        rock(0.92, s2 * 0.27, 2.73, 0.09, mint, 0.09, 0.16);
        rock(0.76, s2 * 0.31, 2.96, 0.28, stone, 0.13, 0.43);
        rock(0, s2 * 0.77, 0.5, 0.61, stone, 0.52, 0.53);
        rock(0.32, s2 * 0.77, 0.19, 0.59, dark, 0.23, 0.55);
        rock(0.12, s2 * 1.35, 2.04, 0.76, lit, 0.74, 0.72);
        rock(0.11, s2 * 1.55, 2.41, 0.4, stone, 0.59, 0.41);
        const lift = Math.max(0, 1.92 - 3 * u);
        rock(0.52, s2 * 1.66, 1.28 + lift * 0.51, 0.51, dark, 0.58, 0.52);
        rock(0.83, s2 * 1.68, 1.12 + lift, 0.6, mint, 0.12, 0.58);
        rock(0.93, s2 * 1.68, 0.64 + lift, 0.73, stone, 0.65, 0.71);
        for (let j = -1; j <= 1; j++) rock(1.46, s2 * 1.67 + j * 0.35, 0.49 + lift, 0.25, lit, 0.38, 0.2);
      }
      if (u > 0.63) p2.ring(x, y + 0.23, z, b2.r * (u - 0.63) * 2.7, mint);
    }
  }),
  shadow: model("shadow", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), y = f2.ground(b2.x, b2.z);
      const angle = b2.a, dx = Math.cos(angle), dz = Math.sin(angle), c2 = 13735935;
      const travel = b2.kind === "katana" ? b2.r * u : 0;
      const x = b2.x + dx * travel, z = b2.z + dz * travel;
      p2.ball(x, y + 1, z, 0.46, 3679837, 0.78, 0.49, angle);
      p2.ball(x, y + 1.79, z, 0.59, 2431552, 0.62, 0.56, angle);
      for (const side of [-1, 1]) {
        p2.ball(
          x + dx * 0.49 - dz * 0.19 * side,
          y + 1.83,
          z + dz * 0.49 + dx * 0.19 * side,
          0.093,
          c2,
          0.057,
          0.12,
          angle,
          true
        );
        p2.bar(
          x - dx * 0.29,
          y + 1.5,
          z - dz * 0.29,
          x - dx * 1.24 - dz * side * 0.57,
          y + 0.27 + u,
          z - dz * 1.24 + dx * side * 0.57,
          0.45,
          7293076,
          true
        );
      }
      if (b2.kind === "staff") {
        const v = Math.min(1, u / 0.61);
        p2.bar(x - dz * 0.43, y + 0.22, z + dx * 0.43, x - dz * 0.43, y + 2.42, z + dx * 0.43, 0.13, steel);
        p2.ball(x + (b2.tx - x) * v, y + 2.4 - 1.6 * v + Math.sin(v * Math.PI), z + (b2.tz - z) * v, 0.46, c2);
      } else if (b2.kind === "bow") {
        for (const s2 of [-1, 1])
          p2.bar(x + dx * 0.83, y + 1.3, z + dz * 0.83, x + dx * 0.44, y + 1.3 + s2 * 0.94, z + dz * 0.44, 0.14, c2);
      } else {
        const swing = angle + (b2.kind === "blade" ? b2.tx : 1.55) * (u * 2 - 1), vx = Math.cos(swing), vz = Math.sin(swing);
        p2.bar(x, y + 1.12, z, x + vx * 2.7, y + 1.4, z + vz * 2.7, 0.26, c2, true);
        p2.bar(
          x + vx * 0.69 - vz * 0.32,
          y + 1.18,
          z + vz * 0.69 + vx * 0.32,
          x + vx * 0.69 + vz * 0.32,
          y + 1.18,
          z + vz * 0.69 - vx * 0.32,
          0.12,
          gold
        );
        if (b2.kind === "katana")
          for (const s2 of [-1, 1])
            p2.bar(
              x - dx * 0.92 - dz * s2 * 0.72,
              y + 0.75,
              z - dz * 0.92 + dx * s2 * 0.72,
              x + dx * 0.6 + dz * s2 * 0.3,
              y + 1.66,
              z + dz * 0.6 - dx * s2 * 0.3,
              0.14,
              c2,
              true
            );
      }
    }
  })
};
const gun = (id) => model(id, (p2, f2, g, blows) => {
  if (!g) return;
  for (const b2 of blows) {
    if (b2.kind !== "muzzle") continue;
    const u = age01(f2, b2), a2 = b2.a, dx = Math.cos(a2), dz = Math.sin(a2);
    const x = f2.hero.x - dz * 0.75, y = f2.hero.y + 1.5, z = f2.hero.z + dx * 0.75, l = id === "rifle" ? 1.42 : 0.91, r = id === "shoulderGun" ? 0.44 : 0.21;
    if (id === "rifle") {
      const part2 = (d2, h2, len, high, wide, color, tilt = 0) => p2.box(x + dx * d2, y + h2, z + dz * d2, len, high, wide, color, a2, tilt);
      part2(-0.77, -0.06, 0.73, 0.32, 0.28, 9786674, 0.18);
      part2(-1.11, -0.13, 0.09, 0.42, 0.33, ink);
      part2(0, 0, 1, 0.34, 0.33, 5067367);
      part2(0.21, -0.31, 0.27, 0.54, 0.24, ink, -0.22);
      part2(-0.32, -0.23, 0.16, 0.38, 0.24, 7289125, 0.32);
      part2(0.57, 0.02, 0.66, 0.24, 0.31, 11892033);
      part2(1.08, 0.06, 0.65, 0.12, 0.12, steel);
      part2(1.4, 0.06, 0.18, 0.2, 0.2, ink);
      part2(-0.09, 0.29, 0.69, 0.15, 0.18, ink);
      for (const s2 of [-1, 1]) part2(-0.09 + s2 * 0.3, 0.29, 0.12, 0.23, 0.25, steel);
      part2(0.26, 0.29, 0.036, 0.16, 0.19, 5636062);
      for (let j = 0; j < 3; j++) part2(0.48 + j * 0.12, 0.02, 0.044, 0.27, 0.33, gold);
    } else {
      p2.box(x, y, z, l, r * 1.6, r * 1.4, ink, a2);
      p2.box(x + dx * l * 0.52, y, z + dz * l * 0.52, l * 0.62, r, r, steel, a2);
      if (id === "blunderbuss") p2.bar(x + dx * l, y, z + dz * l, x + dx * 0.44, y, z + dz * 0.44, 0.4, 11102002, true);
    }
    p2.ball(x + dx * l, y, z + dz * l, 0.46 * (1 - u), 16772502, 0.19, 0.19, a2, true);
  }
});
const POWDER = {
  rifle: gun("rifle"),
  blunderbuss: gun("blunderbuss"),
  shoulderGun: gun("shoulderGun"),
  rockets: model("rockets", () => {
  }),
  gasGrenade: model("gasGrenade", (p2, f2, g, blows, marks) => {
    for (const b2 of blows)
      if (b2.kind === "gas") {
        const u = age01(f2, b2), y = f2.ground(b2.tx, b2.tz);
        for (const side of [-1, 1])
          p2.box(
            b2.tx + side * u,
            y + 0.54 + Math.sin(u * Math.PI),
            b2.tz,
            0.39 * (1 - u),
            0.76 * (1 - u),
            0.54 * (1 - u),
            7059259,
            b2.a,
            side * 6 * u
          );
        p2.sparks(b2.tx, y + 0.4, b2.tz, u, 11206472, 1.8);
      }
    for (const m of marks) {
      const y = f2.ground(m.x, m.z);
      p2.ring(m.x, y + 0.15, m.z, m.r, 9825654);
      for (let j = 0; j < 7; j++) {
        const a2 = j * 2.4 + f2.t * 0.55, d2 = j % 3 * 0.31 * m.r;
        p2.fog(
          m.x + Math.cos(a2) * d2,
          y + 0.55 + 0.27 * Math.sin(a2 + f2.t * 2),
          m.z + Math.sin(a2) * d2,
          m.r * 0.45,
          8642371,
          0.72
        );
      }
    }
  }),
  catapult: model("catapult", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), x = b2.x + (b2.tx - b2.x) * u, z = b2.z + (b2.tz - b2.z) * u;
      p2.ball(x, f2.ground(x, z) + 0.7 + Math.sin(Math.PI * u) * 2.46, z, 0.86, 6708598, 0.92, 0.79, 7 * u);
      p2.ring(b2.tx, f2.ground(b2.tx, b2.tz) + 0.18, b2.tz, b2.r, mint);
    }
  }),
  mines: model("mines", (p2, f2, g, _, marks) => {
    for (const m of marks) {
      const y = f2.ground(m.x, m.z) + 0.18;
      p2.ball(m.x, y, m.z, 0.68, ink, 0.23);
      p2.ball(m.x, y + 0.23, m.z, 0.25, mint, 0.12, void 0, 0, true);
      p2.ring(m.x, y, m.z, 0.8 + 0.08 * Math.sin(f2.t * 9), mint);
    }
  }),
  turret: model("turret", (p2, f2, g, _, marks, shots) => {
    for (const m of marks) {
      if (m.kind !== "turret") continue;
      const y = f2.ground(m.x, m.z), s2 = shots[shots.length - 1], a2 = m.angle ?? (s2 ? Math.atan2(s2.dz, s2.dx) : f2.t);
      p2.ball(m.x, y + 0.3, m.z, 0.83, ink, 0.32);
      p2.box(m.x, y + 0.79, m.z, 0.73, 1.1, 0.73, 4354421, a2);
      p2.box(m.x, y + 1.41, m.z, 1.12, 0.64, 0.92, steel, a2);
      p2.box(m.x + Math.cos(a2) * 0.78, y + 1.39, m.z + Math.sin(a2) * 0.78, 1.35, 0.26, 0.26, ink, a2);
      p2.ring(m.x, y + 0.36, m.z, 0.84, mint);
    }
  }),
  flamethrower: model("flamethrower", (p2, f2, g, blows) => {
    for (const b2 of blows)
      if (b2.kind === "jet") {
        const u = age01(f2, b2), a2 = Math.atan2(b2.tz - b2.z, b2.tx - b2.x), l = Math.hypot(b2.tx - b2.x, b2.tz - b2.z);
        for (let k = 0; k < 23; k++) {
          const v = (u + k * 0.618) % 1, theta = a2 + b2.a * Math.sin(k * 17 + u * 2) * v;
          const x = b2.x + Math.cos(theta) * l * v, z = b2.z + Math.sin(theta) * l * v, y = f2.ground(x, z) + 0.93 + v * 0.45;
          p2.fog(x, y, z, 0.42 + 0.45 * v, 16736542);
          p2.ball(x, y, z, 0.2 + 0.24 * v, v < 0.35 ? 16773017 : 16746043, 0.28 + 0.54 * v, 0.23, theta, true);
        }
      }
  }),
  airship: model("airship", (p2, f2, g, blows, marks) => {
    for (const b2 of blows)
      if (b2.kind === "raid") {
        const u = age01(f2, b2), x = b2.x + (b2.tx - b2.x) * u, z = b2.z + (b2.tz - b2.z) * u, y = f2.ground(x, z) + 3.05;
        p2.ball(x, y, z, 2.4, 13732946, 1, 1, b2.a);
        p2.box(x, y - 1.11, z, 1.64, 0.58, 0.77, 6109241, b2.a);
        p2.box(x - 1.9 * Math.cos(b2.a), y, z - 1.9 * Math.sin(b2.a), 0.85, 1.7, 0.19, 9845833, b2.a);
        for (const d2 of [-0.85, 0.85])
          p2.ball(x + d2 * Math.cos(b2.a), y, z + d2 * Math.sin(b2.a), 0.13, 6372412, 1.03, 1.03, b2.a);
      }
    for (const m of marks)
      if (m.kind === "bomb") {
        const left = Math.max(0, (m.until - f2.t) * 4 * (g?.factor("speed") ?? 1));
        if (left <= 1) {
          const y = f2.ground(m.x, m.z) + 0.25 + 1.65 * left;
          p2.ball(m.x, y, m.z, 0.33, ink, 0.48);
          p2.ball(m.x, y + 0.53, m.z, 0.12, gold);
        }
      }
  })
};
const tau$1 = Math.PI * 2, ice$1 = 7397119, violet = 12944639, blood = 16730995;
function cloud(p2, x, y, z, t) {
  for (let k = -1; k <= 1; k++)
    p2.ball(x + k * 0.94, y + 0.12 * Math.sin(t * 4 + k), z, 1.05, 5591923, k ? 0.56 : 0.78, 0.83);
  p2.bar(x - 0.26, y - 0.46, z, x + 0.27, y - 0.86, z, 0.095, ice$1);
  p2.bar(x + 0.27, y - 0.86, z, x - 0.35, y - 1.42, z, 0.1, ice$1);
}
function drawCue(p2, f2, b2) {
  const { x, z, tx, tz, r, kind: k, id } = b2, u = age01(f2, b2), v = 1 - u, d2 = Math.sin(u * Math.PI), a2 = Math.atan2(tz - z, tx - x);
  const y = f2.ground(x, z), ty = f2.ground(tx, tz), xx = x * v + tx * u, zz = z * v + tz * u, h2 = f2.ground(xx, zz) + 1;
  const c2 = id === "item:hive" || k === "spores" ? 11337575 : id === "item:bell" || k === "drain" || k === "leech" ? blood : mint;
  if (k === "area") {
    if (id === "item:cloud") {
      p2.bar(x, y, z, x + 0.37, y + 3.1, z, 0.17 * v, ice$1);
      p2.sparks(x, y + 0.3, z, u, ice$1, r);
      return;
    }
    if (id === "item:flare") {
      p2.bar(x, y + 0.3, z, x, y + 0.8 + 4 * u, z, 0.28, gold, true);
      p2.sparks(x, y + 3 * u, z, u, gold, 2);
      return;
    }
    const radius = r * Math.sqrt(u);
    p2.ring(x, y + 0.26, z, radius, id === "item:ebb" ? ice$1 : mint);
    if (id === "item:thornVest" || id === "item:ebb")
      for (let j = 0; j < 14; j++) {
        const angle = tau$1 * j / 14, dx = Math.cos(angle), dz = Math.sin(angle);
        p2.bar(
          x + dx * radius * 0.75,
          y + 0.48,
          z + dz * radius * 0.75,
          x + dx * radius,
          y + 0.53 + d2,
          z + dz * radius,
          0.29,
          id === "item:ebb" ? ice$1 : steel,
          true
        );
      }
    if (id === "item:pulseLife" || id === "set:21") {
      p2.bar(x - 0.55, y + 1 + u, z, x + 0.55, y + 1 + u, z, 0.25, mint);
      p2.bar(x, y + 0.45 + u, z, x, y + 1.55 + u, z, 0.25, mint);
    }
  } else if (k === "guard" || k === "save") {
    p2.fog(x, y + 1, z, 1.53, ice$1, 1.75);
    p2.ring(x, y + u * 2, z, 1.4, mint);
    p2.sparks(x, y + 1, z, u, mint, 1.73);
  } else if (k === "cloud") cloud(p2, x, y + 3.3, z, f2.t);
  else if (k === "bite" || k === "shatter" || k === "spores")
    p2.sparks(x, y + 1, z, u, k === "shatter" ? ice$1 : c2, k === "bite" ? 0.8 : 1.75);
  else if (k === "mist") {
    for (let j = 0; j < 12; j++) {
      const a22 = j * tau$1 / 12;
      p2.fog(x + Math.cos(a22) * u * r, y + 0.27 + d2 * 0.6, z + Math.sin(a22) * u * r, 0.32 + 0.61 * d2, 11001143);
    }
  } else if (k === "pull") p2.ring(x, y + 0.25, z, r * v, violet);
  else if (k === "magnet") {
    for (const side of [-1, 1]) p2.ring(x, y + 0.4, z, (4 + side * 0.4) * v, side > 0 ? mint : ice$1);
  } else if (k === "cuts") {
    for (let j = -1; j <= 1; j++)
      for (let i = 0; i < 7; i++) {
        const slash = (q2) => x - 1.27 + q2 * 0.36 + j * 0.22;
        const lift = (q2) => y + 0.43 + Math.sin(q2 * 0.31) * 1.3 + j * 0.26;
        p2.bar(
          slash(i),
          lift(i),
          z + j * 0.23,
          slash(i + 1),
          lift(i + 1),
          z + j * 0.23,
          0.13 * v,
          i % 2 ? 16767938 : 16773598
        );
      }
  } else if (k === "rocks" || k === "arrows" || k === "cluster") {
    for (let i = 0; i < 5; i++) {
      const dx = Math.cos(i * tau$1 / 5), dz = Math.sin(i * tau$1 / 5), ox = tx + dx * 1.65, oz = tz + dz * 1.65;
      if (k === "arrows") {
        const bottom = ty + 0.15 + 3 * (1 - (u * 3 + i * 0.06) % 1);
        p2.bar(ox, bottom + 1.15, oz, ox, bottom, oz, 0.055, mint);
        p2.bar(ox, bottom + 0.4, oz, ox, bottom, oz, 0.17, steel, true);
      } else if (k === "rocks") p2.ball(ox, ty + 0.42 + 4 * (1 - u * u), oz, 0.49, 6972021, 0.59, 0.56, u * 5);
      else
        p2.bar(
          xx + dx * u * 1.9,
          h2 + d2,
          zz + dz * u * 1.9,
          xx + dx * u * 2.35,
          h2 + d2 - 0.5,
          zz + dz * u * 2.35,
          0.17,
          gold,
          true
        );
    }
  } else if (k === "leech" || k === "drain") {
    if (k === "drain") drain(p2, x, y + 1, z, tx, ty + 1, tz, u);
    else drain(p2, tx, ty + 1, tz, f2.hero.x, f2.hero.y + 1.22, f2.hero.z, u);
  } else if (k === "snow") {
    p2.sparks(tx, ty + 1, tz, u, ice$1, 1.65);
    p2.ball(tx, ty + 1, tz, 0.59 * v, 14680063);
    p2.bar(x, y + 1, z, tx, ty + 1, tz, 0.07 * v, ice$1);
  } else if (k === "fist") {
    p2.box(xx, h2, zz, 0.92, 0.72, 0.69, 12148290, a2);
    for (let j = -1; j <= 1; j++)
      p2.box(
        xx + 0.37 * Math.cos(a2) - j * 0.25 * Math.sin(a2),
        h2 + 0.12,
        zz + 0.37 * Math.sin(a2) + j * 0.25 * Math.cos(a2),
        0.33,
        0.53,
        0.23,
        steel,
        a2
      );
  } else if (k === "fissure" || id === "weapon:fissure" || id === "weapon:roller") {
    const slabs = id === "weapon:roller" && k !== "fissure";
    for (let j = 0; j < 9; j++) {
      const q2 = (j + 0.5) / 9, sx = x + (tx - x) * q2, sz = z + (tz - z) * q2, sy = f2.ground(sx, sz);
      if (slabs) p2.box(sx, sy + 0.14 + 2 * v * v, sz, 1.51, 0.39, r, 7631243, a2);
      else p2.bar(sx, sy, sz, sx + 0.12, sy + 1.5 * d2, sz, 0.34, violet, true);
    }
  } else if (id === "set:6") {
    p2.fog(xx, h2, zz, 1.25, 16738348);
    p2.ball(xx, h2, zz, 0.96, 14502696, 0.76, 0.81, a2);
    for (const s2 of [-1, 1])
      p2.bar(xx, h2, zz, xx + Math.cos(a2) - s2 * Math.sin(a2), h2 + 0.72, zz + Math.sin(a2) + s2 * Math.cos(a2), 0.34, gold, true);
    p2.bar(x, y + 0.48, z, xx, h2, zz, 0.36, 16748341);
  } else if (id === "item:hook") {
    p2.bar(x, y + 1, z, tx, ty + 1, tz, 0.08, steel);
    p2.bar(tx, ty + 1, tz, tx + 0.45, ty + 1.52, tz, 0.19, mint, true);
  } else if (id === "weapon:shadow" && b2.a === 1) {
    for (let j = 0; j < 12; j++) {
      const q2 = j / 12, xx2 = x + (tx - x) * q2, zz2 = z + (tz - z) * q2, yy = f2.ground(xx2, zz2);
      p2.bar(xx2, yy + 0.1, zz2, xx2 + 0.25, yy + 0.7 + d2, zz2, 0.52, 16745517, true);
    }
  } else {
    const color = id === "weapon:shadow" ? violet : id === "item:fangs" ? blood : k === "split" ? 15704063 : ice$1;
    p2.bar(x, y + 1.24, z, tx, ty + 1, tz, (k === "split" ? 0.26 : 0.14) * v, color);
    p2.ball(xx, h2, zz, 0.21, color, void 0, void 0, 0, true);
  }
}
function drain(p2, x, y, z, tx, ty, tz, u) {
  const a2 = Math.atan2(tz - z, tx - x);
  for (let j = 0; j < 3; j++) {
    const k = Math.min(1, Math.max(0, (u - j * 0.1) * 1.25)), arc = Math.sin(Math.PI * k);
    if (!arc || k === 1) continue;
    const side = (j - 1) * arc * 0.66, xx = x + (tx - x) * k - Math.sin(a2) * side, zz = z + (tz - z) * k + Math.cos(a2) * side, yy = y + (ty - y) * k + arc * (0.65 + j * 0.25);
    const r = (0.18 - j * 0.032) * Math.sqrt(arc);
    p2.ball(xx, yy, zz, r, 12919884, r * 1.18, r, a2);
    p2.ball(xx, yy + r * 0.62, zz, r * 0.49, 16756671, void 0, void 0, 0, true);
    p2.bar(xx, yy, zz, xx - Math.cos(a2) * 0.5 * arc, yy + 0.16, zz - Math.sin(a2) * 0.5 * arc, r * 0.94, blood, true);
  }
}
const MAGIC = {
  beehive: model("beehive", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), E = f2.w.enemies, i = b2.target;
      if (b2.kind === "sting") {
        p2.sparks(b2.x, f2.ground(b2.x, b2.z) + 1, b2.z, u, gold, 0.78);
        continue;
      }
      const alive = i !== void 0 && E.isAlive(i) && E.uid[i] === b2.uid;
      const tx = alive ? E.x[i] : b2.tx, tz = alive ? E.z[i] : b2.tz, ty = alive ? E.y[i] + E.alt[i] + 1 : f2.ground(tx, tz) + 1;
      const travel = Math.atan2(tz - b2.z, tx - b2.x), a2 = travel + 0.52 * Math.sin(Math.PI * u) * (b2.a % 2 ? 1 : -1), dx = Math.cos(a2), dz = Math.sin(a2);
      const arc = Math.sin(Math.PI * u), side = arc * (0.72 + b2.a % 3 * 0.39) * (b2.a % 2 ? 1 : -1);
      const x = b2.x + (tx - b2.x) * u - Math.sin(travel) * side, z = b2.z + (tz - b2.z) * u + Math.cos(travel) * side;
      const y = (1 - u) * (f2.ground(b2.x, b2.z) + 1.55) + u * ty + arc * (1 + 0.25 * (b2.a % 3));
      const size = b2.evolved ? 1.13 : 1;
      if (b2.evolved && alive) {
        p2.ring(tx, ty + 0.75, tz, 0.68 + 0.13 * Math.sin(f2.t * 9), mint);
        p2.bar(x - dx * 0.47, y, z - dz * 0.47, x - dx * 0.97, y - 0.11, z - dz * 0.97, 0.16, ink, true);
      }
      p2.bar(x - dx * 0.29, y, z - dz * 0.29, x - dx * 1.05, y + 0.14, z - dz * 1.05, 0.057, 16768887);
      p2.ball(x, y, z, 0.49 * size, b2.evolved ? 16751397 : 16763689, 0.32, 0.32, a2, true);
      for (const d2 of [-0.2, 0.09]) p2.ball(x + d2 * dx, y, z + d2 * dz, 0.125, ink, 0.36, 0.36, a2);
      p2.bar(x - dx * 0.39, y, z - dz * 0.39, x - dx * 0.73, y - 0.06, z - dz * 0.73, 0.14, ink, true);
      p2.ball(x + 0.4 * dx, y, z + 0.4 * dz, 0.235, ink);
      for (const k of [-1, 1]) {
        const flap = 0.16 * Math.sin(f2.t * 77 + b2.a);
        p2.ball(x - dz * 0.3 * k, y + 0.32 + flap, z + dx * 0.3 * k, 0.24, 15400959, 0.105, 0.36, a2 + 0.48 * k, true);
        p2.ball(
          x + dx * 0.55 - dz * 0.12 * k,
          y + 0.08,
          z + dz * 0.55 + dx * 0.12 * k,
          0.062,
          mint,
          void 0,
          void 0,
          0,
          true
        );
      }
    }
  }),
  siphon: model("siphon", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), y = f2.ground(b2.tx, b2.tz) + 1;
      drain(p2, b2.tx, y, b2.tz, f2.hero.x, f2.hero.y + 1.24, f2.hero.z, u);
    }
  }),
  prism: model("prism", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const y = f2.ground(b2.x, b2.z) + 1.5, d2 = f2.t - b2.t0;
      p2.bar(b2.x, y - 0.61, b2.z, b2.x, y + 0.78, b2.z, 0.55, 5897471, true);
      for (const k of [-1, 0, 1]) {
        const off = k * 0.15;
        p2.bar(
          b2.x,
          y + off,
          b2.z,
          b2.tx,
          f2.ground(b2.tx, b2.tz) + 1 + off,
          b2.tz,
          (d2 < 0.7 ? 0.025 : 0.135) * b2.r,
          [16025599, 13762559, 5811199][k + 1]
        );
      }
    }
  }),
  iceAura: model("iceAura", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), r = b2.r * Math.min(1, 2 * u);
      p2.ring(b2.x, f2.ground(b2.x, b2.z) + 0.21, b2.z, r, 8776447);
      for (let j = 0; j < 18; j++) {
        const a2 = j * Math.PI / 9, x = b2.x + r * Math.cos(a2), z = b2.z + r * Math.sin(a2), y = f2.ground(x, z);
        p2.bar(
          x,
          y,
          z,
          x + 0.35 * Math.cos(a2),
          y + (0.9 + j % 3 * 0.36) * Math.sin(Math.PI * u),
          z + 0.35 * Math.sin(a2),
          0.31,
          9759487,
          true
        );
      }
    }
  }),
  lightning: model("lightning", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), y = f2.ground(b2.tx, b2.tz);
      let x = b2.tx, z = b2.tz;
      for (let k = 1; k <= 7; k++) {
        const xx = b2.tx + 0.62 * Math.sin(14 * k + Math.floor(u * 3)), zz = b2.tz + 0.27 * Math.cos(k * 11);
        p2.bar(x, y + 1.1 * (k - 1), z, xx, y + 1.1 * k, zz, 0.165 * (1 - u), 13105919);
        x = xx;
        z = zz;
      }
      p2.sparks(b2.tx, y + 0.4, b2.tz, u, 5431295, b2.r * 1.6);
    }
  }),
  fireTrail: model("fireTrail", (p2, f2, g, _, marks) => {
    for (const m of marks)
      if (m.kind === "fire") {
        const y = f2.ground(m.x, m.z) + 0.1;
        p2.fog(m.x, y, m.z, m.r, 15749666, 0.2);
        for (let k = -1; k <= 1; k++) {
          const a2 = m.t0 * 13 + k * 2, x = m.x + Math.cos(a2) * m.r * 0.52, z = m.z + Math.sin(a2) * m.r * 0.52;
          p2.bar(x, y, z, x + 0.16, y + 0.85 + 0.37 * Math.sin(f2.t * 14 + a2), z, 0.3, k ? 16741172 : gold, true);
        }
      }
  }),
  whirlwind: model("whirlwind", (p2, f2, g, blows) => {
    const b2 = blows[blows.length - 1];
    if (!b2) return;
    const u = age01(f2, b2), x = b2.x + (b2.tx - b2.x) * u, z = b2.z + (b2.tz - b2.z) * u, y = f2.ground(x, z);
    if (b2.second) {
      const a2 = f2.t * 8, dx = Math.cos(a2), dz = Math.sin(a2);
      p2.bar(x, y + 1.65, z, x + dx * b2.r, y + 1.9, z + dz * b2.r, 0.14, gold);
      p2.box(x + dx * b2.r, y + 1.9, z + dz * b2.r, 0.68, 0.55, 1.68, mint, a2);
    }
    for (let k = 0; k < 24; k++) {
      const a2 = k * 0.67 + f2.t * 12, r = b2.r * (0.1 + 0.029 * k);
      p2.ball(x + r * Math.cos(a2), y + k * 0.15, z + r * Math.sin(a2), 0.32 + k * 0.016, 12053751, 0.088, 0.1, a2 + 1.57, true);
      if (k % 5 === 0) p2.ring(x, y + k * 0.15, z, r, 7910871);
    }
  }),
  fissure: model("fissure", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2);
      for (let k = 0; k < 3; k++) {
        const x = b2.x + (b2.tx - b2.x) * k / 3, z = b2.z + (b2.tz - b2.z) * k / 3, y = f2.ground(x, z);
        p2.bar(x, y, z, x + 0.18, y + 2.25 * Math.sin(u * Math.PI), z, 0.51 * b2.r, 11965695, true);
        p2.ring(x, y + 0.13, z, 0.59, 15521023);
      }
    }
  }),
  charm: model("charm", (p2, f2, g, blows) => {
    for (const b2 of blows) {
      const u = age01(f2, b2), y = f2.ground(b2.tx, b2.tz) + 0.35 + u * 2;
      for (let k = 0; k < 5; k++) {
        const a2 = k * 1.257 + u * 3, r = (1 - u) * 1.24;
        p2.ball(b2.tx + r * Math.cos(a2), y, b2.tz + r * Math.sin(a2), 0.14, 16748234, void 0, void 0, 0, true);
      }
    }
  })
};
const front = [-1.42, -0.57, -0.14, 0.2, 0.29], crest = [0, 0.36, 1.08, 1.22, 0.96], sea = [1993899, 2140369, 6088943];
class Surfaces {
  constructor() {
    __publicField(this, "positions", new BufferAttribute(new Float32Array(36e3), 3).setUsage(DynamicDrawUsage));
    __publicField(this, "colors", new BufferAttribute(new Float32Array(36e3), 3).setUsage(DynamicDrawUsage));
    __publicField(this, "color", new Color());
    __publicField(this, "geo", new BufferGeometry().setAttribute("position", this.positions).setAttribute("color", this.colors));
    __publicField(this, "mesh", new Mesh(
      this.geo,
      basic({ vertexColors: true, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })
    ));
    __publicField(this, "n", 0);
    this.mesh.frustumCulled = false;
    this.mesh.name = "terrain-traces";
    this.clear();
  }
  clear() {
    this.n = 0;
    this.mesh.visible = false;
    this.geo.setDrawRange(0, 0);
  }
  point(x, y, z, c2) {
    if (this.n >= this.positions.count) return;
    this.positions.setXYZ(this.n, x, y, z);
    this.color.setHex(c2);
    this.colors.setXYZ(this.n++, this.color.r, this.color.g, this.color.b);
  }
  slick(f2, p2, m) {
    const { x, z, r } = m, burn = (m.burningUntil ?? 0) > f2.t, seed = m.t0 * 13;
    let ox = x, oz = z, oy = 0;
    for (let j = 0; j <= 16; j++) {
      const a2 = j * Math.PI / 8, h2 = r * (1 + 0.095 * Math.sin(3 * a2 + seed) + 0.064 * Math.cos(a2 * 7 - seed)), xx = x + h2 * Math.cos(a2), zz = z + h2 * Math.sin(a2), yy = f2.ground(xx, zz) + 0.063;
      if (j) {
        this.point(x, f2.ground(x, z) + 0.081, z, 3487289);
        this.point(ox, oy, oz, 5461081);
        this.point(xx, yy, zz, 4803152);
      }
      ox = xx;
      oz = zz;
      oy = yy;
    }
    for (let k = 0; k < 6; k++) {
      const a2 = k * 2.39 + seed, xx = x + Math.sin(a2) * r * 0.63, zz = z + Math.cos(a2) * r * 0.63, y = f2.ground(xx, zz) + 0.11;
      if (burn) {
        const wave = (f2.t * 2.1 + k * 0.33 + seed) % 1;
        p2.bar(
          xx,
          y,
          zz,
          xx + 0.21 * Math.sin(a2 + f2.t * 6),
          y + 0.69 + 0.55 * Math.sin(wave * Math.PI),
          zz + 0.14,
          0.37,
          16734229,
          true
        );
        p2.bar(xx, y + 0.04, zz + 0.12, xx + 0.06, y + 0.73 - wave * 0.42, zz + 0.1, 0.21, 16763701, true);
        p2.ball(xx, y + 1 + wave, zz, 0.07 * (1 - wave), 16759078, void 0, void 0, 0, true);
      } else if (k < 2) p2.bar(xx, y, zz, xx + 0.27, y + 0.012, zz - 0.06, 0.032, 9934748);
    }
  }
  wave(f2, p2, b2) {
    const u = age01(f2, b2), dx = b2.tx - b2.x, dz = b2.tz - b2.z, l = Math.hypot(dx, dz) || 1, fx = dx / l, fz = dz / l;
    const amp2 = Math.sqrt(Math.sin(Math.PI * u)), t = f2.t, rock = b2.id === "set:18";
    const vertex = (i, j) => {
      const q2 = i / 20 - 0.5, offset = b2.r * q2, h2 = (1 - 0.93 * q2 * q2 * 4) * amp2 * (0.98 + 0.11 * Math.sin(t * 18 + i * 0.67));
      const d2 = l * u - q2 * q2 * 2.8 + front[j] * h2;
      const x = b2.x + fx * d2 - fz * offset, z = b2.z + fz * d2 + fx * offset;
      const y = f2.ground(x, z) + 0.07 + crest[j] * h2;
      this.point(x, y, z, j >= 3 ? 14811135 : rock ? 5887419 : sea[j]);
      if (j === 4 && i % 3 === 0) p2.ball(x, y + 0.22 * amp2, z, 0.065, 15400959, void 0, void 0, 0, true);
    };
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 4; j++) {
        vertex(i, j);
        vertex(i + 1, j);
        vertex(i, j + 1);
        vertex(i + 1, j);
        vertex(i + 1, j + 1);
        vertex(i, j + 1);
      }
  }
  update(f2, b2, p2) {
    this.clear();
    for (const cue of b2.cues) if (isWave(cue)) this.wave(f2, p2, cue);
    for (const m of b2.markers) if (m.kind === "oil") this.slick(f2, p2, m);
    this.mesh.visible = this.n > 0;
    this.geo.setDrawRange(0, this.n);
    if (this.n)
      for (const attr of [this.positions, this.colors]) {
        attr.clearUpdateRanges();
        attr.addUpdateRange(0, 3 * this.n);
        attr.needsUpdate = true;
      }
  }
}
const isWave = (b2) => b2.kind === "line" && (b2.id === "item:tide" || b2.id === "item:jet" || b2.id === "set:18");
function crosshair() {
  const n2 = 96, rgba = new Uint8Array(n2 * n2 * 4);
  for (let y = 0; y < n2; y++)
    for (let x = 0; x < n2; x++) {
      const a2 = Math.abs(x - 47.5), b2 = Math.abs(y - 47.5), r = Math.hypot(a2, b2);
      const d2 = Math.min(Math.abs(r - 28) - 3, Math.max(Math.min(a2, b2) - 2.5, 14 - r, r - 43), r - 5);
      if (d2 > 3) continue;
      rgba.set(d2 > 1.3 ? [45, 9, 21, 255] : d2 > 0 ? [255, 245, 230, 255] : [255, 33, 57, 255], (y * n2 + x) * 4);
    }
  const map = new DataTexture(rgba, n2, n2);
  map.colorSpace = SRGBColorSpace;
  map.magFilter = map.minFilter = LinearFilter;
  map.needsUpdate = true;
  const sign2 = new Sprite(new SpriteMaterial({ map, depthTest: false, depthWrite: false, transparent: true }));
  sign2.name = "laser-sight";
  sign2.renderOrder = 18;
  sign2.visible = false;
  return sign2;
}
const clamp$2 = (v) => Math.max(0, Math.min(1, v));
function companion(p2, f2, m) {
  const path2 = m.flight, E = f2.w.enemies, i = path2?.target, phase = m.phase ?? 0;
  const tracked = i != null && i >= 0 && E.isAlive(i) && E.uid[i] === path2?.uid;
  const tx = tracked ? E.x[i] : path2?.tx ?? m.x, tz = tracked ? E.z[i] : path2?.tz ?? m.z;
  const u = path2 ? clamp$2((f2.t - path2.start) / Math.max(1e-3, path2.end - path2.start)) : 1;
  const arc = Math.sin(Math.PI * u), a2 = path2 && Math.hypot(tx - path2.x, tz - path2.z) > 0.1 ? Math.atan2(tz - path2.z, tx - path2.x) : phase + f2.t * 0.8;
  const dx = Math.cos(a2), dz = Math.sin(a2), id = m.by;
  const bat = id === "item:nest" || id === "item:brood", bird = id === "item:pact", bee = id === "weapon:mines", wasp = id === "item:hive" || id === "set:16";
  const flying = bat || bird || bee || wasp, step = f2.t * (flying ? 16 : 21) + phase;
  const x = (path2 ? path2.x * (1 - u) + tx * u : tx) + Math.cos(phase + f2.t * 1.6) * (flying ? 1.06 : 0.79) * u - dz * arc * Math.sin(phase);
  const z = (path2 ? path2.z * (1 - u) + tz * u : tz) + Math.sin(phase + f2.t * 1.6) * (flying ? 1.06 : 0.79) * u + dx * arc * Math.sin(phase);
  const y = f2.ground(x, z) + (flying ? 1.96 + 0.25 * Math.sin(step * 0.5) + 0.74 * arc : 0.64 + 0.09 * Math.sin(step) + arc * (id === "item:bell" ? 1.7 : 0.34)) + (tracked && flying ? E.alt[i] * u : 0);
  const X = (d2, s2 = 0) => x + dx * d2 - dz * s2, Z = (d2, s2 = 0) => z + dz * d2 + dx * s2;
  if (bee || wasp) {
    p2.ball(x, y, z, 0.48, bee ? gold : 16751138, 0.26, 0.26, a2, true);
    for (const d2 of [-0.22, 0.07]) p2.ball(X(d2), y, Z(d2), 0.11, ink, 0.29, 0.29, a2);
    p2.ball(X(0.37), y, Z(0.37), 0.215, ink);
    p2.bar(X(-0.34), y, Z(-0.34), X(-0.79), y - 0.1, Z(-0.79), 0.13, ink, true);
    for (const s2 of [-1, 1]) {
      p2.ball(
        X(0, 0.35 * s2),
        y + 0.24 + 0.14 * Math.sin(step * 4),
        Z(0, 0.35 * s2),
        0.27,
        14680063,
        0.07,
        0.45,
        a2 + s2 * 0.41,
        true
      );
      p2.ball(X(0.53, 0.095 * s2), y + 0.05, Z(0.53, 0.095 * s2), 0.056, wasp ? 12058463 : mint, void 0, void 0, 0, true);
    }
    return;
  }
  if (bat || bird) {
    p2.ball(x, y, z, bird ? 0.56 : 0.35, ink, 0.35, 0.32, a2);
    p2.ball(X(0.28), y + 0.16, Z(0.28), 0.3, bat ? 5519211 : ink);
    if (bird) {
      p2.bar(X(0.44), y + 0.16, Z(0.44), X(0.92), y + 0.09, Z(0.92), 0.17, gold, true);
      p2.box(X(-0.59), y, Z(-0.59), 0.62, 0.12, 0.42, ink, a2);
    }
    for (const s2 of [-1, 1]) {
      if (bat)
        p2.bar(
          X(0.28, s2 * 0.16),
          y + 0.28,
          Z(0.28, s2 * 0.16),
          X(0.32, s2 * 0.25),
          y + 0.82,
          Z(0.32, s2 * 0.25),
          0.15,
          8736155,
          true
        );
      p2.ball(X(0.5, s2 * 0.16), y + 0.21, Z(0.5, s2 * 0.16), 0.078, bat ? 16737399 : mint, void 0, void 0, 0, true);
      const flap = Math.sin(step) * 0.65;
      for (let k = 0; k < 3; k++) {
        const d2 = 0.17 - k * 0.24, len = 1.14 - k * 0.16;
        p2.bar(
          X(d2, s2 * 0.16),
          y,
          Z(d2, s2 * 0.16),
          X(d2 - 0.29, s2 * len),
          y + 0.16 + flap * len,
          Z(d2 - 0.29, s2 * len),
          0.25,
          k % 2 ? ink : bat ? 10247369 : 4281217,
          true
        );
      }
      p2.bar(
        X(0.18, s2 * 0.13),
        y,
        Z(0.18, s2 * 0.13),
        X(-0.11, s2 * 1.28),
        y + 0.17 + flap * 1.28,
        Z(-0.11, s2 * 1.28),
        0.085,
        ink
      );
    }
    return;
  }
  const rat = id === "item:cheese", cat = id === "item:bell", wolf = id === "item:horn", ferret = id === "item:purse";
  const fur = rat ? 9467774 : cat ? 16286002 : wolf ? 5465226 : ferret ? 11367493 : 10175542;
  p2.ball(x, y, z, ferret ? 0.85 : 0.67, fur, ferret ? 0.27 : 0.4, 0.34, a2);
  p2.ball(X(0.49), y + 0.27, Z(0.49), cat ? 0.43 : 0.37, fur, 0.42, 0.4, a2);
  p2.ball(X(0.78), y + 0.19, Z(0.78), rat ? 0.26 : 0.3, 16767920, 0.2, 0.24, a2);
  p2.ball(X(1.02), y + 0.23, Z(1.02), 0.09, ink);
  p2.ball(X(0.28), y + 0.07, Z(0.28), 0.115, cat ? gold : mint, 0.39, 0.39, a2);
  for (const s2 of [-1, 1]) {
    const side = s2 * 0.24;
    if (rat || ferret) p2.ball(X(0.42, side), y + 0.59, Z(0.42, side), 0.18, rat ? 16421023 : fur, 0.19, 0.16, a2);
    else
      p2.bar(
        X(0.42, side),
        y + 0.46,
        Z(0.42, side),
        X(0.3, side * 1.4),
        y + (id === "item:whistle" ? 0.03 : 0.93),
        Z(0.3, side * 1.4),
        0.2,
        fur,
        true
      );
    p2.ball(X(0.74, side), y + 0.37, Z(0.74, side), 0.075, ink);
    for (const k of [-1, 1]) {
      const d2 = k * 0.36 + 0.13 * s2 * k * Math.sin(step);
      p2.box(X(d2, side), y - 0.29, Z(d2, side), 0.21, 0.56, 0.18, fur, a2, 0.4 * s2 * k * Math.sin(step));
    }
  }
  const tail = Math.sin(step * 0.44) * 0.37;
  p2.bar(
    X(-0.42),
    y,
    Z(-0.42),
    X(-1.27, tail),
    y + (rat ? -0.3 : 0.53),
    Z(-1.27, tail),
    rat ? 0.058 : wolf ? 0.23 : 0.14,
    rat ? 14719896 : fur
  );
}
const tau = Math.PI * 2;
const ice = 9169663, leaf = 9626970, red = 15155555;
const clamp$1 = (v) => Math.max(0, Math.min(v, 1));
function drop(p2, f2, m) {
  const flight2 = m.flight, u = clamp$1((f2.t - m.t0) / Math.max(1e-3, m.until - m.t0)), a2 = u * Math.PI;
  const belt = m.by === "item:bombBelt", weight = m.by === "item:ballast", charge = m.kind === "charge";
  const x = (flight2?.x ?? m.x) * (1 - u) + m.x * u, z = (flight2?.z ?? m.z) * (1 - u) + m.z * u;
  const ground = f2.ground(x, z);
  const y = ground + 0.43 + Math.max(0, (m.height ?? ground) - ground - 0.43) * (belt ? clamp$1(1 - 4 * u) : 1 - u) + (belt ? 0.5 * Math.sin(Math.min(1, u * 4) * Math.PI) : charge ? 0 : m.kind === "air" ? 0.58 * Math.sin(a2) : 2.7 * Math.sin(a2));
  if (weight) {
    p2.box(x, y, z, 0.76, 0.93, 0.76, 6779275, a2);
    p2.box(x, y, z, 0.82, 0.22, 0.82, steel, a2);
    p2.ring(x, y + 0.45, z, 0.34, mint);
  } else {
    p2.ball(x, y, z, 0.46, ink);
    p2.ring(x, y, z, 0.53, mint);
    p2.box(x, y + 0.42, z, 0.3, 0.22, 0.28, steel);
    p2.bar(x, y + 0.53, z, x + 0.23, y + 0.8, z, 0.07, gold);
    p2.ball(x + 0.23, y + 0.8, z, 0.1 + 0.046 * Math.sin(f2.t * 44), gold, void 0, void 0, 0, true);
    if (belt) {
      const top = Math.max(y + 1.12, f2.hero.y + 2.55);
      p2.bar(x, y + 0.9, z, x, top, z, 0.045, mint);
      p2.ring(x, top, z, 0.22 + 0.1 * Math.sin(tau * u * 6), mint);
    }
    if (u > 0.75) p2.sparks(x, y + 0.76, z, (u - 0.75) * 4, gold, 0.42);
  }
}
function prop(p2, f2, m) {
  const { x, z, by: id, kind: k, r } = m, y = f2.ground(x, z) + 0.13, t = f2.t;
  if (k === "ally") {
    companion(p2, f2, m);
    return;
  }
  if (k === "bomb" && id !== "weapon:airship" || k === "air" || k === "charge") {
    drop(p2, f2, m);
    return;
  }
  if (id === "item:tripwire") {
    const a2 = m.angle ?? 0, dx = Math.cos(a2) * r, dz = Math.sin(a2) * r;
    for (const s2 of [-1, 1]) p2.box(x + dx * s2, y + 0.26, z + dz * s2, 0.21, 0.79, 0.19, ink);
    p2.bar(x - dx, y + 0.45, z - dz, x + dx, y + 0.45, z + dz, 0.065, mint);
    p2.ball(x + dx * Math.sin(t * 5), y + 0.45, z + dz * Math.sin(t * 5), 0.11, gold);
  } else if (k === "turret" && id === "item:battery") {
    p2.box(x, y + 0.4, z, 1.05, 0.8, 1.05, ink);
    for (let j = 0; j < 3; j++) p2.ring(x, y + 0.84 + j * 0.27, z, 0.61 - j * 0.075, ice);
    p2.bar(x, y, z, x, y + 1.91, z, 0.23, steel);
    p2.ball(x, y + 1.86, z, 0.37 + 0.05 * Math.sin(t * 17), ice, void 0, void 0, 0, true);
  } else if (id === "item:banner") {
    p2.bar(x, y, z, x, y + 2.9, z, 0.11, gold);
    for (let j = 0; j < 7; j++)
      p2.box(
        x + 0.11 + j * 0.19,
        y + 2.23,
        z + 0.15 * Math.sin(7 * t - j),
        0.24,
        1 - 0.06 * j,
        0.11,
        j === 5 ? gold : 12400483
      );
  } else if (id === "item:med") {
    p2.box(x, y + 0.41, z, 1.2, 0.87, 0.8, 15792895, f2.yaw);
    const h2 = y + 1.26 + 0.1 * Math.sin(t * 5);
    p2.box(x, h2, z, 0.84, 0.27, 0.25, red, f2.yaw);
    p2.box(x, h2, z, 0.26, 0.86, 0.27, red, f2.yaw);
  } else if (id === "item:blossom") {
    p2.bar(x, y, z, x, y + 1.04, z, 0.09, leaf);
    for (let j = 0; j < 6; j++) {
      const a2 = j * tau / 6 + t * 0.7;
      p2.ball(x + 0.4 * Math.cos(a2), y + 1, z + 0.4 * Math.sin(a2), 0.31, 16745919, 0.26, 0.2, a2);
    }
    p2.ball(x, y + 1.14, z, 0.27, gold);
  } else if (id === "item:beacon") {
    p2.bar(x, y, z, x, y + 2, z, 0.79, steel, true);
    p2.ball(x, y + 1.8, z, 0.33, ice, void 0, void 0, 0, true);
    p2.ring(x, y + 1.8, z, 0.88 + 0.42 * Math.sin(t * 4), mint);
  } else if (k === "hole") {
    p2.ball(x, y + 0.6, z, 0.74, ink);
    for (let i = 0; i < 9; i++) {
      const a2 = t * 7 + i * 2.4, d2 = r * (1 - (t + i * 0.13) % 1);
      p2.ball(x + Math.cos(a2) * d2, y + 0.55, z + Math.sin(a2) * d2, 0.1, 14324223, 0.12, 0.42, a2, true);
    }
  } else if (k === "fire" || k === "poison" || k === "water" || k === "physical" || k === "ice" || k === "lightning") {
    const rain = id === "item:rain";
    if (rain) cloud(p2, x, y + 3.4, z, t);
    for (let j = 0; j < (rain ? 11 : 4); j++) {
      const a2 = m.t0 * 3 + j * 2.4, xx = x + Math.cos(a2) * r * (0.27 + j % 4 * 0.19), zz = z + Math.sin(a2) * r * (0.27 + j % 4 * 0.19), h2 = f2.ground(xx, zz) + 0.16, beat = (t * 1.4 + j * 0.27) % 1;
      if (rain) p2.bar(xx, h2 + 2.8 * (1 - beat), zz, xx - 0.16, h2 + 2.8 * (1 - beat) + 0.58, zz, 0.049, ice);
      else if (k === "fire")
        p2.bar(xx, h2, zz, xx + 0.16, h2 + 0.78 + 0.31 * Math.sin(t * 16 + a2), zz, 0.29, j ? 16737063 : gold, true);
      else if (k === "physical" || k === "ice")
        p2.bar(xx, h2, zz, xx + 0.29, h2 + 0.43, zz, 0.24, k === "ice" ? ice : 16378623, true);
      else if (k === "poison") p2.fog(xx, h2 + beat, zz, 0.21 + 0.23 * beat, leaf);
      else if (k === "lightning") p2.bar(xx, h2, zz, xx + 0.2, h2 + 0.77 * beat, zz, 0.08, ice);
      else p2.ring(xx, h2, zz, 0.14 + 0.43 * beat, ice);
    }
  }
}
class ItemView {
  constructor() {
    __publicField(this, "group", new Group());
    __publicField(this, "actors", new Pieces(3));
    __publicField(this, "effects", new Pieces(2));
    __publicField(this, "status", new Pieces());
    __publicField(this, "surfaces", new Surfaces());
    __publicField(this, "sight", crosshair());
    this.group.name = "finds";
    this.group.add(this.actors.group, this.effects.group, this.status.group, this.surfaces.mesh, this.sight);
  }
  clear() {
    this.surfaces.clear();
    this.sight.visible = false;
    this.flush();
  }
  flush() {
    this.actors.clear();
    this.effects.clear();
    this.status.clear();
  }
  update(f2, b2) {
    const p2 = this.status, t = f2.t, E = f2.w.enemies;
    for (const m of b2.markers)
      prop(m.kind === "ally" || m.kind === "bomb" || m.kind === "air" ? this.actors : this.effects, f2, m);
    this.surfaces.update(f2, b2, this.effects);
    this.sight.visible = false;
    for (const cue of b2.cues) if (!isWave(cue)) drawCue(this.effects, f2, cue);
    const coins2 = b2.set(14) ? Math.min(4, 1 + Math.floor(f2.w.gold / 50)) : 0;
    for (let k = 0; k < coins2 + Number(!!b2.r("rim")); k++) {
      const saw = k === coins2, a2 = t * 3 + tau * k / Math.max(1, coins2), d2 = saw ? 2 : 3;
      const x = f2.hero.x + Math.cos(a2) * d2, z = f2.hero.z + Math.sin(a2) * d2, h2 = f2.ground(x, z) + 1;
      const r = saw && b2.r("rim") >= 3 ? 1 : 0.5;
      p2.ball(x, h2, z, r, saw ? steel : gold, r * 0.23, r, t * 9);
      p2.ring(x, h2 + 0.07, z, r * 1.08, saw ? mint : gold);
      if (saw)
        for (let j = 0; j < 9; j++) {
          const a22 = j * tau / 9 + t * 8;
          p2.box(x + Math.cos(a22) * r, h2, z + Math.sin(a22) * r, 0.39 * r, 0.16, 0.4 * r, steel, a22 + 0.65);
        }
      else p2.ball(x, h2 + 0.11, z, 0.22, 16772227, 0.08, 0.23, t * 5, true);
    }
    if (b2.live("airShield") || b2.live("ghost") || b2.live("blood")) {
      const radius = b2.live("airShield") ? b2.val("airShield", 1.5, 2, 3, 4) : 1.2;
      for (let j = 0; j < 4; j++) {
        const a2 = t * 3 + j * Math.PI / 2, x = f2.hero.x + Math.cos(a2) * radius, z = f2.hero.z + Math.sin(a2) * radius;
        p2.bar(x, f2.hero.y + 0.54, z, x, f2.hero.y + 1.29 + 0.17 * Math.sin(a2), z, 0.1, b2.live("blood") ? red : mint, true);
      }
    }
    if (b2.live("storm")) cloud(this.effects, f2.hero.x, f2.hero.y + 3.3, f2.hero.z, t);
    if (b2.r("ward") && !b2.live("ward") || b2.shielded > 0) {
      const a2 = t * 2;
      p2.ball(f2.hero.x + Math.cos(a2), f2.hero.y + 1.7, f2.hero.z + Math.sin(a2), 0.26, ice, void 0, void 0, 0, true);
    }
    for (const s2 of f2.w.relics.shots.list) {
      if (s2.src !== "item:needle" && s2.src !== "item:buckshot" && s2.src !== "item:shrapnel") continue;
      if (s2.src === "item:buckshot") p2.ball(s2.x, s2.y, s2.z, 0.26, gold, 0.31, 0.11, t * 12, true);
      else
        p2.bar(
          s2.x - s2.dx * 0.63,
          s2.y,
          s2.z - s2.dz * 0.63,
          s2.x + s2.dx * 0.55,
          s2.y,
          s2.z + s2.dz * 0.55,
          s2.radius * 0.48,
          s2.src === "item:needle" ? steel : gold,
          true
        );
    }
    for (const [uid2, s2] of b2.status) {
      const i = s2.e;
      if (!E.isAlive(i) || E.uid[i] !== uid2) continue;
      const x = E.x[i], z = E.z[i], y = E.y[i] + E.alt[i] + 1.15, beat = (t * 1.5 + i * 0.38) % 1;
      if (s2.mark > t) {
        this.sight.visible = true;
        const height = (E.types[E.type[i]]?.height ?? 2) * E.scale[i];
        this.sight.position.set(x, E.y[i] + E.alt[i] + Math.max(1.65, height) + 0.55, z);
        this.sight.scale.setScalar(1.15 + 0.09 * Math.sin(t * 8) + 0.02 * Math.hypot(x - f2.hero.x, z - f2.hero.z));
      }
      if (s2.cheese > t || s2.resonant > t) p2.ring(x, y + 1.03 + 0.14 * Math.sin(t * 6), z, 0.55, mint);
      if (s2.poison > t) p2.ball(x + 0.45, y + beat, z, 0.13, leaf, void 0, void 0, 0, true);
      if (s2.bleed > t) p2.ball(x - 0.43, y + 0.42 - beat, z, 0.11, red, 0.2, 0.11, 0, true);
      if (s2.fire > t) p2.bar(x, y, z, x + 0.24, y + 0.74 + beat, z, 0.27, 16740905, true);
      if (s2.cold > t || s2.wet > t) p2.ring(x, y - 0.88, z, 0.7 + 0.1 * beat, s2.wet > t ? 5614842 : ice);
    }
    this.flush();
  }
}
function lighthouse() {
  const group = new Group(), axis2 = new Vector3(1, 0, 0);
  const beam = new Pool(new BoxGeometry(), basic(), 64, 3);
  const glow2 = new Pool(new PlaneGeometry().rotateX(-Math.PI / 2), glass(0.3), 64, 4);
  const dir2 = new Vector3(), q2 = new Quaternion();
  group.add(beam.mesh, glow2.mesh);
  function ray(x, y, z, tx, ty, tz, width) {
    dir2.set(tx - x, ty - y, tz - z);
    const length = dir2.length();
    if (!length) return;
    q2.setFromUnitVectors(axis2, dir2.normalize());
    const mx = (x + tx) / 2, my = (y + ty) / 2, mz = (z + tz) / 2;
    beam.add(mx, my, mz, q2, length, 0.09, 0.12, 15925247);
    glow2.add(mx, my, mz, q2, length, 0.3, width, 6811647);
  }
  function clear() {
    beam.flush();
    glow2.flush();
  }
  return {
    group,
    clear,
    update(f2, g, blows) {
      if (g && f2.w.arsenal) {
        const { length, width, count } = lightShape(f2.w.arsenal.battle, g);
        const { x, y, z } = f2.hero;
        const phase = g.angle - LIGHT_STEP * Math.min(1, Math.max(0, g.timer * 10));
        for (let i = 0; i < count; i++) {
          const a2 = phase + i * Math.PI * 2 / count;
          let px = x, py = y + 1.2, pz = z;
          for (let k = 1; k <= 6; k++) {
            const tx = x + Math.cos(a2) * length * k / 6, tz = z + Math.sin(a2) * length * k / 6;
            const ty = f2.ground(tx, tz) + 1;
            ray(px, py, pz, tx, ty, tz, width);
            px = tx;
            py = ty;
            pz = tz;
          }
        }
      }
      for (const b2 of blows) ray(b2.x, f2.ground(b2.x, b2.z) + 1, b2.z, b2.tx, f2.ground(b2.tx, b2.tz) + 1, b2.tz, 0.45);
      clear();
    }
  };
}
const FORCES = { lighthouse };
const MAKERS = { ...STEEL, ...POWDER, ...MAGIC, ...FORCES };
function markerLook(m) {
  if (m.kind === "mine" || m.kind === "trigger") return "mines";
  if (m.kind === "turret" && m.by !== "item:battery") return "turret";
  if (!m.by.startsWith("weapon:")) return;
  if (m.kind === "stone" && m.by === "weapon:millstones") return "millstones";
  if (m.kind === "fire" && m.by === "weapon:fireTrail") return "fireTrail";
  if (m.kind === "poison" && m.by === "weapon:gasGrenade") return "gasGrenade";
}
class ArsenalView {
  constructor() {
    __publicField(this, "group", new Group());
    __publicField(this, "slots", /* @__PURE__ */ new Map());
    __publicField(this, "items", new ItemView());
    this.group.name = "arsenal";
    this.group.add(this.items.group);
  }
  slot(id) {
    let s2 = this.slots.get(id);
    if (!s2) {
      if (!LOOKS.has(id) || !MAKERS[id]) return null;
      s2 = { look: MAKERS[id](), blows: [], marks: [], shots: [] };
      this.slots.set(id, s2);
      this.group.add(s2.look.group);
    }
    return s2;
  }
  clear() {
    this.items.clear();
    for (const s2 of this.slots.values()) s2.look.clear();
  }
  update(w, hero, alpha, dt) {
    const a2 = w.arsenal;
    if (!a2 || w.terrain.voidAll) {
      this.clear();
      return;
    }
    const f2 = { w, t: w.time - (1 - alpha) * SIM_DT, dt, alpha, hero, yaw: w.input.yaw, ground: (x, z) => w.terrain.rawHeight(x, z) };
    this.items.update(f2, a2.battle);
    for (const s2 of this.slots.values()) {
      s2.blows.length = 0;
      s2.marks.length = 0;
      s2.shots.length = 0;
    }
    for (const g of a2.weapons) this.slot(g.def.id);
    for (const b2 of a2.battle.blows) this.slot(b2.id)?.blows.push(b2);
    for (const m of a2.battle.markers) {
      const id = markerLook(m);
      if (id) this.slot(id)?.marks.push(m);
      if (m.kind === "bomb" && m.by === "weapon:airship") this.slot("airship")?.marks.push(m);
    }
    for (const s2 of w.relics.shots.list) if (s2.look) this.slot(s2.look)?.shots.push(s2);
    for (const [id, s2] of this.slots) s2.look.update(f2, a2.weapons.find((g) => g.def.id === id) ?? null, s2.blows, s2.marks, s2.shots);
  }
}
const FORWARD = new Vector3(0, 0, 1);
const UP = new Vector3(0, 1, 0), FLAT = new Quaternion();
const Q = new Quaternion(), Q2 = new Quaternion();
const SIDE = new Vector3(1, 0, 0);
const OWN_FILL = { fire: 16753230, ice: 10478847, poison: 10217550, hole: 11832575, oil: 6969976, bomb: 10479871, mine: 10479871, air: 10479871, heal: 5367688, water: 5944575, wave: 10479871, target: 16769413 };
const THING = { ally: 16767370, coin: 16768084, stone: 13350812, turret: 10473664, golem: 11976616, spike: 13219744, roller: 12822922, mine: 16761713 };
const CHARM = 16748491;
function heartGeo() {
  const h2 = new Shape();
  h2.moveTo(0, -0.42);
  h2.bezierCurveTo(-0.62, 0.02, -0.5, 0.5, -0.2, 0.42);
  h2.bezierCurveTo(-0.08, 0.4, 0, 0.28, 0, 0.2);
  h2.bezierCurveTo(0, 0.28, 0.08, 0.4, 0.2, 0.42);
  h2.bezierCurveTo(0.5, 0.5, 0.62, 0.02, 0, -0.42);
  const g = new ExtrudeGeometry(h2, { depth: 0.16, bevelEnabled: false, curveSegments: 6 });
  g.translate(0, 0, -0.08);
  return g;
}
function arrowGeo() {
  const g = new ConeGeometry(0.07, 1.5, 5);
  g.rotateX(-Math.PI / 2);
  return g;
}
function volleyKnife() {
  const geo = shotMesh("kunai", 2.8);
  const c2 = geo.getAttribute("color"), tint = new Color();
  for (let i = 0; i < c2.count; i++) {
    const face = Math.floor(i / 3);
    tint.setHex(face < 8 ? [16318463, 5465737, 12838655, 2569808][face % 4] : 2365747);
    c2.setXYZ(i, tint.r, tint.g, tint.b);
  }
  return geo;
}
function kunaiGeo() {
  const g = new OctahedronGeometry(0.5);
  g.scale(0.28, 0.12, 1.5);
  return g;
}
const SHOTS = {
  arrow: { geo: arrowGeo, mat: () => basic(), size: (s2) => 0.7 + s2.radius * 0.9, trail: 0.06, width: 0.07, spin: 0 },
  orb: { geo: () => new IcosahedronGeometry(0.28, 1), mat: () => new MeshLambertMaterial({ emissive: 6965904, flatShading: true }), size: (s2) => 0.6 + s2.radius, trail: 0.09, width: 0.2, spin: 5 },
  bigOrb: { geo: () => new IcosahedronGeometry(1, 1), mat: () => new MeshLambertMaterial({ emissive: 4862064, flatShading: true }), size: (s2) => s2.radius, trail: 0, width: 0, spin: 4 },
  arc: { geo: () => clearCrescent(true), mat: () => glass(0.9), size: (s2) => Math.max(0.8, s2.radius * 1.2), trail: 0, width: 0, spin: 0 },
  kunai: { geo: kunaiGeo, mat: () => basic(), size: () => 1, trail: 0.05, width: 0.1, spin: 0 },
  splinter: { geo: () => {
    const g = new TetrahedronGeometry(0.24);
    g.scale(0.7, 0.7, 1.7);
    return g;
  }, mat: () => basic(), size: (s2) => 0.7 + s2.radius * 0.6, trail: 0.04, width: 0.08, spin: 9 },
  stone: { geo: () => new DodecahedronGeometry(0.5), mat: () => new MeshLambertMaterial({ flatShading: true }), size: (s2) => Math.max(0.8, s2.radius * 1.6), trail: 0, width: 0, spin: 6 },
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
    __publicField(this, "dashes", new Pool(dashRing(16, 0.945, 0.6), glass(0.85), 400, 3));
    __publicField(this, "fills", new Pool(new CircleGeometry(1, 28).rotateX(-Math.PI / 2), glass(0.2), 400, 1));
    __publicField(this, "knives", new Pool(volleyKnife(), basic({ vertexColors: true, side: DoubleSide }), 64, 3));
    __publicField(this, "bindings", new Pool(new CylinderGeometry(0.104, 0.104, 0.125, 7).rotateX(Math.PI / 2), basic(), 64, 3));
    __publicField(this, "pommels", new Pool(new TorusGeometry(0.14, 0.04, 5, 12).rotateX(Math.PI / 2), basic(), 64, 3));
    __publicField(this, "hearts", new Pool(heartGeo(), basic(), 60, 6));
    __publicField(this, "shell");
    __publicField(this, "shellMat", basic({ transparent: true, opacity: 0.5, depthWrite: false, side: BackSide }));
    __publicField(this, "music", new SnailMusic());
    __publicField(this, "arsenal", new ArsenalView());
    __publicField(this, "bonuses", []);
    __publicField(this, "tokens", /* @__PURE__ */ new Map());
    __publicField(this, "trial", new Mesh(new RingGeometry(0.98, 1, 160).rotateX(-Math.PI / 2), basic({
      transparent: true,
      opacity: 0.9,
      side: DoubleSide,
      depthTest: false,
      depthWrite: false
    })));
    __publicField(this, "trialAt");
    __publicField(this, "time", 0);
    this.group.name = "relics";
    this.trial.renderOrder = 5;
    this.trial.visible = this.trial.frustumCulled = false;
    this.group.add(this.music.group, this.arsenal.group, this.trial);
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
    this.group.add(this.knives.mesh, this.bindings.mesh, this.pommels.mesh, this.trails.mesh, this.walls.mesh, this.rings.mesh, this.discs.mesh, this.spikes.mesh, this.domes.mesh, this.dashes.mesh, this.fills.mesh, this.hearts.mesh, this.shell);
    Object.assign(EXTRA_WEAPONS, { archerBow: bowModel, mageStaff: staffModel, ninjaKatana: katanaModel });
    const wounds = Reflect.get(blood$1, "woundsOf");
    if (wounds) ENEMY_TINT.red = (w, e2) => {
      const n2 = Number(wounds(w, e2));
      return n2 > 0 ? Math.min(1, 0.4 + n2 * 0.15) : 0;
    };
  }
  token(kind) {
    const cached = this.tokens.get(kind);
    if (cached) return cached;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.translate(64, 64);
    ctx.strokeStyle = ctx.shadowColor = drops[kind].color;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 5;
    ctx.fillStyle = "#10172d";
    const rim = new Path2D("M0 -51 L40 -27 V22 L0 51 L-40 22 V-27 Z");
    ctx.fill(rim);
    ctx.stroke(rim);
    ctx.shadowBlur = 0;
    ctx.fillStyle = drops[kind].color;
    ctx.fill(new Path2D({
      furyDrop: "M-24 -6 L-8 -6 L-8 -23 L-26 -23 V-30 H0 V1 H-16 V15 H0 V22 H-24 Z M6 -9 L15 0 L24 -9 L29 -4 L20 5 L29 14 L24 19 L15 10 L6 19 L1 14 L10 5 L1 -4 Z",
      blastDrop: "M0 -34 L7 -12 L25 -21 L14 -3 L31 6 L10 9 L14 29 L0 15 L-14 29 L-10 9 L-31 6 L-14 -3 L-25 -21 L-7 -12 Z",
      guardDrop: "M0 -29 L25 -19 Q25 16 0 32 Q-25 16 -25 -19 Z M0 -19 V20 Q14 9 15 -13 Z",
      hasteDrop: "M-29 -19 H-16 L0 0 L-16 19 H-29 L-13 0 Z M-6 -19 H7 L23 0 L7 19 H-6 L10 0 Z"
    }[kind]), "evenodd");
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    const mat = new SpriteMaterial({ map, transparent: true, depthWrite: false });
    this.tokens.set(kind, mat);
    return mat;
  }
  clear() {
    for (const b2 of this.bonuses) b2.visible = false;
    this.trial.visible = false;
    this.music.clear();
    this.arsenal.clear();
    for (const p2 of this.pools()) p2.flush();
    this.shell.visible = false;
  }
  pools() {
    return [this.knives, this.bindings, this.pommels, ...KINDS.map((k) => this.shots[k]), this.trails, this.walls, this.rings, this.discs, this.spikes, this.domes, this.dashes, this.fills, this.hearts];
  }
  update(w, pos, alpha, dt) {
    var _a;
    this.time += dt;
    const R = w.relics;
    this.music.update(w, dt);
    if (R.on && !w.terrain.voidAll) {
      this.fly(w, alpha);
      this.zones(w);
      this.aim(w);
    }
    if (w.arsenal && !w.terrain.voidAll) {
      this.own(w);
      this.charmed(w);
    }
    const battle = w.arsenal?.battle, event = battle?.eventRun;
    const list = battle?.pickups;
    for (let i = 0; i < Math.max(this.bonuses.length, list?.length ?? 0); i++) {
      const d2 = list?.[i];
      if (!d2 || w.terrain.voidAll) {
        if (this.bonuses[i]) this.bonuses[i].visible = false;
        continue;
      }
      const mat = this.token(d2.kind);
      const b2 = (_a = this.bonuses)[i] ?? (_a[i] = new Sprite(mat));
      if (!b2.parent) this.group.add(b2);
      b2.material = mat;
      b2.visible = true;
      b2.position.set(d2.x, w.terrain.rawHeight(d2.x, d2.z) + 1.4 + 0.16 * Math.sin(3 * w.time), d2.z);
      b2.scale.setScalar(d2.expires - w.time < 3 ? 1.9 + 0.2 * Math.sin(w.time * 10) : 2);
    }
    this.trial.visible = event?.id === "trial" && !w.terrain.voidAll;
    if (battle && event && this.trial.visible) {
      this.trial.material.color.setHex(battle.insideTrial() ? OWN_EDGE : 16769658);
      if (event !== this.trialAt) {
        this.trialAt = event;
        this.trial.position.set(event.x, 0, event.z);
        this.trial.scale.set(battle.trialRadius, 1, battle.trialRadius);
        const p2 = this.trial.geometry.attributes.position;
        for (let i = 0; i < p2.count; i++) {
          const x = event.x + p2.getX(i) * battle.trialRadius, z = event.z + p2.getZ(i) * battle.trialRadius;
          p2.setY(i, w.terrain.rawHeight(x, z) + 0.12);
        }
        p2.needsUpdate = true;
      }
    }
    this.arsenal.update(w, pos, alpha, dt);
    if (this.walls.n) this.wallMat.opacity = FILL.ask(CLEAR.fill.arc, this.walls.n);
    for (const k of KINDS) this.shots[k].flush();
    this.knives.flush();
    this.bindings.flush();
    this.pommels.flush();
    this.trails.flush();
    this.walls.flush();
    this.rings.flush();
    this.discs.flush();
    this.spikes.flush();
    this.domes.flush();
    this.dashes.flush();
    this.fills.flush();
    this.hearts.flush();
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
  own(w) {
    let wave;
    for (const m of w.arsenal.battle.markers) if (m.kind === "wave" && !m.by) wave = m;
    for (const m of w.arsenal.battle.markers) {
      if (markerLook(m) || m.kind === "ally" || m.kind === "coin" || m.kind === "turret" || m.by === "item:tripwire") continue;
      const { x, z, r, kind } = m, y = w.terrain.rawHeight(x, z) + 0.13, thing = THING[kind], fill = OWN_FILL[kind];
      if (kind === "stone") {
        this.domes.add(x, y + 0.8 + 0.13 * Math.sin(this.time * 9), z, FLAT, r, r, r, thing);
        continue;
      }
      if (kind === "spike" || kind === "golem") {
        this.spikes.add(x, y, z, FLAT, r * 2.2, 1.8, r * 2.2, thing);
        continue;
      }
      if (kind === "mine") {
        this.domes.add(x, y, z, FLAT, 0.42, 0.34, 0.42, thing);
        Q.setFromAxisAngle(UP, this.time * 0.9);
        this.dashes.add(x, y + 0.02, z, Q, 0.8, 1, 0.8, OWN_EDGE);
        continue;
      }
      if (kind === "wave" && !m.by) {
        if (m !== wave) continue;
      } else if (kind !== "bomb" && kind !== "air" && kind !== "charge" && kind !== "heal") continue;
      Q.setFromAxisAngle(UP, this.time * (r > 5 ? 0.35 : 0.9));
      this.dashes.add(x, y + 0.02, z, Q, r, 1, r, OWN_EDGE);
      if (fill !== void 0 && kind !== "wave") this.fills.add(x, y, z, FLAT, r * 0.92, 1, r * 0.92, fill);
    }
  }
  /** Who fights for the hero now: a heart over the head, a pink ring below, a thread to the one he goes for. */
  charmed(w) {
    const E = w.enemies, t = w.time;
    for (const s2 of w.arsenal.battle.status.values()) {
      const i = s2.e;
      if (s2.charm <= t || !E.isAlive(i)) continue;
      const x = E.x[i], z = E.z[i], y = E.y[i] + E.alt[i], r = E.radius[i], beat = 1 + 0.16 * Math.max(0, Math.sin(this.time * 7 + i)), k = (0.9 + r * 0.5) * beat;
      Q.setFromAxisAngle(UP, w.input.yaw + 0.4 * Math.sin(this.time * 2.6 + i));
      this.hearts.add(x, y + 1.5 + r * 2.2 + 0.1 * Math.sin(this.time * 3 + i), z, Q, k, k, k, CHARM);
      this.rings.add(x, E.y[i] + 0.14, z, FLAT, r + 0.7, 1, r + 0.7, CHARM);
      this.discs.add(x, E.y[i] + 0.12, z, FLAT, r + 0.7, 1, r + 0.7, CHARM);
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
    for (const s2 of w.relics.shots.list) {
      if (s2.look) continue;
      const D = SHOTS[s2.kind], k = D.size(s2) * (1 + s2.grow * s2.flown * 0.5), x = s2.x - s2.dx * s2.speed * back2, z = s2.z - s2.dz * s2.speed * back2;
      Q.setFromAxisAngle(UP, Math.atan2(-s2.dx, -s2.dz));
      if (s2.kind === "kunai" && s2.volley) {
        const scale = Math.min(1, 0.35 + s2.flown / 3);
        const bank = Math.sin(s2.flown * 0.85 + Math.atan2(s2.dx, s2.dz)) * 0.6;
        Q.multiply(Q2.setFromAxisAngle(FORWARD, bank));
        this.knives.add(x, s2.y, z, Q, scale * 1.6, scale * 1.5, scale, 16777215);
        const tail = 0.69 * scale;
        for (const d2 of [0.19, 0.49]) this.bindings.add(x - s2.dx * d2 * scale, s2.y, z - s2.dz * d2 * scale, Q, scale, scale, scale, 14423364);
        this.pommels.add(x - s2.dx * tail, s2.y, z - s2.dz * tail, Q, scale, scale, scale, 2563126);
        continue;
      }
      if (D.trail > 0) {
        const l = Math.min(s2.flown, s2.speed * D.trail + 0.3);
        this.trails.add(x - s2.dx * l * 0.5, s2.y, z - s2.dz * l * 0.5, Q, D.width * k, D.width * k, l, s2.color);
      }
      if (D.spin > 0) Q.multiply(Q2.setFromAxisAngle(SIDE, -this.time * D.spin * (s2.kind === "bigOrb" ? s2.speed / 6 : 1)));
      this.shots[s2.kind].add(x, s2.y, z, Q, k, k, k, s2.kind === "coin" ? 16765514 : s2.color, s2.kind === "arrow" ? 1.15 : 1);
      if (s2.kind === "arc") this.walls.add(x, s2.y, z, Q, k, k, k, s2.color);
      if (s2.lob > 0) this.ring(w, s2.x + s2.dx * s2.speed * s2.life, s2.z + s2.dz * s2.speed * s2.life, Math.max(0.6, s2.blast), s2.color);
      if (s2.roll > 0) {
        this.ring(w, x, z, s2.roll, s2.color);
        if (!s2.r) this.ring(w, x, z, s2.blast, s2.color, 0.55);
      }
    }
  }
  ring(w, x, z, r, color, light = 1) {
    const g = w.terrain.rawHeight(x, z), up = tiltToGround(w, x, z, g, r, Q2);
    this.rings.add(x, g + 0.12 + up, z, Q2, r, 1, r, color, light);
  }
  aim(w) {
    const R = w.relics, A = R.aim;
    if (w.arsenal || !A.on || R.hero.id !== "mage" || !w.player.alive || w.state !== "playing") return;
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
        const a2 = k * 2.4 + z.x, d2 = r * 0.93 * Math.sqrt((k + 0.5) / n2), x = z.x + Math.cos(a2) * d2, q2 = z.z + Math.sin(a2) * d2;
        this.spikes.add(x, w.terrain.rawHeight(x, q2), q2, FLAT, 1, 0.8 + 0.4 * (k * 7 % 5) / 4, 1, z.color);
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
  const g = new Group(), steel2 = lambert(15265526, 2764856);
  put(g, new CylinderGeometry(0.035, 0.035, 0.34, 6), lambert(2759200), 0.05);
  put(g, new CylinderGeometry(0.11, 0.11, 0.03, 8), lambert(14200912), 0.23);
  for (let k = 0; k < 4; k++) put(g, new BoxGeometry(0.022, 0.36, 0.075 - k * 6e-3), steel2, 0.42 + k * 0.33, 0.014 * k * k).rotation.x = 0.05 + k * 0.045;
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
    const p2 = this.p, i = p2.findIndex((x) => x.t > t);
    if (i < 0) return p2[p2.length - 1].v;
    if (i === 0) return p2[0].v;
    const a2 = p2[i - 1], b2 = p2[i];
    return a2.v + (b2.v - a2.v) * (t - a2.t) / (b2.t - a2.t);
  }
  /** From `t` on: to `v` within `dur`, everything planned later is forgotten. */
  to(t, v, dur) {
    const a2 = this.at(t);
    this.p = [...this.p.filter((x) => x.t < t), { t, v: a2 }, { t: t + Math.max(1e-3, dur), v }];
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
        const p2 = g.ctx.decodeAudioData(bytes, ok, no);
        p2?.then(ok, no);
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
      const d2 = g.ctx.createGain();
      duck = { ctx: g.ctx, line: new Line(d2.gain) };
      g.muffle.disconnect();
      g.muffle.connect(d2);
      d2.connect(g.out);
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
  function newWave(c2, from) {
    const node = c2.ctx.createGain(), w = { from, node, line: new Line(node.gain) };
    node.connect(c2.trim);
    waves.push(w);
    waves.sort((a2, b2) => a2.from - b2.from);
    return w;
  }
  function waveNow(c2, now) {
    return waves.filter((w) => w.from <= now && w.line.at(now) > 0.99).pop() ?? newWave(c2, now);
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
    const o2 = OLD[name];
    if (o2) sfx.play(o2[0], { volume: o2[1] * slider, pitch: o2[2] });
  }
  function start(j) {
    const c2 = chain, buf = ready.get(j.name);
    if (!c2 || !buf || j.over) return;
    if (j.timer !== null) {
      clearTimeout(j.timer);
      j.timer = null;
    }
    const { ctx } = c2, now = ctx.currentTime, b2 = BLOWS[j.name], calm2 = calmFx(), wobble = DETUNE[j.name] ?? 0;
    const rate = 1 + (Math.random() * 2 - 1) * wobble, begin = j.at - (LEAD[j.name] ?? 0) / rate, t = Math.max(now, begin), skip = Math.max(0, (t - begin) * rate);
    if (skip >= buf.duration - 0.02) {
      done2(j);
      return;
    }
    const src = ctx.createBufferSource(), gain = ctx.createGain(), v = amp(j.db + (b2 && calm2 ? MIX.calmBlow : 0)), nodes = [src, gain];
    src.buffer = buf;
    src.playbackRate.value = rate;
    src.connect(gain);
    if (b2 && calm2) {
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
    if (!b2) return;
    hush(c2, j, calm2);
    for (const k of j.list?.jobs ?? []) if (k.at > j.at && k.voice && BLOWS[k.name]) hush(c2, k, calm2);
  }
  function hush(c2, j, calm2) {
    const b2 = BLOWS[j.name], now = c2.ctx.currentTime, at2 = Math.max(now, j.at), from = Math.max(now, at2 - b2.from), d2 = duck.line;
    for (const w of waves) {
      if (w.from >= j.wave.from || w === j.wave) continue;
      w.line.to(from, calm2 ? MIX_CALM_UNDER : MIX_UNDER, b2.from - b2.to);
      if (!calm2) w.line.to(at2, 0, MIX.gone);
      w.line.write(now);
    }
    if (calm2) return;
    d2.to(Math.max(now, at2 - MIX.hush), 0, MIX.hushIn).to(at2, (j.list ?? owner)?.dark ? amp(MIX.dark) : 1, MIX.back).write(now);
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
    const c2 = open(), name = calmName(asks, calmFx());
    if (!c2) return;
    const now = c2.ctx.currentTime, key = asks.startsWith("hover") ? "hover" : name ?? "";
    if (!name || now - (played.get(key) ?? -9) < (key === "hover" ? MIX.hoverGap : MIX.playGap)) {
      idle();
      return;
    }
    for (const j of jobs) if (j.list && key !== "hover" && j.name === name && Math.abs(j.at - now) < MIX.same) return;
    const b2 = BLOWS[name];
    if (b2 && Math.abs(now - blow.at) < MIX.blowGap && b2.power <= blow.power) {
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
    if (b2) blow = { at: now, power: b2.power };
    add(name, now + (LEAD[name] ?? 0), db, b2 ? newWave(c2, now) : waveNow(c2, now), null, now);
  }
  function cues(list) {
    const c2 = open();
    if (!c2 || list.length === 0) return () => {
    };
    const calm2 = calmFx(), now = c2.ctx.currentTime, me = { jobs: [], dark: false };
    let plan = list.map((q2) => ({ name: calmName(q2.name, calm2), at: now + q2.at / 1e3, db: q2.db ?? 0 })).filter((q2) => q2.name !== null).sort((a2, b2) => a2.at - b2.at || Number(b2.name in BLOWS) - Number(a2.name in BLOWS));
    plan = plan.filter((q2) => {
      const p2 = played.get(q2.name);
      return p2 === void 0 || q2.at - p2 >= MIX.same;
    });
    plan = plan.filter((q2) => {
      const b2 = BLOWS[q2.name];
      return !b2 || !plan.some((o2) => {
        const x = BLOWS[o2.name];
        return o2 !== q2 && x && Math.abs(o2.at - q2.at) < MIX.blowGap && (x.power > b2.power || x.power === b2.power && plan.indexOf(o2) < plan.indexOf(q2));
      });
    });
    if (owner) release(owner, now);
    owner = me;
    let wave = waveNow(c2, now);
    for (const q2 of plan) {
      const b2 = BLOWS[q2.name];
      if (b2) {
        wave = newWave(c2, q2.at);
        blow = { at: q2.at, power: b2.power };
      }
      if (q2.name === "dim") {
        me.dark = true;
        duck.line.to(q2.at, amp(MIX.dark), MIX.darkIn).write(now);
      }
      add(q2.name, q2.at, q2.db, wave, me, now);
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
    const c2 = chain;
    if (duck) release(l, duck.ctx.currentTime);
    if (!c2) return;
    const now = c2.ctx.currentTime;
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
    waves.sort((a2, b2) => a2.from - b2.from);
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
  const safe = (fn, no) => (...a2) => {
    try {
      return fn(...a2);
    } catch (e2) {
      console.warn("[descent] effect sound", e2);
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
    parts: (a2, b2) => `Из вещей «${a2}» и «${b2}», их больше не будет`
  },
  made: (a2, b2) => `Слияние вещей «${a2}» и «${b2}». Уровни его не улучшают.`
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
  epic: { shade: "#7b3fe0", metal: "#b68cff", gleam: "#f0e6ff", ground: "#160c2a", word: "#c4a0ff" },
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
const colorOf = (r) => r.tint ? r.tint : r.slot === "fusion" ? FUSION_COLOR[r.id]?.[0] ?? PLAIN.relic : r.slot === "curse" ? CURSE_COLOR : RELIC_COLOR[r.no] ?? (r.slot === "cursed" ? PLAIN.cursed : PLAIN.relic);
const rgb = (c2) => [1, 3, 5].map((i) => parseInt(c2.slice(i, i + 2), 16));
const hex2 = (c2) => `#${c2.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
const mix = (a2, b2, t) => {
  const p2 = rgb(a2), q2 = rgb(b2);
  return hex2(p2.map((v, i) => v + (q2[i] - v) * t));
};
function tone(c2, l, sat) {
  const [r, g, b2] = rgb(c2).map((v) => v / 255), hi = Math.max(r, g, b2), lo = Math.min(r, g, b2), d2 = hi - lo, L = (hi + lo) / 2;
  const s2 = sat(d2 === 0 ? 0 : L > 0.5 ? d2 / (2 - hi - lo) : d2 / (hi + lo)), h2 = d2 === 0 ? 0 : hi === r ? ((g - b2) / d2 + 6) % 6 : hi === g ? (b2 - r) / d2 + 2 : (r - g) / d2 + 4;
  const C2 = (1 - Math.abs(2 * l - 1)) * s2, x = C2 * (1 - Math.abs(h2 % 2 - 1)), m = l - C2 / 2, p2 = h2 < 1 ? [C2, x, 0] : h2 < 2 ? [x, C2, 0] : h2 < 3 ? [0, C2, x] : h2 < 4 ? [0, x, C2] : h2 < 5 ? [x, 0, C2] : [C2, 0, x];
  return hex2(p2.map((v) => (v + m) * 255));
}
const field = (c2, l = 0.115) => tone(c2, l, (s2) => Math.min(s2 * 0.65, 0.42));
function cardGround(c2, stat = false) {
  if (stat) return ["#132219", "#1b3a26", "#28552f"];
  const s2 = (k) => (v) => Math.max(0.1, Math.min(0.62, v * 0.62)) * k;
  return [tone(c2, 0.085, s2(0.8)), tone(c2, 0.14, s2(0.9)), tone(c2, 0.235, s2(1))];
}
const f$2 = (v) => String(Math.round(v * 100) / 100);
const escapeText = (s2) => s2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const poly = (...p2) => `M${p2.map(([x, y]) => `${f$2(x)} ${f$2(y)}`).join("L")}Z`;
const shape = (d2, fill, more = "") => `<path d="${d2}" fill="${fill}"${more}/>`;
const line$2 = (d2, color, w, more = "") => `<path d="${d2}" fill="none" stroke="${color}" stroke-width="${f$2(w)}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const halo = (d2, w = 1.75) => shape(d2, INK, ` stroke="${INK}" stroke-width="${f$2(w * 2)}" stroke-linejoin="round"`);
const image = (file, x, y, w, h2, more = "") => `<image href="${ART}${file}.webp" x="${f$2(x)}" y="${f$2(y)}" width="${f$2(w)}" height="${f$2(h2)}"${more}/>`;
const at = (x, y, body, scale = 1, more = "") => `<g transform="translate(${f$2(x)} ${f$2(y)})${scale === 1 ? "" : ` scale(${f$2(scale)})`}"${more}>${body}</g>`;
const label = (s2, x, y, size, color, weight = 700, anchor = "start") => `<text x="${f$2(x)}" y="${f$2(y + size * 0.35)}" font-size="${f$2(size)}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${escapeText(s2)}</text>`;
const svg = (w, h2, body, box = `0 0 ${w} ${h2}`) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h2}">${body}</svg>`;
const notched = (x, y, w, h2, r) => {
  const a2 = (X, Y) => `A${f$2(r)} ${f$2(r)} 0 0 0 ${f$2(X)} ${f$2(Y)}`;
  return `M${f$2(x + r)} ${f$2(y)}H${f$2(x + w - r)}${a2(x + w, y + r)}V${f$2(y + h2 - r)}${a2(x + w - r, y + h2)}H${f$2(x + r)}${a2(x, y + h2 - r)}V${f$2(y + r)}${a2(x + r, y)}Z`;
};
function frameImage(line1, ground, r = 15, w = 2.8, arcs = true) {
  const S2 = 80, i = 5, q2 = r * 0.44, arc = (x, y, sx, sy) => `<path d="M${x + sx * q2} ${y}A${q2} ${q2} 0 0 ${sx * sy > 0 ? 1 : 0} ${x} ${y + sy * q2}" fill="none" stroke="${line1}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`;
  const e2 = S2 - i, s2 = `<svg xmlns="http://www.w3.org/2000/svg" width="${S2}" height="${S2}"><path d="${notched(i, i, S2 - 2 * i, S2 - 2 * i, r)}" fill="${ground}" stroke="${INK}" stroke-width="${w + 3}"/><path d="${notched(i, i, S2 - 2 * i, S2 - 2 * i, r)}" fill="none" stroke="${line1}" stroke-width="${w}"/>${arcs ? arc(i, i, 1, 1) + arc(e2, i, -1, 1) + arc(i, e2, 1, -1) + arc(e2, e2, -1, -1) : ""}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(s2)}")`;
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
  if (r.sign) {
    const c2 = colorOf(r);
    return at(0, 0, r.sign.replaceAll("#C", c2).replaceAll("#B", field(c2)), 0.6);
  }
  const file = artOf(r);
  return !file ? label(initials(r.name), 0, r.slot === "curse" ? -1 : 0, 15, colorOf(r), 700, "middle") : r.slot === "curse" ? image(file, -12.5, -13.5, 25, 25) : image(file, -24, -27, 48, 54);
}
function relicSign(r, look = "plain") {
  const F2 = frameOf(r), c2 = colorOf(r), on = look === "on";
  if (r.slot === "fusion") return (look === "plain" ? "" : halo(F2.out, on ? 3.6 : 4.3) + shape(F2.out, "none", ` stroke="${on ? c2 : "#ffffff"}" stroke-width="${on ? 6 : 5}" stroke-linejoin="round"`)) + bareSign(r);
  return (look === "plain" ? halo(F2.out) : halo(F2.out, look === "on" ? 3.6 : 2.6 + 1.7) + shape(F2.out, "none", ` stroke="${on ? c2 : "#ffffff"}" stroke-width="${on ? 4.6 : 3.4}" stroke-linejoin="round"`) + (on ? shape(F2.out, INK, ` stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) : "")) + shape(F2.out, on ? c2 : field(c2)) + (on ? "" : shape(F2.ring, c2, ' fill-rule="evenodd"')) + (on ? `<g style="filter: brightness(.16)">${bareSign(r)}</g>` : bareSign(r));
}
function relicSvg(r, s2, look = "plain") {
  const w = Math.round(56 * s2), h2 = Math.round(62 * s2);
  return svg(w, h2, relicSign(r, look), "-28 -31 56 62");
}
const groupSign = (g, s2, x = -s2 / 2, y = -s2 / 2) => image(`g-${g}`, x, y, s2, s2);
const formSign = (g, s2) => g === "blood" || g === "thorns" ? image(`f-${g}`, -s2 / 2, -s2 / 2, s2, s2) : groupSign(g, s2 * 0.78);
const heroSpecial = (id) => `s-${id}`;
function preloadArt() {
  if (typeof Image === "undefined") return;
  const nos = Object.keys(RELIC_COLOR).map((n2) => three(Number(n2))), load = (names) => {
    for (const x of names) new Image().src = `${ART}${x}.webp`;
  };
  load([...nos.map((n2) => `i${n2}`), ...Object.values(CURSE_ART), ...["fall", "rush", "blood", "thorns"].map((g) => `g-${g}`), "f-blood", "f-thorns", ...["wanderer", "archer", "mage", "ninja", "burst"].map((x) => `s-${x}`), "m-hero", "m-chest", "m-boss"]);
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
  rarity: { simple: "Простой", rare: "Редкий", epic: "Эпический", legendary: "Легендарный", cursed: "Проклятый" },
  /** The same word said of an improvement of a weapon. */
  rarityUp: { simple: "Обычное", rare: "Редкое", epic: "Эпическое", legendary: "Легендарное", cursed: "Проклятое" },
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
function smooth(p2, closed, start) {
  const L = p2.length, get = (i) => closed ? p2[(i + L) % L] : p2[Math.max(0, Math.min(L - 1, i))];
  let o2 = start ? `M${n$1(p2[0][0])} ${n$1(p2[0][1])}` : "";
  for (let i = 0; i < (closed ? L : L - 1); i++) {
    const a2 = get(i - 1), b2 = get(i), c2 = get(i + 1), d2 = get(i + 2), t1 = Math.sqrt(Math.hypot(b2[0] - a2[0], b2[1] - a2[1])), t2 = Math.sqrt(Math.hypot(c2[0] - b2[0], c2[1] - b2[1])), t3 = Math.sqrt(Math.hypot(d2[0] - c2[0], d2[1] - c2[1]));
    const h1 = (k) => t1 < 0.01 ? b2[k] : (t1 * t1 * c2[k] - t2 * t2 * a2[k] + (2 * t1 * t1 + 3 * t1 * t2 + t2 * t2) * b2[k]) / (3 * t1 * (t1 + t2));
    const h2 = (k) => t3 < 0.01 ? c2[k] : (t3 * t3 * b2[k] - t2 * t2 * d2[k] + (2 * t3 * t3 + 3 * t3 * t2 + t2 * t2) * c2[k]) / (3 * t3 * (t3 + t2));
    o2 += `C${n$1(h1(0))} ${n$1(h1(1))} ${n$1(h2(0))} ${n$1(h2(1))} ${n$1(c2[0])} ${n$1(c2[1])}`;
  }
  return o2 + (closed ? "Z" : "");
}
function stroke(s2) {
  let run = [], o2 = "", first = true;
  for (const q2 of s2.split(" ")) {
    const cut = q2.endsWith("!"), [x, y] = (cut ? q2.slice(0, -1) : q2).split(",").map(Number);
    run.push([x, y]);
    if (cut && run.length > 1) {
      o2 += smooth(run, false, first);
      first = false;
      run = [[x, y]];
    }
  }
  return run.length > 1 ? o2 + smooth(run, false, first) : o2;
}
const oval = (w) => smooth([[0.5, 0], [0.86, 9], [1, 34], [0.99, 68], [0.85, 92], [0.5, 100], [0.14, 92], [0, 66], [0.01, 32], [0.15, 8]].map(([a2, y]) => [a2 * w, y]), true, true);
const ring$1 = (x, y) => `M${x - 14} ${y}A14 19 0 1 0 ${x + 14} ${y}A14 19 0 1 0 ${x - 14} ${y}Z`;
const made$1 = /* @__PURE__ */ new Map();
function glyph(c2) {
  let d2 = made$1.get(c2);
  if (d2 === void 0) {
    const [w, ...s2] = G[c2];
    made$1.set(c2, d2 = s2.map((q2) => q2 === "O" ? oval(w) : q2 === "%" ? ring$1(14, 20) + ring$1(66, 80) : stroke(q2)).join(""));
  }
  return d2;
}
const caps = (s2) => s2.toUpperCase();
const drawn = (s2) => [...caps(s2)].every((c2) => c2 in G);
const digit = (c2) => c2 >= "0" && c2 <= "9";
function letterWidth(s2, h2, tab = false, gap = GAP) {
  let w = -gap;
  for (const c2 of caps(s2)) w += (tab && digit(c2) ? TAB : G[c2]?.[0] ?? 62) + gap;
  return Math.max(0, w * h2) / 100;
}
function letters(s2, x, y, h2, color, o2 = {}) {
  const w = letterWidth(s2, h2, o2.tab, o2.gap), k = h2 / 100, line2 = (o2.line ?? Math.max(1.7, h2 * 0.115)) / k, x0 = x - (o2.anchor === "middle" ? w / 2 : o2.anchor === "end" ? w : 0);
  const fade = o2.opacity !== void 0 ? ` opacity="${o2.opacity}"` : "";
  if (!drawn(s2)) {
    const t = escapeText(s2), size = Math.min(h2 * 1.36, h2 * 1.36 * w / Math.max(1, s2.length * h2 * 0.86));
    return `<text x="${n$1(x0 + w / 2)}" y="${n$1(y + size * 0.35)}" font-size="${n$1(size)}" font-weight="700" fill="${color}" text-anchor="middle"${o2.halo ? ` stroke="${INK}" stroke-width="${n$1(o2.halo * 2)}" stroke-linejoin="round" paint-order="stroke"` : ""}${fade}>${t}</text>`;
  }
  let at2 = 0, d2 = "";
  for (const c2 of caps(s2)) {
    const cw = G[c2][0], tab = o2.tab && digit(c2), p2 = glyph(c2);
    if (p2) d2 += `<path transform="translate(${n$1(at2 + (tab ? (TAB - cw) / 2 : 0))} 0)" d="${p2}"/>`;
    at2 += (tab ? TAB : cw) + (o2.gap ?? GAP);
  }
  const g = (c2, sw) => `<g stroke="${c2}" stroke-width="${n$1(sw)}">${d2}</g>`;
  return `<g transform="translate(${n$1(x0)} ${n$1(y - h2 / 2)}) scale(${Math.round(k * 1e4) / 1e4})" fill="none" stroke-linecap="round" stroke-linejoin="round"${fade}><desc>${escapeText(s2)}</desc>${o2.halo ? g(INK, line2 + 2 * o2.halo / k) : ""}${g(color, line2)}</g>`;
}
function lettersSvg(s2, h2, color, max = Infinity, o2 = {}) {
  const fit = Math.min(h2, h2 * max / Math.max(1, letterWidth(s2, h2, o2.tab, o2.gap))), w = Math.ceil(letterWidth(s2, fit, o2.tab, o2.gap)) + 6, H = Math.ceil(fit * 1.1) + 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-3} ${-H / 2} ${w} ${H}" width="${w}" height="${H}">${letters(s2, 0, 0, fit, color, { ...o2, anchor: "start" })}</svg>`;
}
const SIZE = {
  bar: 340,
  cellW: 58,
  cellH: 78,
  step: 84,
  /** Weapons at the lower edge. */
  arm: 94,
  itemX: 47,
  itemY: 52,
  cols: 7,
  map: 232,
  mapH: 212,
  mapDeep: 11
};
const f$1 = (v) => String(Math.round(v * 10) / 10);
const levelSign = (n2) => at(0, 0, halo(HEX.out, 1.9) + shape(HEX.out, field(TEAL, 0.129)) + shape(HEX.ring, TEAL, ' fill-rule="evenodd"'), 1.6) + letters(String(n2), 0, 0, n2 > 99 ? 20 : 25, BONE, { anchor: "middle", line: 3 });
function frameBar(w, h2, parts2, back2, frame2, r, lw, gap) {
  const d2 = notched(0, 0, w, h2, r), x = gap, W = w - 2 * gap;
  const q2 = Math.max(1, r - 2.4), top = gap, low = h2 - gap;
  let o2 = shape(d2, INK, ` stroke="${INK}" stroke-width="${f$1(lw + 4.6)}"`) + shape(notched(x, gap, W, h2 - 2 * gap, q2), back2);
  for (const [a2, b2, c2] of parts2) if (b2 > a2) {
    const x0 = f$1(x + a2 * W), x1 = f$1(x + b2 * W), l = a2 <= 0 && (b2 - a2) * W > 2 * q2 ? q2 : 0, e2 = b2 >= 1 && (b2 - a2) * W > 2 * q2 ? q2 : 0, bite = (X, Y, R) => R > 0 ? `A${f$1(R)} ${f$1(R)} 0 0 0 ${f$1(X)} ${f$1(Y)}` : "";
    o2 += shape(`M${f$1(Number(x0) + l)} ${top}H${f$1(Number(x1) - e2)}${bite(Number(x1), top + e2, e2)}V${f$1(low - e2)}${bite(Number(x1) - e2, low, e2)}H${f$1(Number(x0) + l)}${bite(Number(x0), low - l, l)}V${f$1(top + l)}${bite(Number(x0) + l, top, l)}Z`, c2);
  }
  return o2 + shape(d2, "none", ` stroke="${frame2}" stroke-width="${lw}"`);
}
const HP = { frame: "#ff7a62", fill: "#d8503c", back: "#3b1712", lowFrame: "#ffc2b0", lowFill: "#e8412f", lowBack: "#3a0d12" };
function healthBar(hp, max, shield) {
  const low = hp < max * 0.4, w = SIZE.bar, all = Math.max(1, max, hp + shield), a2 = hp / all, b2 = Math.min(1, (hp + shield) / all), h2 = low ? 34 : 30, W = w - 8.4;
  let o2 = frameBar(w, h2, [[0, a2, low ? HP.lowFill : HP.fill], [a2, b2, BONE]], low ? HP.lowBack : HP.back, low ? HP.lowFrame : HP.frame, 6, 2.6, 4.2);
  if (shield >= 1 && b2 > a2) {
    const wide = letterWidth(`+${Math.round(shield)}`, 12.5);
    o2 += shape(`M${f$1(4.2 + a2 * W - 0.8)} 4.2h1.6v${f$1(h2 - 8.4)}h-1.6Z`, INK);
    if ((b2 - a2) * W >= wide + 6) o2 += letters(`+${Math.round(shield)}`, 4.2 + (a2 + b2) / 2 * W, h2 / 2, 12.5, INK, { anchor: "middle", line: 2.2 });
  }
  const now = String(Math.ceil(hp)), nh = low ? 19.5 : 18;
  o2 += letters(now, 14, h2 / 2, nh, BONE, { halo: 2, line: 2.9 }) + letters(`/${Math.round(max)}`, 14 + letterWidth(now, nh) + 9, h2 / 2 + 1.5, 12.5, BONE, { halo: 1.8, line: 1.8 });
  return at(0, low ? -2 : 0, o2);
}
const xpBar = (share) => frameBar(SIZE.bar, 11, [[0, share, TEAL]], field(TEAL, 0.129), mix(TEAL, INK, 0.12), 3.6, 2, 2.6);
const ARROW$1 = "M-10 -6L3 -6L12 0L3 6L-10 6L-5 0Z";
function dashes(n2, max, rest) {
  let o2 = "";
  for (let i = 0; i < max; i++) {
    let b2 = halo(ARROW$1, 1.9) + shape(ARROW$1, i < n2 ? TEAL : "#223049");
    if (i === n2 && rest > 0) {
      const x = -10 + 22 * rest;
      b2 += shape(x <= 3 ? `M-10 -6H${f$1(x)}V6H-10L-5 0Z` : `M-10 -6L3 -6L${f$1(x)} ${f$1(-6 + (x - 3) / 9 * 6)}V${f$1(6 - (x - 3) / 9 * 6)}L3 6L-10 6L-5 0Z`, mix(TEAL, INK, 0.36));
    }
    o2 += at(10 + i * 25, 0, b2);
  }
  return o2 + letters(KEYS.dash, max * 25 + 5, 0, 10.5, BONE, { halo: 2 });
}
const RUN = ((w, h2, r) => {
  const a2 = (x, y) => `A${r} ${r} 0 0 0 ${x} ${y}`;
  return `M${w / 2} ${h2}H${r}${a2(0, h2 - r)}V${r}${a2(r, 0)}H${w - r}${a2(w, r)}V${h2 - r}${a2(w - r, h2)}Z`;
})(SIZE.cellW, SIZE.cellH, 7);
function cell(pic, key, color, cd01, left, again = false) {
  const W = SIZE.cellW, H = SIZE.cellH, d2 = notched(0, 0, W, H, 7), on = again || cd01 <= 0, dim = mix(color, "#10131f", 0.62), c2 = on ? color : dim, sign2 = at(W / 2, 28, pic);
  let o2 = again ? shape(notched(-6, -6, W + 12, H + 12, 8), INK) + shape(notched(-3, -3, W + 6, H + 6, 8), INK, ` stroke="#ffffff" stroke-width="2.8"`) : shape(d2, INK, ` stroke="${INK}" stroke-width="7.4"`);
  o2 += shape(d2, again ? color : on ? field(color, 0.129) : "#10131f") + (on ? sign2 : `<g opacity=".2">${sign2}</g>`);
  if (again) return o2 + line$2(`M0 56H${W}`, INK, 2.2) + letters(key, W / 2, 67.2, 11.5, field(color, 0.129), { anchor: "middle", line: 2 });
  o2 += line$2(`M0 56H${W}`, c2, 2.6) + shape(d2, "none", ` stroke="${c2}" stroke-width="3"`) + letters(key, W / 2, 67.2, 11.5, on ? mix(color, "#ffffff", 0.55) : mix(color, "#10131f", 0.42), { anchor: "middle", line: 2 });
  if (!on) o2 += line$2(RUN, color, 3.2, ` pathLength="100" stroke-dasharray="${f$1((1 - cd01) * 100)} 200"${cd01 >= 0.995 ? ' opacity="0"' : ""}`) + letters(String(Math.max(1, Math.ceil(left))), W / 2, 28, 29, BONE, { anchor: "middle", halo: 2.4, line: 3.2 });
  return o2;
}
function armCell(a2) {
  const W = SIZE.cellW, H = SIZE.cellH, d2 = notched(0, 0, W, H, 7);
  if (!a2) return `<g opacity=".62">${shape(d2, INK, ` stroke="${INK}" stroke-width="6.6"`)}${shape(d2, "#10131f", ` stroke="#4d5672" stroke-width="2.4"`)}${line$2(`M${W / 2} 29V49M${W / 2 - 10} 39H${W / 2 + 10}`, "#4d5672", 3)}</g>`;
  let o2 = a2.evolved ? shape(notched(-5.6, -5.6, W + 11.2, H + 11.2, 8), INK, ` stroke="${INK}" stroke-width="3.4"`) + shape(notched(-4, -4, W + 8, H + 8, 8), "none", ' stroke="#fff3d2" stroke-width="2.8"') + shape(d2, INK, ` stroke="${INK}" stroke-width="4.4"`) : shape(d2, INK, ` stroke="${INK}" stroke-width="7.4"`);
  o2 += shape(d2, field(a2.color, 0.129)) + at(W / 2, 28.4, a2.sign, 0.84) + line$2(`M0 56H${W}`, a2.color, 2.6) + shape(d2, "none", ` stroke="${a2.color}" stroke-width="3"`);
  if (a2.second) {
    const r = 7;
    o2 += line$2(`M${W / 2} 0H${W - r}A${r} ${r} 0 0 0 ${W} ${r}V${H - r}A${r} ${r} 0 0 0 ${W - r} ${H}H${W / 2}`, a2.second, 3) + line$2(`M${W / 2} 56H${W}`, a2.second, 2.6);
  }
  return o2 + letters(a2.rank, W / 2, 67.2, 11.5, mix(a2.color, "#ffffff", 0.55), { anchor: "middle", line: 2.2 });
}
const cellPicture = (file) => image(file, -26, -26, 52, 52);
const clockText = (s2) => {
  const t = Math.max(0, Math.floor(s2));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
function bossBar(hp01, last) {
  const b2 = Math.max(hp01, last);
  return frameBar(520, 16, [[0, hp01, "#d42b48"], [hp01, b2, BONE]], "#33101b", "#ff5f74", 5, 2.4, 3.4);
}
function coins(gold2) {
  const star = "M0 -8.6L2.1 -2.1L8.6 0L2.1 2.1L0 8.6L-2.1 2.1L-8.6 0L-2.1 -2.1Z";
  return at(166, 0, `<circle r="14.6" fill="${INK}"/><circle r="11.4" fill="${field(GOLD)}" stroke="${GOLD}" stroke-width="2.8"/>${shape(star, GOLD)}`) + letters(spaced(gold2), 144, 0, 19, BONE, { anchor: "end", halo: 2.4, line: 2.6, tab: true });
}
function itemPlace(n2) {
  const c2 = SIZE.cols;
  return n2 < 2 * c2 ? [Math.floor(n2 / 2), n2 % 2] : [(n2 - 2 * c2) % c2, 2 + Math.floor((n2 - 2 * c2) / c2)];
}
const itemRows = (n2) => n2 <= 1 ? n2 : n2 <= 14 ? 2 : 2 + Math.ceil((n2 - 14) / SIZE.cols);
const itemSign = (d2, fresh) => relicSign(d2, fresh ? "fresh" : "plain");
function mapFit(I) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const p2 of I.rim) {
    x0 = Math.min(x0, p2.x);
    x1 = Math.max(x1, p2.x);
    z0 = Math.min(z0, p2.z);
    z1 = Math.max(z1, p2.z);
  }
  const k = Math.min((SIZE.map - 8) / (x1 - x0), (SIZE.mapH - 8) / (z1 - z0));
  return { k, x: SIZE.map / 2 - (x0 + x1) / 2 * k, y: SIZE.mapH / 2 - (z0 + z1) / 2 * k };
}
const onMap = (F2, p2) => [F2.x + p2.x * F2.k, F2.y + p2.z * F2.k];
const MAP_LINE = "#a9cfee", MAP_GROUND = field(MAP_LINE, 0.135), MAP_DIM = mix(MAP_LINE, MAP_GROUND, 0.45);
function islandSvg(I, F2) {
  const p2 = I.rim.map((q2) => onMap(F2, q2)), D = SIZE.mapDeep, d2 = poly(...p2), low = poly(...p2.map(([x, y]) => [x, y + D])), side = mix(MAP_GROUND, INK, 0.35);
  const wall = p2.map(([x, y], i) => {
    const [u, v] = p2[(i + 1) % p2.length];
    return poly([x, y], [u, v], [u, v + D], [x, y + D]);
  }).join("");
  let o2 = halo(low, 3) + halo(wall, 3) + halo(d2, 3.4) + shape(low, side) + shape(wall, side) + shape(d2, MAP_GROUND);
  const mid = SIZE.mapH / 2;
  o2 += line$2(p2.filter(([, y], i) => i % 4 === 0 && y > mid).map(([x, y]) => `M${f$1(x)} ${f$1(y + 3)}v${D - 4}`).join(""), MAP_DIM, 1.6) + line$2(d2, MAP_LINE, 2.6);
  return o2;
}
const mark = (file) => image(file, -18, -18, 36, 36);
const MARK = { chest: mark("m-chest"), hero: mark("m-hero"), boss: mark("m-boss") };
const healthKey = (v) => `${Math.ceil(v.hp)}|${Math.round(v.maxHp)}|${Math.round(v.shield)}|${Math.round(v.hp / Math.max(1, v.maxHp) * 340)}`;
const FREE_COLOR = "#a5ec6c";
const LID = "M-9.5 -4.5L-7.6 -11.2H7.6L9.5 -4.5Z", BOX = "M-9.5 -1H9.5V8.6H-9.5Z", RING = 17.2;
const FREE_MARK = `<circle r="${RING}" fill="${INK}" fill-opacity=".72" stroke="${INK}" stroke-width="6.4"/><circle r="${RING}" fill="none" stroke="${FREE_COLOR}" stroke-width="2.6"/><path d="${LID}${BOX}" fill="${FREE_COLOR}" stroke="${FREE_COLOR}" stroke-width="1.4" stroke-linejoin="round"/><path d="M-2.4 -1V3.4H2.4V-1Z" fill="${INK}"/>`;
const FREE_CSS = `
.rx-free > i { position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; box-sizing: border-box; border: 2.5px solid ${FREE_COLOR}; border-radius: 50%; opacity: 0; animation: rx-free 1.8s ease-out infinite; }
@keyframes rx-free { 0% { transform: scale(.85); opacity: .9; } 70%, 100% { transform: scale(1.5); opacity: 0; } }
.rx-calm .rx-free > i { animation: none; }
`;
const PLACE_COLOR = { altar: "#5affb4", exit: "#8fe9ff", trader: "#ff5a6c", forge: "#ffa14a", trial: "#ffe27a" };
const sign = (d2, color, cut = "") => `<path d="${d2}" fill="${color}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/>${cut ? `<path d="${cut}" fill="${INK}"/>` : ""}`;
const ring = (color) => `<circle r="17.2" fill="${INK}" fill-opacity=".78" stroke="${INK}" stroke-width="6.4"/><circle r="17.2" fill="none" stroke="${color}" stroke-width="2.6"/>`;
const { altar, exit, trader, forge, trial } = PLACE_COLOR;
const PLACE_MARK = {
  /** A crystal over its stone, as it stands on the island. */
  altar: sign("M0 -16L6.5 -6L0 4L-6.5 -6ZM-9 7H9L11.5 14H-11.5Z", altar),
  /** The way down: an arrow into the pit. It appears when the pit opens, in a ring that breathes. */
  exit: ring(exit) + `<path d="M-3 -11H3V-2H8.5L0 7.5L-8.5 -2H-3ZM-9 9.4H9V12H-9Z" fill="${exit}"/>`,
  /** A horned head. */
  trader: sign("M-13 -14C-12 -7 -9 -5.5 -7 -5.5C-3 -8 3 -8 7 -5.5C9 -5.5 12 -7 13 -14C16.5 -6 13.5 0 10 2C9 9 4.5 13.5 0 14.5C-4.5 13.5 -9 9 -10 2C-13.5 0 -16.5 -6 -13 -14Z", trader, "M-6.5 0.5L-1.6 3.4L-5.4 5ZM6.5 0.5L1.6 3.4L5.4 5Z"),
  /** An anvil. */
  forge: sign("M-16 -9H-7V-11H14V-5C9 -5 6 -2.5 5 1.5V5.5H10V12H-9V5.5H-4V1.5C-5 -1.5 -13 -2 -16 -9Z", forge),
  /** Two crossed blades. */
  trial: sign("M-14 -14L-8.5 -13L0 -4L8.5 -13L14 -14L13 -8.5L4 0L9.2 5.2L11.6 2.8L14 5.2L11.4 7.8L15 11.4L11.4 15L7.8 11.4L5.2 14L2.8 11.6L5.2 9.2L0 4L-5.2 9.2L-2.8 11.6L-5.2 14L-7.8 11.4L-11.4 15L-15 11.4L-11.4 7.8L-14 5.2L-11.6 2.8L-9.2 5.2L-4 0L-13 -8.5Z", trial)
};
const CHESTS = { chest: MARK.chest, free: FREE_MARK, trader: PLACE_MARK.trader, forge: PLACE_MARK.forge, trial: PLACE_MARK.trial };
function mapMarks(v) {
  const chest = (free) => v.chests.filter((c2) => c2.kind === "free" === free).map((c2) => ({ k: c2.kind, m: CHESTS[c2.kind], x: c2.x, z: c2.z, alive: free }));
  return [
    ...chest(false),
    ...v.altars.map((a2) => ({ k: "altar", m: PLACE_MARK.altar, x: a2.x, z: a2.z, alive: a2.lit })),
    ...chest(true),
    ...v.exit ? [{ k: "exit", m: PLACE_MARK.exit, x: v.exit.x, z: v.exit.z, alive: true }] : [],
    ...v.boss ? [{ k: "boss", m: MARK.boss, x: v.boss.x, z: v.boss.z, alive: false }] : []
  ];
}
const MAP_CSS = `
.rx-breath > i { position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; box-sizing: border-box; border: 2.5px solid var(--mark); border-radius: 50%; opacity: 0; animation: rx-free 1.8s ease-out infinite; }
.rx-calm .rx-breath > i { animation: none; }
`;
const YOU = [
  [/(^|[^а-яё])(П|п)родержись(?![а-яё])/g, "$1$2родержитесь"],
  [/(^|[^а-яё])(В|в)ыбери(?![а-яё])/g, "$1$2ыберите"],
  [/(^|[^а-яё])(В|в)ыходи(?![а-яё])/g, "$1$2ыходите"],
  [/(^|[^а-яё])(В|в)ойди(?![а-яё])/g, "$1$2ойдите"],
  [/(^|[^а-яё])(П|п)рыгай(?![а-яё])/g, "$1$2рыгайте"],
  [/(^|[^а-яё])(П|п)рыгни(?![а-яё])/g, "$1$2рыгните"],
  [/забрала тебя/g, "забрала вас"]
];
const BOB = [
  [/^Всё, что упало, облагается налогом$/, "Казино всегда в выигрыше"],
  [/Сборщик налогов [—–] печать/, "Удачливый Боб: удар сверху"],
  [/Сборщик налогов [—–] опись имущества/, "Удачливый Боб: цепь"],
  [/Сборщик налогов/g, "Удачливый Боб"],
  [/Сборщика налогов/g, "Удачливого Боба"]
];
function words(s2) {
  if (!s2) return s2;
  let t = s2;
  for (const [a2, b2] of [...BOB, ...YOU]) t = t.replace(a2, b2);
  return t.replace(/ [—–] и /g, ", и ").replace(/ [—–] или /g, " или ").replace(/ [—–] /g, ": ").replace(/[—–]/g, "-").replace(/ → /g, ", взамен ");
}
const GONE = "";
const LINES = [
  // ---- the floor
  [/^Давление Бездны/, GONE],
  [/^Жадность Бездны утихла/, GONE],
  [/^Орда расступается/, GONE],
  [/^Земля дрожит…/, "Скоро выйдет босс. Успейте открыть сундуки."],
  [/^Корни шевелятся/, "Скоро выйдет босс. Успейте открыть сундуки."],
  [/^Конец времён: остров рушится! Сразите (.+), пока есть земля\.$/, "Остров рушится. Скорее победите $1."],
  [/^Мир рушится [—–] сразите (.+)$/, "Остров рушится: победите $1"],
  // the way down has a line that stays (below) and a mark on the map: no second line about the same
  [/мир рушится! Прыгайте в провал|^Мир рушится! |^Пустота пожирает остров/, GONE],
  [/^(?:Мир рушится|Пустота жжёт) [—–] прыгайте в провал!?$/, "Прыгайте в провал"],
  [/^Мир рушится [—–] портал ведёт домой, провал глубже$/, "Портал ведёт домой, провал ведёт глубже"],
  [/^Пустота жжёт [—–] в портал или в провал!$/, "Скорее в портал или в провал"],
  // ---- the fall
  [/^Падение: WASD/, "WASD: лететь в сторону. C: падать быстрее. Облетайте камни."],
  [/^Развилка: /, "Жёлтый путь: монеты. Красный путь: камни и предмет."],
  // ---- altars
  [/^Алтарь силы просыпается/, "Стойте в круге алтаря и получите усиление."],
  [/^Алтарь силы: (\d+)% · .*/, "Алтарь: $1%. Не выходите из круга."],
  [/^Алтарь силы: /, GONE],
  // ---- guards
  [/уходит под землю/, "Босс под землёй. Выбегайте из круга."],
  [/^Колокол гудит [—–] Колокольщик оглушён!/, "Колокольщик оглушён. Бейте: урон +50%."],
  [/^Подзвонки!/, GONE],
  [/^Колокольщик повержен!/, GONE],
  [/^Охотник сам стал добычей/, GONE],
  [/^Сборщик налогов ест/, "Боб ест монеты с земли. Убейте его, и они вернутся."],
  [/^Опись имущества!/, "Рывок рвёт цепь."],
  [/^Налог взыскан: (.+) золота\.$/, "Боб забрал $1 монет."],
  [/^Взыскать нечего/, GONE],
  [/^Сборщик налогов (?:лопнул|уволен)/, GONE],
  // ---- the last king
  [/^Последний король спускается/, GONE],
  [/^Король подавляет исцеление: лечение ×0,4$/, "Пока король жив, лечение слабее на 60%."],
  [/^Король распахивает сокровищницу!$/, GONE],
  [/^Последний король пал!/, GONE],
  [/^Луч короны!/, "Перепрыгивайте луч короны."],
  [/^Корона покидает короля!/, "Разбейте корону: король будет оглушён."],
  [/^Корона расколота!/, "Король оглушён. Бейте."],
  // ---- the mother
  [/^Земля вздувается: Мать/, GONE],
  [/^Утроба разорвана!/, "Бейте в сердце у неё за спиной."],
  [/^Вы на спине у Матери/, "Вы на её спине. Бейте: урон выше."],
  [/^Мать тысячи детей мертва!/, GONE],
  [/^Панцирь закрыт: переждите атаку$/, "Панцирь закрыт. Подождите."],
  // ---- the new system (core/arsenal)
  [/^Последний рубеж · 2 с$/, "Последний рубеж спас вас: 2 с вас нельзя ранить."],
  [/^Догони и победи курьера за 25 с$/, "Догоните и убейте курьера за 25 с."],
  [/^Победи мимика за 25 с$/, "Убейте мимика за 25 с."],
  [/^Нужно монет · (\d+)$/, "Не хватает монет: нужно $1."],
  [/^Испытание завершено$/, "Время вышло. Награды нет."],
  [/^Мини-босс · /, "Убейте мини-босса: он оставит бесплатный сундук."]
];
function line$1(s2) {
  for (const [a2, b2] of LINES) {
    const m = a2.exec(s2);
    if (m) return words(b2.replace("$1", m[1] ?? ""));
  }
  return words(s2.replace(/^E · (.)/, (_, c2) => `E: ${c2.toLowerCase()}`).replace(/ · /g, ", "));
}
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
const NOTE = { most: 3, pitch: 110, low: 94, under: 320, lines: 140, least: 4.5, hurry: 3, beside: 0.8, out: 160 };
const noteRoom = (height, rows) => Math.max(1, Math.min(NOTE.most, Math.floor((height / hudScale(height) - NOTE.under - NOTE.lines - NOTE.low - (Math.max(rows, 1) - 1) * SIZE.itemY) / NOTE.pitch)));
const hudScale = (height) => Math.max(0.85, height / 1080);
class FightHud {
  constructor(layer) {
    __publicField(this, "root");
    __publicField(this, "left");
    __publicField(this, "mid");
    __publicField(this, "right");
    __publicField(this, "corner");
    __publicField(this, "low");
    __publicField(this, "parts");
    __publicField(this, "keys", /* @__PURE__ */ new Map());
    __publicField(this, "cells", []);
    __publicField(this, "map");
    __publicField(this, "marks");
    __publicField(this, "hero");
    __publicField(this, "hunt");
    __publicField(this, "trial");
    __publicField(this, "trialScore");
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
    __publicField(this, "arms", []);
    __publicField(this, "bossLag", 1);
    __publicField(this, "k", 0);
    __publicField(this, "wide", -1);
    this.layer = layer;
    this.root = h("div", "rx-hud", layer);
    this.left = h("div", "rx-hud-l", this.root);
    this.mid = h("div", "rx-hud-m", this.root);
    this.right = h("div", "rx-hud-r", this.root);
    this.corner = h("div", "rx-hud-c", this.root);
    this.low = h("div", "rx-hud-b", this.root);
    const part2 = (parent, x, y, cls = "") => {
      const e2 = h("div", `rx-p ${cls}`, parent);
      e2.style.left = `${x}px`;
      e2.style.top = `${y}px`;
      return e2;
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
      island: part2(this.right, -264, 28, "rx-island"),
      coins: part2(this.right, -212, 266)
    };
    this.map = this.parts.island;
    h("div", "rx-land", this.map);
    this.marks = h("div", "rx-marks", this.map);
    this.trial = h("div", "rx-trial", this.map);
    this.trialScore = part2(this.mid, -158, 111, "rx-trial-score");
    this.hero = h("div", "rx-mark rx-me", this.map);
    this.hunt = h("div", "rx-mark rx-hunt", this.map);
    this.hunt.innerHTML = svg(48, 48, '<path d="M0 -21L20 0L0 21L-20 0Z" fill="currentColor" stroke="#18162d" stroke-width="4"/><path d="M0 -9V3M0 6V10" stroke="#18162d" stroke-width="6"/>', "-24 -24 48 48");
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
  /** `items`: whatever has a sign in the corner, the finds of the new system too. */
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
    const b2 = v.boss;
    this.root.classList.toggle("rx-fight", !!b2);
    if (b2) {
      this.bossLag = b2.hp01 > this.bossLag || !this.keys.get("boss") ? b2.hp01 : Math.max(b2.hp01, this.bossLag - 22e-4);
      this.once("boss", b2.name, () => {
        P2.boss.innerHTML = svg(600, 28, letters(line$1(b2.name), 0, 0, 15.5, BONE, { anchor: "middle", halo: 2.3 }), "-300 -14 600 28");
      });
      this.once("bossHp", `${Math.round(b2.hp01 * 520)}|${Math.round(this.bossLag * 520)}`, () => {
        P2.bossBar.innerHTML = svg(530, 26, bossBar(b2.hp01, this.bossLag), "-5 -5 530 26");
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
      const d2 = v.items[i], fresh = this.isFresh(d2.id);
      let q2 = this.itemEls.get(d2.id);
      if (q2 && q2.fresh === fresh && q2.at === i) continue;
      if (!q2) {
        const el2 = h("div", "rx-item", this.items);
        el2.dataset.k = `item:${d2.id}`;
        this.itemEls.set(d2.id, q2 = { el: el2, fresh, at: -1 });
      }
      if (q2.at !== i) {
        const [c2, row2] = itemPlace(i);
        q2.at = i;
        q2.el.style.right = `${c2 * SIZE.itemX}px`;
        q2.el.style.bottom = `${row2 * SIZE.itemY}px`;
      }
      q2.fresh = fresh;
      q2.el.classList.toggle("rx-item-in", d2.id === this.landed);
      q2.el.innerHTML = svg(54, 60, itemSign(d2, fresh), "-27 -30 54 60");
    }
    if (this.itemEls.size > v.items.length) {
      for (const [id, q2] of this.itemEls) if (!v.items.some((d2) => d2.id === id)) {
        q2.el.remove();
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
    let c2 = this.cells[i];
    if (!c2) {
      const root = h("div", "rx-cell", this.left);
      root.style.setProperty("--i", String(i));
      c2 = { root, art: h("div", "", root), last: "", ready: true };
      h("i", "", root);
      this.cells.push(c2);
    }
    c2.root.classList.remove("rx-off");
    const ready = cd01 <= 0, q2 = Math.round(cd01 * 90), key2 = `${id}|${again}|${ready}|${ready ? 0 : q2}|${ready ? 0 : Math.ceil(left)}`;
    if (key2 === c2.last) return;
    if (ready && !c2.ready && c2.last.startsWith(`${id}|`)) {
      const root = c2.root;
      root.classList.add("rx-flash");
      window.setTimeout(() => root.classList.remove("rx-flash"), FLASH_MS);
    }
    c2.last = key2;
    c2.ready = ready;
    c2.art.innerHTML = svg(74, 94, cell(pic, key, color, ready ? 0 : cd01, left, again), "-8 -8 74 94");
  }
  /** The weapons at the lower edge (Sergei, 29 December 2026: «оружие нужно отображать снизу»). Null = this mode has none. A new or a stronger one flashes. */
  showArms(list) {
    this.once("arms", list ? list.map((a2) => a2 ? `${a2.color}${a2.rank}${a2.evolved}${a2.second}${a2.sign.length}` : "-").join("|") : "", () => {
      const was = this.arms;
      this.arms = list ? list.map((a2) => a2 ? `${a2.color}${a2.rank}` : "") : [];
      this.low.textContent = "";
      this.layer.style.setProperty("--arms", list ? "1" : "0");
      list?.forEach((a2, i) => {
        const e2 = h("div", "rx-arm", this.low);
        e2.style.left = `${(i - (list.length - 1) / 2) * SIZE.arm}px`;
        e2.dataset.k = a2 ? "arm" : "arm:free";
        h("div", "", e2).innerHTML = svg(74, 94, armCell(a2), "-8 -8 74 94");
        h("i", "", e2);
        if (a2 && was.length > 0 && was[i] !== this.arms[i]) {
          e2.classList.add("rx-flash");
          window.setTimeout(() => e2.classList.remove("rx-flash"), FLASH_MS);
        }
      });
    });
  }
  /** The map: `island` changes with the floor, the marks a few times a second (mapMarks.ts). */
  showMap(v, island, floorKey) {
    this.map.classList.toggle("rx-off", !v);
    this.trial.hidden = !v?.trial;
    this.hunt.style.display = v?.hunt ? "block" : "none";
    this.trialScore.hidden = !v?.trial && !v?.hunt;
    if (!v) return;
    this.once("island", floorKey, () => {
      this.island = island();
      this.fit = mapFit(this.island);
      this.map.firstElementChild.innerHTML = svg(SIZE.map + 8, SIZE.mapH + 20, islandSvg(this.island, this.fit), `-4 -4 ${SIZE.map + 8} ${SIZE.mapH + 20}`);
    });
    const list = mapMarks(v).map((q2) => ({ ...q2, at: onMap(this.fit, q2) })), small = list.length > 6;
    const put2 = (e2, x2, y2, turn2 = "") => {
      e2.style.transform = `translate(${x2.toFixed(1)}px, ${y2.toFixed(1)}px)${turn2}`;
    };
    if (v.hunt) {
      const t = v.hunt, [hx, hz] = onMap(this.fit, t), distance = Math.round(Math.hypot(t.x - v.hero.x, t.z - v.hero.z));
      put2(this.hunt, hx, hz);
      this.hunt.style.color = this.trialScore.style.color = t.courier ? "#63ffcb" : "#ff91ad";
      this.trialScore.textContent = (t.courier ? "Курьер" : "Мимик") + " · " + distance + " м · " + t.seconds + " с";
    }
    if (v.trial) {
      const t = v.trial, [cx, cy] = onMap(this.fit, t), radius = t.radius * this.fit.k;
      this.trial.style.width = this.trial.style.height = 2 * radius + "px";
      put2(this.trial, cx - radius, cy - radius);
      this.trialScore.textContent = (t.inside ? "В круге" : "Вернитесь в круг") + " · " + t.kills + "/12 · " + t.seconds + " с";
      this.trialScore.style.color = this.trial.style.color = t.inside ? "#80ffda" : "#ffe27a";
    }
    this.hero.classList.toggle("rx-trial-hero", !!v.trial);
    this.once("marks", list.map((q2) => `${q2.k}${q2.alive ? "!" : ""}${q2.k === "boss" ? "" : q2.at.map((x2) => x2.toFixed(0)).join()}`).join(";"), () => {
      this.marks.textContent = "";
      for (const q2 of list) {
        const e2 = h("div", "rx-mark", this.marks);
        e2.dataset.k = q2.k;
        e2.innerHTML = svg(48, 48, q2.m, "-24 -24 48 48");
        if (q2.k === "boss") this.bossMark = e2;
        if (q2.alive) {
          e2.classList.add(q2.k === "free" ? "rx-free" : "rx-breath");
          if (q2.k === "exit" || q2.k === "altar") e2.style.setProperty("--mark", PLACE_COLOR[q2.k]);
          h("i", "", e2);
        }
        put2(e2, q2.at[0], q2.at[1], !small || q2.k === "boss" || q2.k === "exit" ? "" : q2.k === "free" ? " scale(.82)" : q2.k === "chest" ? " scale(.64)" : " scale(.78)");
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
  /** A find or a set of the new system: `line` says what it gives now. */
  note(id, icon, name, line2, score, color, fresh = "") {
    this.say({ id, icon, name, line: line2, score, color, tint: color, key: "", fresh });
  }
  /** Its icon in the corner is bright while its note is there. */
  isFresh(id) {
    if (id === this.fresh) return true;
    for (const q2 of this.notes) if (q2.n.fresh === id) return true;
    return false;
  }
  say(n2) {
    const on = this.notes.find((q2) => q2.n.id === n2.id), k = this.wait.findIndex((q2) => q2.id === n2.id);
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
    const soon = this.wait.reduce((n2, q2) => n2 + (q2.fresh && !this.itemEls.has(q2.fresh) ? 1 : 0), this.notes.reduce((n2, q2) => n2 + (q2.n.fresh && !this.itemEls.has(q2.n.fresh) ? 1 : 0), 0));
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
    const [q2] = this.notes.splice(i, 1);
    q2.el.classList.add("rx-note-out");
    window.setTimeout(() => q2.el.remove(), NOTE.out);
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
      const q2 = this.notes[i];
      q2.t += dt;
      if (q2.t >= q2.time) this.drop(i);
    }
    if (this.wait.length > 0) this.feed();
  }
  /** A moment stands in front of the notes: their time stands still, or the player would miss a find. */
  hold(on) {
    this.held = on;
  }
  /** New run. */
  clear() {
    for (const q2 of this.notes) q2.el.remove();
    this.notes.length = 0;
    this.wait = [];
    this.held = false;
    this.last = 0;
    this.fresh = this.landed = "";
    this.stack();
    this.items.textContent = "";
    this.itemEls.clear();
    this.keys.clear();
    this.arms = [];
    this.low.textContent = "";
    this.bossLag = 1;
    for (const c2 of this.cells) {
      c2.last = "";
      c2.ready = true;
    }
  }
}
function fillNote(p2, n2) {
  p2.textContent = "";
  p2.style.borderImageSource = frameImage(n2.color, field(n2.color), 11);
  h("div", "rx-note-i", p2).innerHTML = n2.icon;
  const t = h("div", "", p2), name = h("b", "", t);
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
  if (n2 < 1 || n2 > 9) return "";
  const R = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][n2 - 1], wide = { I: 21.5, V: 36, X: 35 }, foot = (x2, y) => `M${x2 - 6.7} ${y}H${x2 + 6.7}`;
  let d2 = "", x = 220 - [...R].reduce((q2, c2) => q2 + wide[c2], 0) / 2;
  for (const c2 of R) {
    const m = x + wide[c2] / 2;
    x += wide[c2];
    if (c2 === "I") d2 += `M${m} 36.2V76.3${foot(m, 36.2)}${foot(m, 76.3)}`;
    if (c2 === "V") d2 += `M${m - 11} 36.2L${m} 76.3L${m + 11} 36.2${foot(m - 11, 36.2)}${foot(m + 11, 36.2)}`;
    if (c2 === "X") d2 += `M${m - 10} 36.2L${m + 10} 76.3M${m + 10} 36.2L${m - 10} 76.3${foot(m - 10, 36.2)}${foot(m + 10, 36.2)}${foot(m - 10, 76.3)}${foot(m + 10, 76.3)}`;
  }
  return `<path d="${d2}" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const plain = (double) => {
  const a2 = double ? 20 : 13, r = 34, b2 = 440 - a2, e2 = double ? 760 : 767, arc = (x, y) => `A${r} ${r} 0 0 0 ${x} ${y}`;
  return `<g fill="none" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round">${double ? '<path d="M9 9H431V771H9Z"/>' : ""}<path d="M${a2 + r} ${a2}H${b2 - r}${arc(b2, a2 + r)}V${e2}H${a2}V${a2 + r}${arc(a2 + r, a2)}Z"/><path d="M${a2} 694H${b2}"/><circle cx="220" cy="330" r="142" stroke-dasharray="1 15" stroke-linecap="round"/></g>`;
};
function cardInk(c2) {
  const dy = c2.nameY ? c2.nameY - 731 : 0, name = nameLines(c2.name, c2.double).map((l) => letters(l.text, 220, l.y + dy, l.h, "currentColor", { anchor: "middle", gap: drawn(l.text) ? 22 : void 0, line: Math.min(4.4, l.h * 0.13) })).join("");
  return (c2.file ? "" : plain(c2.double) + c2.sign) + rankSign(c2.rank) + name;
}
function drawCard(parent, c2, width) {
  const e2 = h("div", "rx-kc", parent), [a2, b2, d2] = cardGround(c2.color, c2.stat), set = (k, v) => e2.style.setProperty(k, v);
  set("--w", `${width}px`);
  set("--c", c2.color);
  set("--ch", mix(c2.color, "#ffffff", 0.42));
  set("--cp", mix(c2.color, "#ffffff", 0.7));
  for (const [k, t] of [["g", 0], ["h", 0.13], ["p", 0.24]]) [a2, b2, d2].forEach((x, i) => set(`--${k}${i}`, mix(x, c2.color, t)));
  if (c2.two) {
    e2.classList.add("rx-kc-two");
    const half = (x, at2) => {
      const [p2, q2, r] = cardGround(x);
      return `linear-gradient(180deg, ${p2}, ${q2} 50%, ${r}) ${at2} / 50.2% 100% no-repeat`;
    };
    e2.style.background = `${half(c2.two[0], "left")}, ${half(c2.two[1], "right")}`;
    h("div", "rx-kc-pic", e2).style.backgroundImage = `url(${artUrl(c2.file)})`;
    c2.two.forEach((x, i) => {
      const n2 = h("div", "rx-kc-ink", e2);
      n2.innerHTML = svg(440, 780, cardInk(c2));
      n2.style.color = x;
      n2.style.clipPath = i ? "inset(0 0 0 50%)" : "inset(0 50% 0 0)";
    });
    h("div", "rx-kc-rare", e2);
    return e2;
  }
  if (c2.file) {
    const m = h("div", "rx-kc-art", e2), u = `url(${artUrl(c2.file)})`;
    m.style.setProperty("-webkit-mask-image", u);
    m.style.setProperty("mask-image", u);
    m.dataset.art = u;
  }
  h("div", "rx-kc-ink", e2).innerHTML = svg(440, 780, cardInk(c2));
  h("div", "rx-kc-rare", e2);
  return e2;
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
    window.addEventListener("mousedown", (e2) => {
      if (e2.button !== 0 || !this.on || this.on.t < FORM_CARD.click || e2.target?.closest?.(".ds-overlay")) return;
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
    this.queue = this.queue.filter((q2) => q2.g.id !== g.id);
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
    const q2 = this.queue[0];
    if (!q2 || this.quiet < FORM_CARD.quiet) return;
    const state = this.files.get(formArt(q2.hero, q2.g.id, q2.full));
    if (state === "load" && (this.asked += dt) < FORM_CARD.load) return;
    this.queue.shift();
    this.asked = 0;
    this.show(q2, state !== "lost");
  }
  show(q2, drawn2) {
    const c2 = FORM_COLOR[q2.g.id], light = mix(c2, "#ffffff", 0.4), e2 = h("div", "rx-fc", this.root);
    drawCard(e2, formFace(q2.g, q2.hero, q2.full, drawn2), formCardWidth(window.innerHeight));
    const t = h("div", "rx-fc-t", e2), head = h("small", "", t, q2.full ? UI.formCard.five : UI.formCard.three);
    head.style.color = light;
    if (q2.button) h("kbd", "", head, KEYS.form);
    h("b", "", t, q2.line);
    const text = q2.g.formText[q2.full ? 1 : 0];
    h("p", "", t, text);
    this.on = { el: e2, job: q2, t: 0, time: readTime(q2.line.length + text.length) };
  }
  leave() {
    const e2 = this.on?.el;
    if (!e2) return;
    this.on = null;
    this.quiet = 0;
    e2.classList.add("rx-fc-out");
    window.setTimeout(() => e2.remove(), 220);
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
const part = (t, a2, b2) => clamp((t - a2) / (b2 - a2));
const out3 = (x) => 1 - (1 - x) ** 3;
const out5 = (x) => 1 - (1 - x) ** 5;
const io3 = (x) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s2 = 1.15) => 1 + (s2 + 1) * (x - 1) ** 3 + s2 * (x - 1) ** 2;
const bump = (x) => Math.sin(Math.PI * clamp(x));
const lerp = (a2, b2, t) => a2 + (b2 - a2) * t;
const n = (v) => String(Math.round(v * 10) / 10);
function dice(seed) {
  let s2 = seed * 2654435761 >>> 0;
  return (a2, b2) => {
    s2 = s2 + 1831565813 >>> 0;
    let q2 = Math.imul(s2 ^ s2 >>> 15, 1 | s2);
    q2 = q2 + Math.imul(q2 ^ q2 >>> 7, 61 | q2) ^ q2;
    return a2 + (b2 - a2) * (((q2 ^ q2 >>> 14) >>> 0) / 4294967296);
  };
}
const points = (q2) => q2.split(" ").map((p2) => {
  const cut = p2.endsWith("!"), [x, y] = (cut ? p2.slice(0, -1) : p2).split(",").map(Number);
  return [x, y, cut];
});
const place = (x, y, mirror = 1, flip = 1) => (a2, b2) => [x + a2 * mirror, y + b2 * flip];
const stay = (x, y) => [x, y];
function path(q2, m = stay, closed = false) {
  let p2 = typeof q2 === "string" ? points(q2) : q2;
  if (closed) {
    const i = Math.max(0, p2.findIndex((x) => x[2]));
    p2 = [...p2.slice(i), ...p2.slice(0, i), p2[i]];
  }
  return stroke(p2.map(([x, y, c2]) => {
    const [a2, b2] = m(x, y);
    return `${n(a2)},${n(b2)}${c2 ? "!" : ""}`;
  }).join(" ")) + (closed ? "Z" : "");
}
const el = (d2, k = "l", w = 4.2, a2 = 0, b2 = 1, op = 1) => ({ d: d2, k, w, a: a2, b: b2, op });
function rhomb(x, y, a2, up, down = up, m = stay, rot = 0) {
  const r = rot * Math.PI / 180, c2 = Math.cos(r), s2 = Math.sin(r), p2 = (u, v) => {
    const [X, Y] = m(x + u * c2 - v * s2, y + u * s2 + v * c2);
    return `${n(X)} ${n(Y)}`;
  };
  return `M${p2(0, -up)}Q${p2(a2 * 0.26, -up * 0.26)} ${p2(a2, 0)}Q${p2(a2 * 0.26, down * 0.26)} ${p2(0, down)}Q${p2(-a2 * 0.26, down * 0.26)} ${p2(-a2, 0)}Q${p2(-a2 * 0.26, -up * 0.26)} ${p2(0, -up)}Z`;
}
function inked(els, paint, ground, t = 1, w = 1) {
  let o2 = "";
  for (const e2 of els) {
    const f2 = part(t, e2.a, e2.b);
    if (f2 <= 0) continue;
    const op = e2.op < 1 ? ` opacity="${e2.op}"` : "";
    if (e2.k === "f") {
      o2 += `<path d="${e2.d}" fill="${paint}" stroke="none" opacity="${n(f2 * e2.op * 100) === "100" ? 1 : (f2 * e2.op).toFixed(2)}"/>`;
      continue;
    }
    o2 += `<path d="${e2.d}" stroke-width="${n(e2.w * w)}"${e2.k === "o" ? ` fill="${ground}"${f2 < 0.5 ? ` fill-opacity="${(f2 * 2).toFixed(2)}"` : ""}` : ""}${f2 < 1 ? ` pathLength="1" stroke-dasharray="${f2.toFixed(3)} 2"` : ""}${op}/>`;
  }
  return o2 ? `<g fill="none" stroke="${paint}" stroke-linecap="round" stroke-linejoin="round">${o2}</g>` : "";
}
let made = 0;
const uid = () => `rxm${made = (made + 1) % 1e6}`;
function foil(id, look, shift = 0, x0 = -20, y0 = -40, x1 = 460, y1 = 820) {
  const { shade: a2, metal: b2, gleam: c2 } = RARITY_METAL[look], dx = (x1 - x0) * 0.55, dy = (y1 - y0) * 0.55, x = x0 + dx * 2 * shift, y = y0 + dy * 2 * shift;
  const S2 = look === "simple" || look === "cursed" ? [[0, b2], [0.5, a2], [1, b2]] : [[0, b2], [0.1, a2], [0.22, b2], [0.3, c2], [0.36, b2], [0.52, a2], [0.66, b2], [0.74, c2], [0.8, b2], [1, b2]];
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="${n(x)}" y1="${n(y)}" x2="${n(x + dx)}" y2="${n(y + dy)}">${S2.map(([o2, k]) => `<stop offset="${o2}" stop-color="${k}"/>`).join("")}</linearGradient></defs>`;
}
const pair = (f2) => [f2(1), f2(-1)];
function topOf(look) {
  const at2 = (m) => place(220, 0, m), c2 = at2(1);
  if (look === "simple") return [el(rhomb(0, 0, 14, 17, 17, c2), "o"), ...pair((m) => el(path("24,0 52,0", at2(m))))];
  if (look === "rare") return [
    ...pair((m) => el(path("24,8 50,9 96,0! 60,-13 26,-10", at2(m), true), "o", 4.2, 0.2, 0.8)),
    ...pair((m) => el(path("34,0 60,-2 78,-1", at2(m)), "l", 3.4, 0.6)),
    ...pair((m) => el(rhomb(112, 0, 7, 8, 8, at2(m)), "f", 0, 0.8)),
    el(rhomb(0, -3, 22, 31, 28, c2), "o", 4.6, 0, 0.5),
    el(rhomb(0, -3, 9, 14, 12, c2), "f", 0, 0.4, 0.7)
  ];
  if (look === "epic") return [
    ...pair((m) => el(path("26,10 58,13 118,0! 66,-12 28,-8", at2(m), true), "o", 4.2, 0.2, 0.75)),
    ...pair((m) => el(path("38,2 70,3 96,0", at2(m)), "l", 3.4, 0.6)),
    ...pair((m) => el(rhomb(46, -20, 7, 13, 11, at2(m)), "f", 0, 0.45, 0.8)),
    ...pair((m) => el(rhomb(134, 0, 7.5, 8.5, 8.5, at2(m)), "f", 0, 0.8)),
    el(rhomb(0, -5, 22, 37, 31, c2), "o", 4.7, 0, 0.5),
    el(rhomb(0, -5, 9.4, 18, 14, c2), "f", 0, 0.4, 0.7)
  ];
  if (look === "legendary") return [
    ...pair((m) => el(path("30,14 64,17 104,10 146,0! 112,-7 74,-8 34,-4", at2(m), true), "o", 4.2, 0.25, 0.7)),
    ...pair((m) => el(path("44,5 80,5 116,2", at2(m)), "l", 3.2, 0.55, 0.85)),
    ...pair((m) => el(rhomb(160, 0, 8, 9, 9, at2(m)), "f", 0, 0.8)),
    ...[[66, 34, 8.5, 0.38], [38, 43, 10, 0.26]].flatMap(([a2, l, b2, t]) => {
      const r = a2 * Math.PI / 180, x = Math.sin(r) * (19 + l * 0.52), y = -2 - Math.cos(r) * (10 + l * 0.52);
      return [...pair((m) => el(rhomb(x, y, b2, l * 0.52, l * 0.52, at2(m), a2), "o", 4.2, t, t + 0.35)), ...pair((m) => el(rhomb(x, y, b2 * 0.3, l * 0.27, l * 0.27, at2(m), a2), "f", 0, t + 0.25, t + 0.5))];
    }),
    el(rhomb(0, -7, 21, 41, 33, c2), "o", 4.8, 0, 0.45),
    el(rhomb(0, -7, 9.5, 21, 16, c2), "f", 0, 0.35, 0.6)
  ];
  return [
    ...pair((m) => el(path("26,2 52,-3 78,2 104,-1", at2(m)), "l", 4.2, 0.1, 0.7)),
    ...[[40, -1, 6, -13], [56, -3, 5, 12], [74, 1, 6, -12], [90, 1, 5, 10]].flatMap(([x, y, dx, dy]) => pair((m) => el(path(`${x - 4},${y}! ${x + dx},${y + dy}! ${x + 5},${y}!`, at2(m)), "l", 3.6, 0.4))),
    el(path("-3,-34! -22,-3! -7,24! -10,9! -1,1! -9,-12!", c2, true), "o", 4.2, 0, 0.5),
    el(path("5,-30! 1,-12! 9,-1! -1,10! 3,29! 25,0!", c2, true), "o", 4.2, 0, 0.5)
  ];
}
function lowOf(look) {
  const y = look === "legendary" ? 784 : 780, at2 = (m) => place(220, y, m, -1), c2 = at2(1);
  if (look === "simple") return [el(rhomb(0, 0, 8, 9, 9, c2), "o", 3.8)];
  if (look === "rare") return [el(rhomb(0, 0, 12, 14, 14, c2), "o", 3.8), el(rhomb(0, 0, 4, 5, 5, c2), "f"), ...pair((m) => el(path("18,0 34,-3 58,0", at2(m)), "l", 3.8))];
  if (look === "epic") return [el(rhomb(0, 0, 13.5, 16, 16, c2), "o", 3.9), el(rhomb(0, 0, 5, 6.5, 6.5, c2), "f"), ...pair((m) => el(path("20,0 38,-4 64,0", at2(m)), "l", 3.8))];
  if (look === "legendary") return [...pair((m) => el(path("22,2 44,-6 62,0! 48,6 24,3", at2(m), true), "o", 3.6)), ...pair((m) => el(rhomb(76, 0, 6, 7, 7, at2(m)), "f")), el(rhomb(0, 0, 15, 18, 18, c2), "o", 4), el(rhomb(0, 0, 6, 8, 8, c2), "f")];
  return [el(rhomb(0, 0, 11, 13, 13, c2), "o", 3.8), el(path("3,-12! -3,-3! 3,3! -2,12", c2), "l", 3), ...pair((m) => el(path("17,0 44,0", at2(m)), "l", 3.8)), ...pair((m) => el(path("26,0! 31,8", at2(m)), "l", 3.4))];
}
function edgeOf(look) {
  const o2 = [];
  if (look === "rare" || look === "epic") for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const at2 = place(mx > 0 ? 0 : 440, my > 0 ? 0 : 780, mx, my);
    o2.push(el(path("-3,66 -3,-3! 66,-3", at2), "l", 4.2, 0.3), el(rhomb(-3, 79, 5, 6.5, 6.5, at2), "f", 0, 0.8), el(rhomb(79, -3, 6.5, 5, 5, at2), "f", 0, 0.8));
  }
  if (look === "legendary") for (const m of [1, -1]) {
    const at2 = place(m > 0 ? 0 : 440, 0, m);
    o2.push(el(path("48,-4! 26,-4! 26,-11! -11,-11! -11,26! -4,26! -4,754! -11,754! -11,791! 26,791! 26,784! 130,784!", at2), "l", 5, 0.1), el(rhomb(0, 0, 6.5, 6.5, 6.5, at2), "f", 0, 0.25, 0.5), el(rhomb(0, 780, 6.5, 6.5, 6.5, at2), "f", 0, 0.8));
  }
  return o2;
}
const parts = /* @__PURE__ */ new Map();
function ornament(look) {
  let p2 = parts.get(look);
  if (!p2) parts.set(look, p2 = { top: topOf(look), low: lowOf(look), edge: edgeOf(look) });
  return p2;
}
function rareLayer(look, id, top = 1, edge = top, shift = 0.35, white = 0) {
  if (top <= 0 && edge <= 0) return "";
  const M2 = RARITY_METAL[look], p2 = ornament(look), solid2 = white > 0.02, paint = solid2 ? mix(M2.metal, "#ffffff", white) : `url(#${id})`;
  return (solid2 ? "" : foil(id, look, shift)) + inked(p2.edge, paint, M2.ground, edge) + inked(p2.top, paint, M2.ground, top, 1 + 0.5 * white) + inked(p2.low, paint, M2.ground, edge * 3 - 2);
}
function glow(t, color = RARITY_METAL.legendary.metal, whole = false) {
  const X = 246, Y = 416, N = 44, per = 4 * (X + Y);
  let thin = "", wide = "";
  if (t <= 0) return "";
  for (let i = 0; i < N; i++) {
    const s2 = (i + 0.5) / N * per, l = (i % 2 ? 38 : 16) * clamp(t);
    const [x, y] = s2 < X ? [s2, -Y] : s2 < X + 2 * Y ? [X, -Y + s2 - X] : s2 < 3 * X + 2 * Y ? [X - (s2 - X - 2 * Y), Y] : s2 < 3 * X + 4 * Y ? [-X, Y - (s2 - 3 * X - 2 * Y)] : [-X + s2 - 3 * X - 4 * Y, -Y];
    if (!whole && (y > 300 && Math.abs(x) < 215 || y < -300 && Math.abs(x) < 150)) continue;
    const r = Math.hypot(x * 1.25, y * 0.8), d2 = `M${n(220 + x)} ${n(390 + y)}l${n(x * 1.25 * l / r)} ${n(y * 0.8 * l / r)}`;
    if (i % 2) wide += d2;
    else thin += d2;
  }
  return `<g fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"><path d="${thin}" opacity=".68"/><path d="${wide}" opacity=".9"/></g>`;
}
function rays(o2) {
  if (o2.t <= 0 || o2.op <= 0.01) return "";
  const R = dice(o2.seed);
  let fill = "", thin = "";
  for (let i = 0; i < o2.n; i++) {
    const a2 = 2 * Math.PI * (i + 0.5) / o2.n, c2 = Math.cos(a2), s2 = Math.sin(a2), big2 = i % 2 === 0, reach = o2.reach * (big2 ? 1 : 0.62) * R(0.86, 1.05);
    if (s2 > o2.free) continue;
    const r0 = Math.min(o2.w / Math.max(1e-6, Math.abs(c2)), o2.h / Math.max(1e-6, Math.abs(s2))) + 34, b2 = r0 + (reach - r0) * o2.tail, e2 = r0 + (reach - r0) * o2.t, p2 = (r, k = 0) => `${n(o2.x + c2 * r - s2 * k)} ${n(o2.y + s2 * r + c2 * k)}`;
    if (e2 - b2 < 2) continue;
    if (big2) {
      const m = b2 + (e2 - b2) * 0.16;
      fill += `M${p2(b2)}L${p2(m, o2.wide / 2)}L${p2(e2)}L${p2(m, -o2.wide / 2)}Z`;
    } else for (const [f2, g] of [[0, 0.72], [0.8, 0.86], [0.94, 0.95]]) thin += `M${p2(b2 + (e2 - b2) * f2)}L${p2(b2 + (e2 - b2) * g)}`;
  }
  return `<path d="${fill}" fill="${o2.color}" opacity="${o2.op.toFixed(2)}"/><path d="${thin}" fill="none" stroke="${o2.color}" stroke-width="3.7" stroke-linecap="round" opacity="${(o2.op * 0.8).toFixed(2)}"/>`;
}
function sparks(o2) {
  if (o2.t <= 0 || o2.t >= 1) return "";
  const R = dice(o2.seed), a0 = o2.a0 ?? 0, a1 = o2.a1 ?? 2 * Math.PI, sy = o2.sy ?? 1;
  let d2 = "";
  for (let i = 0; i < o2.n; i++) {
    const a2 = a0 + (a1 - a0) * (i + R(0.2, 0.8)) / o2.n, far = o2.r1 * R(0.55, 1), q2 = clamp(o2.t / R(0.8, 1)), h2 = out3(q2), b2 = Math.max(0, out3(clamp(q2 - 0.35 * (1 - q2 * 0.4)))), c2 = Math.cos(a2), s2 = Math.sin(a2) * sy, r = (v) => o2.r0 + (far - o2.r0) * v;
    if (h2 - b2 < 0.012 || Math.sin(a2) > (o2.free ?? 2)) continue;
    d2 += `M${n(o2.x + c2 * r(b2))} ${n(o2.y + s2 * r(b2))}L${n(o2.x + c2 * r(h2))} ${n(o2.y + s2 * r(h2))}`;
  }
  return `<path d="${d2}" fill="none" stroke="${o2.color}" stroke-width="${n(o2.w * (1 - o2.t * 0.35))}" stroke-linecap="round" opacity="${Math.min(1, (1 - o2.t) * 3).toFixed(2)}"/>`;
}
function flight(from, to, q2, small) {
  const e2 = clamp(q2) ** 2.1, a2 = (1 - e2) ** 2, b2 = 2 * e2 * (1 - e2), c2 = e2 * e2, mx = (from[0] + to[0]) / 2 + 60, my = Math.min(from[1], to[1]) - 170;
  return { x: a2 * from[0] + b2 * mx + c2 * to[0], y: a2 * from[1] + b2 * my + c2 * to[1], k: lerp(1, small, e2 ** 0.8), rot: 16 * bump(e2) };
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
const levelEnds = (cards, calm2 = false) => calm2 ? F.calm : cards.some((c2) => c2.look === "legendary") ? F.end : cards.some((c2) => c2.look === "rare" || c2.look === "epic" || c2.look === "cursed" || c2.third) ? 860 : F.plain;
function cardAt(cards, i, t, calm2 = false) {
  const c2 = cards[i], leg = c2.look === "legendary", great = cards.some((x) => x.look === "legendary");
  if (calm2) return { y: 0, k: 1, rot: 0, op: part(t, 0, 250), light: 1, words: part(t, 0, 250), top: 1, edge: 1, white: 0, shift: 0.35, glow: leg ? out3(part(t, 100, F.calm)) : 0, gleam: -1, third: 0, thirdOp: 0 };
  const t0 = i * F.step, q2 = part(t, t0, t0 + F.rise), hush = great && !leg ? out3(part(t, F.hush, F.blow - 40)) * (1 - io3(part(t, F.back, F.back + 380))) : 0;
  const pre = leg ? bump(part(t, F.blow - 200, F.blow + 30)) : 0, kick = leg && t >= F.blow ? 0.055 * Math.exp(-9 * (t - F.blow) / 1e3) : 0, topAt = leg ? F.blow - 40 : F.top, line2 = leg ? F.third : 340;
  const gleamAt = leg ? F.shine : c2.look === "rare" || c2.look === "epic" ? 340 : Infinity, g = part(t, gleamAt, gleamAt + (leg ? 720 : 480)), edgeQ = leg ? io3(part(t, F.blow + 40, F.blow + 500)) : out3(part(t, topAt, topAt + 340));
  return {
    y: (1 - back(q2)) * F.deep + 7 * pre,
    k: 1 - 0.022 * pre + kick,
    rot: (i - (cards.length - 1) / 2) * 4 * (1 - out3(q2)),
    op: clamp(q2 * 3.4),
    light: 1 - 0.62 * hush,
    words: part(t, t0 + 100, t0 + 220) * (1 - 0.62 * hush),
    top: c2.look === null ? 0 : c2.look === "simple" ? 1 : out3(part(t, topAt, topAt + 340)),
    edge: c2.look === null ? 0 : c2.look === "simple" ? 1 : edgeQ,
    white: leg && t >= F.blow - 40 ? 1 - part(t, F.blow, F.blow + 350) : 0,
    shift: 0.35 + (leg ? 0.3 : 0.5) * (out3(g) - 1),
    glow: leg ? out3(part(t, F.blow + 20, F.blow + 400)) : 0,
    gleam: g > 0 && g < 1 ? io3(g) : -1,
    third: c2.third ? io3(part(t, line2, line2 + 380)) : 0,
    thirdOp: c2.third ? 1 - part(t, line2 + 380, line2 + 700) : 0
  };
}
function stageAt(cards, t, x, y, w, hh, calm2 = false) {
  if (calm2 || !cards.some((c2) => c2.look === "legendary")) return { dark: 0, rays: "" };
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
  const o2 = [chest ? { at: 0, name: "chest-open", db: -3 } : { at: 0, name: "level-up", db: -4 }, { at: 0, name: "dim", db: -8 }], has = (l) => cards.some((c2) => c2.look === l);
  cards.slice(0, 3).forEach((_, i) => o2.push({ at: calm2 ? 100 : i * F.step + 210, name: `card-deal-${i + 1}`, db: i === 1 ? -1 : -2 }));
  if (has("cursed")) o2.push({ at: calm2 ? 0 : F.top, name: "rarity-cursed", db: -1 });
  else if (has("rare") || has("epic")) o2.push({ at: calm2 ? 0 : F.top + 40, name: "rarity-rare", db: -1 });
  if (has("legendary")) o2.push(...calm2 ? [{ at: 100, name: "rarity-legendary", db: 3 }] : [{ at: F.blow - 20, name: "suction", db: -1 }, { at: F.blow, name: "rarity-legendary", db: 3 }, { at: F.shine, name: "shine", db: 4 }]);
  const leg = cards.some((c2) => c2.third && c2.look === "legendary");
  if (!calm2 && cards.some((c2) => c2.third)) o2.push({ at: (leg ? F.third : 340) + 380, name: "rank-seal", db: 1 });
  return o2;
}
const setHtml = (e2, s2) => {
  if (e2.rxHtml !== s2) {
    e2.rxHtml = s2;
    e2.innerHTML = s2;
  }
};
const LAYER = "-60 -60 560 900";
function restRare(p2) {
  if (p2.look) setHtml(p2.rare, svg(560, 900, (p2.look === "legendary" ? glow(1) : "") + rareLayer(p2.look, uid()), LAYER));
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
    const turn2 = this.turn;
    const frame2 = (now) => {
      if (this.over || turn2 !== this.turn || !this.stage.isConnected) return;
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
    const leg = this.cards.findIndex((c2) => c2.look === "legendary"), P2 = this.at, S2 = stageAt(this.cards, t, P2.x(Math.max(0, leg)), P2.y, P2.w, P2.h, this.calm);
    this.dark.style.opacity = S2.dark.toFixed(3);
    setHtml(this.behind, S2.rays && svg(1920, 1080, S2.rays));
    this.cards.forEach((c2, i) => {
      const L = cardAt(this.cards, i, t, this.calm), s2 = c2.root.style;
      s2.transform = L.y || L.rot || L.k !== 1 ? `translateY(${L.y.toFixed(1)}px) rotate(${L.rot.toFixed(2)}deg) scale(${L.k.toFixed(4)})` : "";
      s2.opacity = L.op < 1 ? L.op.toFixed(3) : "";
      c2.words.style.opacity = L.words < 1 ? L.words.toFixed(3) : "";
      c2.kc.style.filter = L.light < 1 ? `brightness(${L.light.toFixed(3)})` : "";
      if (c2.look) this.metal(c2, i, L);
      gleam(c2.kc, L.gleam);
    });
  }
  metal(c2, i, L) {
    const line2 = L.third > 0 && L.thirdOp > 0 ? `<path d="${THIRD}" fill="none" stroke="#ffffff" stroke-width="5" pathLength="1" stroke-dasharray="${(L.third / 2).toFixed(3)} ${(0.5 - L.third / 2).toFixed(3)}" opacity="${L.thirdOp.toFixed(2)}"/>` : "";
    setHtml(c2.rare, svg(560, 900, glow(L.glow) + rareLayer(c2.look, this.ids[i], L.top, L.edge, L.shift, L.white) + line2, LAYER));
  }
  /** Nothing moves any more: no frame is asked for, no extra element is left. */
  rest() {
    this.dark.style.opacity = "0";
    setHtml(this.behind, "");
    for (const c2 of this.cards) {
      c2.root.style.transform = "";
      c2.root.style.opacity = "";
      c2.words.style.opacity = "";
      c2.kc.style.filter = "";
      gleam(c2.kc, -1);
      restRare(c2);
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
    const c2 = this.cards[i];
    this.at;
    this.leave(i, (from) => {
      if (!from || !(c2.third || c2.look === "legendary")) then(from);
      else this.step(i, then);
    });
  }
  step(i, then) {
    const c2 = this.cards[i], P2 = this.at;
    this.turn++;
    this.over = false;
    this.rest();
    c2.kc.style.transition = "none";
    const from = [P2.x(i), P2.y], draw2 = (t) => {
      const G2 = greatAt(t, from, P2.w, P2.h);
      this.dark.style.opacity = G2.dark.toFixed(3);
      setHtml(this.behind, svg(1920, 1080, G2.rays));
      this.cards.forEach((q2, j) => {
        if (j !== i) q2.root.style.opacity = G2.others.toFixed(3);
      });
      c2.words.style.opacity = G2.others.toFixed(3);
      c2.kc.style.transform = `translate(${(G2.x - from[0]).toFixed(1)}px, ${(G2.y - from[1]).toFixed(1)}px) scale(${G2.k.toFixed(4)})`;
      c2.kc.style.filter = G2.white > 0.01 ? `brightness(${(1 + G2.white * 1.1).toFixed(3)})` : "";
    };
    let gone = false;
    const end = () => {
      if (gone) return;
      gone = true;
      this.over = true;
      c2.kc.style.filter = "";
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
  let e2 = kc.rxGleam;
  if (!e2) {
    const art = kc.children[0], mask = art?.dataset.art;
    if (!mask) return;
    e2 = kc.rxGleam = h("div", "rx-kc-gleam", null);
    e2.style.setProperty("-webkit-mask-image", mask);
    e2.style.setProperty("mask-image", mask);
    kc.insertBefore(e2, kc.children[1] ?? null);
  }
  e2.style.backgroundPosition = `${(100 - at2 * 100).toFixed(1)}% 0`;
}
function rarityWord(parent, look, size = 15, word = UI.rarity[look]) {
  h("div", "rx-rarity", parent).innerHTML = lettersSvg(word, size, RARITY_METAL[look].word, Infinity, { gap: 34, line: size * 0.155 });
}
function relicTile(parent, r, size) {
  const t = h("i", "rx-tile", parent);
  h("span", "", t).innerHTML = relicSvg(r, size);
  t.title = r.name;
  t.dataset.r = r.id;
  if (r.maxRank > 1 && r.rank > 1) h("b", "", t, roman(r.rank));
  return t;
}
const signSvg = (g, s2) => svg(s2, s2, groupSign(g, s2, 0, 0));
function groupLine(parent, g, short = true) {
  const d2 = h("div", `rx-group${g.stage > 0 ? " rx-form" : ""}`, parent);
  d2.style.setProperty("--rc", GROUP_COLOR[g.id]);
  h("i", "", d2).innerHTML = signSvg(g.id, 18);
  h("span", "", d2, g.stage > 0 && short ? g.form : g.name);
  if (g.stage > 0 && !short) h("em", "", d2, g.form);
  const p2 = h("span", "rx-pips", d2);
  for (let k = 1; k <= 5; k++) h("i", k <= g.count ? "on" : "", p2);
  return d2;
}
const ARROW = svg(26, 16, '<path d="M2 8H24M17 2.4L24 8L17 13.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>');
function numberRow(parent, r, order, size, bright, dim, tail = "") {
  const d2 = h("div", "rx-num", parent), word = (s2, cls = "") => {
    if (s2) h("span", cls, d2, s2);
  }, num2 = (s2, on) => {
    h("i", on ? "rx-n-on" : "rx-n-off", d2).innerHTML = lettersSvg(s2, on ? size : size * 0.84, on ? bright : dim);
  };
  const arrow = () => {
    h("i", "rx-n-arrow", d2).innerHTML = ARROW;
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
  return d2;
}
function barButton(host, parent, key, label2, cls, fn) {
  const b2 = h("button", `ds-btn ${cls}`, parent);
  b2.type = "button";
  if (key) {
    h("kbd", "", b2, key);
    b2.append(document.createTextNode(` ${label2}`));
  } else b2.textContent = label2;
  b2.addEventListener("click", () => {
    if (!host.locked()) {
      host.pick();
      fn();
    }
  });
  b2.addEventListener("mouseenter", () => host.hover());
  return b2;
}
let fitOpen = null;
function stage(m) {
  const s2 = h("div", "rx-stage", m), fit = () => {
    s2.style.setProperty("--s", String(Math.min(window.innerWidth / 1920, window.innerHeight / 1080)));
  };
  fit();
  if (fitOpen) window.removeEventListener("resize", fitOpen);
  window.addEventListener("resize", fitOpen = fit);
  return s2;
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
  const row2 = h("div", "ds-cards", m), sub = h("div", "rx-hint", m);
  let mode = "pick";
  const act = (i, c2) => {
    const id = cardId(c2);
    if (mode === "pick") {
      if (relicPick(w, i)) {
        cb.did("pick", id);
        leave(i, c2);
      }
      return;
    }
    if (mode === "star") {
      if (c2.type !== "relic") return;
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
  const shown = offers.map((c2, i) => card$1(host, row2, i, hudCard(w, c2), () => act(i, c2))), cards = shown.map((c2) => c2.root);
  const fx = new LevelFx(m, row2, shown, rowPlace(offers.length, LEVEL.column + LEVEL.gap), cb.stems ?? SILENT);
  function redraw() {
    fx.stop();
    draw(host, w, cb, true);
  }
  function leave(i, c2) {
    host.lockFor(LEVEL_FX.great);
    host.setKeys((e2) => {
      if (e2.key !== "Enter" && e2.key !== "Escape") return false;
      fx.finish();
      return true;
    });
    root.addEventListener("mousedown", (e2) => {
      if (e2.button === 0) fx.finish();
    });
    fx.take(i, (from) => {
      if (from) cb.fly?.(shown[i].kc, c2.type === "relic" ? cardId(c2) : null, from);
      cb.done();
    });
  }
  const bar = h("div", "ds-bar", m);
  const risk = canRisk(w);
  const bRisk = barButton(host, bar, String(offers.length + 1), risk ? UI.level.risk : w.player.level >= S2.riskAt ? UI.level.riskEmpty : UI.level.riskLater(S2.riskAt), "rx-risk", () => {
    const d2 = relicRisk(w);
    if (d2) {
      cb.did("risk", d2.id);
      fx.stop();
      cb.done();
    }
  });
  bRisk.disabled = !risk;
  const bStar = barButton(host, bar, "Z", UI.level.often, "", () => setMode("star"));
  bStar.disabled = !offers.some((c2) => c2.type === "relic");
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
    row2.classList.toggle("rx-mode-block", mode === "block");
    row2.classList.toggle("rx-mode-star", mode === "star");
    bStar.classList.toggle("rx-on-btn", mode === "star");
    bBlock.classList.toggle("rx-on-btn", mode === "block");
    hint();
  }
  function hint(m2 = mode) {
    sub.textContent = m2 === "block" ? UI.level.hintBlock : m2 === "star" ? UI.level.hintOften : "";
  }
  for (const [b2, m2] of [[bStar, "star"], [bBlock, "block"]]) {
    b2.addEventListener("mouseenter", () => {
      if (mode === "pick") hint(m2);
    });
    b2.addEventListener("mouseleave", () => hint());
  }
  setMode("pick");
  host.setKeys((e2) => {
    if (host.locked()) return false;
    const n2 = Number(e2.key), k = e2.key.toLowerCase(), is = (code, ...keys) => e2.code === code || keys.includes(k);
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
    if (e2.key === "Escape" && mode !== "pick") {
      setMode("pick");
      return true;
    }
    return host.arrows(e2, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
  fx.enter(again);
}
const rowPlace = (n2, step) => ({ x: (i) => 960 + (i - (n2 - 1) / 2) * step, y: LEVEL.card + LEVEL.height / 2, w: LEVEL.width / 2, h: LEVEL.height / 2 });
function bigCard(host, row2, i, face, width, look, onClick, word) {
  const [r, g, b2] = rgb(face.color), root = host.card(row2, i, r << 16 | g << 8 | b2, onClick), light = mix(face.color, "#ffffff", 0.55);
  const kc = drawCard(root, face, width), rare = kc.children[kc.children.length - 1];
  if (look) {
    kc.classList.add(`rx-r-${look}`);
    root.dataset.rare = look;
  }
  const words2 = h("div", "rx-words", root);
  words2.style.color = light;
  if (look) rarityWord(words2, look, 15, word);
  return { root, kc, words: words2, rare, look, third: look !== null && face.rank >= 3, light, bright: mix(face.color, "#ffffff", 0.7), dim: mix(face.color, "#0a0d18", 0.34) };
}
function card$1(host, row2, i, v, onClick) {
  const c2 = bigCard(host, row2, i, v.relic ? relicFace(v.relic) : statFace(v.id, v.name), LEVEL.width, v.relic && lookOf(v.relic), onClick);
  if (v.type === "relic") c2.root.classList.add("rx-can");
  if (v.star) oftenMark(c2.kc);
  if (v.type === "relic") {
    h("p", "", c2.words, v.text);
    const rows = rankRows(v.next, v.now || null).filter((r) => !r.same);
    rows.forEach((r) => numberRow(c2.words, r, "was", rows.length > 1 ? 20 : 25, c2.bright, c2.dim));
    return c2;
  }
  const [add] = rankRows(v.next, null), [sum] = rankRows(v.total, v.now || null), big2 = h("div", "rx-big", c2.words);
  h("i", "", big2).innerHTML = lettersSvg(add.value, 40, c2.bright);
  if (add.after) h("span", "", big2, add.after);
  if (sum.ref) numberRow(c2.words, { ...sum, before: UI.level.total, after: "" }, "was", 22, c2.bright, c2.dim);
  return c2;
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
  const row2 = h("div", "ds-cards", m), hint = h("div", "rx-hint", m, T.hint);
  hint.dataset.k = "fusion-hint";
  const cards = list.map((d2, i) => {
    const r = relicFound(w, d2.id).relic, c2 = bigCard(host, row2, i, relicFace(r), LEVEL.width, null, () => {
      host.close();
      chosen(d2.id, () => fuse(w, d2.id));
      done2();
    });
    h("div", "rx-kind", c2.words, T.join);
    h("p", "", c2.words, r.text);
    h("p", "", c2.words, T.parts(r.parts[0].name, r.parts[1].name));
    return c2.root;
  });
  const parts2 = [...new Set(list.flatMap((d2) => [d2.fusion.base, d2.fusion.second]))].map((id) => w.relics.get(id).def), gap = parts2.length > 2 ? 118 : 150;
  const sign2 = parts2.map((d2, i) => `<g transform="translate(${220 + (i - (parts2.length - 1) / 2) * gap} 330) scale(${parts2.length > 2 ? 2.1 : 2.7})">${relicSign(d2)}</g>`).join("");
  const keep = bigCard(host, row2, list.length, { name: T.leave, color: "#a9adbf", file: null, rank: 0, double: false, stat: false, sign: sign2 }, LEVEL.width, null, () => {
    leaveFusions(w);
    host.close();
    done2();
  });
  h("div", "rx-kind", keep.words, T.leave);
  h("p", "", keep.words, T.leaveText);
  cards.push(keep.root);
  host.setKeys((e2) => {
    if (host.locked()) return false;
    const n2 = Number(e2.key);
    if (n2 >= 1 && n2 <= cards.length) {
      cards[n2 - 1].click();
      return true;
    }
    return host.arrows(e2, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
}
function iconAt(w, id, W, H) {
  const k = hudScale(H), S2 = w.relics;
  if (S2.artifact?.def.id === id) return [(465 + SIZE.step * (Object.values(S2.st).some((s2) => {
    const b2 = [];
    s2.button?.(w, b2);
    return b2.some((x) => x.id !== id);
  }) ? 2 : 1) + 37) * k, 71 * k];
  const [c2, r] = itemPlace(Math.max(0, S2.owned.findIndex((o2) => o2.def.id === id)));
  return [W - (52 + c2 * SIZE.itemX) * k, H - (55 + r * SIZE.itemY) * k];
}
const stageScale = (W, H) => Math.min(W / 1920, H / 1080);
function iconOnStage(w, id, W, H) {
  const [x, y] = iconAt(w, id, W, H), s2 = stageScale(W, H);
  return [960 + (x - W / 2) / s2, 540 + (y - H / 2) / s2];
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
    const W = window.innerWidth, H = window.innerHeight, s2 = stageScale(W, H), p0 = [W / 2 + (from.x - 960) * s2, H / 2 + (from.y - 540) * s2], p1 = id ? iconAt(this.w, id, W, H) : p0, ms = id ? LEVEL_FX.fly : LEVEL_FX.fade, run = this.run;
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
      const q2 = part(t, 0, ms), f2 = id ? flight(p0, p1, q2, SMALL / from.k) : { x: p0[0], y: p0[1], k: 1 - 0.12 * q2, rot: 0 };
      kc.style.transform = `translate(${f2.x.toFixed(1)}px, ${f2.y.toFixed(1)}px) translate(-50%, -50%) rotate(${f2.rot.toFixed(1)}deg) scale(${(f2.k * from.k * s2).toFixed(4)})`;
      if (!id) kc.style.opacity = (1 - q2).toFixed(3);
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
  root.addEventListener("mousedown", (e2) => {
    if (e2.button === 0) press();
  });
  host.setKeys((e2) => {
    if (e2.repeat || e2.key !== "Enter" && e2.key !== "Escape") return false;
    press();
    return true;
  });
  draw2(0, 0);
  requestAnimationFrame(frame2);
}
function openPair(host, w, done2, fly, stems = SILENT) {
  const c2 = w.relics.choices[0];
  if (!c2) {
    done2();
    return;
  }
  const m = stage(host.open("levelup", "rx-levelup rx-pair rx-deal"));
  h("div", "rx-title", m).innerHTML = lettersSvg(UI.pair.title, 30, "#eceaf2");
  const row2 = h("div", "ds-cards", m);
  h("div", "rx-hint", m, UI.pair.hint);
  host.lockFor(LEVEL_FX.choose);
  let taken = false;
  const shown = c2.list.map((d2, i) => card(host, row2, i, relicFound(w, d2.id, 1 + c2.lift), () => {
    if (taken) return;
    taken = true;
    const got = chooseRelic(w, i);
    fx.leave(i, (from) => {
      host.close();
      if (from && got) fly?.(shown[i].kc, got.id, from);
      done2();
    });
  })), cards = shown.map((x) => x.root), fx = new LevelFx(m, row2, shown, rowPlace(shown.length, LEVEL.column + 90), stems, true);
  host.setKeys((e2) => {
    if (host.locked()) return false;
    const n2 = Number(e2.key);
    if (n2 >= 1 && n2 <= cards.length) {
      cards[n2 - 1].click();
      return true;
    }
    return host.arrows(e2, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
  fx.enter(false);
}
function card(host, row2, i, v, pick) {
  const r = v.relic, c2 = bigCard(host, row2, i, relicFace(r), LEVEL.width, lookOf(r), pick);
  if (r.slot === "artifact") h("div", "rx-kind", c2.words, UI.kind(r.slot, r.tier));
  h("p", "", c2.words, r.text);
  for (const x of rankRows(r.now, null)) numberRow(c2.words, x, "was", 20, c2.bright, c2.dim);
  if (v.group) groupLine(c2.words, v.group);
  return c2;
}
const ITEM_TEXT = {
  heavySoles: ["Приземление бьёт врагов рядом и снижает урон по вам на 15% на 1 с.", "Радиус волны +20%.", "Защита после приземления +10%.", "Урон волны +60%.", "В центре волны урон +40%."],
  airStep: ["Ещё один прыжок в воздухе.", "Прыжок в воздухе выше на 25%.", "Прыжок в воздухе даёт бег +20% на 1 с.", "Ещё один прыжок в воздухе."],
  bombBay: ["В верхней точке прыжка вы роняете бомбу.", "Взрыв шире на 20%.", "Бомба поджигает землю на 2 с.", "Урон бомбы +50%.", "За первой бомбой падает вторая."],
  jetBoots: ["Рывок в воздухе поджигает землю под вами.", "Полоса огня шире на 50%.", "Огонь горит на 1 с дольше.", "В конце рывка вспыхивает огненный круг."],
  flywheel: ["Скорость бега +10%. За каждые лишние 10% скорости вы наносите +3% урона.", "Ещё +2% урона за каждые 10% скорости.", "Скорость бега +5%.", "Ещё +2% урона за каждые 10% скорости."],
  ram: ["Рывок ранит врагов на пути.", "Таран шире на 20%. Урон +50%.", "Первый враг получает двойной урон. Урон тарана +50%.", "Урон тарана +50%.", "Таран прерывает атаку врага. Урон +50%."],
  momentum: ["Бег быстрее восстанавливает рывок: 1 с за каждые 15 м.", "Для восстановления рывка нужно пробежать на 3 м меньше.", "Для восстановления рывка нужно пробежать на 3 м меньше."],
  cell: ["Пробегите 18 м, и следующий удар вызовет молнию.", "Для заряда нужно пробежать на 5 м меньше.", "Молния задевает ещё одного врага.", "Для заряда нужно пробежать на 5 м меньше.", "Можно накопить второй заряд."],
  coil: ["Каждые 3 с бьёт молнией ближайшего врага.", "Молния задевает ещё одного врага. Урон +50%.", "Перезарядка −0,5 с. Урон +50%.", "Молния прыгает дальше. Урон +50%.", "Одинокого врага молния бьёт дважды. Урон +50%."],
  rod: ["Каждые 10 с отменяет выстрел врага и бьёт стрелка молнией.", "Перезарядка −3 с.", "Молния бьёт всех рядом со стрелком.", "Перезарядка −2 с."],
  cloud: ["Каждые 7 с туча трижды бьёт молнией по толпе.", "Радиус тучи +20%. Урон +50%.", "Туча бьёт ещё один раз. Урон +50%.", "Перезарядка −1 с. Урон +50%.", "После грозы земля бьёт током ещё 2 с. Урон +50%."],
  fang: ["Удары с шансом 15% травят врага на 4 с.", "Шанс отравить +10%.", "Яд действует на 1 с дольше.", "Шанс отравить +10%.", "Повторное отравление сразу наносит урон."],
  flask: ["Каждые 6 с под вами остаётся ядовитая лужа.", "Лужа держится на 1 с дольше.", "Радиус лужи +30%.", "Перезарядка −2 с."],
  mold: ["Каждый десятый удар травит. Яд переходит с убитых на соседа.", "Яд переходит дальше на 60%.", "Яд переходит на двоих.", "Перешедший яд сразу ранит."],
  leeches: ["Каждые 6 с пиявка вызывает кровотечение и лечит вас на 1 ХП.", "Перезарядка −1 с.", "Лечение +2 ХП.", "После гибели врага пиявка переползает на соседнего.", "Перезарядка −1 с."],
  splinter: ["Удары с шансом 15% оставляют стекло. На нём враги кровоточат.", "Шанс оставить стекло +15%.", "Стекло лежит на 2 с дольше.", "Кровотечение длится на 1 с дольше."],
  razor: ["Критические удары вызывают кровотечение на 4 с.", "Кровотечение длится на 1 с дольше.", "Урон кровотечения +50%.", "Повторный крит сразу наносит урон от кровотечения.", "Кровотечение длится на 1 с дольше."],
  hook: ["Каждые 5 с крючок пробивает врагов. Они кровоточат 4 с.", "Перезарядка −2 с.", "Крючок шире на 40%.", "Крючок ранит и на обратном пути."],
  loupe: ["Шанс крита +10%.", "Шанс крита +11%.", "Шанс крита +11%."],
  sight: ["В радиусе 12 м метите врага с наибольшим запасом ХП. Урон по нему +12%.", "Урон по отмеченному врагу +10%.", "Урон по отмеченной элите и боссам +10%.", "Урон по отмеченному врагу +10%."],
  drum: ["Каждая шестая атака сильнее на 40%.", "Урон усиленной атаки +30%.", "До усиления нужно на одну атаку меньше.", "Урон усиленной атаки +30%."],
  powder: ["Каждый восьмой удар вашего первого оружия взрывается.", "Радиус взрыва +20%.", "До взрыва нужно на два удара меньше.", "Урон взрыва +70%."],
  shrapnel: ["Ваши взрывы разбрасывают шесть осколков. Перезарядка 2 с.", "Ещё четыре осколка.", "Осколки пробивают одного врага.", "Перезарядка −0,5 с."],
  well: ["Каждые 4 с удар стягивает врагов в кучу.", "Радиус притяжения +50%.", "Притяжение длится на 0,5 с дольше.", "Перезарядка −1 с.", "Стянутые враги замедляются на 25%."],
  cheese: ["Каждые 8 с прибегает крыса и метит врагов для помощников.", "Крыса живёт на 2 с дольше. Урон +50%.", "Укус вызывает кровотечение. Урон крысы +50%.", "Перезарядка −1 с. Урон крысы +50%.", "Урон помощников по метке +15%. Урон крысы +50%."],
  whistle: ["Каждые 8 с гончая дважды пробегает сквозь врагов.", "Перезарядка −1 с. Урон гончей +50%.", "Гончая пробегает сквозь врагов ещё раз. Урон +50%.", "Урон гончей +50%.", "Перезарядка −1 с. Урон гончей +50%."],
  bell: ["После рывка кот прыгает на врага и царапает всех рядом.", "Радиус удара кота +50%.", "Кот атакует ещё раз.", "Перезарядка −1 с."],
  banner: ["Каждые 7 с ставит знамя. Рядом с ним скорость атаки +20%.", "Знамя стоит на 2 с дольше.", "Радиус действия +25%.", "Скорость атаки рядом со знаменем +10%.", "Скорость атаки +5%. Бонус действует и на турели."],
  purse: ["Монеты продлевают жизнь помощников. Если их нет, приходит хорёк.", "Перезарядка −1 с.", "Монеты продлевают жизнь помощников ещё на 1 с.", "Хорёк приходит и к другим помощникам."],
  fork: ["Каждый третий залп выпускает два боковых снаряда с 30% урона.", "Урон боковых снарядов +20%.", "Для бокового залпа нужен на один выстрел меньше.", "Размер боковых снарядов +25%.", "Боковые снаряды пробивают одного врага.", "Урон боковых снарядов +20%."],
  returnTooth: ["Пули, стрелы и ножи возвращаются и наносят 30% урона.", "Урон на обратном пути +25%.", "На обратном пути снаряды пробивают одного врага.", "Урон на обратном пути +25%.", "На обратном пути снаряды крупнее на 30%.", "Урон на обратном пути +20%.", "Снаряд пролетает ещё 5 м за вашу спину."],
  lens: ["Каждую секунду снаряд пробивает врага и летит в соседа.", "Радиус поиска цели +50%.", "Перезарядка −0,2 с.", "Ещё один отскок."],
  needle: ["Каждые 2 с игла пробивает всех врагов на 12 м.", "Игла шире на 30%.", "Перезарядка −0,8 с.", "Пробив троих врагов, игла делится надвое."],
  bandage: ["Продержитесь 6 с без урона, чтобы восстановить 2 ХП.", "Лечение +2 ХП.", "До лечения нужно продержаться на 1 с меньше."],
  flaskRed: ["Лечение сильнее на 20%. Сразу лечит на 5 ХП.", "Сила лечения +12%.", "Сила лечения +12%."],
  pulse: ["При здоровье ниже 35% лечит на 8 ХП. Перезарядка 30 с.", "Лечение +8 ХП.", "Порог срабатывания +5% здоровья.", "Лечение +8 ХП. Перезарядка −12 с."],
  adrenaline: ["Когда вас ранят, скорость атаки растёт на 20% на 3 с.", "Скорость атаки +15%.", "Эффект длится на 1 с дольше.", "Скорость атаки +15%."],
  airShield: ["Рывок уничтожает вражеские снаряды.", "Полоса шире на 1 м. Радиус защиты +0,5 м, длительность +0,2 с.", "Радиус защиты после рывка +1,5 м.", "Радиус защиты после рывка +1,5 м."],
  shell: ["Смягчает урон свыше 10% вашего запаса ХП вдвое. Перезарядка 6 с.", "Перезарядка −2 с.", "Защита от сильных ударов +10%."],
  coupon: ["Сундуки дешевле на 25%.", "Скидка на сундуки +7%.", "Скидка на сундуки +8%."],
  receipt: ["Каждые 10 монет дают скорость бега +20% на 3 с.", "Скорость бега +20%.", "Для ускорения нужно на 2 монеты меньше."],
  pig: ["Каждые 15 монет дают щит от одного удара.", "Для щита нужно на 3 монеты меньше.", "Для щита нужно на 3 монеты меньше.", "Можно хранить второй щит."],
  thornVest: ["В ответ на удар шипы наносят 6% вашего запаса ХП всем врагам в 4 м.", "Радиус удара +1 м.", "К урону шипов добавляется ещё 4% вашего запаса ХП.", "Шипы также возвращают половину полученного урона.", "К урону шипов добавляется ещё 4% вашего запаса ХП."],
  steel: ["Урон по вам −10%.", "Урон по вам −7%.", "Урон по вам −7%."],
  reclaim: ["Возвращает 20% потерянных ХП за 2 с.", "Возвращает ещё 8% потерянного здоровья.", "Возвращает ещё 8% потерянного здоровья.", "Возвращает ещё 8% потерянного здоровья."],
  lightStep: ["Рывок снимает замедление. Потом скорость бега +20% на 2 с.", "Скорость бега +20%.", "Ускорение длится ещё 1 с. Первые 2 с вас нельзя замедлить."],
  fangs: ["Рывок сквозь кровоточащих врагов ранит их и лечит вас.", "Рывок наносит ещё 30% оставшегося урона кровотечения.", "Лечение за элитного врага +1 ХП.", "Предел лечения за рывок +4 ХП.", "Рывок наносит ещё 30% оставшегося урона кровотечения.", "Каждая поглощённая рана сокращает перезарядку рывка на 0,5 с."],
  scent: ["Урон по кровоточащим врагам +20%.", "Урон по кровоточащим врагам +20%.", "Урон по кровоточащим врагам +20%."],
  chalice: ["Кровоточащие враги рядом лечат вас на 1,5 ХП в секунду.", "Радиус лечения +2 м.", "Два кровоточащих врага удваивают лечение.", "Для двойного лечения хватит одного босса или элитного врага."],
  lancet: ["Первый удар по каждому врагу вызывает кровотечение на 5 с.", "Кровотечение длится на 3 с дольше.", "После заживления раны следующий удар снова её открывает."],
  rangefinder: ["Чем дальше враг, тем больше исходящий урон. До +30%.", "Предел бонуса к урону +15%.", "Полный бонус действует на 1 м ближе.", "Предел бонуса к урону +15%.", "Полный бонус действует на 2 м ближе."],
  ap: ["Пули и стрелы пробивают одного врага.", "Урон после пробивания +25%.", "Снаряд пробивает ещё одного врага.", "Урон после пробивания +20%."],
  stock: ["Снаряды быстрее на 30%. Их урон +8%.", "Скорость снарядов +20%.", "Урон снарядов +16%."],
  tripwire: ["На бегу вы ставите растяжки. Они замедляют врагов на 40%.", "Длина растяжки +2 м.", "Растяжка ловит ещё двоих врагов.", "Расстояние между растяжками −5 м."],
  grip: ["Исходящий урон ближе 3 м +25%.", "Радиус действия +0,5 м.", "Ширина взмаха +20%. Урон +12%.", "Урон +12%."],
  knuckles: ["Каждую секунду кулак бьёт врагов ближе 2 м.", "Взмах шире на 60°. Урон +50%.", "Удар прерывает атаки врагов. Урон +50%.", "Дальность удара +1 м. Урон +50%."],
  rhythm: ["Каждый враг ближе 4 м даёт скорость атаки +4%. До пяти врагов.", "Скорость атаки +6% за врага вместо 4%. До шести врагов.", "Босс считается за пятерых.", "Бонус держится ещё 4 с."],
  escape: ["Убийство ближе 3 м восстанавливает рывок на 0,4 с.", "Перезарядка рывка сокращается ещё на 0,4 с.", "Удар по боссу тоже восстанавливает рывок."],
  giant: ["Вы больше на 30%. Взмахи и шаги тоже.", "Размер +15%.", "Максимум ХП +25.", "Размер +15%.", "Радиус шага +25%. Максимум ХП +20.", "Размер +20%."],
  trample: ["Каждые 3 м ваш шаг бьёт врагов рядом.", "Радиус шага +20%. Урон +50%.", "Урон шага +50% и ещё 4% вашего запаса ХП.", "Между ударами нужно пройти на 0,5 м меньше. Урон +50%.", "Следы замедляют врагов на 25%. Урон +50%."],
  mass: ["Вы больше на 20%. Чем вы больше, тем шире ваши атаки.", "Размер +20%.", "Размер тела сильнее влияет на радиус атак."],
  greaves: ["На бегу вы отталкиваете врага и не получаете урона. Перезарядка 4 с.", "Перезарядка −2 с.", "Отталкивает всех врагов рядом."],
  runner: ["Пробегите 12 м, и 2 с вы бежите сквозь врагов.", "Для прохода сквозь врагов нужно пробежать на 4 м меньше.", "Вы раните врагов, сквозь которых пробегаете.", "Вы проходите сквозь врагов на 1 с дольше.", "Рывок засчитывается за 3 м бега."],
  driveshaft: ["Каждые 8 м бега вы бьёте врагов вокруг.", "Радиус удара +1 м.", "Между ударами нужно пробежать на 2 м меньше.", "Радиус удара +1 м."],
  spring: ["Чем дольше бежите, тем быстрее. До +16%.", "Максимальный бонус к скорости +10%.", "После остановки разгон сохраняется ещё 2 с."],
  tide: ["Рывок пускает волну. Она ранит и отталкивает врагов.", "Ширина волны +1 м.", "Волна возвращается и наносит 40% урона.", "Урон обратной волны +40%.", "Обратная волна наносит боссам полный урон."],
  jet: ["Через 1 с после рывка по его пути бьёт струя воды.", "Задержка перед ударом −0,5 с.", "Ширина струи +30%."],
  foam: ["Рывок оставляет пену. На ней враги медленнее на 20%.", "Пена держится на 1 с дольше.", "Замедление +20%."],
  surf: ["Рывок сквозь трёх врагов возвращает 25% рывка.", "Восстановление рывка +20%.", "Босс считается за троих.", "После восстановления рывка скорость бега +20% на 2 с."],
  heel: ["Приземление поджигает землю на 2 с.", "Радиус огня +1 м.", "Огонь горит на 1 с дольше.", "Урон огня +70%."],
  piston: ["Прыжок выше на 20%.", "Высота прыжка +15%.", "Высота прыжка +15%."],
  dive: ["Рывок в воздухе бросает вас вниз. Урон приземления +25%.", "Урон приземления +25%.", "Приземление восстанавливает 25% рывка.", "Урон приземления +25%."],
  glider: ["Держите прыжок, чтобы парить 1,5 с.", "Время парения +0,5 с.", "Время парения +0,5 с.", "В полёте скорость атаки +40%."],
  cassette: ["В полёте вы роняете бомбы. До трёх за полёт.", "Ещё одна бомба за полёт. Урон +50%.", "Расстояние между бомбами −1 м. Урон +50%.", "Первая бомба разбрасывает три осколка. Урон +50%.", "Ещё две бомбы за полёт. Урон +50%."],
  wings: ["В воздухе вы быстрее на 20%.", "Скорость в воздухе +15%.", "Разворот в воздухе больше не сбивает скорость."],
  ballast: ["Когда падаете, вы роняете три груза.", "Радиус удара +50%.", "Ещё два груза."],
  glands: ["Каждые 4 с вы травите всех врагов в 5 м.", "Радиус отравления +2 м.", "Ядовитое облако остаётся на 1 с.", "Перезарядка −1 с.", "Облако держится на 1 с дольше."],
  sac: ["Когда вас ранят, появляется ядовитое облако. Перезарядка 4 с.", "Радиус облака +2 м.", "Перезарядка −1 с.", "Яд действует и на нападавшего, даже если он далеко."],
  venom: ["Урон яда +20%. Каждые 3 с удар отравляет врага.", "Урон яда +30%.", "Урон яда +30%."],
  oil: ["Масляный след замедляет врагов на 10%. Огонь его поджигает.", "Ширина следа +0,5 м.", "Замедление +10%. Масло горит на 1 с дольше.", "Масло держится на 2 с дольше.", "Урон горящего масла +100%."],
  flint: ["Каждая четвёртая атака поджигает врагов и масло.", "До поджога нужна на одну атаку меньше.", "Враги горят на 2 с дольше.", "Огонь переходит на соседнего врага."],
  embers: ["Каждые 4 с под вами горят угли.", "Угли горят на 1 с дольше.", "Перезарядка −2 с."],
  wick: ["Враги горят на 1 с дольше. Урон огня +10%. Взрывы поджигают.", "Враги горят ещё на 0,5 с дольше.", "Урон огня +30%."],
  spark: ["Криты поджигают. Огонь прыгает с горящего врага на соседа.", "Огонь переходит на врагов на 2 м дальше.", "Огонь переходит ещё на одного врага.", "Перезарядка −0,5 с."],
  ash: ["Горящие враги бьют слабее на 15%. Ранивший вас загорается.", "Урон горящих врагов −15%.", "Нападавший горит на 2 с дольше."],
  coal: ["Каждое пятое убийство оставляет огонь.", "Радиус огня +1 м.", "Для поджога нужно на одно убийство меньше.", "Урон этого огня +40%."],
  snow: ["Каждые 2,5 с снежок бьёт самого быстрого врага и замедляет его.", "Перезарядка −0,5 с. Урон +50%.", "Снежок бьёт всех рядом с целью. Урон +50%.", "Снежок замедляет и атаки врага. Урон +50%."],
  frost: ["В конце рывка вокруг лёд. На нём враги медленнее на 20%.", "Лёд держится на 2 с дольше.", "Радиус льда +1 м."],
  crystal: ["Каждые 5 с ледяной луч бьёт врага и замедляет на 20%.", "Замедление длится на 1 с дольше. Урон +50%.", "Перезарядка −1 с. Урон +50%.", "Луч пробивает врага насквозь. Урон +50%."],
  permafrost: ["Коснувшись вас, враг атакует на 20% медленнее в течение 3 с.", "Замедление длится на 2 с дольше.", "Замедляет и попавших в вас стрелков."],
  rain: ["Каждые 6 с дождь наносит урон врагам. Они промокают.", "Радиус дождя +2 м.", "Дождь идёт на 1 с дольше.", "Мокрые враги замедляются на 15%."],
  drop: ["Каждые 4 с удар оставляет лужу. Она ранит врагов. Урон воды в ней +20%.", "Лужа держится на 1 с дольше.", "Перезарядка −2 с."],
  ebb: ["Каждые 6 с от вас расходится волна. Она ранит и отталкивает.", "Дальность волны +1 м.", "Перезарядка −2 с."],
  conductor: ["Каждые 3 с удар пускает молнию в соседнего врага.", "Молния задевает ещё двух врагов.", "Перезарядка −1 с."],
  cap: ["Каждый четвёртый крит вызывает молнию.", "Для молнии нужен на два крита меньше.", "Если враг один, молния бьёт его дважды."],
  static: ["После рывка следующий удар бьёт молнией двух врагов.", "Молния задевает ещё одного врага.", "Дальность разряда +6 м."],
  reserve: ["Каждые 10 монет дают исходящий урон +1,5%. До +24%.", "Предел бонуса к урону +12%.", "Ещё +0,5% урона за каждые 10 монет.", "Предел бонуса к урону +12%."],
  buckshot: ["Подобранные монеты стреляют во врагов. Монеты остаются.", "До двух дополнительных пуль за залп. Урон +50%.", "Каждая третья пуля пробивает врага. Урон +50%.", "Минимум на две пули больше за залп. Урон +50%."],
  tooth: ["Каждая десятая монета даёт ещё одну.", "Для бонусной монеты нужно на 3 монеты меньше.", "Для бонусной монеты нужно на 3 монеты меньше."],
  bounty: ["С элиты +5 монет, с босса +15.", "За элитного врага +5 монет.", "За босса +15 монет."],
  pristine: ["При полном здоровье исходящий урон +22%.", "Исходящий урон +18%.", "Бонус сохраняется при потере до 5% здоровья."],
  first: ["Урон по врагам с полным здоровьем +25%.", "Урон по здоровым врагам +20%.", "Бонус действует и на врагов, потерявших до 10% здоровья.", "Урон по здоровым врагам +20%."],
  ward: ["Сфера защищает от одного удара. Перезарядка 22 с.", "Перезарядка −5 с.", "Перезарядка −4 с.", "После блока скорость бега +25% на 2 с."],
  edge: ["Урон крита +40%.", "Урон крита +50%.", "Урон крита по боссам и элите +25%."],
  nest: ["Каждые 7 с прилетают две летучие мыши.", "Мыши живут на 1 с дольше. Урон +50%.", "Прилетает ещё одна мышь. Урон +50%.", "Перезарядка −1 с. Урон +50%.", "Мыши пробивают врага насквозь. Урон +50%."],
  hour: ["Помощники и турели остаются с вами на 25% дольше.", "Время действия помощников и турелей +20%.", "Время действия помощников и турелей +20%.", "Время действия помощников и турелей +25%."],
  horn: ["Каждые 18 с приходит волк. Другие помощники появляются на 20% чаще.", "Частота призыва других помощников +20%. Урон волка +50%.", "Перезарядка призыва волка −6 с. Урон волка +50%.", "Частота призыва других помощников +20%. Урон волка +50%."],
  claw: ["Помощники наносят на 20% больше урона.", "Урон помощников +25%.", "Урон помощников +25%."],
  battery: ["Каждые 6 с бега вы ставите разрядник. Он бьёт током.", "Турели работают ещё на 1 с дольше. Урон разрядника +50%.", "Дальность разрядника +1 м. Урон +50%.", "Разрядник бьёт ещё одного врага. Урон +50%."],
  toolbox: ["Рывок переносит к вам ближайшую турель. Перезарядка 6 с.", "Перезарядка −3 с.", "После первого переноса турель работает на 1 с дольше."],
  scope: ["Турели бьют дальше на 20%. Урон по их целям +10%.", "Дальность стрельбы турелей +10%.", "Урон по целям в зоне огня +15%."],
  med: ["Каждые 10 с ставит аптечку. Рядом с ней вы лечитесь.", "Радиус лечения +1 м.", "Аптечка действует на 2 с дольше.", "Лечение +2 ХП в секунду."],
  weight: ["Скорость атаки −28%. Урон ударов и выстрелов +65%.", "Исходящий урон +20%.", "Удары и снаряды крупнее на 15%.", "Исходящий урон +20%.", "Исходящий урон +20%."],
  gloves: ["Чем медленнее оружие, тем больше его урон. До +30%.", "Предел бонуса к урону +18%.", "Предел бонуса к урону +18%."],
  metal: ["Удары и снаряды крупнее на 15%.", "Размер ударов и снарядов +20%.", "Размер ударов и снарядов +20%."],
  crusher: ["Лишний урон при убийстве переходит на соседа: 30%.", "Дальность переноса урона +2 м.", "Доля переносимого урона +30%.", "Урон переходит ещё на двоих врагов.", "Доля переносимого урона +30%."],
  bundle: ["Каждые 5 с вы оставляете мину. Рывок ставит ещё одну.", "Перезарядка −1 с.", "Радиус взрыва +50%.", "Рывок оставляет ещё одну мину.", "Время взведения −0,2 с."],
  fuse: ["Мины готовы на 25% быстрее. Бомбы падают быстрее на 30%.", "Мины взводятся ещё на 15% быстрее, бомбы падают ещё на 20% быстрее.", "Радиус взрыва мин и бомб +30%."],
  pressure: ["Приземление оставляет мину. Взрыв замедляет врагов.", "Мина лежит на 4 с дольше.", "Перезарядка −1 с.", "Время взведения −0,3 с."],
  detonator: ["Урон ваших взрывов +15%. Мины, лежавшие 2 с, +35%.", "Урон взрывов +15%. Для усиления мины нужно на 0,5 с меньше.", "Урон таких мин +15%."],
  rail: ["Попали дальше 10 м: следующая атака быстрее на 15%.", "Требуемая дальность попадания −2 м.", "Ускорение следующей атаки +25%."],
  brace: ["Стоите на месте: урон дальних выстрелов +25%.", "Для усиления выстрела нужно стоять на 0,35 с меньше.", "После начала бега бонус действует ещё 1 с."],
  flare: ["Если враг ближе 3 м, ракета взрывается. Бег +20% на 2 с. Откат 8 с.", "Перезарядка −2 с.", "Скорость бега +25%."],
  bombBelt: ["Каждые 4 с вы роняете бомбу. Вас она тоже ранит.", "Урон бомбы +50%.", "Каждый второй рывок сбрасывает ещё одну бомбу.", "Перезарядка −1 с.", "Взрыв разбрасывает шесть безопасных для вас осколков."],
  mortar: ["Каждые 5 с бросает бомбу во врага. Вас она тоже ранит.", "Урон в центре взрыва +25%.", "Урон бомбы +60%.", "Бомба бьёт и при падении.", "Перезарядка −1 с."],
  blastSuit: ["Свои бомбы ранят вас слабее на 60%, вражеские взрывы на 15%.", "Урон вражеских взрывов −20%.", "После своего взрыва защита держится ещё 1 с.", "После своего взрыва скорость бега +20% на 2 с."],
  crown: ["Каждый шестой удар бьёт ещё и во все стороны.", "Урон дополнительных атак +15%.", "До круговой атаки нужен на один удар меньше.", "Ещё два направления атаки.", "До круговой атаки нужен на один удар меньше."],
  sweep: ["Взмахи шире на 15%.", "Ширина взмаха +10%. Дальность +10%.", "Урон взмахов +40%."],
  rim: ["Вокруг вас кружит пила. От неё враги кровоточат.", "Кровотечение длится на 2 с дольше.", "Ширина пилы +100%."],
  brood: ["Летучая мышь каждые 10 с. Каждый третий помощник раздваивается.", "Двойник живёт дольше на четверть срока призыва. Урон мыши +50%.", "Для двойника нужен на один призыв меньше. Урон мыши +50%."],
  hive: ["Каждые 5 с прилетают три осы. Они жалят и травят.", "Прилетает ещё одна оса. Урон +50%.", "Яд действует на 1 с дольше. Урон +50%.", "Перезарядка −1 с. Урон +50%."],
  pact: ["Каждые 10 с прилетает ворон. Помощник рядом лечит вас.", "Лечение +2 ХП.", "Перезарядка лечения −2 с."],
  relay: ["Каждые 6 с между вами и турелью бьёт ток.", "Перезарядка −2 с.", "Разряд переходит на врага рядом с турелью."],
  sentry: ["Постойте 1 с, и рядом встанет пушка на 6 с.", "Для установки нужно стоять на 0,4 с меньше. Урон +50%.", "Пушка стоит на 2 с дольше. Урон +50%.", "Перезарядка −2 с. Урон +50%.", "Пули пушки пробивают врага. Урон +50%."],
  beacon: ["Каждые 8 с ставит маяк. Рядом чужие снаряды медленнее на 25%.", "Маяк стоит на 2 с дольше.", "Замедление снарядов +10%."],
  pulseLife: ["Ваше лечение ранит врагов в 5 м. +0,5 ХП в секунду.", "Радиус волны +1 м.", "Урон волны +2 за каждое ХП лечения.", "Восстановление +0,5 ХП в секунду.", "Радиус волны +1 м.", "Урон волны +2 за каждое ХП лечения.", "На краю волны враги замедляются на 20%."],
  balm: ["+0,5 ХП в секунду.", "Восстановление +0,5 ХП в секунду.", "Восстановление +0,5 ХП в секунду."],
  blossom: ["Лечит на 4 ХП. Цветок за 8 ХП лечения. По врагам в зоне +15% к ударам.", "Радиус действия +1 м.", "Для цветка нужно на 2 ХП лечения меньше.", "Цветок стоит на 2 с дольше."],
  execution: ["Урон по врагам ниже 20% здоровья +40%.", "Порог здоровья врага +15%.", "Урон по раненым врагам +15%."],
  backswing: ["Бьёте наотмашь после медленной атаки. Без такого оружия каждые 4 с.", "Урон второго удара +25%.", "Второй удар задевает больше врагов.", "Урон второго удара +25%."],
  heart: ["+20 ХП.", "+25 ХП.", "+25 ХП."],
  coffee: ["Скорость атаки +10%.", "Скорость атаки +18%.", "Скорость атаки +18%."],
  boot: ["Скорость бега +10%.", "Скорость бега +10%.", "Скорость бега +10%."],
  pickupMagnet: ["Каждые 8 с притягивает монеты и опыт в радиусе 25 м.", "Радиус притяжения +12 м.", "Перезарядка −2 с.", "Радиус притяжения +13 м.", "Перезарядка −2 с."],
  hand: ["На каждом уровне ещё одна карта."],
  glasses: ["На каждом пятом уровне эпическая карта оружия.", "Эпическая карта появляется на два уровня раньше."],
  blank: ["Два раза бесплатно поменяйте карты уровня.", "Ещё три раза."],
  book: ["Каждые 5 уровней можно бесплатно закрепить карту.", "Между бесплатными закреплениями на два уровня меньше."],
  coin: ["Сразу +5 монет. Менять карты дешевле на 2 монеты.", "Скидка на смену карт +2 монеты.", "Скидка на смену карт +2 монеты."],
  genius: ["Каждые пять новых предметов улучшают один из старых."],
  manual: ["Опыт +10%.", "Опыт +10%.", "Опыт +10%."],
  dash: ["Ещё один рывок.", "Рывок восстанавливается на 15% быстрее.", "Рывок восстанавливается ещё на 15% быстрее."],
  range: ["Оружие бьёт дальше на 20%.", "Дальность оружия +20%.", "Дальность оружия +20%."],
  ammo: ["Каждый выстрел выпускает ещё один снаряд."],
  shield: ["Новый предмет даёт щит на 8 ХП.", "Прочность щита +8 ХП.", "Прочность щита +8 ХП."],
  seed: ["ХП сами восстанавливаются быстрее на 25%.", "Регенерация +30%.", "Регенерация +35%."],
  lifeAmulet: ["Ниже 40% ХП лечение сильнее на 35%.", "Порог здоровья для усиления лечения +10%.", "Сила лечения +35%."],
  stone: ["Исходящий урон +10%.", "Исходящий урон +12%.", "Исходящий урон +12%."],
  gauge: ["Взрывы и круги атак шире на 10%.", "Радиус атак +12%.", "Радиус атак +12%."],
  timer: ["Ваши огонь, лужи и облака держатся на 1 с дольше.", "Длительность +1 с.", "Длительность +1 с."],
  key: ["Следующий платный сундук бесплатный.", "Ещё два бесплатных сундука."],
  chain: ["Урон по боссам и элите +12%.", "Урон по боссам и элите +18%.", "Урон по боссам и элите +18%."],
  luck: ["Шанс 5%, что карта оружия будет редкостью выше.", "Шанс повысить редкость +7%.", "Шанс повысить редкость +7%."],
  ration: ["Каждые 20 кристаллов опыта лечат на 3 ХП.", "Лечение +2 ХП.", "Лечение +2 ХП."],
  eraser: ["Два раза бесплатно уберите карту навсегда."],
  glass: ["Исходящий урон +60%. Максимум ХП −50%."],
  cursed: ["Урон по вам −50%. Бег −70%."],
  deadshot: ["Выстрелы дальше 12 м сильнее на 65%, ближе 6 м слабее на 40%."],
  savage: ["Исходящий урон ближе 3 м +70%, дальше 8 м −50%."],
  tithe: ["Каждые 100 монет: исходящий урон +15%, бег −6%."],
  grudge: ["Урон Колючего жилета вдвое больше. Урон по вам +6%."],
  swarm: ["Помощников вдвое больше. Ваш урон −40%."],
  perforation: ["Пули и стрелы пробивают всех. Их урон −25%."],
  famine: ["Каждые 3 с удар лечит на 2 ХП. Регенерация отключена."],
  storm: ["Ещё два рывка. Каждый восстанавливается на 50% дольше."],
  frostbite: ["Холод вдвое дольше. Урон по замёрзшим +15%. Урон огня −50%."],
  fuseDeal: ["Взрывы шире на 45%, их урон +35%. Чужие взрывы по вам +50%."],
  courier: ["+10 монет. Радиус подбора +25%.", "Радиус подбора +30%."],
  mimicKey: ["В двух следующих платных сундуках выберите один предмет из двух.", "Ещё один платный сундук с выбором.", "Ещё один выбор. Теперь выбирайте из трёх предметов."],
  trial: ["Победа над элитным врагом лечит на 10 ХП и даёт щит на 5 ХП.", "Лечение +10 ХП.", "Прочность щита +10 ХП."]
};
const STAT = {
  damage: "Урон",
  rate: "Скорость атаки",
  radius: "Радиус",
  size: "Размер",
  range: "Дальность",
  time: "Длительность",
  control: "Длительность",
  speed: "Скорость снаряда",
  crit: "Шанс крита",
  critPower: "Урон крита",
  ammo: "Патроны",
  jumps: "Отскоки",
  volley: "Снаряды",
  count: "Враги",
  exit: "Урон на краю огня",
  waveSpeed: "Скорость волны",
  reload: "Скорость перезарядки",
  landing: "Урон приземления",
  tickRate: "Скорость яда",
  intercept: "Скорость блока",
  reflection: "Урон отражения",
  turn: "Поворот ракет",
  lift: "Сила броска",
  deploy: "Скорость установки"
};
const OWN = {
  millstones: { speed: "Отбрасывание" },
  gong: { speed: "Отбрасывание" },
  boots: { speed: "Отбрасывание" },
  blunderbuss: { speed: "Отбрасывание", size: "Ширина веера", volley: "Дробины" },
  axe: { size: "Ширина взмаха" },
  whirlwind: { speed: "Сила притяжения" },
  knives: { jumps: "Пробивание", volley: "Ножи" },
  mines: { speed: "Скорость взведения" },
  siphon: { speed: "Скорость лечения" },
  fissure: { speed: "Сила броска", size: "Ширина" },
  golem: { speed: "Скорость голема" },
  beehive: { speed: "Скорость пчёл", volley: "Пчёлы" },
  airship: { speed: "Скорость полёта" },
  roller: { speed: "Скорость вала", size: "Ширина вала" },
  lighthouse: { size: "Ширина луча" },
  prism: { size: "Ширина луча" },
  flamethrower: { size: "Ширина струи" },
  fireTrail: { size: "Ширина следа" },
  billiard: { size: "Размер шара" },
  charm: { damage: "Урон очарованных" }
};
const statName = (weapon, key) => OWN[weapon]?.[key] ?? STAT[key] ?? key;
const statValue = (b2) => `+${b2.value}${b2.unit.trim() ? "%" : ""}`;
const WEAPON_TEXT = {
  wanderer: ["", "Каждый третий удар задевает всех вокруг и выпускает ударную волну."],
  archer: ["", "Веер из пяти стрел. Каждый пятый меткий залп вызывает дождь стрел."],
  mage: ["", "Сфера стягивает врагов к первой цели и взрывается."],
  ninja: ["", "Рывок режет врагов трижды. Раны кровоточат."],
  millstones: ["Два камня кружат вокруг вас и бьют врагов.", "Камни разлетаются по спирали и возвращаются."],
  gong: ["Удар гонга отбрасывает врагов вокруг вас.", "До пяти задетых врагов выпускают ударные волны."],
  axe: ["Секира бьёт широким взмахом в сторону толпы.", "Попадание по трём врагам запускает полный оборот."],
  rifle: ["Стреляет очередью в самого крепкого врага.", "Чем дольше винтовка бьёт одну цель, тем быстрее она стреляет."],
  boots: ["На ходу каждый третий метр вы топчете врагов.", "За каждым шагом идут ещё два гигантских следа."],
  blunderbuss: ["Залп дроби в ближайшего врага.", "Второй ствол стреляет в обратную сторону."],
  shoulderGun: ["Ядро летит в случайного врага и взрывается.", "Ядро разбрасывает картечь."],
  gasGrenade: ["Граната выпускает ядовитый газ в гуще врагов.", "Через 1,5 с на месте цели появляется второе облако."],
  lightning: ["Молнии бьют трёх случайных врагов.", "Между молниями натягиваются жгучие дуги."],
  billiard: ["Шар отскакивает от врага к врагу.", "При первом попадании от шара отделяются ещё два."],
  fireTrail: ["На бегу за вами горит земля.", "Пересеките свой след, и земля вспыхнет."],
  lighthouse: ["Луч вращается и жжёт врагов вокруг вас.", "Луч отражается от каждого врага в ближайшего к нему противника."],
  mirrorShield: ["Отбивает снаряды обратно и бьёт ближнего врага.", "Копит отбитые снаряды и выпускает их разом."],
  whirlwind: ["Смерч идёт в толпу и затягивает врагов.", "В конце пути смерч роняет камни."],
  knives: ["Восемь ножей летят во все стороны.", "Ножи летят по спирали и пробивают врагов."],
  roller: ["Каменный вал катится и давит врагов.", "Следом за валом на врагов падают каменные плиты."],
  catapult: ["Бросает валун в дальнюю толпу.", "Валун отскакивает ещё дважды."],
  shadow: ["Через 0,8 с Тень повторяет удар основного оружия с 53% урона.", "Тень повторяет удар основного оружия и бьёт врага со спины."],
  mines: ["Вы оставляете за собой мины.", "Взрыв подрывает соседние мины."],
  siphon: ["Тянет кровь из трёх врагов рядом и лечит вас.", "Нити дотягиваются до следующих врагов."],
  rockets: ["Выпускает ракеты во врагов.", "Ракета раскрывается над целью градом осколков."],
  fissure: ["Трещина бежит в толпу, из неё растут пики.", "Трещина разветвляется."],
  flamethrower: ["Поливает огнём ближнюю толпу.", "Перегрев выпускает огненное ядро."],
  iceAura: ["Волна холода бьёт и замедляет врагов.", "Лёд на врагах лопается и ранит соседей."],
  golem: ["Каменный голем бьёт кулаками по земле.", "Голем бросает валун в следующую толпу."],
  beehive: ["Пчёлы жалят ближайших врагов.", "Осы всем роем пикируют на одну цель."],
  prism: ["Кристалл пробивает врагов лучом насквозь.", "Луч делится на три."],
  turret: ["На бегу вы ставите турели. Они стреляют сами.", "Между турелями горит режущий луч."],
  charm: ["На 4 с обращает до трёх обычных врагов против своих.", "Очарованные переманивают тех, кого бьют."],
  airship: ["Сбрасывает бомбы на строй врагов.", "Каждая бомба взрывается дважды."]
};
const RECIPE_TEXT = {
  "Метеоритный дождь": "Камни падают на врагов и пускают волну.",
  "Орбитальная батарея": "Камни кружат и ещё стреляют.",
  "Резонанс": "После волны следующее попадание по врагу вызывает взрыв.",
  "Боевой вихрь": "На бегу секира катится вперёд и режет всех.",
  "Штурмовая винтовка": "Рывок перезаряжает магазин и даёт очередь.",
  "Небесная поступь": "В воздухе каждый шаг обрушивает камни под вами.",
  "Стеклобой": "Взрыв оставляет на земле битое стекло.",
  "Разделитель": "Два облака газа расходятся в стороны.",
  "Солнечный венец": "Вместо одного луча вокруг вас несколько коротких.",
  "Щит возмездия": "После блока щит летит во врага и возвращается.",
  "Воронка": "Смерч стоит там, где больше всего врагов.",
  "Жатвенный смерч": "Внутри смерча кружит секира.",
  "Землелом": "По бокам вала вырастают каменные пики.",
  "Каменный пинбол": "Валун скачет от толпы к толпе.",
  "Огненная тень": "Тень повторяет атаки и дышит огнём.",
  "Мины-ульи": "При взрыве из каждой мины вылетает пчела.",
  "Пулемётное гнездо": "Чем дольше турель бьёт цель, тем быстрее стреляет.",
  "Грозовой фронт": "Каждая сброшенная бомба бьёт ещё и молнией."
};
const recipeText = (r) => RECIPE_TEXT[r.name] ?? r.attack;
function itemText(id, n2) {
  return ITEM_TEXT[id]?.[n2 - 1] ?? items[id]?.ranks[n2 - 1] ?? "";
}
const SET_TEXT = {
  1: "Спасает от смертельного удара. Перезарядка 45 с.",
  2: "Рывок сквозь кровоточащих лечит. Избыток даёт щит до 12% ХП на 5 с.",
  3: "Стрелы и пули пробивают всех. С 10 м весь урон +20%.",
  4: "Если в 3 м хотя бы пять врагов, бьёте по кругу даже без клинка.",
  5: "Вы становитесь крупнее и можете проходить сквозь врагов.",
  6: "Рывок пускает вперёд огненный таран.",
  7: "По мокрым врагам урон +20%. Волна мочит на 3 с.",
  8: "Приземление раскалывает землю до места прыжка.",
  9: "В полёте роняете бомбы. Урон авиабомб +25%. Взрыв замедляет врагов.",
  10: "Отравленные враги раз в секунду ранят соседей в радиусе 2,5 м.",
  11: "Масляный след замедляет врагов на 35%. В нём урон огня +30%.",
  12: "Холод ранит врага через 1 с и затем каждые 2 с.",
  13: "После четырёх молний туча бьёт врагов рядом с вами 6 раз.",
  14: "Вокруг вас кружат золотые диски. Больше монет, больше дисков.",
  15: "Пока здоровье полное, шанс крита +30%.",
  16: "Каждый третий ушедший помощник зовёт трёх ос. Перезарядка 5 с.",
  17: "Меньше двух турелей? Ставите одну каждые 8 с. Перекрёстный огонь +30%.",
  18: "Удар пускает за цель волну на 18% урона. Перезарядка 0,4 с.",
  19: "Мины тянут врагов и взрываются дважды. Без мин ставите их каждые 5 с.",
  20: "Свои наземные бомбы лечат на 4% ХП. Если их нет, падают каждые 4 с.",
  21: "Лечение ранит врагов вокруг. Через 0,8 с волна повторяется вполсилы.",
  22: "В сундуках чаще эпические и легендарные вещи."
};
const setText = (id) => SET_TEXT[id] ?? sets.find((s2) => s2.id === id)?.effect ?? "";
const ARSENAL_UI = {
  absorb: "Поглощение",
  keep: "Просто улучшить",
  forge: "Кузница",
  upgrade: "Улучшить предмет",
  devil: "Дьявольский торговец",
  choice: "Возьмите один предмет",
  newWeapon: "Новое оружие",
  weapon: "Оружие",
  item: "Предмет",
  step: (a2, b2) => `Ранг ${a2} → ${b2}`,
  becomes: (name) => `Станет: ${name}`,
  canAbsorb: (name) => `Можно поглотить: ${name}`,
  gone: (name) => `Исчезнет: ${name}`,
  freed: "Место для оружия освободится",
  counted: (name, set) => `${name} останется в наборе «${set}»`,
  nothingLost: "Ничего не исчезнет",
  mystery: "Тайная находка",
  mysteryText: "Случайный новый предмет.",
  gold: "Кошелёк",
  goldText: "+10 монет.",
  lock: "Закрепить",
  ban: "Убрать навсегда",
  reroll: "Другие карты",
  back: "Назад",
  leave: "Уйти",
  pinned: "Закреплено",
  free: (n2) => `ещё ${n2}`,
  coins: (n2) => `${n2} монет`,
  hintLock: "Выберите карту: она будет и на следующем уровне. Z: отмена",
  hintBan: "Выберите карту, которая больше не появится в этом забеге. B: отмена",
  hintForge: (left) => left > 1 ? "Можно улучшить два предмета" : "Можно улучшить ещё один предмет",
  hintUpgrade: "Все находки уже ваши. Улучшите одну бесплатно",
  hintDevil: "Одна сделка на этаже. Она останется до конца забега",
  poor: "Не хватает монет",
  setDone: "Набор собран",
  rank: (r) => `Ранг ${r}`
};
const C = "#C", B = "#B";
const p = (d2, c2 = C) => `<path d="${d2}" fill="${c2}"/>`;
const s = (d2, w = 3.4, c2 = C) => `<path d="${d2}" fill="none" stroke="${c2}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const o = (x, y, r, c2 = C) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c2}"/>`;
const turn = (a2, body) => `<g transform="rotate(${a2})">${body}</g>`;
const round = (n2, body) => Array.from({ length: n2 }, (_, i) => turn(360 / n2 * i, body)).join("");
const both = (body) => `${body}<g transform="scale(-1 1)">${body}</g>`;
const SIGNS = {
  // ---- the heroes' own
  wanderer: ["#ff9a7d", turn(45, p("M0 -31L4.6 -24L3.9 9L-3.9 9L-4.6 -24Z") + s("M0 -22V4", 1.8, B) + p("M-11.5 8L-8 11.2L8 11.2L11.5 8L10 15L3 14.6L-3 14.6L-10 15Z") + p("M-2.3 16H2.3L2 25H-2Z") + p("M0 24.5L4 28L0 32L-4 28Z"))],
  archer: ["#9cb8ff", turn(-45, s("M-8 -25C15 -15 15 15 -8 25", 5) + s("M-8 -25V25", 1.8) + s("M-24 0H16", 3.4) + p("M27 0L14 -7V7Z") + p("M-25 0L-20 -6.5H-12L-17 0L-12 6.5H-20Z"))],
  mage: ["#cda6ff", turn(45, s("M0 -3V29", 5) + s("M-11 -25C-14 -5 14 -5 11 -25", 4.6) + o(0, -20, 7) + p("M-5.5 4H5.5V8H-5.5Z"))],
  ninja: ["#ed97af", turn(45, p("M6 -32C-3 -20 -5.4 -4 -3.8 9L3.4 9C2.4 -5 5 -18 6 -32Z") + p("M-9.5 9.6H9.5V13.6H-9.5Z") + p("M-3 14.4H3V31H-3Z") + s("M-3 19L3 23M3 19L-3 23M-3 26L3 30", 1.6, B))],
  // ---- found on the way
  millstones: ["#d3bb98", o(-10, -10, 14) + o(-10, -10, 4.4, B) + s("M-10 -18.6V-22M-10 -1.4V2M-18.6 -10H-22M-1.4 -10H2", 2.6, B) + o(13, 13, 12) + o(13, 13, 3.8, B) + s("M13 5.4V2.6M13 20.6V23.4M5.4 13H2.6M20.6 13H23.4", 2.4, B) + s("M11 -23C18 -20 22 -15 24 -8M-11 24C-17 22 -22 17 -24 10", 3)],
  gong: ["#8fc0f2", p("M-24 -24H24L26 -19.5H-26Z") + both(p("M-22 -21H-18V23H-24Z")) + s("M-6 -20L-5 -12M6 -20L5 -12", 1.8) + o(0, 1.5, 14.6) + `<circle cy="1.5" r="10" fill="none" stroke="${B}" stroke-width="2"/>` + o(0, 1.5, 3.6, B)],
  axe: ["#e0a27c", turn(38, s("M0 -27V29", 5) + both(p("M2 -17C8 -18 11 -22 13 -27C25 -20 27 0 15 9C12 4 8 1 2 0Z")) + both(s("M17 -17C20 -11 19 -4 15 1", 2, B)))],
  rifle: ["#b9c4d3", turn(-22, p("M-28 -5H-13L-10 1L-18 3L-22 10H-28Z") + p("M-14 -7H9V3H-14Z") + p("M8 -5H28V-1H8Z") + p("M-5 -13H4V-8H-5Z") + p("M-2 3H5.4C5.6 9 7.4 13 10 17L3 19C-1 14 -2 9 -2 3Z") + p("M-11 3H-5.4L-8 13H-13.4Z"))],
  boots: ["#cf9a68", p("M-15 -25H5V-5C9 1 22 1 25 11V16H-17V-5Z") + p("M-18 18.4H26V24H-18Z") + s("M-15 -16.6H5", 2.4, B) + s("M4 -1L9 -5M9 3L14 -1", 2.2, B)],
  blunderbuss: ["#d7afa0", turn(-24, p("M-7 -5.4L10 -7L25 -15V15L10 7L-7 5.4Z") + p("M-28 4L-13 -5H-7V6H-11L-23 16Z") + s("M-9 6C-9 13 -1 13 -1 6", 2.6) + s("M10 -6V6", 2.2, B))],
  shoulderGun: ["#a9b2c6", p("M-20 26C-20 12 -10 8 0 8C10 8 20 12 20 26Z") + `<g transform="translate(-1 -5) rotate(-24)">${p("M-15 -9H15V9H-15C-25 9 -25 -9 -15 -9Z") + p("M16 -12H23V12H16Z") + s("M-8 -9V9M4 -9V9", 2.2, B)}</g>` + o(0, 17, 3.4, B)],
  gasGrenade: ["#a5e05a", p("M-3 -8C-15 -2 -16 24 2 24C20 24 19 -2 7 -8Z") + p("M-4 -17H8V-10H-4Z") + s("M8 -16C15 -20 20 -13 18 -4", 3) + o(-12, -17, 6.4) + o(-21, -9, 5) + o(-20, -22, 4) + o(-3, 7, 3, B) + o(7, 7, 3, B) + s("M-3 15H7", 2.6, B)],
  lightning: ["#8fe0ff", p("M3 -25L-12 2L-2 1L-7 24L13 -6L3 -5L10 -25Z") + p("M-13 -21L-22 -3L-17 -4L-20 10L-11 -9L-16 -8L-10 -21Z") + p("M19 -4L14 9L18 8L15 20L24 4L19.5 5L23 -4Z")],
  billiard: ["#e9edf5", o(8, 8, 17) + o(12.6, 2.6, 6.2, B) + s("M-1 12C1 17 5 19.6 10 19.6", 2.4, B) + s("M-26 14L-17 -17L-5 -5", 3.4) + s("M-28 -23H-4", 4)],
  fireTrail: ["#ffa24e", p("M1 -28C5 -17 17 -11 16 4C15 14 8 19 0 19C-9 19 -17 13 -16 3C-15 -5 -9 -7 -8 -14C-4 -11 -3 -8 -2 -4C2 -9 4 -18 1 -28Z") + p("M1 2C4 6 7 8 6 12C5 16 -5 16 -6 11C-7 7 0 7 1 2Z", B) + s("M-27 25H-15M-9 25H9M15 25H27", 3.6)],
  lighthouse: ["#91e6dc", p("M-7.5 -9H7.5L12 25H-12Z") + p("M-7.5 -19H7.5V-11.4H-7.5Z") + p("M0 -28L10 -19.8H-10Z") + p("M-9 2.6L9 -1.4V4L-9.6 8ZM-10.6 15L10.4 10.6L11 16L-11.4 20.6Z", B) + both(p("M10.5 -15.5L27 -23V-7Z"))],
  mirrorShield: ["#b7dcef", p("M0 -26C8 -21 16 -20 22 -20C23 2 16 17 0 27C-16 17 -23 2 -22 -20C-16 -20 -8 -21 0 -26Z") + p("M0 -19C6 -15.6 11 -14.6 16 -14.4C16 2 11 12 0 19.6C-11 12 -16 2 -16 -14.4C-11 -14.6 -6 -15.6 0 -19Z", B) + s("M-8 6L6 -10M-2 11L10 -3", 3)],
  whirlwind: ["#bfe3dc", s("M-24 -20C-12 -13 12 -13 24 -20C12 -27 -12 -27 -24 -20", 3.8) + s("M-19 -10C-8 -3 12 -4 19 -10", 4.6) + s("M-12 1C-4 7 10 6 14 1", 4.6) + s("M-5 12C0 16 8 15 11 11", 4.4) + s("M2 21C5 24 8 23 9 20", 4)],
  knives: ["#d6deea", round(8, p("M0 -28L4.4 -18L2.6 -9H-2.6L-4.4 -18Z")) + o(0, 0, 4.6)],
  roller: ["#c3a98a", p("M-15 -16H15C27 -16 27 16 15 16H-15C-27 16 -27 -16 -15 -16Z") + '<ellipse cx="-14" rx="6.4" ry="12" fill="#B"/><ellipse cx="-14" rx="2.6" ry="5" fill="#C"/>' + s("M-1 -11V11M9 -11V11", 2.4, B) + s("M-27 23H27", 4)],
  catapult: ["#d9b98a", p("M-23 13H22L24 18H-25Z") + p("M-3 13L3 -8H8L14 13H9L5.6 1L2 13Z") + p("M13 5L-15 -14L-13 -17.5L15 1Z") + p("M-24 -13C-24 -7 -16 -4 -11 -9L-17 -18Z") + p("M-22 -16L-24 -22L-19 -27L-12 -25L-11 -19L-15 -17.5L-17 -20Z") + [-14, 13].map((x) => o(x, 20, 7.4, B) + o(x, 20, 5.6) + o(x, 20, 1.9, B)).join("")],
  shadow: ["#a99bd8", s("M8 -26C15 -22 18 -16 17 -9C23 -4 27 8 27 24", 3.6) + p("M-7 -27C2 -22 4 -15 3 -8C10 -3 13 9 13 25H-26C-26 9 -23 -3 -16 -8C-17 -15 -15 -22 -7 -27Z") + p("M-13 -8C-13 -16 -1 -16 -1 -8C-1 -2 -13 -2 -13 -8Z", B) + o(-9.4, -8.6, 1.7) + o(-4.6, -8.6, 1.7) + s("M-7 6V24", 2.2, B)],
  mines: ["#9fc2bc", round(8, s("M0 -15V-22", 3.4) + o(0, -24, 3.6)) + o(0, 0, 17) + p("M-6.6 -3.4H6.6L3.4 2.6H-3.4Z", B) + o(0, 7.6, 2.8, B) + s("M-11.6 -4C-10.4 -8 -8 -10.4 -4.6 -11.6", 2.4, B)],
  siphon: ["#ff7c86", p("M0 -5C7 5 13 11 13 16.6C13 23 7 27.6 0 27.6C-7 27.6 -13 23 -13 16.6C-13 11 -7 5 0 -5Z") + s("M0 -1C-3 -14 -14 -11 -20 -21M0 -2V-24M0 -1C3 -14 14 -11 20 -21", 3) + o(-21, -22, 4.4) + o(0, -24, 4.4) + o(21, -22, 4.4) + s("M-7 17C-7 20.6 -4 22.6 -1 22.8", 2.4, B)],
  rockets: ["#ff9f86", turn(42, p("M0 -30C8 -22 9 -10 8 9H-8C-9 -10 -8 -22 0 -30Z") + both(p("M7 -2L17 9V17L7 11Z")) + p("M-5 12H5L0 29Z") + o(0, -10, 4, B))],
  fissure: ["#c9b7a0", p("M-27 20L-18 -4L-10 20Z") + p("M-10 20L0 -27L11 20Z") + p("M11 20L19 0L27 20Z") + s("M0 -18L2.6 16M-18 3L-16 16M19 7L20 16", 2, B) + s("M-28 26L-14 23L-4 27L9 23L28 26", 3)],
  flamethrower: ["#ffb05c", p("M-28 -9H-17V11H-28Z") + p("M-18 -1H3V6H-18Z") + p("M-10 6H-4L-6 16H-12Z") + p("M4 2.6C9 -9 14 -9 16 -21C21 -14 28 -7 28 3C28 14 19 19 12 15.6C8 13.6 6 9 4 2.6Z") + p("M13 5C17 2 18 -2 18 -6C22 -2 23 3 21 7C19 10 14 9 13 5Z", B)],
  iceAura: ["#a9e6ff", round(6, s("M0 0V-22M-5.6 -20.6L0 -15L5.6 -20.6M-4.6 -11.6L0 -7L4.6 -11.6", 3)) + `<circle r="26.4" fill="none" stroke="${C}" stroke-width="2.4" stroke-dasharray="15 12.6" stroke-dashoffset="7.5"/>`],
  golem: ["#b6bfa8", p("M-9 -27H9L12 -17L9 -9H-9L-12 -17Z") + p("M-15 -7H15L18 6L10 24H-10L-18 6Z") + both(p("M19 0H28V17H19Z")) + p("M-7 -20H-2V-15.6H-7ZM2 -20H7V-15.6H2Z", B) + s("M-6 0L1 6L-3 14", 2.2, B)],
  beehive: ["#f7a5a4", [[-27, 8], [-16.4, 13.4], [-5.8, 17], [4.8, 15.4], [15.4, 10]].map(([y, w]) => `<rect x="${-w - 3}" y="${y}" width="${2 * w}" height="9" rx="4.5" fill="${C}"/>`).join("") + o(-3, 7, 5.4, B) + `<ellipse cx="21" cy="-17" rx="5.6" ry="3.8" fill="${C}"/>` + s("M18 -21C16 -27 21 -28 21.4 -22", 2.2)],
  prism: ["#e3b7ff", p("M0 -28L15 -9L0 28L-15 -9Z") + s("M-14 -9H14M-5 -9L0 26M5 -9L0 -26", 2, B) + s("M-28 8L-13 3M14 2L28 -5M13 6L28 7M11 10L27 18", 3)],
  turret: ["#9fd0c0", s("M-3 1L-17 25M-3 1L12 25M-3 1V23", 4.6) + p("M-19 -17H7V1H-19Z") + p("M6 -14H27V-9.4H6ZM6 -6.6H27V-2H6Z") + o(-9, -8, 4.4, B)],
  charm: ["#ff8fcb", p("M0 24C-19 9 -26 1 -24 -10C-22 -21 -7 -24 0 -12C7 -24 22 -21 24 -10C26 1 19 9 0 24Z") + s("M1 0C1 -4 -5 -4 -5 1C-5 7 7 7 7 -1C7 -9 -11 -9 -11 2", 2.8, B)],
  airship: ["#e8c9a0", p("M-23 -8C-18 -25 13 -25 27 -8C13 9 -18 9 -23 -8Z") + p("M-28 -18L-17 -11V-5L-28 2Z") + s("M-16 -8H20M-10 -16C-2 -20 8 -19 16 -14", 2, B) + p("M-7 6H11L7 13H-3Z") + o(-9, 20, 3.8) + o(3, 22, 3.8) + o(15, 20, 3.8)]
};
const weaponColor = (id) => SIGNS[id]?.[0] ?? "#b8bdd4";
const weaponSign = (id, c2 = weaponColor(id), ground = field(c2, 0.129)) => (SIGNS[id]?.[1] ?? `<path d="M0 -14L14 0L0 14L-14 0Z" fill="${C}"/>`).replaceAll(C, c2).replaceAll(B, ground);
const weaponHex = (id) => {
  const c2 = weaponColor(id), b2 = field(c2);
  return halo(HEX.out) + shape(HEX.out, b2) + shape(HEX.ring, c2, ' fill-rule="evenodd"') + at(0, 0, weaponSign(id, c2, b2), 0.5);
};
const weaponSvg = (id, k) => {
  const w = Math.round(56 * k), t = Math.round(62 * k);
  return svg(w, t, weaponHex(id), "-28 -31 56 62");
};
const ITEMS$5 = {};
const SETS$5 = {};
const a = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ITEMS: ITEMS$5,
  SETS: SETS$5
}, Symbol.toStringTag, { value: "Module" }));
const ITEMS$4 = {};
const SETS$4 = {};
const b = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ITEMS: ITEMS$4,
  SETS: SETS$4
}, Symbol.toStringTag, { value: "Module" }));
const ITEMS$3 = {};
const SETS$3 = {};
const c = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ITEMS: ITEMS$3,
  SETS: SETS$3
}, Symbol.toStringTag, { value: "Module" }));
const ITEMS$2 = {};
const SETS$2 = {};
const d = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ITEMS: ITEMS$2,
  SETS: SETS$2
}, Symbol.toStringTag, { value: "Module" }));
const ITEMS$1 = {};
const SETS$1 = {};
const e = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ITEMS: ITEMS$1,
  SETS: SETS$1
}, Symbol.toStringTag, { value: "Module" }));
const ITEMS = {};
const SETS = {};
const f = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ITEMS,
  SETS
}, Symbol.toStringTag, { value: "Module" }));
const ALL = [a, b, c, d, e, f];
const ITEM_SIGN = Object.assign({}, ...ALL.map((m) => m.ITEMS));
const SET_SIGN = Object.assign({}, ...ALL.map((m) => m.SETS));
const ITEM_NO = { heavySoles: 42, airStep: 41, flywheel: 37, ram: 35, cell: 34, splinter: 79, fork: 76, returnTooth: 77, crown: 75, boot: 33, luck: 89, rim: 1, fang: 2, scent: 3, chalice: 6, glass: 97 };
const TIER_LOOK = [null, "simple", "rare", "epic", "legendary"];
const itemLook = (id) => items[id].pool === "devil" ? "cursed" : TIER_LOOK[items[id].rarity] ?? "simple";
const isDeal = (id) => items[id].pool === "devil";
const drawables = /* @__PURE__ */ new Map();
function itemDrawable(id) {
  let d2 = drawables.get(id);
  if (!d2) {
    const no = ITEM_NO[id] ?? 0, own = no ? void 0 : ITEM_SIGN[id];
    drawables.set(id, d2 = { id, no, name: items[id].name, slot: isDeal(id) ? "cursed" : "attack", ...no ? {} : own ? { tint: own[0], sign: own[1] } : { tint: RARITY_METAL[itemLook(id)].word } });
  }
  return d2;
}
const setDrawable = (id, first, name) => {
  const s2 = SET_SIGN[id];
  return s2 ? { id: `set:${id}`, no: 0, name, slot: "attack", tint: s2[0], sign: s2[1] } : itemDrawable(first);
};
const itemRow = (a2) => Object.keys(a2.owned).map(itemDrawable);
const cardTint = (c2) => {
  const rgb2 = parseInt(c2.slice(1), 16), red2 = rgb2 >> 16, green = rgb2 >> 8 & 255, blue = rgb2 & 255;
  return red2 >= 210 && green >= 155 && blue < green * 0.84 && red2 >= green * 0.94 ? "#91e6dc" : c2;
};
const big = (body, k) => `<g transform="translate(220 330) scale(${k})">${body}</g>`;
function itemFace(id, rank) {
  const d2 = itemDrawable(id), more = items[id].maxRank > 1;
  return { name: d2.name, color: cardTint(colorOf(d2)), file: cardArt(d2, 1), rank: more ? rank : 0, double: false, stat: false, sign: big(bareSign(d2), 4.4) };
}
function weaponFace(id, name, rank, evolved) {
  const color = cardTint(weaponColor(id));
  return { name, color, file: null, rank, double: evolved, stat: false, sign: big(weaponSign(id, "currentColor", cardGround(color)[1]), 4.1) };
}
const secondOf = (g) => g.recipe?.kind === "weapon" ? g.recipe.donor : null;
const row = (before, value) => ({ before, value, after: "", ref: null, same: false });
function boosts(weapon, list) {
  const sum = /* @__PURE__ */ new Map();
  for (const b2 of list) {
    const q2 = sum.get(b2.type);
    sum.set(b2.type, q2 ? { ...q2, value: q2.value + b2.value } : b2);
  }
  return [...sum].map(([k, b2]) => row(statName(weapon, k), statValue(b2)));
}
const numbers = (c2, rows) => {
  const box = h("div", rows.length > 2 ? "rx-nums2 rx-ar-nums" : "", c2.words);
  for (const r of rows) numberRow(box, r, "was", rows.length > 2 ? 19 : 23, c2.bright, c2.dim);
};
const says = (c2, s2, cls = "") => h("p", cls, c2.words, s2);
function openArsenal(host, a2, cb) {
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    host.close();
    cb.done();
  };
  if (a2.shop?.kind === "forge" || a2.shop?.kind === "upgrade") openForge(host, a2, finish, cb);
  else openRow(host, a2, null, false, finish, cb);
}
function levelOffer(a2, c2) {
  const g = a2.weapons.find((q2) => q2.def.id === c2.id), base = { lock: true, ban: true, pinned: a2.nextPin === c2.id, take: () => a2.take(a2.cards.indexOf(c2)) };
  if (g) {
    const next = g.rank + 1, turns = !g.evolved && next >= g.def.evolveAt, fuse2 = c2.routes.find((r) => r.recipe)?.recipe;
    return {
      ...base,
      face: weaponFace(g.def.id, turns ? g.def.evolution.name : g.name, next, g.evolved || turns),
      look: TIER_LOOK[c2.tier],
      word: UI.rarityUp[TIER_LOOK[c2.tier] ?? "simple"],
      take: () => c2.routes.length > 1 ? "routes" : a2.take(a2.cards.indexOf(c2)),
      write: (k) => {
        if (turns) says(k, WEAPON_TEXT[g.def.id]?.[1] || g.def.evolution.attack);
        numbers(k, boosts(g.def.id, c2.boosts));
        if (fuse2) says(k, ARSENAL_UI.canAbsorb(fuse2.source), "rx-ar-more");
      }
    };
  }
  if (c2.kind === "new") return { ...base, lock: false, face: weaponFace(c2.id, arms[c2.id].name, 1, false), look: null, write: (k) => {
    says(k, ARSENAL_UI.newWeapon, "rx-ar-kind");
    says(k, WEAPON_TEXT[c2.id]?.[0] || arms[c2.id].attack);
  } };
  if (c2.kind === "item") {
    const n2 = a2.rank(c2.id) + 1;
    return { ...base, face: itemFace(c2.id, n2), look: null, write: (k) => {
      says(k, ARSENAL_UI.step(roman(n2 - 1), roman(n2)), "rx-ar-kind");
      says(k, itemText(c2.id, n2));
      says(k, ARSENAL_UI.rank("I") + " · " + itemText(c2.id, 1), "rx-ar-dim");
    } };
  }
  const gold2 = c2.kind === "gold";
  return { ...base, lock: false, ban: false, pinned: false, face: plainFace(gold2 ? ARSENAL_UI.gold : ARSENAL_UI.mystery, gold2 ? "#f7c65a" : "#7fdccb", gold2), look: null, write: (k) => {
    says(k, gold2 ? ARSENAL_UI.goldText : ARSENAL_UI.mysteryText);
  } };
}
const plainFace = (name, color, gold2) => ({
  name,
  color,
  file: null,
  rank: 0,
  double: false,
  stat: false,
  sign: `<g transform="translate(220 330) scale(4.6)" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${gold2 ? '<circle r="17"/><circle r="11.6" stroke-width="2"/><path d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="currentColor"/>' : '<path d="M-18 -4H18V17H-18ZM-15 -15H15L18 -4H-18ZM-4 -4V3H4V-4"/><path d="M0 -26V-21M-13 -24L-10.6 -20M13 -24L10.6 -20" stroke-width="2.6"/>'}</g>`
});
function routeOffers(a2, c2) {
  const g = a2.weapons.find((q2) => q2.def.id === c2.id), none = { lock: false, ban: false, pinned: false };
  return c2.routes.map((r, j) => {
    const x = r.recipe, turns = g.rank + 1 >= g.def.evolveAt, name = x?.name ?? (turns ? g.def.evolution.name : g.name);
    return {
      ...none,
      face: weaponFace(g.def.id, name, r.rank, !!x || turns),
      look: TIER_LOOK[c2.tier],
      word: x ? ARSENAL_UI.absorb : ARSENAL_UI.keep,
      take: () => a2.take(a2.cards.indexOf(c2), j),
      write: (k) => {
        says(k, x ? recipeText(x) : turns ? WEAPON_TEXT[g.def.id]?.[1] || g.def.evolution.attack : WEAPON_TEXT[g.def.id]?.[0] || g.def.attack);
        if (x) {
          says(k, `${ARSENAL_UI.gone(x.source)}${x.kind === "weapon" ? `. ${ARSENAL_UI.freed}` : ""}`, "rx-ar-loss");
          const s2 = sets.find((q2) => x.keeps?.includes(q2.id));
          if (s2) says(k, ARSENAL_UI.counted(x.source, s2.name), "rx-ar-dim");
        } else says(k, ARSENAL_UI.nothingLost, "rx-ar-dim");
        numbers(k, boosts(g.def.id, [...c2.boosts, ...r.extra]));
      }
    };
  });
}
function shopOffers(a2) {
  return a2.shop.options.map((id) => ({ face: itemFace(id, 1), look: itemLook(id), lock: false, ban: false, pinned: false, write: (k) => {
    says(k, itemText(id, 1));
  }, take: () => a2.buy(id) }));
}
function openRow(host, a2, routes, again, finish, cb) {
  const devil = a2.shop?.kind === "devil", shop = !!a2.shop, level = !shop && !routes;
  const offers = shop ? shopOffers(a2) : routes ? routeOffers(a2, routes) : a2.offer().map((c2) => levelOffer(a2, c2));
  const root = host.open("levelup", "rx-levelup rx-deal rx-ar"), m = stage(root), four = offers.length > 3, step = four ? 456 : LEVEL.column + LEVEL.gap;
  host.lockFor(again ? 160 : LEVEL_FX.choose);
  h("div", "rx-title", m).innerHTML = lettersSvg(devil ? ARSENAL_UI.devil : shop ? ARSENAL_UI.choice : routes ? ARSENAL_UI.absorb : UI.level.title, 30, devil ? "#ff7a86" : "#eceaf2");
  purse(m, a2);
  const list = h("div", `ds-cards${four ? " rx-ar-four" : ""}`, m), sub = h("div", "rx-hint", m), rest = devil ? ARSENAL_UI.hintDevil : "";
  let mode = "pick";
  const redraw = (next = routes) => {
    fx.stop();
    openRow(host, a2, next, true, finish, cb);
  };
  const act = (i) => {
    const o2 = offers[i];
    if (mode !== "pick") {
      if (a2.act(mode, i)) redraw();
      return;
    }
    const card2 = level ? a2.cards[i] : null, got = o2.take();
    if (got === "routes") {
      redraw(card2);
      return;
    }
    if (!got) return;
    cb.took?.();
    host.lockFor(LEVEL_FX.great);
    host.setKeys((e2) => {
      if (e2.key !== "Enter" && e2.key !== "Escape") return false;
      fx.finish();
      return true;
    });
    root.addEventListener("mousedown", (e2) => {
      if (e2.button === 0) fx.finish();
    });
    fx.take(i, finish);
  };
  const shown = offers.map((o2, i) => {
    const c2 = bigCard(host, list, i, o2.face, LEVEL.width, o2.look, () => act(i), o2.word);
    if (o2.lock) c2.root.classList.add("rx-can");
    if (o2.ban) c2.root.classList.add("rx-can-ban");
    if (o2.pinned) {
      const s2 = h("div", "rx-star");
      s2.textContent = ARSENAL_UI.pinned;
      c2.kc.insertBefore(s2, c2.kc.children[c2.kc.children.length - 1]);
    }
    o2.write(c2);
    return c2;
  }), cards = shown.map((c2) => c2.root);
  const fx = new LevelFx(m, list, shown, rowPlace(offers.length, step), cb.stems ?? SILENT);
  const bar = h("div", "ds-bar", m), back2 = () => {
    if (routes) redraw(null);
    else if (devil) {
      a2.shop = void 0;
      finish();
    }
  };
  const modes = {};
  const hint = (q2 = mode) => {
    sub.textContent = q2 === "lock" ? ARSENAL_UI.hintLock : q2 === "ban" ? ARSENAL_UI.hintBan : rest;
  };
  const setMode = (next) => {
    mode = mode === next ? "pick" : next;
    list.classList.toggle("rx-mode-star", mode === "lock");
    list.classList.toggle("rx-mode-block", mode === "ban");
    for (const k of ["lock", "ban"]) modes[k]?.classList.toggle("rx-on-btn", mode === k);
    hint();
  };
  const price = (k) => {
    const n2 = a2.cost(k);
    return n2 ? ARSENAL_UI.coins(n2) : ARSENAL_UI.free(a2.free[k] + Number(k === "lock" && a2.book));
  };
  if (level) {
    for (const [k, key, name] of [["lock", "Z", ARSENAL_UI.lock], ["ban", "B", ARSENAL_UI.ban]]) {
      const b22 = modes[k] = barButton(host, bar, key, `${name} (${price(k)})`, "", () => setMode(k));
      b22.disabled = a2.cost(k) > a2.w.gold || !offers.some((o2) => o2[k]) || k === "lock" && !!a2.nextPin;
      b22.addEventListener("mouseenter", () => {
        if (mode === "pick") hint(k);
      });
      b22.addEventListener("mouseleave", () => hint());
    }
    const b2 = barButton(host, bar, "X", `${ARSENAL_UI.reroll} (${price("reroll")})`, "", () => {
      if (a2.act("reroll", 0)) redraw();
    });
    b2.disabled = a2.cost("reroll") > a2.w.gold || a2.cards[0]?.kind === "gold";
  } else if (routes || devil) barButton(host, bar, "Esc", routes ? ARSENAL_UI.back : ARSENAL_UI.leave, "", back2);
  hint();
  host.setKeys((e2) => {
    if (host.locked()) return false;
    const n2 = Number(e2.key), k = e2.key.toLowerCase(), is = (code, ...keys) => e2.code === code || keys.includes(k);
    if (n2 >= 1 && n2 <= cards.length) {
      cards[n2 - 1].click();
      return true;
    }
    if (level && is("KeyZ", "z", "я")) {
      modes.lock.click();
      return true;
    }
    if (level && is("KeyB", "b", "и")) {
      modes.ban.click();
      return true;
    }
    if (level && is("KeyX", "x", "ч")) {
      bar.lastElementChild.click();
      return true;
    }
    if (e2.key === "Escape") {
      if (mode !== "pick") setMode("pick");
      else back2();
      return true;
    }
    return host.arrows(e2, cards);
  });
  window.setTimeout(() => cards[0]?.focus({ preventScroll: true }), 0);
  fx.enter(again);
}
function purse(m, a2) {
  const e2 = h("div", "rx-ar-purse", m);
  e2.innerHTML = svg(190, 36, coins(Math.floor(a2.w.gold)), "0 -18 190 36");
}
const P = { top: 150, height: 730, left: 96, width: 790, card: 914, cardW: 412, right: 1354, rightW: 470 };
const panel = (m, x, w, title) => {
  const e2 = h("div", "rx-panel", m);
  e2.style.cssText = `left:${x}px;top:${P.top}px;width:${w}px;height:${P.height}px`;
  const r = h("div", "rx-rule rx-rule-hi", e2);
  r.style.cssText = `left:5px;top:58px;width:${w - 10}px`;
  const t = h("div", "rx-t rx-t-mid", e2);
  t.style.cssText = `left:${w / 2}px;top:33px`;
  t.innerHTML = lettersSvg(title, 20, "#eceaf2", w - 60);
  return e2;
};
const grid = (n2) => n2 <= 14 ? { cols: 7, k: 1.62, dx: 102, dy: 118, y: 122 } : n2 <= 27 ? { cols: 9, k: 1.2, dx: 81, dy: 82, y: 108 } : n2 <= 48 ? { cols: 12, k: 0.98, dx: 60, dy: 61, y: 98 } : { cols: 13, k: 0.8, dx: 56, dy: 47, y: 88 };
function shelf(host, m, title, list, start, onPick) {
  const left = panel(m, P.left, P.width, title), about = h("div", "rx-about", left), show = h("div", "rx-shown", m), G2 = grid(list.length), x0 = P.width / 2 - (G2.cols - 1) * G2.dx / 2, cells = [];
  show.style.cssText = `left:${P.card}px;top:${P.top}px`;
  const r = h("div", "rx-rule", left);
  r.style.cssText = `left:38px;top:336px;width:${P.width - 76}px`;
  let at2 = -1;
  const pick = (i) => {
    const e2 = list[i];
    if (!e2 || i === at2) return;
    if (list[at2]) {
      cells[at2].classList.remove("rx-sel");
      cells[at2].firstElementChild.innerHTML = list[at2].sign(false);
    }
    at2 = i;
    cells[i].classList.add("rx-sel");
    cells[i].firstElementChild.innerHTML = e2.sign(true);
    about.textContent = "";
    show.textContent = "";
    const kc = drawCard(show, e2.face, P.cardW);
    if (e2.look) {
      kc.classList.add(`rx-r-${e2.look}`);
      restRare({ rare: kc.lastElementChild, look: e2.look });
    }
    const d2 = h("div", "rx-head2", about);
    d2.style.cssText = "left:48px;top:384px";
    h("i", "", d2).innerHTML = lettersSvg(e2.face.name, 30, mix(e2.face.color, "#ffffff", 0.35), 420);
    h("span", "", d2, e2.kind);
    if (e2.rank) h("b", "", d2, ARSENAL_UI.rank(e2.rank));
    const b2 = h("div", "rx-body rx-ar-body", about);
    b2.style.cssText = "left:48px;top:420px";
    e2.tell(b2);
    onPick?.(i);
  };
  list.forEach((e2, i) => {
    const c2 = h("button", "rx-cellb", left);
    c2.type = "button";
    c2.dataset.k = e2.k;
    cells.push(c2);
    c2.style.cssText = `left:${x0 + i % G2.cols * G2.dx}px;top:${G2.y + Math.floor(i / G2.cols) * G2.dy}px;width:${G2.dx}px;height:${Math.round(54 * G2.k)}px`;
    const s2 = h("i", "", c2);
    s2.style.cssText = `transform:none;translate:-50% -50%;scale:${G2.k}`;
    s2.innerHTML = e2.sign(false);
    if (e2.rank && e2.rank !== "I") {
      const b2 = h("b", "rx-corner", c2);
      b2.style.cssText = `left:calc(50% + ${19 * G2.k}px);top:calc(50% + ${21 * G2.k}px)`;
      b2.innerHTML = lettersSvg(e2.rank, G2.k > 1.3 ? 11 : 8.5, "#dfe2ee", Infinity, { halo: 2.4 });
    }
    c2.addEventListener("mouseenter", () => {
      host.hover();
      pick(i);
    });
    c2.addEventListener("focus", () => pick(i));
    c2.addEventListener("click", () => pick(i));
  });
  pick(Math.max(0, Math.min(list.length - 1, start)));
  return { pick, at: () => at2, cells };
}
const itemEntry = (a2, id, next) => {
  const n2 = a2.rank(id), d2 = itemDrawable(id), all = items[id].maxRank;
  return {
    k: `item:${id}`,
    sign: (on) => relicSvg(d2, 1, on ? "on" : "plain"),
    rank: all > 1 ? roman(n2) : "",
    face: itemFace(id, next ? n2 + 1 : n2),
    look: itemLook(id),
    kind: isDeal(id) ? UI.rarity.cursed : UI.rarity[itemLook(id)],
    tell: (b2) => {
      for (let k = 1; k <= n2; k++) h("p", k === n2 ? "" : "rx-ar-dim", b2, (all > 1 ? roman(k) + " · " : "") + itemText(id, k));
      if (n2 < all && !next) {
        const p2 = h("p", "rx-ar-dim", b2);
        h("b", "", p2, `${ARSENAL_UI.rank(roman(n2 + 1))}: `);
        p2.append(document.createTextNode(itemText(id, n2 + 1)));
      }
      const own = sets.filter((s2) => s2.items.includes(id)).map((s2) => `${s2.name}: ${a2.progress(s2)} из ${s2.required}`);
      if (own.length) h("p", "rx-ar-set", b2, own.join(" · "));
    }
  };
};
const weaponText = (a2, g) => g.recipe ? recipeText(g.recipe) : g.evolved ? WEAPON_TEXT[g.def.id]?.[1] || g.def.evolution.attack : WEAPON_TEXT[g.def.id]?.[0] || (g === a2.weapons[0] ? a2.w.relics.hero.weapon.description : g.def.attack);
const weaponEntry = (a2, g) => ({
  k: `weapon:${g.def.id}`,
  sign: (on) => on ? svg(56, 62, weaponHex(g.def.id) + `<path d="M0.05 -22.87L-19.93 -11.35L-19.95 11.43L0.14 22.86L20.08 11.65L20.09 -11.47Z" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linejoin="round"/>`, "-28 -31 56 62") : weaponSvg(g.def.id, 1),
  rank: roman(g.rank),
  face: weaponFace(g.def.id, g.name, g.rank, g.evolved),
  look: null,
  kind: ARSENAL_UI.weapon,
  tell: (b2) => {
    h("p", "", b2, weaponText(a2, g));
    const box = h("div", "rx-nums2", b2);
    for (const [k, v] of Object.entries(g.bonuses)) {
      const u = g.def.upgrades.find((q2) => statKey(g.def, q2) === k);
      if (u) numberRow(box, row(statName(g.def.id, k), statValue({ value: v, unit: ["ammo", "jumps", "volley", "count"].includes(k) ? "" : "%" })), "was", 20, "#eceaf2", "#9aa2bf");
    }
    if (!g.evolved) {
      const p2 = h("p", "rx-ar-dim", b2);
      h("b", "", p2, `${ARSENAL_UI.rank(roman(g.def.evolveAt))}: `);
      p2.append(document.createTextNode(`${g.def.evolution.name}. ${WEAPON_TEXT[g.def.id]?.[1] ?? ""}`));
    }
  }
});
function openForge(host, a2, finish, cb, at2 = 0) {
  const s2 = a2.shop, forge2 = s2.kind === "forge", root = host.open("levelup", "rx-levelup rx-ar rx-ar-forge"), m = stage(root), list = s2.options;
  host.lockFor(at2 ? 160 : 250);
  h("div", "rx-title", m).innerHTML = lettersSvg(forge2 ? ARSENAL_UI.forge : ARSENAL_UI.upgrade, 30, "#eceaf2");
  purse(m, a2);
  const side = panel(m, P.right, P.rightW, ARSENAL_UI.upgrade), words2 = h("div", "rx-ar-deal", side), hint = h("div", "rx-hint", m);
  hint.textContent = forge2 ? ARSENAL_UI.hintForge(2 - s2.purchases) : ARSENAL_UI.hintUpgrade;
  let id = list[0];
  const cost = () => forge2 ? a2.forgePrice(id) : 0, buy = h("button", "rx-b rx-b-main rx-ar-buy");
  buy.type = "button";
  h("kbd", "", buy, "Enter");
  const label2 = h("span", "", buy);
  const book = shelf(host, m, UI.pause.items, list.map((x) => itemEntry(a2, x, true)), at2, (i) => {
    id = list[i];
    words2.textContent = "";
    const n2 = a2.rank(id), c2 = colorOf(itemDrawable(id)), big2 = h("div", "rx-ar-step", words2);
    big2.innerHTML = lettersSvg(roman(n2), 24, mix(c2, "#0a0d18", 0.34)) + ARROW + lettersSvg(roman(n2 + 1), 32, mix(c2, "#ffffff", 0.55));
    h("p", "", words2, itemText(id, n2 + 1));
    buy.disabled = cost() > a2.w.gold;
    label2.textContent = forge2 ? buy.disabled ? `${ARSENAL_UI.poor}: ${cost()}` : `Улучшить, ${ARSENAL_UI.coins(cost())}` : "Улучшить";
    words2.append(buy);
  });
  const press = () => {
    if (host.locked() || buy.disabled || !a2.buy(id)) return;
    host.pick();
    cb.took?.();
    if (a2.shop) openForge(host, a2, finish, cb, Math.min(book.at(), a2.shop.options.length - 1));
    else finish();
  };
  buy.addEventListener("click", press);
  const bar = h("div", "ds-bar", m), leave = () => {
    a2.shop = void 0;
    finish();
  };
  if (forge2) barButton(host, bar, "Esc", ARSENAL_UI.leave, "", leave);
  host.setKeys((e2) => {
    if (host.locked()) return false;
    if (e2.key === "Enter") {
      press();
      return true;
    }
    if (e2.key === "Escape") {
      if (forge2) leave();
      return true;
    }
    return moveFocus(m, e2.key);
  });
  window.setTimeout(() => book.cells[book.at()]?.focus({ preventScroll: true }), 0);
}
const KNOWN = "descent.arsenal.known";
let known = /* @__PURE__ */ new Set();
try {
  known = new Set(JSON.parse(localStorage.getItem(KNOWN) ?? "[]"));
} catch {
}
function remember(a2) {
  const n2 = known.size;
  for (const id of a2.seen) known.add(id);
  if (known.size > n2) try {
    localStorage.setItem(KNOWN, JSON.stringify([...known]));
  } catch {
  }
}
function inventory(host, page, a2) {
  page.replaceChildren();
  remember(a2);
  const list = [...a2.weapons.map((g) => weaponEntry(a2, g)), ...Object.keys(a2.owned).map((id) => itemEntry(a2, id, false))];
  const book = shelf(host, page, `${ARSENAL_UI.weapon} и ${UI.pause.items.toLowerCase()}`, list, list.length > a2.weapons.length ? list.length - 1 : 0);
  const side = h("div", "rx-side", panel(page, P.right, P.rightW, UI.pause.run));
  for (const s2 of runStats(a2.w)) {
    const d2 = h("div", "rx-st", side);
    h("span", "", d2, s2.name);
    h("b", "", d2).innerHTML = lettersSvg(s2.value, 17, "#eceaf2");
  }
  h("hr", "", side);
  h("h3", "", side).innerHTML = lettersSvg(UI.pause.sets, 16, "#eceaf2");
  const got = sets.map((s2) => ({ s: s2, n: a2.progress(s2) })).filter((q2) => q2.n > 0).sort((x, y) => y.n / y.s.required - x.n / x.s.required);
  if (!got.length) h("p", "rx-dim", side, "Соберите нужное число разных предметов набора.");
  const about = page.querySelector(".rx-about");
  const rows = h("div", "rx-set-list", side);
  for (const { s: s2, n: n2 } of got) {
    const full = a2.active.has(s2.id), d2 = h("button", "rx-set", rows);
    d2.type = "button";
    d2.dataset.k = `set:${s2.id}`;
    h("b", "", d2, s2.name).style.color = full ? "#ffe1a0" : "#dfe2ee";
    h("span", "", d2, `${n2} из ${s2.required}`);
    const tell = () => {
      about.textContent = "";
      const head = h("div", "rx-head2", about);
      head.style.cssText = "left:48px;top:384px";
      h("i", "", head).innerHTML = lettersSvg(s2.name, 30, "#ffe1a0", 420);
      h("span", "", head, full ? ARSENAL_UI.setDone : `${n2} из ${s2.required}`);
      const b2 = h("div", "rx-body rx-ar-body", about);
      b2.style.cssText = "left:48px;top:420px";
      h("p", "", b2, "Любые " + s2.required + " из " + s2.items.length + ". " + setText(s2.id));
      const parts2 = h("div", "rx-ar-parts", b2);
      if (s2.items.length > 6) parts2.classList.add("rx-many-parts");
      for (const id of s2.items) {
        const mine = a2.part(s2.id, id), seen = mine || known.has(id), q2 = h("div", mine ? "" : "rx-ar-off", parts2);
        h("i", "", q2).innerHTML = seen ? svg(40, 44, relicSign(itemDrawable(id)), "-24 -27 48 54") : svg(40, 44, '<path d="M0.05 -22.87L-19.93 -11.35L-19.95 11.43L0.14 22.86L20.08 11.65L20.09 -11.47Z" fill="#10131f" stroke="#4d5672" stroke-width="2.4"/>', "-24 -27 48 54");
        h("span", "", q2, seen ? items[id].name : "???");
      }
    };
    d2.addEventListener("mouseenter", () => {
      host.hover();
      tell();
    });
    d2.addEventListener("focus", tell);
    d2.addEventListener("click", tell);
  }
  return book.cells[book.at()] ?? null;
}
function armRow(a2) {
  return Array.from({ length: 4 }, (_, i) => {
    const g = a2.weapons[i];
    if (!g) return null;
    const two = secondOf(g);
    return { sign: weaponSign(g.def.id), color: weaponColor(g.def.id), rank: roman(g.rank), evolved: g.evolved, second: two && weaponColor(two) };
  });
}
function tellArsenal(hud, a2, e2) {
  if (e2.what === "set") {
    const s2 = sets.find((q2) => q2.id === Number(e2.id));
    if (s2) hud.note(`set:${s2.id}`, relicSvg(setDrawable(s2.id, s2.items[0], s2.name), 1.36, "on"), s2.name, setText(s2.id), ARSENAL_UI.setDone, "#ffd98a");
    return;
  }
  const d2 = itemDrawable(e2.id), rank = items[e2.id].maxRank > 1 && e2.rank > 1 ? ARSENAL_UI.rank(roman(e2.rank)) : "", set = sets.filter((s2) => s2.items.includes(e2.id)).map((s2) => ({ s: s2, n: a2.progress(s2) })).sort((x, y) => y.n - x.n)[0];
  hud.note(e2.id, relicSvg(d2, 1.36), d2.name, itemText(e2.id, e2.rank), [set ? `${set.s.name}: ${set.n} из ${set.s.required}` : "", rank].filter(Boolean).join(" · "), colorOf(d2), e2.id);
}
const ESC = { top: 150, height: 730, left: 96, leftW: 790, card: 914, cardW: 412, right: 1354, rightW: 470, rule: 336, body: 420, foot: 582, buttons: 944 };
function gridOf(n2) {
  return n2 <= 14 ? { cols: 7, scale: 1.62, dx: 102, dy: 112, y: 118, rank: 53 } : n2 <= 27 ? { cols: 9, scale: 1.2, dx: 81, dy: 82, y: 106, rank: 38.5 } : { cols: 12, scale: n2 <= 48 ? 0.98 : 0.84, dx: 60, dy: n2 <= 48 ? 61 : 50, y: n2 <= 48 ? 98 : 90, rank: 0 };
}
function openPause(host, w, api) {
  const m = host.open("pause", "rx-esc"), stage$1 = stage(m), v = relicsHud(w), P2 = UI.pause;
  const box = (cls, x, y, parent = stage$1, tag = "div") => {
    const e2 = h(tag, cls, parent);
    e2.style.left = `${x}px`;
    e2.style.top = `${y}px`;
    if (tag === "button") e2.type = "button";
    return e2;
  };
  const text = (cls, x, y, s2, parent = stage$1) => {
    const e2 = box(`rx-t ${cls}`, x, y, parent);
    e2.textContent = s2;
    return e2;
  };
  const ink2 = (cls, x, y, s2, size, color, max = Infinity, parent = stage$1) => {
    const e2 = box(`rx-t ${cls}`, x, y, parent);
    e2.innerHTML = lettersSvg(s2, size, color, max);
    return e2;
  };
  ink2("rx-t-mid", 960, 58, P2.title, 38, "#eceaf2");
  text("rx-t-mid rx-t-sub", 960, 112, P2.sub(w.floor, clockText(w.time), w.player.level));
  const page = h("div", "rx-pg", stage$1), setup = h("div", "rx-pg rx-setup rx-off", stage$1);
  let first = null;
  const panel2 = (parent, x, width, title2) => {
    const p2 = box("rx-panel", x, ESC.top, parent);
    p2.style.width = `${width}px`;
    p2.style.height = `${ESC.height}px`;
    box("rx-rule rx-rule-hi", 5, 58, p2).style.width = `${width - 10}px`;
    ink2("rx-t-mid", width / 2, 33, title2, 20, "#eceaf2", width - 60, p2);
    return p2;
  };
  const rule = (x, y, width, parent) => {
    box("rx-rule", x, y, parent).style.width = `${width}px`;
  };
  const left = panel2(page, ESC.left, ESC.leftW, P2.items), about = h("div", "rx-about", left), show = box("rx-shown", ESC.card, ESC.top, page);
  const all = [...v.relics, ...v.artifact ? [v.artifact] : []], G2 = gridOf(all.length);
  rule(38, ESC.rule, ESC.leftW - 76, left);
  let on = null, off = null;
  const choose = (e2, tell, mark2) => {
    const pick = () => {
      if (on === e2) return;
      on?.classList.remove("rx-sel");
      off?.();
      on = e2;
      off = mark2 ? () => mark2(false) : null;
      e2.classList.add("rx-sel");
      mark2?.(true);
      about.textContent = "";
      show.textContent = "";
      show.classList.remove("rx-notyet");
      tell();
    };
    e2.addEventListener("mouseenter", () => {
      host.hover();
      pick();
    });
    e2.addEventListener("focus", pick);
    e2.addEventListener("click", pick);
  };
  const face = (f2) => drawCard(show, f2, ESC.cardW);
  const head = (name, color, kind, rank = "") => {
    const d2 = box("rx-head2", 48, 384, about);
    h("i", "", d2).innerHTML = lettersSvg(name, 30, mix(color, "#ffffff", 0.35), 320);
    h("span", "", d2, kind);
    if (rank) h("b", "", d2, rank);
  };
  const two = (body, name, s2, cls) => {
    const d2 = h("div", "rx-two", body);
    h("span", "", d2, name);
    h("b", cls, d2, s2);
  };
  const setLine = (g, y, more) => {
    rule(38, y, ESC.leftW - 76, about);
    box("rx-pic", 63, y + (more ? 47 : 40), about).innerHTML = signSvg(g.id, 32);
    text("rx-t-set", 94, y + (more ? 45 : 40), `${g.name}: ${countOf(g.count, g.need)}`, about).style.color = GROUP_COLOR[g.id];
    if (more) text("rx-t-set2", 94, y + 77, g.count < 3 ? P2.setMore(3 - g.count, g.form) : g.count < 5 ? P2.setHave(g.form, v.button.some((b2) => b2.id === `form:${g.id}`) ? KEYS.form : "") : P2.setFull(g.form), about);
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
      const rows = rankRows(r.now, r.next), nums = h("div", "rx-nums2", body), last = rows.reduce((q2, x, i) => x.ref ? i : q2, -1);
      rows.forEach((x, i) => numberRow(nums, x, "will", rows.length > 1 ? 20 : 25, "#eceaf2", "#9aa2bf", i === last ? P2.onRank(roman(r.rank + 1)) : ""));
      if (r.next && last < 0) {
        const d2 = h("div", "rx-num", nums);
        h("span", "", d2, `${P2.rank(roman(r.rank + 1))}: ${r.next}`);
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
    const e2 = box("rx-cellb", x0 + i % G2.cols * G2.dx, G2.y + Math.floor(i / G2.cols) * G2.dy, left, "button"), pic = h("i", "", e2), look = (sel) => {
      pic.innerHTML = relicSvg(r, G2.scale, sel ? "on" : "plain");
    };
    e2.style.width = `${G2.dx}px`;
    e2.style.height = `${Math.round(54 * G2.scale)}px`;
    e2.dataset.k = `relic:${r.id}`;
    e2.title = "";
    look(false);
    if (r.rank > 1 && r.maxRank > 1) {
      const b2 = h("b", G2.rank ? "" : "rx-corner", e2);
      b2.style.top = `${G2.rank ? 27 * G2.scale + G2.rank : 27 * G2.scale + 15}px`;
      b2.innerHTML = lettersSvg(roman(r.rank), G2.rank > 50 ? 12 : G2.rank ? 9.5 : 8.5, "#dfe2ee", Infinity, G2.rank ? {} : { halo: 2.4 });
    }
    choose(e2, () => aboutRelic(r), look);
    if (i === v.relics.length - 1 || !first) first = e2;
  }
  if (all.length === 0) h("p", "rx-empty", about, P2.empty);
  const side = h("div", "rx-side", panel2(page, ESC.right, ESC.rightW, P2.run));
  for (const s2 of runStats(w)) {
    const d2 = h("div", "rx-st", side);
    h("span", "", d2, s2.name);
    h("b", "", d2).innerHTML = lettersSvg(s2.value, 17, "#eceaf2");
  }
  h("hr", "", side);
  const sets2 = v.groups.filter((g) => g.count > 0).sort((a2, b2) => b2.count - a2.count), title = (s2, c2) => {
    h("h3", "", side).innerHTML = lettersSvg(s2, 16, c2);
  };
  title(P2.sets, "#eceaf2");
  if (sets2.length === 0) h("p", "rx-dim", side, P2.noSets);
  for (const g of sets2) {
    const d2 = h("button", "rx-set", side);
    d2.type = "button";
    d2.dataset.k = `set:${g.id}`;
    h("i", "", d2).innerHTML = signSvg(g.id, 27);
    h("b", "", d2, g.name).style.color = GROUP_COLOR[g.id];
    if (g.stage > 0) h("em", "", d2, g.form);
    h("span", "", d2, countOf(g.count, g.need));
    choose(d2, () => aboutGroup(g));
  }
  if (v.curses.length > 0) {
    h("hr", "", side);
    title(P2.curses, "#e58ad0");
    const many = v.curses.length > 2 || sets2.length > 4, list = h("div", many ? "rx-curses rx-many" : "rx-curses", side);
    for (const c2 of v.curses) {
      const d2 = h("button", "rx-curse", list);
      d2.type = "button";
      d2.dataset.k = `curse:${c2.id}`;
      h("i", "", d2).innerHTML = svg(38, 38, bareSign(c2), "-13 -14 26 26");
      if (!many) h("b", "", d2, c2.name);
      choose(d2, () => aboutRelic(c2));
    }
  }
  if (w.arsenal) first = inventory(host, page, w.arsenal);
  settings(setup, host, api, (x, width) => {
    const p2 = box("rx-panel", x, ESC.top, setup);
    p2.style.width = `${width}px`;
    p2.style.height = `${ESC.height}px`;
    return h("div", "rx-card", p2);
  });
  const button = (bx, width, key, label2, k, fn) => {
    const b2 = box(`rx-b${key ? " rx-b-main" : ""}`, bx, ESC.buttons, stage$1, "button");
    b2.style.width = `${width}px`;
    b2.dataset.k = k;
    if (key) h("kbd", "", b2, key);
    const name = h("span", "", b2), write = (s2) => {
      name.innerHTML = lettersSvg(s2, 19, "#eceaf2", width - (key ? 116 : 44));
    };
    write(label2);
    b2.addEventListener("click", () => {
      if (!host.locked()) {
        host.pick();
        fn(write);
      }
    });
    b2.addEventListener("mouseenter", () => host.hover());
    return b2;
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
  host.setKeys((e2) => {
    if (host.locked()) return false;
    const now = document.activeElement, k = e2.key.toLowerCase();
    if (e2.key === "Enter" && (now === flip || now === leave || now?.dataset.k === "fullscreen")) return false;
    if (e2.key === "Enter" || k === "p" || k === "з") {
      resume.click();
      return true;
    }
    return moveFocus(open ? m : stage$1, e2.key);
  });
  first?.focus({ preventScroll: true });
  window.setTimeout(() => (first ?? resume).focus({ preventScroll: true }), 0);
}
function settings(p2, host, api, panel2) {
  const s2 = { ...api.settings }, O = UI.options, g = h("div", "rx-keys", panel2(ESC.left, 846)), box = panel2(978, 846);
  for (const k of RELICS_CONTROLS) {
    h("kbd", "", g, k.key);
    h("span", "", g, k.action);
  }
  const save2 = () => {
    api.onSettings({ ...s2 });
    api.settings = { ...s2 };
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
    i2.value = String(s2[key]);
    i2.addEventListener("input", () => {
      s2[key] = Number(i2.value);
      save2();
    });
    if (key === "volume") sounds();
  }
  const r = h("label", "", box, O.numbers), i = h("input", "", r);
  i.type = "checkbox";
  i.checked = s2.numbers;
  i.addEventListener("change", () => {
    s2.numbers = i.checked;
    save2();
  });
  const cr = h("label", "", box, O.calm), c2 = h("input", "", cr);
  c2.type = "checkbox";
  c2.checked = api.own.calm;
  c2.dataset.k = "set:calm";
  c2.addEventListener("change", () => api.own.setCalm(c2.checked));
  const b2 = h("button", "rx-full", box, O.fullscreen);
  b2.type = "button";
  b2.dataset.k = "fullscreen";
  b2.addEventListener("click", () => {
    if (!host.locked()) {
      host.pick();
      api.fullscreen();
    }
  });
  b2.addEventListener("mouseenter", () => host.hover());
}
function openRelicResults(host, w, outcome, s2, onDone) {
  const v = relicsHud(w), H = w.relics.hero;
  const m = host.open("death", `s3-results rx-results ${outcome === "win" ? "s3-won" : outcome === "death" ? "s3-fell" : ""}`);
  h("div", "s3-title", m, outcome === "win" ? "ВЫ ВЕРНУЛИСЬ ДОМОЙ" : outcome === "death" ? "ВЫ ПОГИБЛИ" : "ЗАБЕГ ОКОНЧЕН");
  h("div", "s3-soft", m, outcome === "win" ? "Последний босс повержен. Забег завершён." : outcome === "death" ? w.fx.lastDamageCause ? words(`Причина: ${w.fx.lastDamageCause}`) : "Вас забрала бездна." : "Вы закончили забег сами.");
  const cols = h("div", "s3-res", m);
  const a2 = h("div", "", cols);
  h("h2", "s3-h", a2, `${H.name}, ${H.weapon.name.toLowerCase()}`);
  for (const [k, x] of [["Время", clock(s2.time)], ["Уровень", String(s2.level)], ["Этаж", String(s2.floor)], ["Убито врагов", big$1(s2.kills)], ["Нанесено урона", big$1(s2.damageDealt)], ["Открыто сундуков", String(w.objects.openedTotal)]]) {
    const r = h("div", "s3-row", a2);
    h("span", "", r, k);
    h("b", "", r, x);
  }
  if (w.arsenal) {
    const run = w.arsenal, bag = h("div", "", cols), gear = h("div", "", cols);
    h("h2", "s3-h", bag, "Предметы · " + Object.keys(run.owned).length);
    const list = h("div", "s3-tags", bag);
    for (const [id, n2] of Object.entries(run.owned)) h("span", "", list, items[id].name + " " + n2);
    h("h2", "s3-h", gear, "Оружие");
    for (const g of run.weapons) h("div", "s3-row", gear, g.name + " · " + g.rank);
    h("h2", "s3-h", gear, "Наборы · " + run.active.size);
    for (const s22 of sets) if (run.active.has(s22.id)) h("div", "s3-row", gear, s22.name + " · " + s22.bonus);
  } else {
    const b2 = h("div", "", cols), all = [...v.artifact ? [v.artifact] : [], ...v.relics];
    h("h2", "s3-h", b2, `Вещи: ${all.length}`);
    const tiles = h("div", "rx-tiles", b2);
    tiles.style.marginTop = "10px";
    if (all.length === 0) h("span", "s3-dim", tiles, "Ни одной. Вещи лежат в сундуках.");
    for (const r of [...all, ...v.curses]) {
      const d2 = h("div", "", tiles);
      relicTile(d2, r, 0.8);
      h("span", "", d2, r.name);
    }
    const c2 = h("div", "", cols);
    h("h2", "s3-h", c2, "Группы и превращения");
    const got = v.groups.filter((g) => g.count > 0).sort((x, y) => y.count - x.count);
    if (got.length === 0) h("div", "s3-dim", c2, "Три вещи одной группы превращают героя.");
    for (const g of got) groupLine(c2, g, false);
    const cards = hudStatCards(w);
    if (cards.length > 0) {
      const t = h("div", "s3-tags", c2);
      t.style.marginTop = "12px";
      for (const x of cards) h("span", "", t, `${x.name} ${x.total}`);
    }
  }
  const go = barButton(host, h("div", "ds-bar", m), "Enter", "Новый забег", "ds-primary", () => {
    host.close();
    onDone();
  });
  host.lockFor(900);
  host.setKeys((e2) => {
    if (host.locked() || e2.key !== "Enter") return false;
    go.click();
    return true;
  });
  window.setTimeout(() => go.focus({ preventScroll: true }), 950);
}
const KEY = "descent.relics.v1";
function readSaved() {
  try {
    const s2 = JSON.parse(window.localStorage?.getItem(KEY) ?? "{}") ?? {}, out = {};
    if (typeof s2.hero === "string") out.hero = s2.hero;
    if (typeof s2.ui === "number" && s2.ui >= 0 && s2.ui <= 1) out.ui = s2.ui;
    if (typeof s2.calm === "boolean") out.calm = s2.calm;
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
const heroFace = (d2) => ({ name: d2.name, color: HERO_COLOR[d2.id], file: `start/h-${d2.id}`, rank: 0, double: false, stat: false, nameY: 723, sign: "" });
const heroNumbers = (d2) => [
  { name: UI.start.hp, value: num(d2.hp), unit: "" },
  { name: UI.start.speed, value: num(d2.speed), unit: UI.start.perSecond },
  { name: UI.start.damage, value: num(d2.weapon.damage), unit: UI.start.rate(num(1 / d2.weapon.cooldown)) }
];
const CLOCK = svg(22, 22, '<circle cx="11" cy="11" r="9.5" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M11 6V11L15 13.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>');
function openStart(host, w, api) {
  const m = host.open("start", "rx-start"), st = stage(m), S2 = UI.start;
  const box = (cls, x, y, parent = st) => {
    const e2 = h("div", cls, parent);
    e2.style.left = `${x}px`;
    e2.style.top = `${y}px`;
    return e2;
  };
  const press = (b2, fn) => {
    b2.addEventListener("click", () => {
      if (!host.locked()) {
        host.pick();
        fn();
      }
    });
    b2.addEventListener("mouseenter", () => host.hover());
    return b2;
  };
  const logo = box("rx-logo", 676, 4);
  for (const [file, alt] of [[`title-ribbon-${UI.lang}`, S2.ribbon], ["title", "The Descent"]]) {
    const i = h("img", "", logo);
    i.alt = alt;
    i.src = `start/${file}.webp`;
  }
  const row2 = box("rx-heroes", START.left, START.cardY);
  let hero = api.hero;
  const cards = RELIC_HEROES.map((d2, i) => {
    const b2 = h("button", "rx-hero", row2), c2 = HERO_COLOR[d2.id], ground = cardGround(c2), k = drawCard(b2, heroFace(d2), START.card);
    b2.type = "button";
    b2.dataset.k = `hero:${d2.id}`;
    b2.style.left = `${i * START.step}px`;
    b2.setAttribute("aria-label", d2.name);
    const look = (n2, line2, g) => {
      k.style.setProperty(`--l-${n2}`, line2);
      ground.forEach((x, j) => k.style.setProperty(`--${n2}${j}`, g(x)));
    };
    look("r", mix(c2, ground[1], 0.13), (x) => mix(x, NIGHT, 0.18));
    look("o", mix(c2, WHITE, 0.12), (x) => mix(x, c2, 0.05));
    look("s", mix(c2, WHITE, 0.34), (x) => mix(x, c2, 0.16));
    look("t", mix(c2, WHITE, 0.7), (x) => mix(x, c2, 0.24));
    k.style.setProperty("--glow", c2);
    return press(b2, () => pick(i));
  });
  const info = box("rx-info rx-off", START.left, START.cardY);
  const panel2 = (title) => {
    const p2 = h("div", "", info);
    p2.style.borderImageSource = frameImage("#c9cde0", PANEL$1, 15);
    h("h3", "", p2).innerHTML = lettersSvg(title, 18, "#eceaf2");
    return h("div", "", p2);
  };
  const about = panel2(""), sets2 = panel2(S2.sets), keys = panel2(S2.keys), groups = runContent(w.seed).groups;
  h("p", "rx-dim", sets2, w.arsenal ? "Собери все обязательные предметы набора, чтобы открыть его бонус. Предметы и улучшения останутся у тебя." : S2.setsRule);
  if (w.arsenal) {
    for (const line2 of ["Выбери до трёх дополнительных орудий.", "На уровне можно усилить оружие или предмет.", "Кузница улучшает предметы за монеты.", "Наборы и состав видны на паузе."]) h("p", "", sets2, line2);
  }
  const list = h("div", "rx-run", sets2);
  if (!w.arsenal) for (const id of groups) {
    const g = RELIC_GROUP_BY_ID[id], c2 = h("div", "", list), b2 = h("b", "", c2);
    b2.style.color = GROUP_COLOR[id];
    h("i", "", b2).innerHTML = signSvg(id, 26);
    h("span", "", b2, `${g.name}: ${g.form}`);
    h("p", "", c2, g.play);
  }
  keys.classList.add("rx-keys2");
  const controls = w.arsenal ? [...RELICS_CONTROLS.filter((k) => k.key !== KEYS.form && k.key !== KEYS.artifact), { key: "Z / B", action: "Закрепить / запретить" }, { key: "X", action: "Обновить карты" }] : RELICS_CONTROLS;
  for (const k of controls) {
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
  if (!w.arsenal) signs.innerHTML = groups.map((id) => signSvg(id, 24)).join("");
  let open = false;
  function flip() {
    open = !open;
    row2.classList.toggle("rx-off", open);
    info.classList.toggle("rx-off", !open);
    moreKey.textContent = open ? "Esc" : S2.moreKey;
    moreText.textContent = open ? S2.back : S2.more;
    go.focus({ preventScroll: true });
  }
  open = true;
  flip();
  function pick(i) {
    const d2 = w.arsenal ? ARSENAL_HEROES[RELIC_HEROES[i].id] : RELIC_HEROES[i], c2 = HERO_COLOR[d2.id], line2 = mix(c2, WHITE, 0.34), pale = mix(c2, WHITE, 0.72), sp = d2.weapon.special;
    hero = d2.id;
    api.choose(hero);
    cards.forEach((e2, k) => {
      e2.classList.toggle("rx-sel", k === i);
      e2.setAttribute("aria-pressed", String(k === i));
    });
    strip.style.borderImageSource = frameImage(line2, PANEL$1, 13);
    strip.style.color = line2;
    mark2.style.left = `${i * START.step + START.card / 2}px`;
    body.textContent = "";
    const play = h("p", "rx-strip-play", body, d2.card.play);
    if (w.arsenal) {
      play.style.cssText = "flex-direction:column;justify-content:center;align-items:flex-start;font-size:21px;line-height:25px";
      h("span", "", play, GROWTH[d2.id].label).style.color = pale;
    }
    const pic = h("div", "rx-strip-cell", body);
    h("div", "", pic).innerHTML = svg(74, 94, cell("", KEYS.special, line2, 0, 0), "-8 -8 74 94");
    const sign2 = h("i", "", pic), u = `url(${ART}${heroSpecial(d2.id)}.webp)`;
    sign2.style.setProperty("-webkit-mask-image", u);
    sign2.style.setProperty("mask-image", u);
    const act = h("div", "rx-strip-act", body), head = h("div", "", act);
    h("i", "", head).innerHTML = lettersSvg(sp.name, 19, pale, 300);
    h("i", "rx-dim", head).innerHTML = CLOCK;
    h("i", "", head).innerHTML = lettersSvg(num(sp.cooldown), 17, "#f1f0f7");
    h("span", "rx-dim", head, S2.seconds);
    h("p", "", act, d2.card.special);
    const nums = h("div", "rx-strip-nums", body);
    for (const n2 of heroNumbers(d2)) {
      const e2 = h("div", "", nums), v = h("div", "", e2);
      h("i", "", v).innerHTML = lettersSvg(n2.value, 30, pale);
      if (n2.unit) h("span", "rx-dim", v, n2.unit);
      h("span", "rx-dim", e2, n2.name);
    }
    about.previousElementSibling.innerHTML = lettersSvg(d2.name, 18, pale);
    about.textContent = "";
    h("p", "", about, d2.play + (w.arsenal ? " " + GROWTH[d2.id].label + "." : ""));
    for (const [name, text] of [[d2.weapon.name, d2.weapon.description], [d2.trait.name, d2.trait.text], [`${KEYS.special}: ${sp.name}`, sp.description]]) {
      h("b", "", about, name).style.color = line2;
      h("p", "", about, text);
    }
    go.style.borderImageSource = frameImage(line2, mix(PANEL$1, c2, 0.26), 11);
    go.style.setProperty("--hover", frameImage(WHITE, mix(PANEL$1, c2, 0.4), 11));
    go.focus({ preventScroll: true });
  }
  host.setKeys((e2) => {
    if (host.locked()) return false;
    const n2 = Number(e2.key), at2 = RELIC_HEROES.findIndex((d2) => d2.id === hero), len = RELIC_HEROES.length, k = e2.key.toLowerCase();
    if (n2 >= 1 && n2 <= len) {
      host.pick();
      pick(n2 - 1);
      return true;
    }
    if (e2.key === "ArrowLeft" || e2.key === "ArrowRight") {
      host.hover();
      pick((at2 + (e2.key === "ArrowRight" ? 1 : -1) + len) % len);
      return true;
    }
    if (e2.code === "KeyI" || k === "i" || k === "ш" || open && e2.key === "Escape") {
      host.pick();
      flip();
      return true;
    }
    const at0 = document.activeElement;
    if (e2.key === "Enter" && (at0 === go || at0?.tagName !== "BUTTON")) {
      go.click();
      return true;
    }
    return false;
  });
  pick(Math.max(0, RELIC_HEROES.findIndex((d2) => d2.id === hero)));
  window.setTimeout(() => go.focus({ preventScroll: true }), 0);
}
const ARSENAL_CSS = `
.rx-drop-bar:not(:empty) { position:absolute; top:23%; left:50%; transform:translateX(-50%); background:#10182deb; color:#fff2b7; border:1px solid #ffdb86; padding:5px 14px; border-radius:14px; font:800 16px 'Nunito RX',sans-serif; white-space:nowrap; }
.rx-on .ds-overlay.ds-powermenu, .rx-on .ds-overlay.rx-results.s3-won {
  --ds-display:'Nunito RX',sans-serif; font-family:var(--ds-display);
  background:radial-gradient(ellipse at 50% 35%,#283462e6,#090d1bf5 78%); gap:clamp(10px,2vh,24px); overflow:auto;
  justify-content:safe center; padding:24px;
}
.rx-on .ds-powermenu .ds-h1, .rx-on .rx-results.s3-won .s3-title {
  color:#fff0c4; font:900 clamp(28px,5vh,58px)/1.14 var(--ds-display); letter-spacing:.045em; text-align:center;
  text-shadow:0 3px #462c37,0 0 28px #ffbc5738; margin:0;
}
.rx-on .ds-powermenu .ds-sub, .rx-on .rx-results.s3-won .s3-soft { color:#d5ddf6; font-size:clamp(16px,2.4vh,23px); margin:0; text-align:center; }
.rx-on .ds-powermenu .ds-cards { margin-top:12px; gap:24px; }
.rx-on .ds-powermenu .ds-card, .rx-on .rx-results.s3-won .s3-res > div {
  box-sizing:border-box; border:2px solid #ddc592; background:linear-gradient(155deg,#293761,#161d38 75%);
  border-radius:16px; box-shadow:inset 0 0 0 4px #11192f,inset 0 0 0 5px #c6d3ff40,0 8px 24px #02071970;
  padding:22px; clip-path:none; color:#f6f7ff;
}
.rx-on .ds-powermenu .ds-card { text-align:center; align-items:center; width:clamp(210px,25vw,306px); border-color:var(--rc); gap:14px; }
.rx-on .ds-powermenu .ds-card::before,.rx-on .ds-powermenu .ds-card::after { display:none; }
.rx-on .ds-powermenu .ds-card:is(:hover,:focus-visible,.ds-sel) { box-shadow:0 0 22px var(--rc),inset 0 0 25px #88eaff26; }
.rx-on .ds-powermenu .ds-big { display:grid; place-items:center; width:82px; height:82px; border-radius:50%; border:2px solid currentColor; background:#0f1932; }
.rx-on .ds-powermenu .ds-name { font:900 24px/1.1 var(--ds-display); }
.rx-on .ds-powermenu .ds-desc { font-size:18px; color:#ecedff; }
.rx-on .rx-results.s3-won .s3-res { gap:16px; font-size:16px; align-items:stretch; }
.rx-on .rx-results.s3-won .s3-h { font:900 22px/1.2 var(--ds-display); color:#ffdf98; margin:0 0 12px; }
.rx-on .rx-results.s3-won .s3-row b { color:#99f2db; }
.rx-on .rx-results.s3-won .s3-tags > span { border:1px solid #8da3cf70; border-radius:6px; padding:3px 7px; background:#12192b; }

.rx-hunt { z-index: 4; filter: drop-shadow(0 0 3px #160c29); }
.rx-trial { position: absolute; top: 0; left: 0; box-sizing: border-box; border: 2px solid currentColor; border-radius: 50%; box-shadow: 0 0 0 1px #101b25, inset 0 0 0 1px #101b25; }
.rx-trial-hero svg { transform: scale(.4); }
.rx-trial-score { width: 316px; font-size: 21px; line-height: 34px; border-radius: 8px; text-align: center; background: #101725d9; }
.rx-fight .rx-trial-score { margin-top: 154px; }
.rx-ar .ds-card[data-rare="rare"] { --aura: #60aaff; }
.rx-ar .ds-card[data-rare="epic"] { --aura: #b276ff; }
.rx-ar .ds-card[data-rare="legendary"] { --aura: #ffcb32; }
.rx-ar .ds-card:is([data-rare="rare"],[data-rare="epic"],[data-rare="legendary"]) > .rx-kc::before {
  content: ''; position: absolute; inset: -3px; border: 3px solid var(--aura); pointer-events: none;
  box-shadow: 0 0 16px 3px var(--aura), 0 0 42px 8px color-mix(in srgb, var(--aura) 48%, transparent);
}
.rx-ar .rx-words p, .rx-ar-deal p { text-wrap: balance; } .rx-ar .rx-words p { font-size: 22px; line-height: 29px; margin: 0 0 8px; color: #f1eff6; }
.rx-stage .rx-words p.rx-ar-kind { font-size: 19px; line-height: 24px; color: inherit; opacity: .85; } .rx-stage .rx-words p.rx-ar-more { font-size: 19px; line-height: 25px; margin-top: 6px; color: #ffd98a; }
.rx-stage .rx-words p.rx-ar-loss { font-size: 19px; line-height: 25px; margin-bottom: 4px; color: #ff9d94; } .rx-stage .rx-words p.rx-ar-dim { font-size: 18px; line-height: 24px; margin-bottom: 4px; color: #a6adc8; }
.rx-words .rx-ar-nums { justify-content: center; gap: 0 24px; } .rx-ar .rx-num > span { color: #dfe2ee; }
.rx-ar .ds-cards.rx-ar-four { gap: 16px; } .rx-ar .rx-ar-four .ds-card, .rx-ar .rx-ar-four .rx-words { width: 440px; }
.rx-ar-purse { position: absolute; right: 30px; top: 24px; }
.rx-mode-star .ds-card:not(.rx-can), .rx-mode-block .ds-card:not(.rx-can-ban) { opacity: .35; pointer-events: none; }
.rx-stage .rx-ar-body p { margin: 0 0 6px; } .rx-ar-body .rx-ar-dim { font-size: 20px; line-height: 27px; color: #9aa2bf; } .rx-ar-body .rx-ar-set { margin-top: 12px !important; font-size: 20px; line-height: 27px; color: #a4e8d6; }
.rx-ar-body .rx-nums2 { margin-bottom: 8px; }
.rx-ar-deal { position: absolute; left: 34px; top: 92px; width: 402px; text-align: center; } .rx-stage .rx-ar-deal p { margin: 26px 0 0; font-size: 24px; line-height: 32px; }
.rx-ar-step { display: flex; align-items: center; justify-content: center; gap: 22px; height: 60px; color: #9aa2bf; }
.rx-stage .rx-ar-buy { left: 0; top: 520px; width: 402px; font-size: 21px; } .rx-stage .rx-ar-buy:disabled { opacity: .5; }
.rx-ar-parts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 20px; margin-top: 10px; font-size: 20px; line-height: 26px; } .rx-ar-parts > div { display: flex; align-items: center; gap: 12px; } .rx-ar-parts.rx-many-parts { margin-top: 3px; gap: 1px 5px; font-size: 16px; line-height: 22px; }
.rx-set-list { max-height: 324px; overflow-y: auto; overflow-x: hidden; scrollbar-width: thin; }
.rx-stage .rx-set-list .rx-set { margin: 0; width: 100%; padding: 0; }
.rx-many-parts > div { gap: 4px; min-width: 0; } .rx-many-parts i, .rx-many-parts svg { width: 21px; height: 22px; }
.rx-ar-off { opacity: .55; }
`;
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
.rx-on .ds-toasts { top: calc(${NOTE.under}px * var(--k, 1)); right: calc(32px * var(--k, 1)); /* ends above the notes: what does not fit is the oldest line */
  max-height: max(${NOTE.lines}px * var(--k, 1), 100vh - (${NOTE.under + NOTE.low}px + (max(var(--rows, 0), 1) - 1) * ${SIZE.itemY}px + var(--notes, 0) * ${NOTE.pitch}px) * var(--k, 1)); justify-content: flex-end; overflow: hidden; }
.rx-on .ds-toast { flex: none; }
.rx-on .ds-btn.ds-primary kbd { color: inherit; }
/* the line about a refused mouse capture: at the lower edge, never over a menu or the finds */
.rx-on .ds-hint { bottom: calc(96px + var(--arms, 0) * 64px * var(--k, 1)); }
.rx-page .locknote { bottom: 24px; left: 32px; transform: none; width: min(460px, 34vw); box-sizing: border-box; }
.rx-page:has(.ds-overlay) .locknote, .rx-page:has(.rx-esc) .rx-hud, .rx-page:has(.rx-esc) .rx-fcs { display: none; }
/* a long prompt leaves room for the note about a find */
.rx-on .ds-prompt { max-width: clamp(420px, calc(100vw - 800px), 820px); clip-path: none; }

/* ------------------------------------------------------------- fight: every group holds on to its own edge */
.rx-hud { position: absolute; inset: 0; pointer-events: none; }
.rx-hud > div { position: absolute; width: 0; height: 0; transform: scale(var(--k, 1)); }
.rx-hud text { font-family: var(--rx-font); }
.rx-hud svg { display: block; overflow: visible; }
.rx-hud-l { left: 0; top: 0; } .rx-hud-m { left: var(--mid, 50%); top: 0; } .rx-hud-r { left: 100%; top: 0; } .rx-hud-c { left: 100%; top: 100%; }
.rx-hud-b { left: 50%; top: 100%; }
.rx-arm { position: absolute; top: -128px; margin-left: -46px; width: 74px; height: 94px; transform: scale(1.24); transform-origin: 0 0; } .rx-arm > i { position: absolute; left: 8px; top: 8px; width: 58px; height: 78px; border-radius: 7px; background: #fff; opacity: 0; transition: opacity .3s ease-out; } .rx-arm.rx-flash > i { opacity: .95; transition: none; }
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
  const s2 = document.createElement("style");
  s2.id = "ds-relics-styles";
  s2.textContent = RELICS_CSS + FX_CSS + FUSION_CSS + FREE_CSS + MAP_CSS + ARSENAL_CSS;
  document.head.append(s2);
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
    /** Lines, hints and prompts over the fight: what to do, or nothing (lines.ts). */
    __publicField(this, "line", line$1);
    /** Seconds a line of the game stays (reading.ts). */
    __publicField(this, "readTime", (text) => readTime(text.length));
    __publicField(this, "mapT", 0);
    __publicField(this, "flights");
    /** The find of a cursed chest that still waits for its curse (same tick); null when nothing waits. */
    __publicField(this, "cursed", null);
    __publicField(this, "altarText", { title: "АЛТАРЬ СИЛЫ", sub: "Вы удержали круг. Выберите усиление, оно останется до конца забега.", kind: "Дар алтаря" });
    __publicField(this, "dropBar", document.createElement("div"));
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
    this.dropBar.className = "rx-drop-bar";
    layer.append(this.dropBar);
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
      this.show = await __vitePreload(() => import("./moments-B5dNxWFT.js"), true ? __vite__mapDeps([0,1,2]) : void 0, import.meta.url);
    } catch (e2) {
      console.warn("[descent] no moments", e2);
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
      }, (e2, id, from) => this.flights.start(e2, id, from), this.stems);
    } else openFusionAsk(this.ui.host, w, (id, change) => {
      this.took();
      this.fused(id, change);
    }, done2);
  }
  /** Makes the fusion and shows it. */
  fused(id, change) {
    const w = this.w, f2 = FUSIONS.find((d2) => d2.id === id).fusion, was = w.relics.owned.map((h2) => h2.def.id), part2 = (x) => relicFound(w, x, w.relics.rank(x)).relic, base = part2(f2.base), second = part2(f2.second);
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
      if (!S2.has(other) && (S2.dropped.has(other) || !S2.pool.some((d2) => d2.id === other))) continue;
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
    const q2 = this.tapped = { inMoment: this.inMoment };
    queueMicrotask(() => {
      if (this.tapped === q2) {
        this.tapped = null;
        if (!q2.inMoment || calmFx()) this.hooks.sfx?.play("uiPick", { volume: this.sounds });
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
  told(e2) {
    this.owned = false;
    const great = this.event(e2), gift = this.gift;
    if (e2.kind === "relic") this.gift = false;
    if (this.owned) return;
    if (great) this.stems.play("form-ready", e2.kind === "form" && e2.rank >= 2 ? 2 : 0);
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
    const f2 = fightView(w), a2 = w.arsenal;
    const battle = a2?.battle;
    const buffs = battle ? dropTypes.filter((k) => battle.live(k)).map((k) => drops[k].name + " · " + Math.ceil(battle.timers[k] - battle.t) + " с").join("   /   ") : "";
    if (this.dropBar.textContent !== buffs) this.dropBar.textContent = buffs;
    this.hud.update(a2 ? { ...f2, items: itemRow(a2) } : f2, w.relics.hero.id);
    this.hud.showArms(a2 ? armRow(a2) : null);
    this.forms.update(w.time, calm(w));
    if (this.mapT-- <= 0) {
      this.mapT = 3;
      this.hud.showMap(mapView(w), () => mapIsland(w), `${w.seed}|${w.floor}|${w.terrain.biome}`);
    }
  }
  /** Finds and transformations from the simulation. True = something great happened (sound). */
  event(e2) {
    const w = this.w, hero = w.relics.hero.id;
    if (e2.kind === "arsenal") {
      if (w.arsenal) {
        remember(w.arsenal);
        tellArsenal(this.hud, w.arsenal, e2);
      }
      return e2.what === "set";
    }
    if (e2.kind === "relic") {
      const r = relicFound(w, e2.id, e2.rank);
      if (!r) return false;
      if (this.chest(e2, r)) this.owned = true;
      else this.hud.found(r);
      if (r.group) this.forms.expect(r.group, hero);
      this.prepare(e2.id, r.group?.count ?? 0);
      return false;
    }
    if (e2.kind !== "form") return false;
    const v = relicsHud(w), g = v.groups.find((x) => x.id === e2.group), full = e2.rank >= 2;
    if (g) {
      const d2 = formOf(g.id), line2 = full && d2.shortFull || d2.short, button = v.button.some((b2) => b2.id === d2.id);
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
  chest(e2, r) {
    const c2 = e2.chest, w = this.w;
    if (r.relic.slot === "curse") {
      const q2 = this.cursed;
      this.cursed = null;
      if (q2) q2.curse = r;
      return !!q2;
    }
    this.cursed = null;
    if (!c2 || c2.from === "fall" || !calm(w) || !this.show) return false;
    const find = { find: relicFound(w, e2.id, c2.rank) ?? r, chest: c2, curse: null };
    this.moments.push(this.show.chestMoment(w, () => this.stems, find, (id) => this.hud.accept(id)));
    if (c2.box === "cursed") this.cursed = find;
    return true;
  }
  showLevelUp(done2) {
    if (this.w.arsenal) {
      openArsenal({ ...this.ui.host, hover: () => this.stems.play("hover") }, this.w.arsenal, { done: done2, stems: this.stems, took: () => this.took() });
      return;
    }
    openRelicLevelUp({ ...this.ui.host, hover: () => this.stems.play("hover") }, this.w, {
      shown: (ids) => this.hooks.offered(ids),
      did: (a2, id) => {
        if (a2 === "pick") this.took();
        if (a2 === "risk") this.gift = true;
        this.hooks.chose(a2, id);
      },
      done: done2,
      stems: this.stems,
      fly: (e2, id, from) => this.flights.start(e2, id, from)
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
    openPause(this.ui.host, this.w, { own, settings: { ...H.settings() }, onSettings: (s2) => {
      H.applySettings(s2);
      this.stems.setVolume(this.sounds);
    }, resume: () => H.resume(), quit: () => H.quitRun(), fullscreen: () => H.fullscreen() });
  }
  showResults(outcome, s2, done2) {
    this.stand(false);
    openRelicResults(this.ui.host, this.w, outcome, s2, done2);
  }
  /** ?test only: window.descentTest.relics gives relics without chests (screenshots, checks by hand). */
  testHandle() {
    const T = window.descentTest;
    if (!TEST_MODE.on || !T) return;
    const w = this.w;
    T.arsenal = () => w.arsenal;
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
