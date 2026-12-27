// 지도 생성기. 같은 씨앗과 스테이지 번호면 항상 같은 지도가 나온다.
// 길(route)은 입구에서 사령부까지의 칸 목록이다. 갈림길과 두 입구는 길이 여러 개인 지도로 표현한다.

/** 씨앗이 있는 난수 (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// len은 주 경로의 칸 수 범위, rocks는 추가로 막히는 칸 수
export const STAGES = [
  { name: "모래 관문", kind: "외길", cols: 6, rows: 10, len: [18, 24], rocks: 1 },
  { name: "붉은 협곡", kind: "갈림길", cols: 6, rows: 10, len: [15, 21], fork: true, rocks: 1 },
  { name: "이끼 분지", kind: "입구 둘", cols: 7, rows: 11, len: [18, 25], twin: true, rocks: 3 },
  { name: "황혼 능선", kind: "긴 굽잇길", cols: 7, rows: 11, len: [27, 34], rocks: 4 },
  { name: "독안개 늪", kind: "입구 둘", cols: 8, rows: 12, len: [24, 32], twin: true, rocks: 5 },
  { name: "군락 심장부", kind: "입구 둘과 갈림길", cols: 8, rows: 12, len: [22, 30], twin: true, fork: true, rocks: 4 },
];

/** 자기 자신과 맞닿지 않는 구불구불한 길을 무작위로 판다. */
function carve(rand, cols, rows, [min, max]) {
  for (let tries = 0; tries < 4000; tries++) {
    const sx = 1 + Math.floor(rand() * (cols - 2)), ex = 1 + Math.floor(rand() * (cols - 2));
    const path = [[sx, 0], [sx, 1]], used = new Set([sx, sx + cols]);
    while (path.length <= max) {
      const [x, y] = path[path.length - 1];
      if (y === rows - 2 && x === ex && path.length + 1 >= min) { path.push([ex, rows - 1]); return path; }
      const next = [];
      for (const [dx, dy] of DIRS) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= cols || ny < 1 || ny > rows - 2 || used.has(nx + ny * cols)) continue;
        if (DIRS.some(([ax, ay]) => (nx + ax !== x || ny + ay !== y) && nx + ax >= 0 && nx + ax < cols && used.has(nx + ax + (ny + ay) * cols))) continue;
        // 아래로만 곧장 내려가지 않게 옆걸음을 선호한다
        next.push([nx, ny, dy === 1 ? 1 : dy === -1 ? 0.5 : 1.7]);
      }
      if (!next.length) break;
      let r = rand() * next.reduce((a, n) => a + n[2], 0), k = 0;
      while (k < next.length - 1 && (r -= next[k][2]) > 0) k++;
      path.push([next[k][0], next[k][1]]); used.add(next[k][0] + next[k][1] * cols);
    }
  }
  return null;
}
/** from에서 to까지, 다른 길과는 양 끝에서만 만나는 샛길. 없으면 null. */
function connect(rand, cols, rows, road, from, to) {
  const key = (x, y) => x + y * cols, goal = key(...to), start = key(...from), prev = new Map([[start, -1]]);
  const corner = (x, y) => (x === 0 || x === cols - 1) && (y === 0 || y === rows - 1);
  let queue = [from];
  while (queue.length) {
    const wave = [];
    for (const [x, y] of queue) for (const [dx, dy] of DIRS.map((d) => [rand(), d]).sort((a, b) => a[0] - b[0]).map((d) => d[1])) {
      const nx = x + dx, ny = y + dy, k = key(nx, ny);
      if (nx < 0 || nx >= cols) continue;
      if (k === goal && key(x, y) !== start) { const out = [to]; for (let c = key(x, y); c !== -1; c = prev.get(c)) out.push([c % cols, Math.floor(c / cols)]); return out.reverse(); }
      if (ny < 1 || ny > rows - 2 || corner(nx, ny) || road.has(k) || prev.has(k)) continue;
      if (DIRS.some(([ax, ay]) => { const m = key(nx + ax, ny + ay); return nx + ax >= 0 && nx + ax < cols && road.has(m) && m !== start && m !== goal; })) continue;
      prev.set(k, key(x, y)); wave.push([nx, ny]);
    }
    queue = wave;
  }
  return null;
}

/** 화면과 규칙이 함께 쓰는 지도 객체로 마무리한다. */
export function finishMap({ cols, rows, paths, rocks = [], ...info }) {
  const key = (x, y) => x + y * cols;
  const routes = paths.map((cells) => {
    const pts = cells.map(([x, y]) => ({ x: x + 0.5, y: y + 0.5 })), cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return { cells, pts, cum, total: cum[cum.length - 1] };
  });
  const gates = [...new Set(paths.map((p) => p[0][0]))], exit = paths[0][paths[0].length - 1][0];
  routes.forEach((r) => { r.gate = gates.indexOf(r.cells[0][0]); });
  const road = new Set(paths.flat().map(([x, y]) => key(x, y)));
  const blocked = new Set([key(0, 0), key(cols - 1, 0), key(0, rows - 1), key(cols - 1, rows - 1), ...rocks]);
  const map = { cols, rows, routes, gates, exit, road, blocked, ...info };
  // 처음 하는 사람에게 짚어 줄 좋은 자리: 소총 사거리 안에 길이 가장 길게 들어오는 칸
  const spots = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (!road.has(key(x, y)) && !blocked.has(key(x, y))) {
    let n = 0; for (const c of road) n += Math.hypot((c % cols) - x, Math.floor(c / cols) - y) < 1.9 ? 1 : 0;
    spots.push([n + (rows - y) * 0.01, x, y]);
  }
  spots.sort((a, b) => b[0] - a[0]); map.hints = [spots[0], spots.find((s) => Math.hypot(s[1] - spots[0][1], s[2] - spots[0][2]) > 1.5) || spots[1]].map((s) => [s[1], s[2]]);
  return map;
}

/** stage는 0부터. 6번째 뒤로는 무한히 새 지도를 만든다. */
export function generateMap(seed, stage) {
  const rand = rng(Math.imul(seed ^ 0x9e3779b9, 2654435761) + Math.imul(stage + 1, 40503)), pick = stage < STAGES.length ? stage : 1 + Math.floor(rand() * (STAGES.length - 1));
  const def = STAGES[pick], { cols, rows } = def, key = (x, y) => x + y * cols;
  for (let tries = 0; tries < 400; tries++) {
    const main = carve(rand, cols, rows, def.len); if (!main) continue;
    const paths = [main], road = new Set(main.map(([x, y]) => key(x, y)));
    let ok = true;
    if (def.twin) {
      let best = null;
      for (let sx = 1; sx < cols - 1; sx++) {
        if (Math.abs(sx - main[0][0]) < 3 || road.has(key(sx, 1))) continue;
        for (let n = 0; n < 6; n++) {
          const j = 3 + Math.floor(rand() * (main.length - 9)), side = connect(rand, cols, rows, road, [sx, 0], main[j]); if (!side) continue;
          const path = [...side, ...main.slice(j + 1)]; if (path.length < rows + 5 || side[1][1] !== 1) continue;
          const score = -Math.abs(path.length - main.length) + rand(); if (!best || score > best.score) best = { score, path };
        }
      }
      if (best) { paths.push(best.path); for (const [x, y] of best.path) road.add(key(x, y)); } else ok = false;
    }
    if (ok && def.fork) {
      let best = null;
      for (let n = 0; n < 50; n++) {
        const i = 2 + Math.floor(rand() * (main.length - 9)), j = i + 4 + Math.floor(rand() * (main.length - i - 6)); if (j > main.length - 3) continue;
        const side = connect(rand, cols, rows, road, main[i], main[j]); if (!side || side.length < 5) continue;
        const path = [...main.slice(0, i), ...side, ...main.slice(j + 1)]; if (path.length < rows + 3) continue;
        const score = side.length + (j - i) * 0.5 + rand(); if (!best || score > best.score) best = { score, path };
      }
      if (best) { paths.push(best.path); for (const [x, y] of best.path) road.add(key(x, y)); } else ok = false;
    }
    if (!ok) continue;
    const free = []; for (let y = 1; y < rows - 1; y++) for (let x = 0; x < cols; x++) if (!road.has(key(x, y))) free.push(key(x, y));
    if (free.length < 24) continue;
    const rocks = []; for (let n = 0; n < def.rocks && free.length > 24; n++) rocks.push(free.splice(Math.floor(rand() * free.length), 1)[0]);
    return finishMap({ cols, rows, paths, rocks, name: def.name, kind: def.kind, theme: pick, seed, stage });
  }
  throw new Error("map generation failed: " + seed + "/" + stage);
}

/** 2D 원작의 고정 지도. 메뉴 배경과 규칙 비교 시험에 쓴다. */
export const CLASSIC = finishMap({ cols: 6, rows: 10, name: "원작 전선", kind: "외길", theme: 0, seed: 0, stage: 0,
  paths: [[[1, 0], [1, 1], [1, 2], [2, 2], [3, 2], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [1, 5], [1, 6], [2, 6], [3, 6], [4, 6], [4, 7], [4, 8], [3, 8], [2, 8], [2, 9]]] });
