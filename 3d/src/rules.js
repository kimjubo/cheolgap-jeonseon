// 전투 규칙. 포탑·적 수치와 전투 계산은 원작 index.html과 같고, 지도와 스테이지 진행은 3D판 고유다.
// 순수 시뮬레이션이라 화면/소리는 events로만 내보낸다. classic 게임은 원작 지도와 20파도로 돌아간다(비교 시험, 메뉴 배경).
import { CLASSIC, STAGES, generateMap } from "./map.js";
const START_GOLD = 145, START_LIVES = 20, SELL_RATIO = 0.6, PERFECT_BONUS = 25, PERFECT_STEP = 10, PERFECT_MAX = 75, MAX_RANK = 3;
const DMG_MUL = 1.42, RATE_MUL = 0.8, DMG_COST = [50, 90, 140, 210], RATE_COST = [45, 80, 125, 185], COST_STEP = 0.1;
// 연속 완벽 방어 보너스: 25, 35, 45 … 최대 75. 한 마리라도 뚫리면 처음부터.
function perfectBonus(streak) { return Math.min(PERFECT_MAX, PERFECT_BONUS + PERFECT_STEP * streak); }
function scaledCost(base, n) { return Math.max(1, Math.round(base * (1 + COST_STEP * n))); }
const ENEMY_COUNT_MUL = 2, ENEMY_HP_MUL = 1.3, ENEMY_SPEED_STEP = 0.02;
const DIFF_HP = { easy: 1, normal: 1.25, hard: 1.6, endless: 1 };
const DIFF_GOLD = { easy: 1, normal: 1.2, hard: 1.6, endless: 1 };
function isEndless(game) { return game.difficulty === "endless"; }
function maxRank(game) { return isEndless(game) ? 4 : MAX_RANK; }
function isRankResult(game) { return isEndless(game) ? game.phase === "defeat" : game.phase === "victory"; }
const isPath = (map, x, y) => map.road.has(x + y * map.cols);
const isBlocked = (map, x, y) => map.blocked.has(x + y * map.cols);
const ENEMIES = {
  claw: { name: "갈퀴충", hp: 30, speed: 1.18, gold: 6, armor: 0, flying: false, leak: 1, scale: 1.35 },
  spit: { name: "침충", hp: 82, speed: 0.72, gold: 12, armor: 0, flying: false, leak: 1, scale: 1.5 },
  shell: { name: "갑각충", hp: 175, speed: 0.48, gold: 18, armor: 0.6, flying: false, leak: 2, scale: 1.58 },
  wing: { name: "익충", hp: 52, speed: 1, gold: 15, armor: 0, flying: true, leak: 1, scale: 1.42 },
  titan: { name: "거대충", hp: 1280, speed: 0.36, gold: 120, armor: 0.45, flying: false, leak: 5, scale: 2.15 },
};
const TOWERS = {
  rifle: { name: "소총 요새", short: "소총", cost: 50, range: 1.65, damage: 11, interval: 0.36, shot: "bullet", shotSpeed: 9, splash: 0, vsFly: 1, armorPen: 0, blurb: "연사", special: "선두를 빠르게 깎습니다." },
  flame: { name: "화염 포대", short: "화염", cost: 80, range: 1.2, damage: 7, interval: 0.16, shot: "flame", shotSpeed: 7.2, splash: 0.5, vsFly: 0.45, armorPen: 0.3, blurb: "광역", special: "가까운 무리를 태웁니다. 장갑을 조금 뚫지만 익충에게 약합니다." },
  missile: { name: "추적 포탑", short: "추적", cost: 95, range: 2.5, damage: 28, interval: 1.05, shot: "missile", shotSpeed: 4.6, splash: 0.15, vsFly: 1.75, armorPen: 0, blurb: "대공", special: "유도탄. 익충에게 강합니다." },
  siege: { name: "곡사 전차", short: "곡사", cost: 140, range: 3.05, damage: 52, interval: 1.9, shot: "shell", shotSpeed: 3.5, splash: 0.82, vsFly: 1, armorPen: 0.8, blurb: "포격", special: "넓은 폭발. 장갑을 대부분 무시합니다." },
};
const ORDER = ["rifle", "flame", "missile", "siege"];
const TARGET_LABEL = { first: "선두", close: "근접", strong: "강적" };
const WAVES = [
  [{ type: "claw", count: 8, every: 0.75 }],
  [{ type: "claw", count: 12, every: 0.42 }],
  [{ type: "claw", count: 6, every: 0.5 }, { type: "spit", count: 4, every: 1.05, delay: 1.4 }],
  [{ type: "spit", count: 7, every: 0.82 }, { type: "claw", count: 8, every: 0.36, delay: 0.3 }],
  [{ type: "shell", count: 5, every: 1.15 }, { type: "claw", count: 8, every: 0.4, delay: 0.6 }],
  [{ type: "wing", count: 6, every: 0.78 }, { type: "spit", count: 5, every: 0.7, delay: 1.1 }],
  [{ type: "shell", count: 6, every: 0.95 }, { type: "wing", count: 5, every: 0.72, delay: 0.8 }],
  [{ type: "claw", count: 14, every: 0.28 }, { type: "spit", count: 6, every: 0.58, delay: 0.8 }, { type: "wing", count: 5, every: 0.7, delay: 1.6 }],
  [{ type: "shell", count: 7, every: 0.78 }, { type: "wing", count: 7, every: 0.52, delay: 0.5 }, { type: "spit", count: 6, every: 0.48, delay: 1.2 }],
  [{ type: "titan", count: 1, every: 0.4, delay: 2.4 }, { type: "claw", count: 10, every: 0.3 }, { type: "shell", count: 4, every: 1.05, delay: 1.2 }, { type: "wing", count: 4, every: 0.66, delay: 2.8 }],
  [{ type: "claw", count: 16, every: 0.26 }, { type: "spit", count: 8, every: 0.55, delay: 0.8 }],
  [{ type: "shell", count: 8, every: 0.85 }, { type: "wing", count: 10, every: 0.48, delay: 0.6 }],
  [{ type: "wing", count: 12, every: 0.42 }, { type: "spit", count: 8, every: 0.5, delay: 0.4 }, { type: "claw", count: 10, every: 0.3, delay: 1.2 }],
  [{ type: "titan", count: 1, every: 0.4, delay: 1.6 }, { type: "shell", count: 6, every: 0.9 }, { type: "wing", count: 8, every: 0.5, delay: 0.7 }],
  [{ type: "shell", count: 10, every: 0.7 }, { type: "spit", count: 10, every: 0.42, delay: 0.5 }],
  [{ type: "claw", count: 20, every: 0.22 }, { type: "shell", count: 6, every: 0.85, delay: 1.1 }],
  [{ type: "wing", count: 14, every: 0.38 }, { type: "shell", count: 6, every: 0.8, delay: 0.5 }, { type: "spit", count: 8, every: 0.46, delay: 1.4 }],
  [{ type: "titan", count: 2, every: 3.2, delay: 1.8 }, { type: "claw", count: 12, every: 0.28 }, { type: "wing", count: 6, every: 0.55, delay: 1 }],
  [{ type: "shell", count: 8, every: 0.72 }, { type: "wing", count: 12, every: 0.4, delay: 0.4 }, { type: "titan", count: 1, every: 0.4, delay: 2.2 }],
  [{ type: "titan", count: 2, every: 2.8, delay: 1.2 }, { type: "shell", count: 8, every: 0.7 }, { type: "wing", count: 10, every: 0.42, delay: 0.6 }, { type: "claw", count: 14, every: 0.24, delay: 0.3 }],
].map((wave) => wave.map((group) => ({ ...group, count: group.count * ENEMY_COUNT_MUL })));
/* ---------- 스테이지 진행 ---------- */
const STAGE_WAVES = 5, STAGE_REFUND = 0.8;
// 스테이지마다 쓸 파도(WAVES 번호, 1부터). 2스테이지부터 마지막 파도에 거대충이 나온다.
const STAGE_PLAN = [[1, 2, 3, 4, 5], [4, 6, 7, 8, 10], [6, 8, 9, 11, 14], [9, 11, 12, 13, 18], [12, 13, 15, 16, 19], [15, 16, 17, 18, 20]];
const CAMPAIGN_WAVES = STAGES.length * STAGE_WAVES;
const totalWaves = (g) => (isEndless(g) ? Infinity : g.classic ? WAVES.length : CAMPAIGN_WAVES);
/** 파도가 진행될수록 강해지는 정도. */
function growth(g) {
  const n = Math.max(0, g.activeWave);
  if (g.classic) return { hp: n < 9 ? 1 : 1 + (n - 9) * 0.11, speed: 1 + ENEMY_SPEED_STEP * n, gold: 1 + Math.max(0, n - 8) * 0.07 };
  const late = Math.max(0, n - CAMPAIGN_WAVES + 1); // 무제한은 6스테이지 뒤로 체력이 복리로 불어난다
  return { hp: (1 + Math.max(0, n - 4) * TUNE.hp) * TUNE.late ** late, speed: 1 + Math.min(n, 60) * TUNE.speed, gold: 1 + Math.max(0, n - 8) * TUNE.gold };
}
const TUNE = { hp: 0.14, late: 1.05, speed: 0.012, gold: 0.03, start: 200, siegeFly: 0.2, diffGold: { easy: 1, normal: 1.2, hard: 1.45, endless: 1 } };

function pointOnPath({ pts, cum, total }, dist) {
  if (dist <= 0) {
    const a = pts[0], b = pts[1], len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: a.x + ((b.x - a.x) / len) * dist, y: a.y + ((b.y - a.y) / len) * dist };
  }
  const d = Math.min(dist, total);
  let i = 0;
  while (i < cum.length - 2 && cum[i + 1] < d) i++;
  const a = pts[i], b = pts[i + 1], seg = cum[i + 1] - cum[i] || 1, t = (d - cum[i]) / seg;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function newGame(difficulty = "easy", { classic = false, seed = Math.floor(Math.random() * 4294967296) } = {}) {
  return { phase: "menu", difficulty, classic, seed, stage: 0, map: classic ? CLASSIC : generateMap(seed, 0), nextMap: null, refund: 0, spawned: 0, streak: 0, time: 0, gold: classic ? START_GOLD : TUNE.start, lives: START_LIVES, waveCursor: 0, activeWave: -1, kills: 0, leaksThisWave: 0, boostNext: false, boardAt: 0, rankState: "", rankMessage: "", speed: 1, towers: [], enemies: [], shots: [], jobs: [], selected: null, armed: null, nextId: 1, events: [] };
}
const emit = (g, type, data) => { g.events.push({ type, ...data }); };
function towerRuntime(t) {
  const b = TOWERS[t.kind];
  return { ...b, damage: b.damage * DMG_MUL ** t.dmgRank, interval: b.interval * RATE_MUL ** t.rateRank };
}
const refundOf = (t) => Math.floor(t.invested * SELL_RATIO);
const occupied = (g, x, y) => g.towers.find((t) => t.gx === x && t.gy === y) || null;
function canBuild(g, x, y) { return x >= 0 && y >= 0 && x < g.map.cols && y < g.map.rows && !isPath(g.map, x, y) && !isBlocked(g.map, x, y) && !occupied(g, x, y); }
function deal(g, e, raw, pen, vsFly) {
  if (!e.alive) return;
  e.hp -= raw * (e.flying ? vsFly : 1) * (1 - e.armor * (1 - pen));
  e.flash = 0.1;
  if (e.hp <= 0) {
    e.alive = false; g.gold += e.gold; g.kills += 1;
    emit(g, "kill", { enemy: e });
  }
}
function leak(g, e) {
  e.alive = false;
  if (g.phase === "defeat") return;
  g.lives -= e.leak; g.leaksThisWave += 1;
  emit(g, "leak", { enemy: e });
  if (g.lives <= 0) { g.lives = 0; g.phase = "defeat"; emit(g, "defeat"); }
}
function pickTarget(g, t, range) {
  const tx = t.gx + 0.5, ty = t.gy + 0.5, r2 = range * range;
  let best = null, score = -Infinity;
  for (const e of g.enemies) {
    if (!e.alive || e.pathDist < 0) continue;
    const d2 = (e.x - tx) ** 2 + (e.y - ty) ** 2;
    if (d2 > r2) continue;
    const s = t.target === "first" ? e.pathDist - e.route.total : t.target === "close" ? -d2 : e.hp;
    if (s > score) { best = e; score = s; }
  }
  return best;
}
function aimPoint(e, sx, sy, shotSpeed) {
  let along = Math.max(0, e.pathDist), pos = pointOnPath(e.route, along);
  for (let i = 0; i < 2; i++) { along = e.pathDist + e.speed * (Math.hypot(pos.x - sx, pos.y - sy) / shotSpeed); pos = pointOnPath(e.route, along); }
  return pos;
}
function spawnEnemy(g, kind) {
  const def = ENEMIES[kind], route = g.map.routes[g.spawned++ % g.map.routes.length], grow = growth(g); // 길이 여럿이면 번갈아 나온다
  let queue = 0;
  for (const e of g.enemies) if (e.alive && e.pathDist < 0.45 && e.route.gate === route.gate) queue++;
  const pathDist = -queue * 0.42, pos = pointOnPath(route, pathDist);
  const hp = Math.max(1, Math.round(def.hp * ENEMY_HP_MUL * (DIFF_HP[g.difficulty] || 1) * grow.hp));
  const baseGold = Math.max(1, Math.round(def.gold * grow.gold));
  const gold = Math.round(baseGold * ((g.classic ? DIFF_GOLD : TUNE.diffGold)[g.difficulty] || 1));
  g.enemies.push({ id: g.nextId++, kind, route, hp, maxHp: hp, speed: def.speed * grow.speed, gold, armor: def.armor, flying: def.flying, leak: def.leak, pathDist, x: pos.x, y: pos.y, alive: true, flash: 0 });
  if (kind === "titan") emit(g, "titan");
}
function fire(g, t) {
  const st = towerRuntime(t), target = pickTarget(g, t, st.range);
  if (!target) return;
  const sx = t.gx + 0.5, sy = t.gy + 0.5;
  const aim = st.shot === "missile" ? { x: target.x, y: target.y } : aimPoint(target, sx, sy, st.shotSpeed);
  const dx = aim.x - sx, dy = aim.y - sy, dist = Math.hypot(dx, dy) || 0.001;
  if (g.shots.length > 90) g.shots.shift();
  const shot = { id: g.nextId++, kind: st.shot, x: sx, y: sy, vx: (dx / dist) * st.shotSpeed, vy: (dy / dist) * st.shotSpeed, tx: aim.x, ty: aim.y, speed: st.shotSpeed, damage: st.damage, splash: st.splash, armorPen: st.armorPen, vsFly: t.kind === "siege" && !g.classic ? TUNE.siegeFly : st.vsFly, targetId: target.id, toFly: target.flying, life: 3.2, traveled: 0 };
  g.shots.push(shot);
  t.cooldown += st.interval;
  emit(g, "fire", { tower: t, shot });
}
function explode(g, s) {
  const rad = s.splash > 0 ? s.splash : 0.3;
  for (const e of g.enemies) {
    if (!e.alive) continue;
    const d = Math.hypot(e.x - s.x, e.y - s.y);
    if (d > rad) continue;
    deal(g, e, s.damage * (s.splash > 0 ? 1 - (d / rad) * 0.5 : 1), s.armorPen, s.vsFly);
  }
  s.life = -1;
  emit(g, "hit", { shot: s });
}
function moveShot(g, s, dt) {
  s.life -= dt;
  if (s.kind === "missile") {
    const target = g.enemies.find((e) => e.id === s.targetId && e.alive);
    if (target) { s.tx = target.x; s.ty = target.y; }
  }
  const dx = s.tx - s.x, dy = s.ty - s.y, dist = Math.hypot(dx, dy), step = s.speed * dt;
  if (dist <= step + 0.04) { s.x = s.tx; s.y = s.ty; explode(g, s); return; }
  if (s.life <= 0) { s.life = -1; return; }
  s.vx = (dx / dist) * s.speed; s.vy = (dy / dist) * s.speed; s.x += s.vx * dt; s.y += s.vy * dt; s.traveled += step;
}
function compact(list, dead) { let w = 0; for (const item of list) if (!dead(item)) list[w++] = item; list.length = w; }
function step(g, dt) {
  g.time += dt;
  for (const e of g.enemies) if (e.flash > 0) e.flash -= dt;
  if (g.phase !== "combat") return;
  for (const j of g.jobs) {
    if (j.left <= 0) continue;
    if (j.delay > 0) { j.delay -= dt; continue; }
    j.acc += dt;
    while (j.left > 0 && j.acc >= j.every) { j.acc -= j.every; j.left--; spawnEnemy(g, j.type); }
  }
  for (const e of g.enemies) {
    if (!e.alive) continue;
    e.pathDist += e.speed * dt;
    if (e.pathDist >= e.route.total) { leak(g, e); continue; }
    const p = pointOnPath(e.route, e.pathDist); e.x = p.x; e.y = p.y;
  }
  if (g.phase !== "combat") { compact(g.enemies, (e) => !e.alive); return; }
  for (const t of g.towers) { t.cooldown -= dt; if (t.cooldown <= 0) { const before = t.cooldown; fire(g, t); if (t.cooldown === before) t.cooldown = 0; } }
  for (const s of g.shots) if (s.life > 0) moveShot(g, s, dt);
  compact(g.shots, (s) => s.life <= 0); compact(g.enemies, (e) => !e.alive);
  if (g.jobs.some((j) => j.left > 0) || g.enemies.length) return;
  if (g.leaksThisWave === 0) {
    const bonus = perfectBonus(g.streak++);
    g.gold += bonus;
    g.boostNext = g.waveCursor < totalWaves(g);
    emit(g, "perfect", { boost: g.boostNext, bonus, streak: g.streak });
  } else { g.boostNext = false; g.streak = 0; }
  g.shots.length = 0;
  if (g.waveCursor >= totalWaves(g)) { g.phase = "victory"; emit(g, "victory"); }
  else if (!g.classic && g.waveCursor % STAGE_WAVES === 0) {
    g.phase = "stage"; g.leaksThisWave = 0; g.armed = g.selected = null;
    g.refund = Math.floor(g.towers.reduce((a, t) => a + t.invested, 0) * STAGE_REFUND); g.nextMap = generateMap(g.seed, g.stage + 1);
    emit(g, "stageclear", { n: g.stage + 1 });
  }
  else { g.phase = "prep"; g.leaksThisWave = 0; emit(g, "prep"); }
}
/** 다음 스테이지로 옮긴다. 포탑은 철거되고 들인 광물의 80%가 돌아온다. */
function nextStage(g) {
  if (g.phase !== "stage") return;
  g.gold += g.refund; g.stage++; g.map = g.nextMap; g.nextMap = null; g.refund = 0;
  g.towers.length = g.enemies.length = g.shots.length = g.jobs.length = 0; g.phase = "prep";
  emit(g, "stage", { n: g.stage + 1 });
}
const playing = (g) => g.phase === "prep" || g.phase === "combat";
function onCell(g, x, y) {
  if (!playing(g)) return;
  const occ = occupied(g, x, y);
  if (occ) { g.selected = g.selected === occ.id && !g.armed ? null : occ.id; g.armed = null; return; }
  if (g.armed) {
    const def = TOWERS[g.armed], price = scaledCost(def.cost, g.towers.length);
    if (!canBuild(g, x, y) || g.gold < price) { emit(g, "error", { gx: x, gy: y }); return; }
    g.gold -= price;
    const tower = { id: g.nextId++, kind: g.armed, gx: x, gy: y, dmgRank: 0, rateRank: 0, target: "first", cooldown: Math.random() * def.interval, invested: price };
    g.towers.push(tower); emit(g, "place", { tower }); return;
  }
  g.selected = null;
}
const selectedTower = (g) => (g.selected == null ? null : g.towers.find((t) => t.id === g.selected) || null);
function upgradeCost(g, t, stat) {
  const rank = stat === "dmg" ? t.dmgRank : t.rateRank;
  return rank >= maxRank(g) ? null : scaledCost((stat === "dmg" ? DMG_COST : RATE_COST)[rank], g.towers.length);
}
function upgrade(g, stat) {
  const t = selectedTower(g); if (!t) return;
  const price = upgradeCost(g, t, stat);
  if (price == null || g.gold < price) { emit(g, "error", {}); return; }
  g.gold -= price; t.invested += price; if (stat === "dmg") t.dmgRank++; else t.rateRank++;
  emit(g, "upgrade", { tower: t, stat });
}
function sell(g) {
  const t = selectedTower(g); if (!t) return;
  g.gold += refundOf(t); g.towers.splice(g.towers.indexOf(t), 1); g.selected = null;
  emit(g, "sell", { tower: t });
}
function swell(groups) {
  const counts = groups.map((group) => group.count);
  const total = counts.reduce((a, b) => a + b, 0);
  let extra = Math.round(total * 1.05) - total;
  if (extra <= 0) return groups.map((group) => ({ ...group }));
  const order = counts.map((c, i) => i).sort((a, b) => counts[b] - counts[a] || a - b);
  const out = counts.slice();
  for (let n = 0; extra > 0; n++, extra--) out[order[n % order.length]]++;
  return groups.map((group, i) => ({ ...group, count: out[i] }));
}
function wavePlan(g) {
  if (!g.classic) {
    if (g.waveCursor >= totalWaves(g)) return null;
    if (g.waveCursor < CAMPAIGN_WAVES) return WAVES[STAGE_PLAN[g.stage][g.waveCursor % STAGE_WAVES] - 1];
    const more = 1 + (g.stage - STAGES.length + 1) * 0.1, plan = STAGE_PLAN[3 + (g.stage % 3)];
    return WAVES[plan[g.waveCursor % STAGE_WAVES] - 1].map((group) => ({ ...group, count: Math.min(60, Math.round(group.count * more)) }));
  }
  if (g.waveCursor < WAVES.length) return WAVES[g.waveCursor];
  if (!isEndless(g)) return null;
  const offset = g.waveCursor - WAVES.length;
  const cycle = Math.floor(offset / 10) + 1;
  return WAVES[10 + offset % 10].map((group) => ({ ...group, count: Math.round(group.count * (1 + cycle * 0.2)) }));
}
function nextPlan(g) {
  const base = wavePlan(g);
  return base && g.boostNext ? swell(base) : base;
}
function startWave(g) {
  if (g.phase !== "prep" || g.waveCursor >= totalWaves(g)) return;
  const boosted = !!g.boostNext, def = nextPlan(g);
  g.boostNext = false;
  g.activeWave = g.waveCursor++; g.phase = "combat"; g.leaksThisWave = 0;
  g.jobs = def.map((group) => ({ type: group.type, left: group.count, every: group.every, acc: 0, delay: group.delay || 0 }));
  emit(g, "wave", { n: g.activeWave + 1, boosted, titan: def.some((d) => d.type === "titan") });
}

export { STAGE_WAVES, CAMPAIGN_WAVES, TUNE, totalWaves, nextStage, ENEMIES, TOWERS, ORDER, TARGET_LABEL, WAVES, DIFF_HP, pointOnPath, isPath, isBlocked, isEndless, maxRank, isRankResult, scaledCost, newGame, towerRuntime, refundOf, canBuild, pickTarget, step, playing, onCell, selectedTower, upgradeCost, upgrade, sell, nextPlan, startWave };
