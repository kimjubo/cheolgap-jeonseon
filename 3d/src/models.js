// 원작 스프라이트를 본뜬 절차적 3D 모델. 외부 모델 파일 없이 기본 도형을 색칠해 합친다.
// 단위는 지도 한 칸 = 1, 모델 정면은 +Z.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const PI = Math.PI;
export const toyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.04 });
export const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });

// 작은 구일수록 면을 줄인다
const sph = (r, w = r < 0.06 ? 8 : r < 0.12 ? 12 : 18, h = r < 0.06 ? 6 : r < 0.12 ? 8 : 12) => new THREE.SphereGeometry(r, w, h);
const box = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, Math.max(w, h, d) > 0.3 ? 2 : 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 3, 9);
const tor = (R, r, arc = PI * 2) => new THREE.TorusGeometry(R, r, r < 0.03 ? 5 : 8, R > 0.3 ? 32 : 18, arc);
const cone = (r, h) => new THREE.ConeGeometry(r, h, 12);
const lathe = (pts, n = 24) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
// 모서리가 둥근 원기둥. 아래면이 y=0.
const puck = (r, h, b = 0.04, top = r) => lathe([[0, 0], [r - b, 0], [r - b * 0.3, b * 0.3], [r, b], [top, h - b], [top - b * 0.3, h - b * 0.3], [top - b, h], [0, h]]);
// 속이 빈 포신. y=0에서 y=h로 뻗는다.
const tube = (r, h, inner = r * 0.62) => lathe([[0, 0], [r * 0.92, 0], [r, 0.02], [r, h - 0.02], [r * 0.94, h], [inner, h], [inner, h * 0.45], [0, h * 0.45]], 26);

const tmp = new THREE.Object3D();
/** 도형 하나를 색칠하고 배치한다. color는 색 또는 (x,y,z)=>색 함수(로컬 좌표). */
function P(geo, color, p = [0, 0, 0], { r = [0, 0, 0], s = 1 } = {}) {
  const out = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const name of Object.keys(out.attributes)) if (name !== "position" && name !== "normal") out.deleteAttribute(name);
  const pos = out.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color(color.call ? 0 : color);
  for (let i = 0; i < pos.count; i++) {
    if (color.call) c.set(color(pos.getX(i), pos.getY(i), pos.getZ(i)));
    c.toArray(col, i * 3);
  }
  out.setAttribute("color", new THREE.BufferAttribute(col, 3));
  tmp.position.set(...p); tmp.rotation.set(...r); Array.isArray(s) ? tmp.scale.set(...s) : tmp.scale.setScalar(s);
  tmp.updateMatrix(); out.applyMatrix4(tmp.matrix);
  return out;
}
const M = (...parts) => mergeGeometries(parts.flat(Infinity).filter(Boolean));
const mirror = (fn) => [fn(-1), fn(1)];
const FWD = [PI / 2, 0, 0]; // +Y로 만든 도형을 +Z로 눕힌다

const WHITE = "#fbf7ee", INK = "#1d1420";
function eye(x, y, z, r, look = 0) {
  return [
    P(sph(r), WHITE, [x, y, z]),
    P(sph(r * 0.62), INK, [x - look * r * 0.2, y + r * 0.02, z + r * 0.5]),
    P(sph(r * 0.2, 8, 6), "#ffffff", [x + r * 0.22, y + r * 0.34, z + r * 1.0]),
  ];
}

/* ---------- 적 ---------- */
// parts[].pose(o, t): 부위별 움직임. t는 개체별 위상이 더해진 애니메이션 시간.
export const ENEMY_MODELS = {
  claw: {
    height: 0.5, color: "#a8d42a",
    parts: [
      {
        geo: M(
          P(sph(0.24, 26, 18), (x, y) => (y < -0.1 ? "#7fa81c" : "#a4d129"), [0, 0.25, 0], { s: [1.06, 0.92, 0.95] }),
          mirror((s) => eye(s * 0.1, 0.4, 0.13, 0.088, s)),
          P(tor(0.05, 0.012, PI), "#48651a", [0, 0.27, 0.222], { r: [0.1, 0, PI] }),
          P(sph(0.04, 10, 8), "#8fbd22", [-0.1, 0.42, -0.1]), P(sph(0.05, 10, 8), "#8fbd22", [0.06, 0.44, -0.12]),
        ),
        pose(o, t) { o.position.y = Math.abs(Math.sin(t * 9)) * 0.035; o.rotation.z = Math.sin(t * 9) * 0.07; },
      },
      ...[-1, 1].map((s) => ({
        geo: M(
          P(cap(0.035, 0.1), "#86b01f", [s * 0.05, 0, 0.02], { r: [0, 0, s * 1.1] }),
          P(sph(0.075), "#9aca24", [s * 0.1, 0, 0.07]),
          P(cone(0.05, 0.16), "#b4de3c", [s * 0.15, 0.01, 0.17], { r: [PI / 2, 0, s * 0.25] }), P(cone(0.036, 0.13), "#b4de3c", [s * 0.055, 0.01, 0.15], { r: [PI / 2, 0, -s * 0.3] }),
        ),
        pose(o, t) { o.position.set(s * 0.2, 0.2, 0.08); o.rotation.y = s * (Math.sin(t * 9 + s) * 0.35 - 0.1); },
      })),
      ...[0, 1].map((k) => ({
        geo: M(mirror((s) => P(cap(0.032, 0.07), "#6d9218", [s * (0.13 + (k ? 0.03 : 0)), 0.05, k === (s > 0 ? 1 : 0) ? 0.09 : -0.1], { r: [0, 0, s * 0.35] }))),
        pose(o, t) { o.rotation.x = Math.sin(t * 18 + k * PI) * 0.35; o.position.y = Math.max(0, Math.cos(t * 18 + k * PI)) * 0.03; },
      })),
    ],
  },
  spit: {
    height: 0.62, color: "#f28a80",
    parts: [
      {
        // 자벌레처럼 몸을 줄였다 펴며 기어간다
        geo: M(
          [0, 1, 2, 3].map((i) => P(sph(0.19 - i * 0.012), i % 2 ? "#ea7d74" : "#f4938a", [0, 0.17 - i * 0.008, -0.02 - i * 0.12], { s: [1, 0.95, 0.72] })),
          P(sph(0.07), "#e0736b", [0, 0.1, -0.47]),
          [-0.1, -0.24].map((z) => mirror((s) => P(sph(0.04, 10, 8), "#cf635d", [s * 0.12, 0.03, z]))),
        ),
        pose(o, t) { const k = Math.sin(t * 6); o.scale.set(1 - k * 0.04, 1 - k * 0.1, 1 + k * 0.16); },
      },
      {
        geo: M(
          P(sph(0.185), "#f4938a", [0, 0.03, 0.02], { s: [1, 0.85, 0.9] }),
          P(sph(0.185), "#f79d93", [0, 0.14, 0.05], { s: [0.96, 0.9, 0.9] }),
          mirror((s) => [P(sph(0.042), INK, [s * 0.075, 0.2, 0.185]), P(sph(0.014, 8, 6), "#ffffff", [s * 0.075 + 0.012, 0.218, 0.222]), P(sph(0.032, 10, 8), "#ff6f7d", [s * 0.12, 0.12, 0.175], { s: [1, 0.6, 0.6] })]),
          P(tor(0.032, 0.014), "#a83f48", [0, 0.115, 0.215], { r: [-0.15, 0, 0] }),
        ),
        pose(o, t) { const k = Math.sin(t * 6); o.position.set(0, 0.2 - k * 0.04, 0.1 + k * 0.05); o.rotation.x = -0.12 + k * 0.16; },
      },
    ],
  },
  shell: {
    height: 0.52, color: "#f0a21c",
    parts: [
      {
        geo: M(
          P(new THREE.SphereGeometry(0.3, 28, 14, 0, PI * 2, 0, PI / 2), "#f2a51e", [0, 0.13, -0.02], { s: [1, 1.05, 1.1] }),
          P(tor(0.295, 0.035), "#c97a12", [0, 0.14, -0.02], { r: [PI / 2, 0, 0], s: [1, 1.1, 1] }),
          P(puck(0.27, 0.06), "#6e3f16", [0, 0.08, -0.02]),
          [[0, 0.44, -0.04, 0.07], [0.15, 0.36, 0.05, 0.05], [-0.16, 0.35, -0.02, 0.055], [0.1, 0.36, -0.2, 0.055], [-0.09, 0.37, -0.19, 0.05]].map(([x, y, z, r]) => P(sph(r, 12, 8), "#d98a14", [x, y, z], { s: [1, 0.4, 1] })),
          P(sph(0.12), "#8a5322", [0, 0.14, 0.27], { s: [1.15, 0.85, 0.8] }),
          mirror((s) => eye(s * 0.07, 0.19, 0.335, 0.045, s)),
        ),
        pose(o, t) { o.position.y = Math.abs(Math.sin(t * 5)) * 0.015; o.rotation.z = Math.sin(t * 5) * 0.035; },
      },
      ...[0, 1].map((k) => ({
        geo: M([-1, 0, 1].flatMap((i) => mirror((s) => ((i + (s > 0 ? 1 : 0) + 3) % 2 === k ? P(cap(0.043, 0.07), "#5b3315", [s * 0.23, 0.06, i * 0.17], { r: [0, 0, s * 0.3] }) : null))).filter(Boolean)),
        pose(o, t) { const a = t * 10 + k * PI; o.position.set(0, Math.max(0, Math.cos(a)) * 0.03, Math.sin(a) * 0.045); },
      })),
    ],
  },
  wing: {
    height: 0.95, color: "#a873dc", hover: 0.52,
    parts: [
      {
        geo: M(
          P(sph(0.17), "#a66fdb", [0, 0.2, 0], { s: [1, 1.02, 0.95] }),
          P(sph(0.13), "#8f58c8", [0, 0.1, -0.1], { s: [0.95, 0.9, 1.35] }),
          P(tor(0.115, 0.018), "#6f3dab", [0, 0.1, -0.14]), P(tor(0.095, 0.018), "#6f3dab", [0, 0.09, -0.21]),
          mirror((s) => [
            eye(s * 0.07, 0.24, 0.12, 0.062, s),
            P(cap(0.012, 0.12), "#6f3dab", [s * 0.07, 0.42, 0.04], { r: [0.25, 0, -s * 0.35] }),
            P(sph(0.032, 10, 8), "#d9a6ff", [s * 0.1, 0.5, 0.06]),
            P(sph(0.034, 10, 8), "#7a45b6", [s * 0.07, 0.0, 0.03], { s: [1, 1.5, 1] }),
          ]),
          P(tor(0.03, 0.009, PI), "#4c2478", [0, 0.17, 0.158], { r: [0, 0, PI] }),
        ),
        pose(o, t) { o.rotation.x = 0.12 + Math.sin(t * 5) * 0.06; },
      },
      ...[-1, 1].map((s) => ({
        geo: M(
          P(sph(0.17), (x) => (Math.abs(x) > 0.1 ? "#e3c6ff" : "#c79af2"), [s * 0.17, 0.05, -0.02], { r: [0, 0, s * 0.35], s: [1.05, 0.09, 0.72] }),
          P(sph(0.12), "#b684e8", [s * 0.13, -0.02, -0.14], { r: [0, 0, -s * 0.1], s: [1.05, 0.1, 0.75] }),
          P(sph(0.045, 10, 8), "#8a4fd0", [s * 0.2, 0.075, -0.02], { r: [0, 0, s * 0.35], s: [1, 0.3, 1] }),
        ),
        pose(o, t) { o.position.set(s * 0.11, 0.24, -0.03); o.rotation.z = s * (0.15 + Math.sin(t * 30) * 0.75); },
      })),
    ],
  },
  titan: {
    height: 1.12, color: "#6e2f7d",
    parts: [
      {
        geo: M(
          P(sph(0.42, 34, 24), (x, y, z) => (y < -0.18 ? "#4a1c5a" : Math.sin(x * 21) * Math.sin(y * 19) * Math.sin(z * 23) > 0.42 ? "#8d47a0" : "#672a77"), [0, 0.46, 0], { s: [1.08, 0.98, 1] }),
          mirror((s) => [
            eye(s * 0.15, 0.56, 0.35, 0.095, s),
            P(cap(0.03, 0.14), "#3a1247", [s * 0.16, 0.68, 0.39], { r: [0, 0, PI / 2 + s * 0.42] }),
            P(cone(0.085, 0.3), "#e8d3a4", [s * 0.27, 0.9, 0.02], { r: [0, 0, -s * 0.45] }),
            P(tor(0.075, 0.025), "#3a1247", [s * 0.225, 0.79, 0.02], { r: [PI / 2, s * 0.45, 0] }),
            P(cone(0.035, 0.11), WHITE, [s * 0.085, 0.37, 0.42], { r: [PI + 0.15, 0, 0] }),
            P(cone(0.05, 0.13), "#e8d3a4", [s * 0.4, 0.62, -0.12], { r: [-0.3, 0, -s * 1.1] }),
          ]),
          P(cap(0.026, 0.2), "#2b0d36", [0, 0.415, 0.405], { r: [0, 0, PI / 2] }),
          [0.05, -0.15, -0.32].map((z, i) => P(cone(0.06, 0.17), "#e8d3a4", [0, 0.92 - i * 0.09, z], { r: [-0.35 - i * 0.4, 0, 0] })),
        ),
        pose(o, t) { o.position.y = Math.abs(Math.sin(t * 3.4)) * 0.05; o.rotation.z = Math.sin(t * 3.4) * 0.07; },
      },
      ...[0, 1].map((k) => ({
        geo: M([-1, 0, 1].flatMap((i) => mirror((s) => ((i + (s > 0 ? 1 : 0) + 3) % 2 === k ? [P(cap(0.075, 0.1), "#4a1c5a", [s * 0.35, 0.12, i * 0.25], { r: [0, 0, s * 0.4] }), P(cone(0.04, 0.1), "#e8d3a4", [s * 0.39, 0.03, i * 0.25 + 0.07], { r: [PI / 2, 0, 0] })] : null))).flat().filter(Boolean)),
        pose(o, t) { const a = t * 6.8 + k * PI; o.position.set(0, Math.max(0, Math.cos(a)) * 0.07, Math.sin(a) * 0.07); },
      })),
    ],
  },
};

/* ---------- 포탑 ---------- */
const GOLD = "#f0b02a", GOLD_D = "#b97a14";
const flameGeo = (() => {
  const drop = (k) => lathe([[0, 0], [0.06 * k, 0.015], [0.085 * k, 0.07 * k], [0.06 * k, 0.15 * k], [0.022 * k, 0.24 * k], [0, 0.3 * k]], 14);
  return M(P(drop(1), "#ff5a1f"), P(drop(0.66), "#ffb02e", [0, 0.01, 0.045]), P(drop(0.7), "#ff7a26", [0.06, 0, -0.01], { r: [0, 0, -0.35] }), P(drop(0.6), "#ff7a26", [-0.06, 0, 0], { r: [0, 0, 0.4] }));
})();
function rocketGeo(k = 1) {
  return M(
    P(lathe([[0, 0], [0.055, 0], [0.068, 0.06], [0.07, 0.16], [0.052, 0.25], [0.02, 0.31], [0, 0.325]], 18), (x, y) => (y > 0.235 ? "#e2452f" : y > 0.09 && y < 0.13 ? "#5d3b22" : GOLD)),
    [0, 1, 2, 3].map((i) => P(box(0.012, 0.1, 0.07, 0.006), "#d9861c", [Math.sin((i * PI) / 2) * 0.085, 0.04, Math.cos((i * PI) / 2) * 0.085], { r: [0, (i * PI) / 2, 0] })),
  ).scale(k, k, k);
}

const TOWER_PARTS = {
  rifle: {
    headY: 0.6, muzzle: [0, 0.13, 0.52], pitch: 0,
    base: () => M(
      P(box(0.78, 0.1, 0.78, 0.04), "#1f4f92", [0, 0.05, 0]),
      P(box(0.7, 0.44, 0.7, 0.09), "#2f74cf", [0, 0.29, 0]),
      P(puck(0.25, 0.1, 0.03), "#255fae", [0, 0.49, 0]),
      [0, 1, 2, 3].map((i) => { const a = (i * PI) / 2, c = Math.cos(a), s = Math.sin(a); return [
        P(box(0.4, 0.23, 0.05, 0.025), "#1c3f73", [s * 0.35, 0.29, c * 0.35], { r: [0, a, 0] }),
        P(sph(0.13, 18, 12), "#cfe0ee", [s * 0.33, 0.27, c * 0.33], { r: [0, a, 0], s: [1.1, 0.6, 0.55] }),
      ]; }),
      [-1, 1].flatMap((x) => [-1, 1].map((z) => P(sph(0.045, 12, 8), GOLD, [x * 0.31, 0.5, z * 0.31]))),
    ),
    head: () => M(
      P(box(0.42, 0.26, 0.4, 0.08), "#3f86e0", [0, 0.13, -0.06]),
      P(box(0.3, 0.1, 0.3, 0.045), "#2f74cf", [0, 0.28, -0.08]),
      mirror((s) => P(box(0.1, 0.2, 0.28, 0.04), "#2561b3", [s * 0.23, 0.13, -0.04])),
      mirror((s) => P(sph(0.035, 10, 8), GOLD, [s * 0.285, 0.13, -0.04])),
      P(cap(0.012, 0.18), "#cfe0ee", [-0.12, 0.4, -0.16]), P(sph(0.026, 10, 8), "#ff5050", [-0.12, 0.52, -0.16]),
    ),
    barrel: () => M(mirror((s) => [
      P(tube(0.052, 0.42), GOLD, [s * 0.085, 0.13, 0.08], { r: FWD }),
      P(tor(0.054, 0.02), GOLD_D, [s * 0.085, 0.13, 0.47]), P(tor(0.054, 0.018), GOLD_D, [s * 0.085, 0.13, 0.22]),
    ])),
  },
  flame: {
    headY: 0.2, muzzle: [0, 0.2, 0.6], pitch: 0, flame: [0, 0.44, -0.04],
    base: () => M(
      P(puck(0.37, 0.2), "#4d1f1a", [0, 0, 0]),
      [0, 1].flatMap((row) => Array.from({ length: 12 }, (_, i) => { const a = ((i + row * 0.5) / 12) * PI * 2; return P(box(0.185, 0.1, 0.12, 0.028), (i + row) % 3 ? "#8f3b2e" : "#7a2f26", [Math.sin(a) * 0.37, 0.055 + row * 0.1, Math.cos(a) * 0.37], { r: [0, a, 0] }); })),
    ),
    head: () => M(
      P(new THREE.SphereGeometry(0.34, 30, 14, 0, PI * 2, 0, PI / 2), "#f4705b", [0, 0, 0], { s: [1, 1.2, 1] }),
      P(tor(0.335, 0.03), "#d9482f", [0, 0.02, 0], { r: [PI / 2, 0, 0] }),
      P(puck(0.13, 0.07, 0.025), "#6a2a20", [0, 0.375, -0.04]),
      P(tor(0.12, 0.045), "#ef5d42", [0, 0.2, 0.28]),
      [2.0, 3.0, 4.2].map((a) => P(box(0.13, 0.13, 0.05, 0.022), "#e2512f", [Math.sin(a) * 0.31, 0.17, Math.cos(a) * 0.31], { r: [-0.35, a, 0] })),
    ),
    barrel: () => M(
      P(tube(0.082, 0.36, 0.055), "#e8502c", [0, 0.2, 0.24], { r: FWD }),
      P(tor(0.085, 0.028), "#b53219", [0, 0.2, 0.57]), P(tor(0.085, 0.024), "#b53219", [0, 0.2, 0.42]),
      P(sph(0.055, 12, 8), "#ffb02e", [0, 0.2, 0.46]),
    ),
  },
  missile: {
    headY: 0.62, muzzle: [0, 0.38, 0.12], pitch: 0,
    base: () => M(
      P(puck(0.4, 0.14, 0.05), "#107a6c", [0, 0, 0]), P(puck(0.335, 0.13, 0.05), "#18998a", [0, 0.13, 0]), P(puck(0.25, 0.38, 0.05, 0.2), "#1fae9c", [0, 0.25, 0]),
      Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * PI * 2; return P(sph(0.028, 10, 8), "#8fe6d6", [Math.sin(a) * 0.36, 0.13, Math.cos(a) * 0.36]); }),
      [0, PI / 2, PI, -PI / 2].map((a) => P(box(0.15, 0.1, 0.05, 0.02), "#3f6b26", [Math.sin(a) * 0.215, 0.43, Math.cos(a) * 0.215], { r: [-0.1, a, 0] })),
    ),
    head: () => M(
      P(puck(0.27, 0.12, 0.045), "#25bda9", [0, 0, 0]), P(tor(0.25, 0.022), "#0f6f62", [0, 0.06, 0], { r: [PI / 2, 0, 0] }),
      mirror((s) => P(puck(0.08, 0.06, 0.02), "#5d3b22", [s * 0.12, 0.11, 0])),
      P(box(0.08, 0.14, 0.12, 0.03), "#18998a", [0, 0.17, -0.12]),
    ),
    barrel: () => M(mirror((s) => rocketGeo(1.15).rotateX(0.42).translate(s * 0.12, 0.13, -0.02))),
  },
  siege: {
    headY: 0.36, muzzle: [0, 0, 0.62], pitch: -0.55, pivot: [0, 0.2, -0.04],
    base: () => M(
      mirror((s) => [
        P(box(0.18, 0.2, 0.86, 0.09), "#3b2c22", [s * 0.3, 0.11, 0]),
        [-0.29, -0.1, 0.1, 0.29].map((z) => P(puck(0.075, 0.05, 0.015), "#7c6a4e", [s * 0.37, 0.1, z], { r: [0, 0, -s * PI / 2] })),
      ]),
      P(box(0.72, 0.17, 0.82, 0.07), "#6d7a2c", [0, 0.23, 0]), P(box(0.56, 0.1, 0.6, 0.05), "#7f8d35", [0, 0.32, -0.02]),
      mirror((s) => [P(box(0.12, 0.1, 0.06, 0.02), GOLD, [s * 0.2, 0.23, 0.42]), P(box(0.12, 0.1, 0.06, 0.02), GOLD, [s * 0.2, 0.23, -0.42])]),
    ),
    head: () => M(
      P(puck(0.25, 0.08, 0.03), "#4b5520", [0, 0, 0]),
      mirror((s) => [P(box(0.09, 0.3, 0.3, 0.04), "#65722a", [s * 0.22, 0.17, -0.04]), P(puck(0.07, 0.045, 0.015), "#5d3b22", [s * 0.26, 0.2, -0.04], { r: [0, 0, -s * PI / 2] })]),
    ),
    barrel: () => M(
      P(tube(0.155, 0.72, 0.11), GOLD, [0, 0, -0.18], { r: FWD }), P(sph(0.155), GOLD, [0, 0, -0.17]),
      P(tor(0.15, 0.045), "#5d3b22", [0, 0, 0.52]), P(tor(0.155, 0.025), GOLD_D, [0, 0, 0.18]), P(tor(0.155, 0.025), GOLD_D, [0, 0, -0.1]),
    ),
  },
};
const towerCache = {};
/** 포탑 한 기. head는 좌우 회전, barrel은 반동으로 움직인다. */
export function makeTower(kind, material = toyMat) {
  const def = TOWER_PARTS[kind];
  const geo = towerCache[kind] ||= { base: def.base(), head: def.head(), barrel: def.barrel() };
  const group = new THREE.Group(), head = new THREE.Group(), gun = new THREE.Group();
  const mesh = (g) => { const m = new THREE.Mesh(g, material); m.castShadow = m.receiveShadow = material === toyMat; return m; };
  const barrel = mesh(geo.barrel);
  gun.position.set(...(def.pivot || [0, 0, 0])); gun.rotation.x = def.pitch; gun.add(barrel);
  head.position.y = def.headY; head.add(mesh(geo.head), gun);
  group.add(mesh(geo.base), head);
  let flame = null;
  if (def.flame) { flame = new THREE.Mesh(flameGeo, material === toyMat ? glowMat : material); flame.position.set(...def.flame); head.add(flame); }
  const muzzle = new THREE.Object3D(); muzzle.position.set(...def.muzzle); gun.add(muzzle);
  return { kind, group, head, gun, barrel, flame, muzzle };
}

/* ---------- 탄환 ---------- */
export const SHOT_MODELS = {
  bullet: { mat: glowMat, geo: P(lathe([[0, -0.1], [0.022, -0.06], [0.026, 0.03], [0, 0.1]], 10), "#ffd75e", [0, 0, 0], { r: FWD }) },
  flame: { mat: glowMat, geo: M(P(sph(0.075, 12, 8), "#ff7a26"), P(sph(0.05, 10, 8), "#ffd24a", [0, 0.02, 0.04])) },
  missile: { mat: toyMat, geo: rocketGeo(0.95).translate(0, -0.15, 0).rotateX(PI / 2) },
  shell: { mat: toyMat, geo: M(P(sph(0.1), "#6f7d2e"), P(tor(0.098, 0.018), "#3b2c22", [0, 0, 0]), P(puck(0.055, 0.07, 0.015), "#3b2c22", [0, 0, -0.08], { r: [-PI / 2, 0, 0] })) },
};

/* ---------- 지형물 ---------- */
export const hash = (x, y) => { let n = (Math.round(x) * 374761393 + Math.round(y) * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, f = (t) => t * t * (3 - 2 * t);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * f(u) + (c - a) * f(v) + (a - b - c + d) * f(u) * f(v);
}
// 이끼가 흘러내린 둥근 바위
export const rockGeo = (() => {
  const g = new THREE.SphereGeometry(0.42, 30, 18), p = g.attributes.position, v = new THREE.Vector3();
  const moss = (x, y, z) => { const a = Math.atan2(z, x); return y / 0.42 > 0.55 - Math.max(0, Math.sin(a * 5 + 1)) * 0.35 - Math.max(0, Math.sin(a * 3)) * 0.12; };
  const flags = [];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const m = moss(v.x, v.y, v.z); flags.push(m);
    const u = Math.atan2(v.z, v.x), lump = m ? 1.07 : 0.96 + 0.05 * Math.sin(u * 4 + v.y * 9) * Math.cos(v.y * 11);
    v.multiplyScalar(lump); p.setXYZ(i, v.x, v.y * 0.94, v.z);
  }
  g.computeVertexNormals();
  const col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) c.set(flags[i] ? "#1b8a68" : i % 5 ? "#d3ab74" : "#c99f68").toArray(col, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.deleteAttribute("uv");
  return g.translate(0, 0.3, 0);
})();
// 층진 붉은 바위산
export const mesaGeo = (() => {
  const g = lathe([[1.35, 0], [1.15, 0.5], [0.95, 0.62], [0.9, 1.3], [0.74, 1.42], [0.72, 2.25], [0.6, 2.4], [0.56, 2.95], [0.45, 3.05], [0, 3.08]], 22);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + 0.13 * Math.sin(a * 3 + 1) + 0.09 * Math.sin(a * 7); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  const out = P(g, (x, y) => (y > 2.9 ? "#dc9c66" : Math.floor(y * 2.6) % 2 ? "#b9603f" : "#cc7650"));
  out.computeVertexNormals(); return out;
})();

export function makeHive() {
  const group = new THREE.Group(), blobs = [];
  const add = (x, y, z, r, c) => blobs.push(P(sph(r, 24, 16), c, [x, y, z]));
  add(0, 0.45, -0.1, 0.55, "#8d42a8"); add(0, 1.0, -0.12, 0.4, "#a655c0"); add(-0.42, 0.42, -0.08, 0.33, "#9a4bb5"); add(0.42, 0.45, -0.1, 0.35, "#8d42a8");
  add(-0.32, 0.85, -0.1, 0.28, "#8d42a8"); add(0.34, 0.86, -0.1, 0.3, "#a655c0"); add(0, 0.7, -0.5, 0.45, "#7c3796"); add(-0.45, 0.25, -0.45, 0.35, "#7c3796"); add(0.45, 0.25, -0.45, 0.35, "#7c3796");
  add(-0.36, 0.14, 0.2, 0.19, "#a655c0"); add(0.38, 0.14, 0.18, 0.2, "#9a4bb5"); add(0, 1.32, -0.15, 0.2, "#b566cf");
  const pit = (x, y, z, r) => blobs.push(P(tor(r, r * 0.35), "#b56bce", [x, y, z], { r: [-0.3, x, 0] }), P(sph(r, 12, 8), "#3b1450", [x, y, z], { s: [1, 1, 0.4], r: [-0.3, x, 0] }));
  pit(0.12, 1.1, 0.25, 0.075); pit(-0.2, 0.98, 0.2, 0.05); pit(0.42, 0.95, 0.17, 0.06); pit(-0.5, 0.55, 0.2, 0.06); pit(0.55, 0.55, 0.2, 0.065); pit(-0.38, 0.94, 0.15, 0.05);
  // 벌어진 입: 여기서 적이 나온다
  blobs.push(P(tor(0.29, 0.085), "#a9cf36", [0, 0.37, 0.36], { s: [1.1, 0.9, 1.2] }));
  [-0.18, 0.02, 0.2].forEach((x, i) => blobs.push(P(cap(0.035, 0.1 + i * 0.03), "#a9cf36", [x, 0.57 - i * 0.02, 0.43])));
  const body = new THREE.Mesh(M(blobs), toyMat); body.castShadow = body.receiveShadow = true;
  const mouth = new THREE.Mesh(M(P(sph(0.29), (x, y) => (Math.hypot(x, y) < 0.15 ? "#f2ff8a" : "#a6ee22"), [0, 0.37, 0.33], { s: [1.08, 0.88, 0.3] })), glowMat);
  group.add(body, mouth);
  return { group, body, mouth };
}
export function makeFort() {
  const group = new THREE.Group(), B = "#4a7199", B2 = "#5a86b3", parts = [];
  parts.push(P(puck(0.8, 0.12, 0.04), "#33506e"), P(puck(0.74, 0.42, 0.04, 0.68), B, [0, 0.1, 0]));
  parts.push(P(new THREE.SphereGeometry(0.68, 34, 14, 0, PI * 2, 0, PI / 2), B2, [0, 0.5, 0], { s: [1, 0.72, 1] }));
  parts.push(P(tor(0.7, 0.05), GOLD, [0, 0.5, 0], { r: [PI / 2, 0, 0] }), P(tor(0.77, 0.035), GOLD_D, [0, 0.13, 0], { r: [PI / 2, 0, 0] }));
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * PI * 2;
    parts.push(P(box(0.09, 0.42, 0.06, 0.02), GOLD, [Math.sin(a) * 0.72, 0.31, Math.cos(a) * 0.72], { r: [-0.13, a, 0] }));
    parts.push(P(tor(0.69, 0.028, PI / 2), GOLD, [0, 0.5, 0], { r: [0, a - PI / 2, 0], s: [1, 0.72, 1] }));
    parts.push(P(sph(0.045, 10, 8), "#ffd675", [Math.sin(a) * 0.74, 0.5, Math.cos(a) * 0.74]));
  }
  parts.push(P(puck(0.3, 0.2, 0.04), B, [0, 0.94, 0]), P(tor(0.29, 0.03), GOLD, [0, 0.97, 0], { r: [PI / 2, 0, 0] }), P(puck(0.23, 0.12, 0.05), B2, [0, 1.12, 0]));
  for (let i = 0; i < 4; i++) parts.push(P(box(0.22, 0.06, 0.04, 0.015), "#1c2a38", [Math.sin(i * PI / 2) * 0.29, 1.06, Math.cos(i * PI / 2) * 0.29], { r: [0, (i * PI) / 2, 0] }));
  // 문은 적이 오는 -Z 쪽
  parts.push(P(box(0.5, 0.52, 0.2, 0.06), GOLD, [0, 0.28, -0.68]), P(box(0.38, 0.46, 0.2, 0.05), "#1c2a38", [0, 0.24, -0.71]));
  parts.push(P(cap(0.022, 0.72), "#e9c15a", [0, 1.55, 0]), P(sph(0.045, 12, 8), GOLD, [0, 1.95, 0]));
  const body = new THREE.Mesh(M(parts), toyMat); body.castShadow = body.receiveShadow = true;
  const door = new THREE.Mesh(P(box(0.28, 0.36, 0.04, 0.03), "#63c4ff", [0, 0.22, -0.8]), glowMat);
  const fg = new THREE.PlaneGeometry(0.56, 0.34, 14, 4).translate(0.29, 0, 0);
  const c = document.createElement("canvas"); c.width = 128; c.height = 80;
  const x = c.getContext("2d"); x.fillStyle = "#2f74cf"; x.fillRect(0, 0, 128, 80); x.strokeStyle = "#f0b02a"; x.lineWidth = 9; x.strokeRect(4, 4, 120, 72);
  x.lineWidth = 9; for (const y of [48, 64]) { x.beginPath(); x.moveTo(42, y); x.lineTo(64, y - 22); x.lineTo(86, y); x.stroke(); }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const flag = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, roughness: 0.8 })); flag.position.y = 1.72; flag.castShadow = true;
  group.add(body, door, flag);
  return { group, body, door, flag };
}
export function waveFlag(flag, t) {
  const p = flag.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 11 - t * 7) * 0.05 * (p.getX(i) / 0.56));
  p.needsUpdate = true;
}
export const barricadeGeo = M(
  P(box(0.9, 0.3, 0.16, 0.05), "#4a7199", [0, 0.2, 0]), P(box(0.94, 0.07, 0.2, 0.03), GOLD, [0, 0.36, 0]),
  mirror((s) => P(box(0.1, 0.4, 0.24, 0.03), "#33506e", [s * 0.36, 0.2, 0])),
);
export const podGeo = M(P(sph(0.2), "#9a4bb5", [0, 0.14, 0]), P(sph(0.13), "#7c3796", [0.2, 0.08, 0.05]), P(sph(0.09), "#b8e63a", [0, 0.29, 0.06]));
