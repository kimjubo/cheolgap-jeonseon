// 3D 화면. 게임 상태를 읽어 그리기만 하고 규칙에는 손대지 않는다.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { TOWERS, ORDER, pointOnPath, isPath, isBlocked, canBuild, pickTarget, scaledCost, selectedTower, towerRuntime, playing } from "./rules.js";
import { ENEMY_MODELS, SHOT_MODELS, toyMat, makeTower, makeHive, makeFort, waveFlag, rockGeo, mesaGeo, barricadeGeo, podGeo, noise, hash } from "./models.js";
import { Particles } from "./particles.js";
import groundURL from "../assets/ground.webp";
import creepURL from "../assets/creep.webp";

const PI = Math.PI, CAP = 500;
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const ease = (rate, dt) => 1 - Math.exp(-rate * dt);
const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
const loadImage = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 스테이지 분위기: 땅 색조, 먼 땅·안개, 하늘 위·가운데, 햇빛
const THEMES = [
  { ground: "#ffffff", far: "#d99a66", fog: "#efc48e", low: "#f5c98f", mid: "#73c2cc", high: "#29789e", sun: "#ffe6bd", power: 3.1 },
  { ground: "#ffb08c", far: "#b85c3e", fog: "#e79a6c", low: "#f4a878", mid: "#e58a6a", high: "#8f3f4c", sun: "#ffd2a0", power: 3.1 },
  { ground: "#c3dc9c", far: "#7f9a5c", fog: "#cfdba4", low: "#e0e6b0", mid: "#86c8b4", high: "#2f7f86", sun: "#fff3cc", power: 2.9 },
  { ground: "#e6b4c4", far: "#a0607c", fog: "#e8a99c", low: "#ffbb8c", mid: "#c46f92", high: "#4c3478", sun: "#ffc08a", power: 2.9 },
  { ground: "#9ccbb8", far: "#4c7c70", fog: "#94bfa4", low: "#b4d8a8", mid: "#5c9c90", high: "#1f4c5c", sun: "#e4ffd8", power: 2.5 },
  { ground: "#c09ad0", far: "#6c4488", fog: "#a880b8", low: "#d89cc0", mid: "#7c50a0", high: "#2c1c50", sun: "#ffd0f0", power: 2.7 },
];

/** 모퉁이를 둥글게 도는 화면용 위치와 진행 방향. */
function lanePose(route, d, out) {
  const a = pointOnPath(route, d - 0.2), b = pointOnPath(route, d + 0.2);
  out.x = (a.x + b.x) / 2; out.y = (a.y + b.y) / 2;
  out.yaw = Math.hypot(b.x - a.x, b.y - a.y) < 0.01 ? 0 : Math.atan2(b.x - a.x, b.y - a.y);
  return out;
}

export async function createView(canvas, labels) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(38, 1, 0.1, 160);
  scene.fog = new THREE.Fog("#efc48e", 26, 78);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.3;
  scene.add(new THREE.HemisphereLight("#cfeaf5", "#a8683c", 0.75));
  const sun = new THREE.DirectionalLight("#ffe6bd", 3.1);
  sun.position.set(-7, 13, -4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -9.5, right: 9.5, top: 9.5, bottom: -9.5, near: 1, far: 32 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.025; scene.add(sun);

  /* ---------- 배경과 지형: 지도가 바뀔 때마다 board 묶음을 새로 만든다 ---------- */
  let map = null, board = null, cols = 6, rows = 10;
  const X = (x) => x - cols / 2, Z = (y) => y - rows / 2; // 지도 좌표 → 월드 좌표
  const sky = { low: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, high: { value: new THREE.Color() } };
  const [ground, creep] = await Promise.all([loadImage(groundURL), loadImage(creepURL)]);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(120, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: sky,
    vertexShader: "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "varying vec3 p; uniform vec3 low, mid, high; void main(){ float h = normalize(p).y; vec3 c = mix(low, mid, smoothstep(-.02,.32,h)); c = mix(c, high, smoothstep(.25,.9,h)); gl_FragColor = vec4(c,1.); }",
  })));
  const groundTex = new THREE.Texture(ground); groundTex.colorSpace = THREE.SRGBColorSpace; groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping; groundTex.anisotropy = 8; groundTex.needsUpdate = true;
  const outside = (x, z) => Math.hypot(Math.max(0, Math.abs(x) - cols / 2), Math.max(0, Math.abs(z) - rows / 2));
  const heightAt = (x, z) => { const d = outside(x, z); return d < 0.05 ? -0.06 : -0.02 + THREE.MathUtils.smoothstep(d, 2.2, 14) * noise(x * 0.17 + 40, z * 0.17 + 40) * 2.6 + THREE.MathUtils.smoothstep(d, 0.4, 3) * noise(x * 0.6 + 9, z * 0.6 + 9) * 0.22; };
  function makeTerrain(theme) {
    const base = new THREE.Color(theme.ground), g = new THREE.PlaneGeometry(150, 150, 130, 130).rotateX(-PI / 2), p = g.attributes.position, uv = g.attributes.uv, col = new Float32Array(p.count * 3), c = new THREE.Color(), far = new THREE.Color(theme.far);
    for (let i = 0; i < p.count; i++) {
      // 가운데로 갈수록 촘촘한 격자
      const w = (v) => Math.sign(v) * 75 * Math.pow(Math.abs(v) / 75, 1.9);
      const x = w(p.getX(i)), z = w(p.getZ(i));
      p.setXYZ(i, x, heightAt(x, z), z); uv.setXY(i, x / 2.5, -z / 2.5);
      c.copy(base).multiplyScalar(0.74 + noise(x * 0.35, z * 0.35) * 0.22).lerp(far, clamp(outside(x, z) / 26, 0, 0.75)).toArray(col, i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: groundTex, vertexColors: true, roughness: 0.95 })); m.receiveShadow = true; board.add(m);
  }
  function makeBoard(theme) {
    const S = 160, W = cols * S, H = rows * S, mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return [c, c.getContext("2d")]; };
    const [cv, x] = mk(), [rv, r] = mk();
    const pattern = (img, size) => { const p = x.createPattern(img, "repeat"); p.setTransform(new DOMMatrix().scale((size * S) / img.width)); return p; };
    x.fillStyle = pattern(ground, 2.5); x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = "multiply"; x.fillStyle = theme.ground; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "source-over";
    x.fillStyle = "rgba(255,226,166,.16)"; x.fillRect(0, 0, W, H);
    // 건설 가능한 칸 표시
    for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) if (!isPath(map, gx, gy) && !isBlocked(map, gx, gy)) {
      x.beginPath(); x.roundRect(gx * S + 10, gy * S + 10, S - 20, S - 20, 24);
      x.fillStyle = "rgba(255,240,205,.17)"; x.fill(); x.strokeStyle = "rgba(122,78,34,.3)"; x.lineWidth = 4; x.stroke();
    }
    const lane = (c) => { c.beginPath(); for (const { cells } of map.routes) { c.moveTo((cells[0][0] + 0.5) * S, -S); for (const [a, b] of cells) c.lineTo((a + 0.5) * S, (b + 0.5) * S); c.lineTo((map.exit + 0.5) * S, H + S); } c.lineJoin = c.lineCap = "round"; };
    lane(x);
    for (const [w, s] of [[1.02, "rgba(80,40,30,.28)"], [0.95, "#5a2374"], [0.88, "#7c3a9c"]]) { x.lineWidth = w * S; x.strokeStyle = s; x.stroke(); }
    x.lineWidth = 0.82 * S; x.strokeStyle = pattern(creep, 2.2); x.stroke(); x.strokeStyle = "rgba(74,18,104,.42)"; x.stroke();
    r.fillStyle = "#f0f0f0"; r.fillRect(0, 0, W, H); lane(r); r.lineWidth = 0.92 * S; r.strokeStyle = "#484848"; r.stroke();
    const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const g = new THREE.PlaneGeometry(cols, rows, cols * 12, rows * 12).rotateX(-PI / 2), p = g.attributes.position;
    const seg = new Map(), add = (a, b) => seg.set(a + "/" + b, [a, b]); // 겹치는 길 조각은 한 번만
    for (const { cells } of map.routes) { let was = [cells[0][0] + 0.5, -1]; for (const [a, b] of [...cells, [map.exit, rows + 0.5]]) { const now = [a + 0.5, b + 0.5]; add(was, now); was = now; } }
    const segs = [...seg.values()];
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) + cols / 2, v = p.getZ(i) + rows / 2; let d = 9;
      for (const [[ax, ay], [bx, by]] of segs) { const dx = bx - ax, dy = by - ay, t = clamp(((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy), 0, 1); d = Math.min(d, Math.hypot(u - ax - dx * t, v - ay - dy * t)); }
      // 군락 길은 가장자리가 부풀고 가운데가 살짝 꺼진 점액질
      p.setY(i, d < 0.5 ? Math.exp(-(((d - 0.39) / 0.075) ** 2)) * 0.075 + (d < 0.36 ? noise(u * 5, v * 5) * 0.03 : 0) : 0);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex(cv, true), roughnessMap: tex(rv), roughness: 1 })); m.receiveShadow = true; board.add(m);
    const kerb = new THREE.MeshStandardMaterial({ color: "#ecd6a2", roughness: 0.7 });
    const bar = (w, d, px, pz) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.13, d), kerb); b.position.set(px, 0.02, pz); b.castShadow = b.receiveShadow = true; board.add(b); };
    for (const s of [-1, 1]) bar(0.1, rows + 0.2, s * (cols / 2 + 0.05), 0);
    for (const [y, gaps] of [[-0.05, map.gates], [rows + 0.05, [map.exit]]]) {
      let from = 0;
      for (const gap of [...gaps].sort((a, b) => a - b)) { const to = gap - 0.05; if (to > from) bar(to - from, 0.1, X((from + to) / 2), Z(y)); from = gap + 1.05; }
      if (cols > from) bar(cols - from, 0.1, X((from + cols) / 2), Z(y));
    }
  }
  const hives = [makeHive(), makeHive()], fort = makeFort();
  for (const h of hives) { h.group.scale.setScalar(1.05); scene.add(h.group); } fort.group.scale.setScalar(1.12); scene.add(fort.group);

  function scatter(geo, mat, list) {
    const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D();
    list.forEach(({ x, z, s, r = 0, y, sy = 1 }, i) => { o.position.set(x, y ?? heightAt(x, z) - 0.03, z); o.rotation.set(0, r, 0); o.scale.set(s, s * sy, s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); board.add(m);
  }
  const rockMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), mesaMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), keep = new Set([rockGeo, mesaGeo, podGeo, barricadeGeo, rockMat, mesaMat, toyMat, groundTex]);
  function makeScenery(theme) {
  const rocks = [], mesas = [], gateX = map.gates.map((c) => c + 0.5), exitX = map.exit + 0.5; mesaMat.color.set(theme.ground); rockMat.color.set(theme.ground);
  for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) if (isBlocked(map, gx, gy)) rocks.push({ x: X(gx + 0.5), z: Z(gy + 0.5), s: 0.95, r: gx + gy, y: -0.03 });
  for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) {
    const x = a + (hash(a + 91, b) - 0.5) * 0.7, z = b + (hash(a, b + 57) - 0.5) * 0.7, d = outside(x, z);
    if (d < 1.1 || hash(a, b) > 0.09 || gateX.some((c) => Math.hypot(x - X(c), z - Z(-0.4)) < 1.9) || Math.hypot(x - X(exitX), z - Z(rows + 0.6)) < 2) continue;
    rocks.push({ x, z, s: 0.5 + hash(a + 13, b + 29) * (d > 5 ? 1.4 : 0.7), r: hash(a, b + 3) * 6 });
  }
  scatter(rockGeo, rockMat, rocks);
  for (let i = 0; i < 46; i++) { const a = (i / 46) * PI * 2 + hash(i, 5) * 0.12, d = 25 + hash(i, 9) * 26, s = 1.4 + hash(i, 2) * 2.6; mesas.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, s, sy: 0.7 + hash(i, 7) * 0.9, r: i, y: 0 }); }
  scatter(mesaGeo, mesaMat, mesas);
  scatter(podGeo, toyMat, gateX.flatMap((c) => [[-1.3, -0.75, 1.1], [1.45, -0.7, 1.2], [2.1, -0.5, 0.7], [-2, -1.3, 0.8], [0.9, -1.5, 1.4], [-0.9, -1.7, 1]].map(([a, y, s]) => [a + c, y, s])).filter(([x]) => gateX.every((c) => Math.abs(x - c) > 0.85)).map(([x, y, s]) => ({ x: X(x), z: Z(y), s, r: x * 3 })));
  scatter(barricadeGeo, toyMat, [[-1.75, 0.5, 0], [1.75, 0.5, 0], [2.9, 0.6, 0.25], [-2.9, 0.6, -0.25]].map(([x, y, r]) => ({ x: X(exitX + x), z: Z(rows + y), s: 1, r })));
  }
  /** 새 지도를 깐다. 앞 지도의 땅과 장식은 버린다. */
  function setMap(next) {
    if (board) { scene.remove(board); board.traverse((o) => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !keep.has(o.geometry)) o.geometry.dispose(); if (o.material && !keep.has(o.material)) { for (const k of ["map", "roughnessMap"]) if (o.material[k] && !keep.has(o.material[k])) o.material[k].dispose(); o.material.dispose(); } }); }
    map = next; cols = map.cols; rows = map.rows; board = new THREE.Group(); scene.add(board);
    const theme = THEMES[map.theme]; scene.fog.color.set(theme.fog); for (const k in sky) sky[k].value.set(theme[k]).convertLinearToSRGB(); sun.color.set(theme.sun); sun.intensity = theme.power;
    makeTerrain(theme); makeBoard(theme); makeScenery(theme);
    hives.forEach((h, i) => { h.group.visible = i < map.gates.length; if (h.group.visible) h.group.position.set(X(map.gates[i] + 0.5), 0, Z(-0.12)); });
    fort.group.position.set(X(map.exit + 0.5), 0, Z(rows + 0.5));
    coach.forEach((m, i) => { const [x, y] = map.hints[i]; m.position.set(X(x + 0.5), 0.05, Z(y + 0.5)); });
    // 화면에 꼭 들어와야 하는 점: 지도 네 귀퉁이, 둥지, 사령부
    const w = cols / 2 + 0.1, h = rows / 2, e = X(map.exit + 0.5);
    frame = [[-w, 0, -h - 0.2], [w, 0, -h - 0.2], [-w, 0, h + 0.2], [w, 0, h + 0.2], ...map.gates.flatMap((c) => { const x = X(c + 0.5); return [[x - 1, 0.5, -h - 1.2], [x + 0.8, 0.5, -h - 0.9], [x, 1.5, -h - 0.6]]; }), [e - 0.9, 0.3, h + 1.3], [e + 0.9, 0.3, h + 1.3], [e, 2, h + 0.5]];
    fitKey = "";
  }

  /* ---------- 움직이는 것들: 종류·부위별 인스턴싱 ---------- */
  const dyn = (geo, mat, cap, shadow = true) => {
    const m = new THREE.InstancedMesh(geo, mat, cap);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.setColorAt(0, new THREE.Color(1, 1, 1)); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = shadow; scene.add(m); return m;
  };
  const flush = (m, n) => { m.count = n; m.visible = n > 0; if (n) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } };
  const enemyMesh = {}, shotMesh = {}, count = {};
  for (const k in ENEMY_MODELS) enemyMesh[k] = ENEMY_MODELS[k].parts.map((p) => dyn(p.geo, toyMat, CAP));
  for (const k in SHOT_MODELS) shotMesh[k] = dyn(SHOT_MODELS[k].geo, SHOT_MODELS[k].mat, 120, SHOT_MODELS[k].mat === toyMat);
  const barMat = () => new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
  const barBack = dyn(new THREE.PlaneGeometry(1, 1), barMat(), CAP, false), barFill = dyn(new THREE.PlaneGeometry(1, 1), barMat(), CAP, false);
  barBack.renderOrder = 20; barFill.renderOrder = 21; barBack.material.color.set("#101820"); barBack.material.opacity = 0.8;
  const fx = new Particles(scene);

  /* ---------- 표시선 ---------- */
  const flat = (geo, color, opacity) => { const m = new THREE.Mesh(geo.rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false })); m.visible = false; scene.add(m); return m; };
  const rangeDisc = flat(new THREE.CircleGeometry(1, 64), "#3aa0ff", 0.13), rangeRing = flat(new THREE.RingGeometry(0.975, 1, 96), "#f0b429", 0.95);
  const cellMark = flat(new THREE.PlaneGeometry(0.94, 0.94), "#3aa0ff", 0.35), badMark = flat(new THREE.PlaneGeometry(0.94, 0.94), "#ff2f6e", 0);
  const coach = [0, 1].map(() => flat(new THREE.RingGeometry(0.27, 0.34, 40), "#ffb400", 0.9));
  rangeDisc.position.y = 0.09; rangeRing.position.y = 0.1; cellMark.position.y = badMark.position.y = 0.04;
  const ghostMat = new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.6, roughness: 0.5 });
  const ghosts = Object.fromEntries(ORDER.map((k) => { const t = makeTower(k, ghostMat); t.group.visible = false; scene.add(t.group); return [k, t]; }));
  const waves = Array.from({ length: 8 }, () => ({ m: flat(new THREE.RingGeometry(0.82, 1, 48), "#ffd08a", 0), life: 0, max: 1, r: 1 }));
  const lamps = Array.from({ length: 3 }, () => { const l = new THREE.PointLight("#ffa040", 0, 4, 1.6); scene.add(l); return l; });
  let lampAt = 0, waveAt = 0;
  const lamp = (x, y, z, power, color) => { const l = lamps[lampAt++ % lamps.length]; l.position.set(x, y, z); l.color.set(color); l.intensity = power; };
  const shockwave = (x, z, r, color) => { const w = waves[waveAt++ % waves.length]; w.life = w.max = 0.38; w.r = r; w.m.material.color.set(color); w.m.position.set(x, 0.11, z); };

  /* ---------- 포탑 ---------- */
  const towers = new Map();
  const studGeo = new THREE.SphereGeometry(0.05, 12, 8), studGold = new THREE.MeshStandardMaterial({ color: "#ffc02e", emissive: "#ff9a00", emissiveIntensity: 0.9 }), studBlue = new THREE.MeshStandardMaterial({ color: "#59b8ff", emissive: "#1c8cff", emissiveIntensity: 1 });
  function syncTowers(g, dt, t) {
    const seen = new Set();
    for (const tw of g.towers) {
      seen.add(tw.id);
      let v = towers.get(tw.id);
      if (!v) {
        v = { ...makeTower(tw.kind), yaw: Math.atan2(-tw.gx + 1, -tw.gy), born: 0, recoil: 0, studs: new THREE.Group(), ranks: -1 };
        v.group.position.set(X(tw.gx + 0.5), 0, Z(tw.gy + 0.5)); v.group.add(v.studs); scene.add(v.group); towers.set(tw.id, v);
      }
      const ranks = tw.dmgRank * 10 + tw.rateRank;
      if (v.ranks !== ranks) { // 강화 단계: 금색=공격력, 파랑=연사
        v.ranks = ranks; v.studs.clear();
        [[tw.dmgRank, studGold, 1], [tw.rateRank, studBlue, -1]].forEach(([n, mat, side]) => { for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const m = new THREE.Mesh(studGeo, mat); m.position.set(s * 0.43, 0.1, side * (0.08 + i * 0.1)); v.studs.add(m); } });
      }
      v.born = Math.min(1, v.born + dt * 3.6);
      const b = v.born, pop = b < 1 ? 1 + Math.sin(b * PI * 1.5) * (1 - b) * 0.55 - (1 - b) * 0.9 : 1;
      v.group.scale.set(pop, pop * (1 - v.recoil * 0.05), pop); v.group.position.y = (1 - b) * (1 - b) * 1.4;
      const target = g.phase === "combat" ? pickTarget(g, tw, TOWERS[tw.kind].range + 0.5) : null;
      if (target) v.yaw = turn(v.yaw, Math.atan2(target.x - tw.gx - 0.5, target.y - tw.gy - 0.5), ease(12, dt));
      else v.yaw += Math.sin(t * 0.6 + tw.id) * dt * 0.25;
      v.head.rotation.y = v.yaw; v.head.scale.setScalar(1 + (tw.dmgRank + tw.rateRank) * 0.022);
      v.recoil = Math.max(0, v.recoil - dt * 4.5);
      if (tw.kind === "missile") { const p = 1 - v.recoil; v.barrel.scale.setScalar(p < 0.25 ? 0.001 : Math.min(1, (p - 0.25) / 0.6)); }
      else v.barrel.position.z = -v.recoil * (tw.kind === "siege" ? 0.2 : 0.09);
      if (v.flame) v.flame.scale.set(1 + Math.sin(t * 17) * 0.1, 1 + Math.sin(t * 23 + 1) * 0.18 + v.recoil * 0.4, 1);
    }
    for (const [id, v] of towers) if (!seen.has(id)) { scene.remove(v.group); towers.delete(id); }
  }

  /* ---------- 적 ---------- */
  const corpses = [], root = new THREE.Matrix4(), mat = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), part = new THREE.Object3D(), tint = new THREE.Color(), pose = {};
  const lane = (e) => (e.kind === "titan" ? 0 : (hash(e.id, 3) - 0.5) * 0.24); // 겹쳐 보이지 않게 좌우로 조금 흩는다
  const hoverOf = (kind) => ENEMY_MODELS[kind].hover || 0;
  function place(kind, x, y, z, yaw, sx, sy, t) {
    const n = count[kind]; if (n >= CAP) return;
    q.setFromAxisAngle(up, yaw); root.compose(v3.set(x, y, z), q, s3.set(sx, sy, sx));
    ENEMY_MODELS[kind].parts.forEach((p, i) => {
      part.position.set(0, 0, 0); part.rotation.set(0, 0, 0); part.scale.set(1, 1, 1); p.pose(part, t); part.updateMatrix();
      const m = enemyMesh[kind][i]; m.setMatrixAt(n, mat.multiplyMatrices(root, part.matrix)); m.setColorAt(n, tint);
    });
    count[kind]++;
  }
  function syncEnemies(g, dt, ahead) {
    for (const k in ENEMY_MODELS) count[k] = 0;
    let bars = 0;
    for (const e of g.enemies) {
      if (!e.alive) continue;
      const d = e.pathDist + e.speed * ahead; if (d < -0.15) continue; // 둥지 안에서 대기 중
      lanePose(e.route, d, pose);
      const off = lane(e), x = X(pose.x + Math.cos(pose.yaw) * off), z = Z(pose.y - Math.sin(pose.yaw) * off);
      const grow = clamp((d + 0.15) / 0.55, 0.05, 1) * clamp((e.route.total + 0.1 - d) / 0.4, 0.3, 1);
      const t = g.time * (0.6 + e.speed * 0.45) + e.id * 1.7, hover = hoverOf(e.kind), y = 0.05 + (hover && hover + Math.sin(g.time * 5 + e.id) * 0.06);
      tint.setRGB(1, 1, 1); if (e.flash > 0) tint.setRGB(3, 0.5, 0.45);
      const k = e.flash > 0 ? 1.06 : 1;
      place(e.kind, x, y, z, pose.yaw, grow * k, grow / k, t);
      e.vx = x; e.vy = y; e.vz = z; e.yaw = pose.yaw;
      if (e.hp < e.maxHp && bars < CAP) {
        const near = 1 - live.fly * 0.5, w = (e.kind === "titan" ? 0.95 : 0.5) * near, h = (e.kind === "titan" ? 0.1 : 0.065) * near, pct = clamp(e.hp / e.maxHp, 0.03, 1);
        const top = y + ENEMY_MODELS[e.kind].height - hover * 0.45 + 0.14;
        barBack.setMatrixAt(bars, mat.compose(v3.set(x, top, z), camera.quaternion, s3.set(w + 0.045 * near, h + 0.045 * near, 1))); barBack.setColorAt(bars, tint.setRGB(1, 1, 1));
        v3.set(-(1 - pct) * w * 0.5, 0, 0).applyQuaternion(camera.quaternion); v3.x += x; v3.y += top; v3.z += z;
        barFill.setMatrixAt(bars, mat.compose(v3, camera.quaternion, s3.set(w * pct, h, 1))); barFill.setColorAt(bars, tint.set(pct > 0.5 ? "#b6f03c" : pct > 0.25 ? "#ffb51f" : "#ff3f7c"));
        bars++;
      }
    }
    for (let i = corpses.length - 1; i >= 0; i--) {
      const c = corpses[i]; c.life -= dt; if (c.life <= 0) { corpses.splice(i, 1); continue; }
      const p = 1 - c.life / c.max; tint.setRGB(1 + (1 - p) * 1.4, 1 - p * 0.35, 1 - p * 0.35);
      place(c.kind, c.x, c.y * (1 - p * p), c.z, c.yaw + p * c.spin, (1 + Math.sin(p * PI * 0.8) * 0.45) * (1 - p * p * p), Math.max(0.04, 1 - p * 1.25), c.t);
    }
    for (const k in ENEMY_MODELS) for (const m of enemyMesh[k]) flush(m, count[k]);
    flush(barBack, bars); flush(barFill, bars);
  }

  /* ---------- 탄환 ---------- */
  const MUZZLE = { bullet: 0.74, flame: 0.4, missile: 1.05, shell: 0.95 }, ARC = { bullet: 0, flame: 0.05, missile: 0.65, shell: 1.5 };
  const shotHeight = (s, travel) => { const left = Math.hypot(s.tx - s.x, s.ty - s.y), p = clamp(travel / (travel + left || 1), 0, 1); return lerp(MUZZLE[s.kind], s.toFly ? 0.75 : s.kind === "shell" ? 0.1 : 0.28, p) + Math.sin(p * PI) * ARC[s.kind]; };
  function syncShots(g, dt, ahead) {
    const n = { bullet: 0, flame: 0, missile: 0, shell: 0 };
    for (const s of g.shots) {
      if (s.life <= 0 || s.traveled < 0.25 || n[s.kind] >= 120) continue;
      const x = X(s.x + s.vx * ahead), z = Z(s.y + s.vy * ahead), y = shotHeight(s, s.traveled);
      v3.set(s.vx, 0, s.vy).normalize(); const rise = clamp((y - (s.py ?? y)) / Math.max(0.001, s.speed * dt), -3, 3); s.py = y;
      part.position.set(x, y, z); part.rotation.set(0, 0, 0); part.scale.setScalar(s.kind === "flame" ? 0.8 + s.traveled * 0.9 : 1); part.lookAt(x + v3.x, y + rise, z + v3.z); part.updateMatrix();
      const m = shotMesh[s.kind], i = n[s.kind]++; m.setMatrixAt(i, part.matrix); m.setColorAt(i, tint.setRGB(1, 1, 1));
      if (dt > 0) {
        if (s.kind === "missile") { fx.glow(x - v3.x * 0.18, y, z - v3.z * 0.18, 0, 0, 0, 0.2, 0.32, "#ff8a2a"); fx.smoke(x - v3.x * 0.25, y, z - v3.z * 0.25, 0.1, 0.2, "#d8d2c8"); }
        else if (s.kind === "flame") fx.glow(x, y, z, 0, 0.4, 0, 0.18, 0.34, "#ff6a1a");
        else if (s.kind === "shell") fx.smoke(x, y, z, 0.05, 0.13, "#8a8072");
        else fx.glow(x, y, z, 0, 0, 0, 0.05, 0.2, "#ffc94a");
      }
    }
    for (const k in shotMesh) flush(shotMesh[k], n[k]);
  }

  /* ---------- 사건 → 효과 ---------- */
  let shake = 0;
  const m3 = new THREE.Vector3();
  function handle(ev, g) {
    if (ev.type === "fire") {
      const v = towers.get(ev.tower.id); if (!v) return;
      const s = ev.shot; v.yaw = Math.atan2(s.vx, s.vy); v.head.rotation.y = v.yaw; v.recoil = 1; v.muzzle.getWorldPosition(m3);
      const dx = s.vx / s.speed, dz = s.vy / s.speed;
      if (s.kind === "shell") { for (let i = 0; i < 9; i++) fx.smoke(m3.x, m3.y, m3.z, 0.5, 0.35, "#cfc4b2"); fx.glow(m3.x, m3.y, m3.z, 0, 0, 0, 0.14, 1.5, "#ffb347"); lamp(m3.x, m3.y + 0.2, m3.z, 9, "#ffb050"); shake = Math.max(shake, 0.18); }
      else if (s.kind === "missile") { for (let i = 0; i < 5; i++) fx.smoke(m3.x - dx * 0.2, m3.y - 0.2, m3.z - dz * 0.2, 0.4, 0.25, "#e6e0d6"); }
      else if (s.kind === "bullet") fx.glow(m3.x, m3.y, m3.z, dx, 0, dz, 0.07, 0.55, "#ffd35a");
    } else if (ev.type === "hit") {
      const s = ev.shot, x = X(s.x), z = Z(s.y), y = s.toFly ? 0.75 : 0.25;
      if (s.kind === "shell") {
        fx.glow(x, 0.3, z, 0, 0, 0, 0.26, 3, "#ffa53a"); fx.debris(x, 0.15, z, "#d9a55e", 14, 3.4); fx.debris(x, 0.15, z, "#8d42a8", 8, 2.8);
        for (let i = 0; i < 12; i++) fx.smoke(x, 0.25, z, 0.9, 0.42, i % 3 ? "#7a6552" : "#f59a42");
        shockwave(x, z, 0.95, "#ffd08a"); lamp(x, 0.7, z, 16, "#ff9838"); shake = Math.max(shake, 0.32);
      } else if (s.kind === "missile") {
        fx.glow(x, y, z, 0, 0, 0, 0.2, 1.3, "#ff8a2a"); fx.debris(x, y, z, "#ffb02e", 6, 2.4); for (let i = 0; i < 4; i++) fx.smoke(x, y, z, 0.5, 0.24, "#b9ada0"); lamp(x, y + 0.2, z, 5, "#ff8a2a");
      } else if (s.kind === "flame") { fx.glow(x, y, z, 0, 0.7, 0, 0.24, 0.75, "#ff5a14"); if (Math.random() < 0.3) fx.smoke(x, y + 0.1, z, 0.3, 0.2, "#6a5a50"); }
      else { fx.glow(x, y, z, 0, 0, 0, 0.09, 0.5, "#ffe08a"); fx.debris(x, y, z, "#ffd75e", 2, 1.8); }
    } else if (ev.type === "kill") {
      const e = ev.enemy; if (e.vx === undefined) return;
      const big = e.kind === "titan", color = ENEMY_MODELS[e.kind].color;
      corpses.push({ kind: e.kind, x: e.vx, y: e.vy, z: e.vz, yaw: e.yaw, t: g.time, spin: (Math.random() - 0.5) * 3, life: big ? 0.7 : 0.34, max: big ? 0.7 : 0.34 });
      fx.debris(e.vx, e.vy + 0.25, e.vz, color, big ? 30 : 9, big ? 4 : 2.6); fx.glow(e.vx, e.vy + 0.25, e.vz, 0, 0, 0, 0.16, big ? 3 : 0.9, "#d8ff7a");
      if (big) { shake = Math.max(shake, 0.55); shockwave(e.vx, e.vz, 2, "#e6a6ff"); }
      labels.float("+" + e.gold, "#ffc83d", e.vx, e.vy + 0.7, e.vz);
    } else if (ev.type === "leak") {
      const x = X(map.exit + 0.5), z = Z(rows - 0.35); fx.glow(x, 0.5, z, 0, 0, 0, 0.35, 2.4, "#ff2f6e"); fx.debris(x, 0.4, z, "#ff4f86", 12, 3); lamp(x, 0.8, z, 14, "#ff2f6e");
      shake = Math.max(shake, ev.enemy.leak >= 5 ? 0.9 : 0.45); labels.float("-" + ev.enemy.leak, "#ff5b8f", x, 1.5, z);
    } else if (ev.type === "titan") shake = Math.max(shake, 0.6);
    else if (ev.type === "place" || ev.type === "upgrade" || ev.type === "sell") {
      const t = ev.tower, x = X(t.gx + 0.5), z = Z(t.gy + 0.5), c = ev.type === "sell" ? "#cdbb9a" : ev.stat === "dmg" ? "#ffc83d" : "#6cc4ff";
      shockwave(x, z, 0.8, c); fx.debris(x, 0.3, z, c, ev.type === "place" ? 6 : 10, 2.2); for (let i = 0; i < 6; i++) fx.smoke(x, 0.08, z, 0.8, 0.22, "#d9bb8a");
      if (ev.type === "upgrade") fx.glow(x, 0.6, z, 0, 0.6, 0, 0.35, 1.6, c);
    } else if (ev.type === "error" && ev.gx !== undefined) { badMark.position.set(X(ev.gx + 0.5), 0.04, Z(ev.gy + 0.5)); badMark.material.opacity = 0.6; }
  }

  /* ---------- 카메라 ---------- */
  const cam = { az: 0, pol: 0.75, zoom: 1, px: 0, pz: 0, mode: "field", tower: null }, live = { az: 0, pol: 0.75, dist: 20, x: 0, y: 0, z: 0, fly: 0 };
  const size = { w: 1, h: 1, safe: { l: 0, r: 0, t: 0, b: 0 } }, probe = new THREE.PerspectiveCamera(38, 1, 0.1, 160), corner = new THREE.Vector3();
  const HOME = () => (size.w > size.h * 1.05 ? { az: -PI / 2, pol: 0.78 } : { az: 0, pol: 0.62 }); // 가로 화면은 길을 옆으로 눕혀 본다
  const orbit = (c, az, pol, dist, x, y, z) => { c.position.set(x + Math.sin(az) * Math.sin(pol) * dist, y + Math.cos(pol) * dist, z + Math.cos(az) * Math.sin(pol) * dist); c.lookAt(x, y, z); };
  let frame = [], fitKey = "", fitted = { dist: 20, x: 0, z: 0 };
  /** 지도 전체가 HUD에 가리지 않는 영역에 꽉 차도록 거리와 중심을 구한다. */
  function fit(az, pol) {
    const { l, r, t, b } = size.safe, key = [size.w, size.h, l, r, t, b, az.toFixed(3), pol.toFixed(3)].join();
    if (key === fitKey) return fitted;
    fitKey = key;
    const sw = Math.max(0.2, 1 - (l + r) / size.w), sh = Math.max(0.2, 1 - (t + b) / size.h);
    let dist = 20, x = 0, z = 0; probe.aspect = size.w / size.h; probe.updateProjectionMatrix();
    for (let i = 0; i < 14; i++) {
      orbit(probe, az, pol, dist, x, 0, z); probe.updateMatrixWorld();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const [cx, h, cz] of frame) { corner.set(cx, h, cz).project(probe); x0 = Math.min(x0, corner.x); x1 = Math.max(x1, corner.x); y0 = Math.min(y0, corner.y); y1 = Math.max(y1, corner.y); }
      const half = Math.tan((probe.fov * PI) / 360) * dist, mx = ((x0 + x1) / 2) * half * probe.aspect, my = (((y0 + y1) / 2) * half) / Math.max(0.35, Math.cos(pol));
      x += Math.cos(az) * mx - Math.sin(az) * my; z += -Math.sin(az) * mx - Math.cos(az) * my;
      dist = clamp(dist * Math.max((x1 - x0) / 2 / sw, (y1 - y0) / 2 / sh) * 1.02, 6, 70);
    }
    return (fitted = { dist, x, z });
  }
  function moveCamera(menu, dt, t) {
    const home = HOME();
    const az = menu ? home.az + Math.sin(t * 0.12) * 0.3 : cam.az, pol = menu ? 1.08 : cam.pol, k = ease(menu ? 2 : 9, dt);
    const f = fit(menu ? home.az : cam.az, menu ? home.pol : cam.pol);
    live.az = turn(live.az, az, k); live.pol = lerp(live.pol, pol, k); live.dist = lerp(live.dist, f.dist * (menu ? 0.92 : cam.zoom), k); live.x = lerp(live.x, f.x + cam.px, k); live.z = lerp(live.z, f.z + cam.pz, k);
    orbit(camera, live.az, live.pol, live.dist, live.x, 0, live.z);
    const v = cam.mode === "tower" ? towers.get(cam.tower) : null;
    if (cam.mode === "tower" && !v) cam.mode = "field";
    live.fly = lerp(live.fly, v ? 1 : 0, ease(6, dt)); if (live.fly < 0.001) live.fly = 0;
    if (v) { live.ty = live.ty === undefined || live.fly < 0.05 ? v.yaw : turn(live.ty, v.yaw, ease(3.5, dt)); live.tx = v.group.position.x; live.tz = v.group.position.z; }
    if (live.fly > 0) { // 포탑 바로 뒤에서 내다보는 시점
      const s = Math.sin(live.ty), c = Math.cos(live.ty); probe.position.set(live.tx - s * 1.5, 1.75, live.tz - c * 1.5); probe.lookAt(live.tx + s * 2.2, 0.15, live.tz + c * 2.2);
      const w = live.fly * live.fly * (3 - 2 * live.fly); camera.position.lerp(probe.position, w); camera.quaternion.slerp(probe.quaternion, w);
    }
    const fov = lerp(38, 62, live.fly); shake = Math.max(0, shake - dt * 1.6);
    if (shake > 0.01 && !calm) { const a = shake * 0.16; camera.position.x += (Math.random() - 0.5) * a; camera.position.y += (Math.random() - 0.5) * a; camera.position.z += (Math.random() - 0.5) * a; }
    // HUD를 뺀 영역의 가운데로 화면 중심을 옮긴다
    const { l, r, t: top, b } = size.safe;
    camera.fov = fov; camera.aspect = size.w / size.h; camera.setViewOffset(size.w, size.h, (r - l) / 2, (b - top) / 2, size.w, size.h); camera.updateMatrixWorld();
  }

  /* ---------- 입력용 좌표 변환 ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(up, -0.03), hit = new THREE.Vector3(), aabb = new THREE.Box3();
  function pick(px, py, g) {
    ndc.set((px / size.w) * 2 - 1, 1 - (py / size.h) * 2); ray.setFromCamera(ndc, camera);
    if (!g.armed) { // 높이가 있는 포탑은 몸통을 눌러도 선택된다
      let best = null, near = Infinity;
      for (const t of g.towers) { const x = X(t.gx + 0.5), z = Z(t.gy + 0.5); aabb.min.set(x - 0.4, 0, z - 0.4); aabb.max.set(x + 0.4, 0.95, z + 0.4); if (ray.ray.intersectBox(aabb, hit)) { const d = hit.distanceTo(ray.ray.origin); if (d < near) { near = d; best = { gx: t.gx, gy: t.gy }; } } }
      if (best) return best;
    }
    if (!ray.ray.intersectPlane(plane, hit)) return null;
    const gx = Math.floor(hit.x + cols / 2), gy = Math.floor(hit.z + rows / 2);
    return gx < 0 || gy < 0 || gx >= cols || gy >= rows ? null : { gx, gy };
  }
  const project = (x, y, z) => { corner.set(x, y, z).project(camera); return corner.z > 1 ? null : { x: ((corner.x + 1) / 2) * size.w, y: ((1 - corner.y) / 2) * size.h }; };

  function marks(g, hover, t) {
    const armed = playing(g) && g.armed && hover, sel = !g.armed && selectedTower(g);
    let r = 0, cx, cy, ok = true;
    if (armed) { ok = canBuild(g, hover.gx, hover.gy) && g.gold >= scaledCost(TOWERS[g.armed].cost, g.towers.length); r = TOWERS[g.armed].range; cx = hover.gx; cy = hover.gy; }
    else if (sel) { r = towerRuntime(sel).range; cx = sel.gx; cy = sel.gy; }
    rangeDisc.visible = rangeRing.visible = r > 0; cellMark.visible = !!armed;
    if (r) { const x = X(cx + 0.5), z = Z(cy + 0.5); for (const m of [rangeDisc, rangeRing]) { m.position.x = x; m.position.z = z; m.scale.set(r, 1, r); } rangeRing.material.color.set(ok ? "#ffc02e" : "#ff2f6e"); rangeDisc.material.color.set(ok ? "#3aa0ff" : "#ff2f6e"); cellMark.position.set(x, 0.04, z); cellMark.material.color.set(ok ? "#3aa0ff" : "#ff2f6e"); }
    for (const k of ORDER) { const v = ghosts[k]; v.group.visible = !!armed && g.armed === k && canBuild(g, hover.gx, hover.gy); if (v.group.visible) { v.group.position.set(X(cx + 0.5), 0.02, Z(cy + 0.5)); v.head.rotation.y = t * 0.8; } }
    for (const m of coach) { m.visible = playing(g) && !g.towers.length && g.waveCursor === 0; m.scale.setScalar(1 + Math.sin(t * 4) * 0.12); }
  }

  let clock = 0;
  return {
    renderer, cam, pick, project,
    /** 화면 크기와 HUD가 가리는 여백(px). */
    resize(w, h, dpr, safe) {
      const turned = HOME().az; const first = size.w === 1;
      if (size.w !== w || size.h !== h || renderer.getPixelRatio() !== dpr) { renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); }
      size.w = w; size.h = h; size.safe = safe;
      if (first || HOME().az !== turned) this.home();
    },
    home() { Object.assign(cam, HOME(), { zoom: 1, px: 0, pz: 0, mode: "field" }); },
    top() { Object.assign(cam, { az: HOME().az, pol: 0.06, zoom: 1, px: 0, pz: 0, mode: "field" }); },
    rotate(da, dp) { cam.az += da; cam.pol = clamp(cam.pol + dp, 0.05, 1.32); },
    zoom(k) { cam.zoom = clamp(cam.zoom * k, 0.28, 1.5); },
    pan(dx, dy) { const s = (live.dist * 0.7) / size.h, c = Math.cos(cam.az), n = Math.sin(cam.az); cam.px = clamp(cam.px - (dx * c + dy * n) * s, -4, 4); cam.pz = clamp(cam.pz - (-dx * n + dy * c) * s, -6, 6); },
    towerView(id) { cam.mode = id == null ? "field" : "tower"; cam.tower = id; },
    clear() { corpses.length = 0; fx.clear(); for (const v of towers.values()) scene.remove(v.group); towers.clear(); },
    /** ahead: 아직 계산하지 않은 시뮬레이션 시간. 고주사율 화면에서 움직임을 부드럽게 잇는다. */
    frame(g, dt, simDt, ahead, hover, menu) {
      if (g.map !== map) { this.clear(); setMap(g.map); this.home(); }
      clock += dt;
      syncTowers(g, simDt, clock);
      for (const ev of g.events) handle(ev, g);
      const lead = g.phase === "combat" ? ahead : 0;
      moveCamera(menu, dt, clock);
      syncEnemies(g, simDt, lead); syncShots(g, simDt, lead); fx.update(simDt);
      marks(g, menu ? null : hover, clock);
      if (badMark.material.opacity > 0) badMark.material.opacity -= dt * 1.8; badMark.visible = badMark.material.opacity > 0;
      for (const w of waves) { w.m.visible = w.life > 0; if (w.life > 0) { w.life -= dt; const p = 1 - w.life / w.max; w.m.scale.setScalar(w.r * (0.25 + p * 0.85)); w.m.material.opacity = Math.max(0, 1 - p) * 0.85; } }
      for (const l of lamps) l.intensity = l.intensity < 0.05 ? 0 : l.intensity * Math.exp(-dt * 14);
      waveFlag(fort.flag, clock); for (const h of hives) { h.mouth.scale.set(1 + Math.sin(clock * 3) * 0.03, 1 + Math.sin(clock * 3) * 0.09, 1); h.body.scale.y = 1 + Math.sin(clock * 1.7) * 0.015; }
      renderer.render(scene, camera);
    },
    /** 상점 단추에 쓸 포탑 그림을 실제 모델로 찍는다. */
    icons() {
      const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(20, 1, 0.1, 10), out = {}, px = 160;
      s.environment = scene.environment; s.environmentIntensity = 0.5; s.add(new THREE.HemisphereLight("#ffffff", "#b99", 1.4)); const l = new THREE.DirectionalLight("#fff", 3); l.position.set(-2, 4, 3); s.add(l);
      const cv = document.createElement("canvas"); cv.width = cv.height = px;
      c.position.set(-1.6, 1.9, 2.6); c.lookAt(0, 0.43, 0);
      const x = cv.getContext("2d"), old = renderer.getPixelRatio(), dim = renderer.getSize(new THREE.Vector2()); renderer.setPixelRatio(1); renderer.setSize(px, px, false); renderer.setClearColor("#24384c", 1);
      for (const k of ORDER) { const t = makeTower(k); t.head.rotation.y = -0.5; s.add(t.group); renderer.render(s, c); x.drawImage(renderer.domElement, 0, 0, px, px); out[k] = cv.toDataURL("image/png"); s.remove(t.group); }
      renderer.setPixelRatio(old); renderer.setSize(dim.x, dim.y, false);
      return out;
    },
  };
}
