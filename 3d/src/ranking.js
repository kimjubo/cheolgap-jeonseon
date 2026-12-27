// 3D판 기록: 이 기기의 기록과 3D 전용 온라인 순위표. 지도와 파도 수가 달라 2D 원작 순위표와는 섞지 않는다.
import { CAMPAIGN_WAVES, STAGE_WAVES, isEndless, isRankResult } from "./rules.js";

const KEY = "cheolgap-3d-v1", KEEP = 5, TOP = 10, CONFIG = "../data/rankings-3d-config.json";
export const DIFF_LABEL = { easy: "쉬움", normal: "보통", hard: "어려움", endless: "무제한" };
export const waveLabel = (wave) => Math.ceil(wave / STAGE_WAVES) + "-" + (((wave - 1) % STAGE_WAVES) + 1);
const better = (a, b) => b.wave - a.wave || b.gold - a.gold || a.at - b.at;
const valid = (r) => r && Number.isFinite(r.gold) && Number.isFinite(r.wave);
const empty = () => ({ easy: [], normal: [], hard: [], endless: [] });

function load() {
  const out = empty();
  try { const p = JSON.parse(localStorage.getItem(KEY) || "null"); for (const k in out) if (Array.isArray(p?.[k])) out[k] = p[k].filter(valid).sort(better).slice(0, KEEP); } catch { /* 저장이 막힌 브라우저 */ }
  return out;
}
export const records = load();
const rowOf = (g) => ({ wave: isEndless(g) ? g.activeWave + 1 : CAMPAIGN_WAVES, gold: g.gold, lives: g.lives, kills: g.kills, at: Date.now() });

/** 승리(무제한은 게임 오버) 기록을 이 기기에 남기고 몇 위인지 돌려준다. 순위 밖이면 0. */
export function record(g) {
  if (!isRankResult(g)) return 0;
  const list = records[g.difficulty], row = rowOf(g);
  list.push(row); list.sort(better); list.length = Math.min(list.length, KEEP);
  try { localStorage.setItem(KEY, JSON.stringify(records)); } catch { /* 저장이 막힌 브라우저 */ }
  return list.indexOf(row) + 1;
}

/* ---------- 온라인 ---------- */
export const board = { state: "idle", rows: empty(), endpoint: "" };
function accept(rows) {
  if (!Array.isArray(rows)) throw new Error("invalid rankings");
  const out = empty();
  for (const r of rows) if (valid(r) && out[r.difficulty]) out[r.difficulty].push({ name: String(r.name || "지휘관").slice(0, 10), wave: r.wave, gold: r.gold, lives: r.lives | 0, kills: r.kills | 0, at: Number(r.at) || 0 });
  for (const k in out) out[k] = out[k].sort(better).slice(0, TOP);
  board.rows = out; board.state = "ready";
}
export async function loadBoard() {
  board.state = "loading";
  try {
    if (!board.endpoint) { const c = await fetch(CONFIG, { cache: "no-store", signal: AbortSignal.timeout(10000) }); if (!c.ok) throw new Error("config"); board.endpoint = (await c.json()).endpoint; }
    const r = await fetch(board.endpoint, { cache: "no-store", signal: AbortSignal.timeout(12000) }); if (!r.ok) throw new Error("rankings");
    accept((await r.json()).rows);
  } catch { board.state = "error"; }
}
/** 판이 끝나면 온라인 순위권인지 본다. 등록은 이름을 넣고 단추를 눌러야만 한다. */
export async function checkRank(g, changed) {
  if (!isRankResult(g)) return;
  g.boardAt = Date.now(); g.rankState = "checking"; g.rankMessage = "온라인 순위를 확인하고 있습니다."; changed();
  await loadBoard();
  const rows = board.rows[g.difficulty], last = rows[TOP - 1], mine = rowOf(g);
  if (board.state !== "ready") { g.rankState = "error"; g.rankMessage = "온라인 순위표에 연결하지 못했습니다. 기록은 이 기기에 남아 있습니다."; }
  else if (last && better(mine, last) >= 0) { g.rankState = "outside"; g.rankMessage = "온라인 " + TOP + "위 안에는 들지 못했습니다."; }
  else { g.rankState = "qualified"; g.rankMessage = "온라인 " + (rows.filter((r) => better(r, mine) < 0).length + 1) + "위 기록입니다. 이름을 남겨 주세요."; }
  changed();
}
export async function submitRank(g, name, changed) {
  if (g.rankState !== "qualified") return;
  if (!name) { g.rankMessage = "이름을 입력해 주세요."; changed(); return; }
  g.rankState = "saving"; g.rankMessage = "이름을 남기고 있습니다."; changed();
  try {
    const { wave, gold, lives, kills } = rowOf(g);
    const r = await fetch(board.endpoint, { method: "POST", signal: AbortSignal.timeout(20000), headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: 1, runId: String(g.boardAt), name, difficulty: g.difficulty, wave, gold, lives, kills }) });
    if (!r.ok) throw new Error("save");
    const data = await r.json(); accept(data.rows);
    g.rankState = data.accepted ? "saved" : "outside"; g.rankMessage = data.accepted ? "온라인 순위표에 이름을 남겼습니다." : "그사이 다른 기록이 올라와 순위권에서 벗어났습니다.";
  } catch { g.rankState = "qualified"; g.rankMessage = "저장하지 못했습니다. 다시 눌러 주세요."; }
  changed();
}
