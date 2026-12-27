import { ENEMIES, TOWERS, ORDER, TARGET_LABEL, DIFF_HP, STAGE_WAVES, CAMPAIGN_WAVES, nextStage, isEndless, isRankResult, maxRank, scaledCost, canBuild, newGame, towerRuntime, refundOf, step, playing, onCell, selectedTower, upgradeCost, upgrade, sell, nextPlan, startWave } from "./rules.js";
import { STAGES } from "./map.js";
import { records, record, waveLabel, DIFF_LABEL, board, loadBoard, checkRank, submitRank } from "./ranking.js";
import { installCursor } from "./cursor.js";
import { createView } from "./view.js";
import sfx from "./audio.js";

const $ = (id) => document.getElementById(id);
const canvas = $("board");

/* ---------- 저장: 소리와 난이도 설정. 판 구성이 달라 최고 기록은 원작과 따로 둔다 ---------- */
const SAVE_KEY = "cheolgap-3d-save-v1";
function loadSave() {
  const blank = { version: 1, bestWave: 0, bestKills: 0, muted: false, difficulty: "easy", nick: "" };
  try {
    const p = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"), old = p ? null : JSON.parse(localStorage.getItem("cheolgap-play-v1") || "null");
    if (old) return { ...blank, muted: !!old.muted, difficulty: DIFF_HP[old.difficulty] ? old.difficulty : "easy" };
    if (!p || p.version !== 1) return blank;
    return { ...blank, bestWave: p.bestWave | 0, bestKills: p.bestKills | 0, muted: !!p.muted, difficulty: DIFF_HP[p.difficulty] ? p.difficulty : "easy", nick: String(p.nick || "").trim().slice(0, 10) };
  } catch { return blank; }
}
const save = loadSave();
const writeSave = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* 저장이 막힌 브라우저 */ } };

let g = newGame(save.difficulty), demo = makeDemo(), paused = false, boardOpen = false, hover = null, dirty = true, view;

/** 메뉴 뒤에서 돌아가는 시범 전투. */
function makeDemo() {
  const d = newGame("easy", { classic: true }); d.phase = "prep"; d.gold = 1e9; d.lives = 1e9; d.waveCursor = 7;
  for (const [k, x, y, r] of [["rifle", 2, 1, 1], ["siege", 3, 3, 1], ["flame", 0, 3, 0], ["missile", 5, 3, 1], ["rifle", 2, 5, 2], ["missile", 0, 5, 0], ["siege", 3, 7, 0], ["flame", 5, 6, 1], ["rifle", 1, 7, 0]]) { d.armed = k; onCell(d, x, y); Object.assign(d.towers.at(-1), { dmgRank: r, rateRank: r }); }
  d.armed = null; d.events.length = 0; return d;
}

/* ---------- 떠오르는 글자 ---------- */
const floats = [];
const labels = {
  float(text, color, x, y, z) {
    if (g.phase === "menu") return;
    const el = floats.length > 26 ? floats.shift().el : document.createElement("span");
    el.textContent = text; el.style.color = color; $("labels").appendChild(el); floats.push({ el, x, y, z, life: 0.9 });
  },
};
function moveFloats(dt) {
  for (let i = floats.length - 1; i >= 0; i--) {
    const f = floats[i]; f.life -= dt; f.y += dt * 0.6;
    if (f.life <= 0) { f.el.remove(); floats.splice(i, 1); continue; }
    const p = view.project(f.x, f.y, f.z);
    f.el.style.opacity = p ? Math.min(1, f.life * 2.2) : 0;
    if (p) f.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%)`;
  }
}
function announce(text, seconds) {
  const el = $("announce"); el.textContent = text; el.style.animation = "none"; void el.offsetWidth; el.style.animation = `announce ${seconds}s ease-out forwards`;
}

/* ---------- 게임 사건 → 소리와 안내 ---------- */
/** 소리가 난 자리의 화면 좌우 위치. */
const panAt = (x, y) => { const p = view.project(x - g.map.cols / 2, 0.3, y - g.map.rows / 2); return p ? ((p.x / window.innerWidth) * 2 - 1) * 0.7 : 0; };
const panOf = (t) => panAt(t.gx + 0.5, t.gy + 0.5);
function toast(message) {
  const el = $("toast"); el.textContent = message; el.getAnimations().forEach((a) => a.cancel());
  el.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none", offset: 0.06 }, { opacity: 1, transform: "none", offset: 0.9 }, { opacity: 0, transform: "none" }], 4500);
}
function onEvent(ev) {
  dirty = true;
  switch (ev.type) {
    case "fire": sfx.shot(ev.shot.kind, panOf(ev.tower)); break;
    case "hit": sfx.hit(ev.shot.kind, panAt(ev.shot.x, ev.shot.y)); break;
    case "kill": sfx.kill(ev.enemy.kind, panAt(ev.enemy.x, ev.enemy.y)); break;
    case "leak": sfx.play("leak"); $("hurt").animate([{ opacity: 0.8 }, { opacity: 0 }], 450); break;
    case "place": sfx.play("place", panOf(ev.tower)); toast("건물을 선택하면 업그레이드 할 수 있습니다"); break;
    case "upgrade": case "sell": sfx.play(ev.type, panOf(ev.tower)); break;
    case "error": sfx.play("error"); break;
    case "titan": sfx.play("titan"); announce("거대충 접근", 1.7); break;
    case "wave": sfx.play("wave"); announce((ev.titan ? "거대충 접근" : ev.n % STAGE_WAVES === 0 ? "마지막 파도" : "제 " + (((ev.n - 1) % STAGE_WAVES) + 1) + " 파도") + (ev.boosted ? " +5%" : ""), 1.6); break;
    case "perfect": sfx.play("perfect"); announce((ev.streak > 1 ? ev.streak + "연속 완벽 방어 +" : "완벽 방어 +") + ev.bonus + (ev.boost ? " · 다음 파도 +5%" : ""), 1.8); break;
    case "stageclear": sfx.play("stage"); announce("스테이지 " + ev.n + " 돌파", 1.6); view.towerView(null); drawMini(g.nextMap); break;
    case "defeat": sfx.play("lose"); announce("전선 붕괴", 2); finish(); break;
    case "victory": sfx.play("win"); announce("전선 사수", 2.2); finish(); break;
  }
}
function finish() {
  g.armed = null; g.selected = null; view.towerView(null);
  g.rank = record(g); $("clear-name").value = save.nick; checkRank(g, paint);
}
const stageName = (map) => (map.stage < STAGES.length ? map.name : map.name + " " + (map.stage + 1));
/** 다음 지도를 작은 그림으로 미리 보여 준다. */
function drawMini(map) {
  const c = $("mini"), s = 22, x = c.getContext("2d"); c.width = map.rows * s; c.height = map.cols * s; // 가로로 눕힌다
  const cell = (a, b, color, pad = 2) => { x.fillStyle = color; x.beginPath(); x.roundRect(b * s + pad, (map.cols - 1 - a) * s + pad, s - pad * 2, s - pad * 2, 5); x.fill(); };
  for (let a = 0; a < map.cols; a++) for (let b = 0; b < map.rows; b++) { const k = a + b * map.cols; if (map.road.has(k)) cell(a, b, "#a257c8", 0); else cell(a, b, map.blocked.has(k) ? "#17222d" : "#4d6579"); }
  for (const a of map.gates) cell(a, 0, "#ff6b9d", 3); cell(map.exit, map.rows - 1, "#3aa0ff", 3);
}

/* ---------- 화면 갱신 ---------- */
const text = (id, v) => { const el = $(id); if (el.textContent !== String(v)) el.textContent = v; };
function paint() {
  dirty = false;
  const live = playing(g), over = g.phase === "victory" || g.phase === "defeat", sel = selectedTower(g);
  document.body.dataset.phase = g.phase;
  text("lives", g.lives); text("gold", g.gold); text("kills", "처치 " + g.kills);
  const n = ((g.phase === "combat" ? g.activeWave : g.waveCursor) % STAGE_WAVES) + 1, left6 = isEndless(g) ? "" : "/" + STAGES.length;
  text("wave", "스테이지 " + (g.stage + 1) + left6 + " · 파도 " + n + "/" + STAGE_WAVES);
  text("speed", "×" + g.speed); text("mute", save.muted ? "소리" : "음소거");
  $("hud").hidden = !live; $("menu").hidden = g.phase !== "menu" || boardOpen; $("ranks").hidden = !boardOpen; $("end").hidden = !over || boardOpen; $("pause").hidden = !paused; $("stage").hidden = g.phase !== "stage" || boardOpen; $("dock").hidden = !live;
  text("mode-hint", isEndless(g) ? "다섯 파도를 막을 때마다 새 지도가 끝없이 이어집니다. 강화는 각 4단계까지 가능합니다." : "판마다 새로 만들어지는 여섯 전장을 차례로 지키세요. 전장마다 다섯 파도가 밀려옵니다.");
  $("best").hidden = save.bestWave <= 0; text("best", "최고 기록 " + waveLabel(save.bestWave) + " · 처치 " + save.bestKills);
  for (const b of document.querySelectorAll("#diff button")) b.setAttribute("aria-pressed", b.dataset.diff === g.difficulty);
  if (g.phase === "stage") {
    const next = g.nextMap;
    text("stage-kicker", "스테이지 " + (g.stage + 1) + " 돌파"); text("stage-title", stageName(next)); text("stage-kind", "스테이지 " + (g.stage + 2) + " · " + next.kind);
    text("stage-lives", g.lives); text("stage-gold", g.gold); text("stage-refund", "+" + g.refund);
  }
  if (over) {
    const win = g.phase === "victory", ranked = isRankResult(g), at = "스테이지 " + waveLabel(g.activeWave + 1);
    text("end-kicker", win ? "승리" : isEndless(g) ? "무제한 · 게임 오버" : "패배"); text("end-title", win ? "인류는 승리했다" : "전선 붕괴");
    text("end-copy", (win ? "여섯 전장을 모두 지켰습니다." : at + "에서 군체가 사령부를 뚫었습니다.") + (g.rank ? " " + DIFF_LABEL[g.difficulty] + " 기록 " + g.rank + "위에 올랐습니다." : ""));
    text("end-rank", g.rankMessage); $("end-rank").hidden = !ranked; $("end-nick").hidden = g.rankState !== "qualified"; $("submit-record").hidden = !["qualified", "saving"].includes(g.rankState); $("submit-record").disabled = g.rankState === "saving";
    $("end-board").hidden = !ranked;
    text("end-lives", g.lives); text("end-gold", g.gold); text("end-kills", g.kills);
  }
  if (!live) return;
  const left = g.enemies.length + g.jobs.reduce((a, j) => a + j.left, 0), plan = g.phase === "prep" && nextPlan(g);
  $("play").disabled = paused || g.phase !== "prep"; text("play", g.phase === "prep" ? "플레이 · 제 " + n + " 파도" : "교전 중 · 적 " + left);
  const coach = !g.towers.length && g.phase === "prep" && g.waveCursor === 0;
  text("preview", coach ? "포탑을 고르고, 노란 원이 뜬 칸에 놓은 뒤 플레이를 누르세요" : plan ? plan.map((w) => ENEMIES[w.type].name + " " + w.count).join(" · ") : "");
  $("shop").hidden = !!sel; $("up").hidden = !sel;
  for (const id of ORDER) {
    const b = $("t-" + id), price = scaledCost(TOWERS[id].cost, g.towers.length);
    b.querySelector("em").textContent = price; b.setAttribute("aria-pressed", g.armed === id); b.dataset.poor = g.gold < price;
  }
  if (sel) {
    const st = towerRuntime(sel);
    text("up-name", st.name); text("up-special", sel.kind === "siege" ? "넓은 폭발. 장갑을 대부분 무시하지만 익충에게 약합니다." : st.special); text("up-stats", "공격 " + Math.round(st.damage) + " · 연사 " + (1 / st.interval).toFixed(1) + "/초"); text("up-target", "목표 " + TARGET_LABEL[sel.target]);
    if ($("up-img").dataset.kind !== sel.kind) { $("up-img").dataset.kind = sel.kind; $("up-img").src = $("t-" + sel.kind).querySelector("img").src; }
    for (const [stat, label, rank] of [["dmg", "공격력 ", sel.dmgRank], ["rate", "연사 ", sel.rateRank]]) {
      const cost = upgradeCost(g, sel, stat), b = $("up-" + stat); b.disabled = cost == null || g.gold < cost; b.querySelector("span").textContent = label + (cost ?? "최대");
      $("pips-" + stat).innerHTML = Array.from({ length: maxRank(g) }, (_, i) => `<i${i < rank ? ' class="on"' : ""}></i>`).join("");
    }
    text("up-sell", "판매 +" + refundOf(sel)); text("up-view", view.cam.mode === "tower" ? "전장 시점" : "포탑 시점");
  }
}
function renderBoard() {
  const { online, diff } = boardTab, rows = online ? board.rows[diff] : records[diff], endless = diff === "endless", list = $("rank-list");
  list.textContent = online && board.state === "loading" ? "순위표를 불러오는 중입니다." : online && board.state === "error" ? "온라인 순위표에 연결하지 못했습니다." : rows.length ? "" : "아직 기록이 없습니다.";
  text("rank-note", endless ? "멀리 간 순서입니다." : "여섯 스테이지를 지키고 남긴 광물이 많은 순서입니다.");
  for (const b of document.querySelectorAll("#rank-where button")) b.setAttribute("aria-pressed", (b.dataset.where === "online") === online);
  for (const b of document.querySelectorAll("#rank-diff button")) b.setAttribute("aria-pressed", b.dataset.rank === diff);
  if (list.textContent) return;
  rows.forEach((row, i) => {
    const el = document.createElement("div"), cell = (tag, t) => { const c = document.createElement(tag); c.textContent = t; return c; }, who = document.createElement("div");
    el.className = "rank"; const result = endless ? "스테이지 " + waveLabel(row.wave) : "목숨 " + row.lives, day = new Date(row.at).toLocaleDateString("ko-KR");
    who.append(cell("b", online ? row.name : result), cell("small", (online ? result + " · " : "") + day + " · 처치 " + row.kills)); el.append(cell("span", i + 1), who, cell("strong", "◆ " + row.gold)); list.append(el);
  });
}
const boardTab = { online: true, diff: "easy" };
async function openBoard() { boardOpen = true; Object.assign(boardTab, { online: true, diff: g.difficulty }); const wait = loadBoard(); renderBoard(); paint(); await wait; renderBoard(); }
function advance() {
  if (g.phase !== "stage" || boardOpen) return;
  sfx.unlock(); nextStage(g); flat = false; hover = null; for (const f of floats.splice(0)) f.el.remove();
  announce("스테이지 " + (g.stage + 1) + " · " + stageName(g.map), 2); paint();
}

/* ---------- 진행 ---------- */
function reset(phase) {
  sfx.unlock(); g = newGame(save.difficulty); g.phase = phase; paused = false; hover = null;
  for (const f of floats.splice(0)) f.el.remove();
  $("announce").style.animation = "none"; if (phase === "menu") demo = makeDemo();
  flat = false; view.clear(); view.home(); paint();
  if (phase === "prep") announce("스테이지 1 · " + stageName(g.map), 2);
}
const setPaused = (v) => { if (v && !playing(g)) return; paused = v; if (v) { g.armed = null; g.selected = null; view.towerView(null); } paint(); };
const act = (fn) => () => { sfx.unlock(); if (paused || !playing(g)) return; fn(); if (!selectedTower(g)) view.towerView(null); paint(); };
const arm = (id) => { sfx.play("arm"); g.armed = g.armed === id ? null : id; g.selected = null; };
const toggleTowerView = () => { const t = selectedTower(g); if (t) view.towerView(view.cam.mode === "tower" ? null : t.id); };
let flat = false;
const toggleTop = () => { flat = !flat; flat ? view.top() : view.home(); };

function bind() {
  for (const type of ["pointerup", "keydown"]) window.addEventListener(type, () => sfx.unlock(), { once: true }); // 브라우저는 첫 조작 뒤에만 소리를 허락한다
  $("go").onclick = () => reset("prep");
  $("again").onclick = () => reset("prep"); $("to-menu").onclick = $("end-menu").onclick = () => reset("menu");
  $("open-board").onclick = $("end-board").onclick = openBoard; $("close-board").onclick = () => { boardOpen = false; paint(); };
  $("next-stage").onclick = advance;
  $("submit-record").onclick = () => { const name = $("clear-name").value.trim().slice(0, 10); if (name) { save.nick = name; writeSave(); } submitRank(g, name, paint); };
  for (const b of document.querySelectorAll("#rank-where button")) b.onclick = () => { boardTab.online = b.dataset.where === "online"; renderBoard(); };
  for (const b of document.querySelectorAll("#rank-diff button")) b.onclick = () => { boardTab.diff = b.dataset.rank; renderBoard(); };
  document.addEventListener("click", (e) => { const b = e.target.closest?.("button"); if (b && !b.closest("#shop") && !["up-dmg", "up-rate", "up-sell", "play"].includes(b.id)) sfx.play("click"); }, true);
  for (const b of document.querySelectorAll("#diff button")) b.onclick = () => { g.difficulty = save.difficulty = b.dataset.diff; writeSave(); paint(); };
  $("play").onclick = act(() => startWave(g)); $("speed").onclick = act(() => { g.speed = 3 - g.speed; }); $("cam").onclick = act(toggleTop);
  $("mute").onclick = () => { sfx.unlock(); save.muted = !save.muted; sfx.setMuted(save.muted); writeSave(); paint(); };
  $("pause-btn").onclick = () => setPaused(true); $("resume").onclick = () => { sfx.unlock(); setPaused(false); };
  $("up-target").onclick = act(() => { const t = selectedTower(g); if (t) t.target = { first: "close", close: "strong", strong: "first" }[t.target]; });
  $("up-dmg").onclick = act(() => upgrade(g, "dmg")); $("up-rate").onclick = act(() => upgrade(g, "rate")); $("up-sell").onclick = act(() => sell(g)); $("up-close").onclick = act(() => { g.selected = null; }); $("up-view").onclick = act(toggleTowerView);
  for (const id of ORDER) $("t-" + id).onclick = act(() => arm(id));

  // 짧게 누르면 칸 선택, 끌면 회전, 두 손가락·오른쪽 단추로 끌면 이동
  const pointers = new Map(); let moved = false;
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const usable = () => playing(g) && !paused;
  canvas.addEventListener("pointerdown", (e) => { sfx.unlock(); if (!usable()) return; canvas.setPointerCapture(e.pointerId); const [x, y] = at(e); if (!pointers.size) moved = false; else moved = true; pointers.set(e.pointerId, { x, y, sx: x, sy: y, pan: e.button === 2 || e.button === 1 }); hover = view.pick(x, y, g); });
  canvas.addEventListener("pointermove", (e) => {
    if (!usable()) return;
    const [x, y] = at(e), p = pointers.get(e.pointerId);
    if (!p) { hover = view.pick(x, y, g); return; }
    if (!moved && Math.hypot(x - p.sx, y - p.sy) < (e.pointerType === "touch" ? 12 : 6)) return;
    moved = true; hover = null;
    const dx = x - p.x, dy = y - p.y, other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
    if (other) { const was = Math.hypot(p.x - other.x, p.y - other.y), now = Math.hypot(x - other.x, y - other.y); if (now > 1) view.zoom(was / now); view.pan(dx / 2, dy / 2); }
    else if (p.pan) view.pan(dx, dy);
    else view.rotate(-dx * 0.006, -dy * 0.005);
    p.x = x; p.y = y;
  });
  const release = (e) => {
    const p = pointers.get(e.pointerId); pointers.delete(e.pointerId);
    if (!p || e.type !== "pointerup" || moved || p.pan || !usable()) return;
    const cell = view.pick(...at(e), g), count = g.towers.length, before = g.selected; if (cell) onCell(g, cell.gx, cell.gy); else g.selected = null;
    if (g.towers.length > count) { g.armed = null; hover = null; } // 지은 뒤에는 바로 평소 포인터로 돌아간다
    else if (g.selected != null && g.selected !== before) sfx.play("select");
    const t = selectedTower(g); if (view.cam.mode === "tower") view.towerView(t ? t.id : null);
    if (e.pointerType === "touch") hover = null; paint();
  };
  canvas.addEventListener("pointerup", release); canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("pointerleave", () => { hover = null; }); canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (usable()) view.zoom(Math.exp(clampWheel(e) * 0.0011)); }, { passive: false });
  const clampWheel = (e) => Math.max(-240, Math.min(240, e.deltaY * (e.deltaMode === 1 ? 30 : 1)));

  window.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLElement && e.target.matches("input, textarea")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (boardOpen) { boardOpen = false; paint(); } else if (paused) setPaused(false); else if (g.armed) { g.armed = null; paint(); } else if (view.cam.mode === "tower") { view.towerView(null); paint(); } else setPaused(true);
      return;
    }
    if (g.phase === "stage" && e.code === "Space") { e.preventDefault(); if (!e.repeat) advance(); return; }
    if (paused || !playing(g)) return;
    if (e.code === "Space") { e.preventDefault(); if (!e.repeat) act(() => startWave(g))(); }
    else if (e.key >= "1" && e.key <= "4") act(() => arm(ORDER[e.key - 1]))();
    else if (e.code === "KeyQ" || e.code === "KeyE") view.rotate(e.code === "KeyQ" ? -0.14 : 0.14, 0);
    else if (e.code === "KeyV") act(toggleTop)();
    else if (e.code === "KeyF") act(toggleTowerView)();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && g.phase === "combat") setPaused(true); });
}

/* ---------- 매 프레임 ---------- */
let last = 0, acc = 0, slow = 0, dprCap = 2;
function measure() {
  const w = window.innerWidth, h = window.innerHeight, safe = { l: 0, r: 0, t: 0, b: 0 }, wide = w > h;
  if (g.phase === "menu" || g.phase === "stage") { const r = document.querySelector((g.phase === "menu" ? "#menu" : "#stage") + " .card").getBoundingClientRect(); if (r.width) wide ? (safe.l = r.right) : (safe.b = h - r.top); }
  else if (playing(g)) {
    const top = $("hud").getBoundingClientRect(), dock = $("dock").getBoundingClientRect(), play = $("play").getBoundingClientRect().top - 8; safe.t = top.bottom;
    if (dock.width) { if (getComputedStyle($("dock")).getPropertyValue("--side").trim() === "1") safe.r = w - dock.left; else safe.b = Math.min(h * 0.45, $("shop").hidden ? lastDock : (lastDock = h - play)); }
  }
  view.resize(w, h, Math.min(dprCap, window.devicePixelRatio || 1), safe);
}
/** 포인터 색: 고를 수 있는 포탑 위는 초록, 지을 수 없는 자리는 빨강. */
function aim() {
  const on = hover && playing(g) && !paused, tower = on && g.towers.some((t) => t.gx === hover.gx && t.gy === hover.gy);
  const next = !on ? "" : g.armed && !tower && !(canBuild(g, hover.gx, hover.gy) && g.gold >= scaledCost(TOWERS[g.armed].cost, g.towers.length)) ? "bad" : tower ? "pick" : "";
  if (canvas.dataset.aim !== next) canvas.dataset.aim = next;
}
let lastDock = 150; // 강화 창을 열고 닫을 때 카메라가 출렁이지 않도록 상점 높이를 기준으로 쓴다
function tick(raw) {
  const world = g.phase === "menu" ? demo : g, stop = paused || g.phase === "stage" || g.phase === "victory" || g.phase === "defeat", speed = g.phase === "combat" ? g.speed : 1;
  if (stop) { if (paused) acc = 0; } else {
    if (world === demo && demo.phase === "prep") { demo.waveCursor = [2, 7, 8, 12, 16][Math.floor(Math.random() * 5)]; startWave(demo); }
    acc = Math.min(0.2, acc + raw * speed);
    while (acc >= 1 / 60) { step(world, 1 / 60); acc -= 1 / 60; }
  }
  if (world === g) for (const ev of g.events) onEvent(ev);
  measure();
  aim();
  view.frame(world, raw, paused ? 0 : raw * speed, stop ? 0 : acc, hover, g.phase === "menu");
  world.events.length = 0; moveFloats(paused ? 0 : raw); sfx.music(g.phase === "menu" ? "menu" : "stage" + (g.map.theme + 1)); sfx.pump();
  if (g.phase !== "menu") {
    const reached = g.phase === "victory" ? CAMPAIGN_WAVES : g.activeWave + 1;
    if (reached > save.bestWave || g.kills > save.bestKills) { save.bestWave = Math.max(save.bestWave, reached); save.bestKills = Math.max(save.bestKills, g.kills); writeSave(); }
  }
  if (dirty || g.phase === "combat") paint();
}
function loop(now) {
  const real = (now - last) / 1000; last = now;
  // 느린 기기에서는 해상도를 한 단계씩 낮춘다
  if (real < 0.2) { slow = real > 1 / 40 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 70 && dprCap > 0.8) { dprCap = Math.max(0.75, Math.min(dprCap, window.devicePixelRatio || 1) - 0.35); slow = 0; } }
  tick(Math.min(0.05, real)); requestAnimationFrame(loop);
}

(async () => {
  try { view = await createView(canvas, labels); }
  catch (error) { console.error(error); $("loading").innerHTML = '이 브라우저에서는 3D 화면을 열 수 없습니다. 다른 브라우저로 열어 주세요.'; return; }
  const icons = view.icons(); for (const id of ORDER) $("t-" + id).querySelector("img").src = icons[id];
  installCursor(); sfx.setMuted(save.muted); bind(); paint(); $("loading").remove();
  // 자동 점검용: 로컬에서만 상태를 들여다본다
  if (["localhost", "127.0.0.1"].includes(location.hostname)) window.__cheolgap = { get g() { return g; }, view, tick, paint, startWave, onCell, advance, sfx };
  last = performance.now(); requestAnimationFrame(loop);
})();
