// 효과음 원본. 시작할 때 한 번 계산해 두고 재생만 한다. 외부 음원은 쓰지 않는다.
import { biquad } from "../music/synth.mjs";
export const RATE = 44100;
const TAU = Math.PI * 2, N = () => Math.random() * 2 - 1, near = (v, k = 0.06) => v * (1 + N() * k);
const exp = (t, k) => Math.exp(-t * k), rise = (t, a) => Math.min(1, t / a), sat = Math.tanh, hump = (t, d) => Math.sin(Math.PI * Math.min(1, Math.max(0, t / d)));
/** f(t)로 음높이가 변하는 발진기. */
const osc = (f, wave = "sin") => { let p = 0; return (t) => { p = (p + f(t) / RATE) % 1; return wave === "sin" ? Math.sin(TAU * p) : wave === "saw" ? 2 * p - 1 : p < 0.5 ? 1 : -1; }; };
const drop = (a, b, k) => (t) => b + (a - b) * Math.exp(-t * k);
const lp = (f, q) => biquad("lp", f, q), hp = (f, q) => biquad("hp", f, q), bp = (f, q) => biquad("bp", f, q);
/** 차단 주파수가 움직이는 저역 필터. */
const sweep = (f) => { let a = 0, b = 0; return (x, t) => { const k = 1 - Math.exp((-TAU * f(t)) / RATE); a += k * (x - a); b += k * (a - b); return b; }; };
/** 쇳소리: 서로 맞지 않는 배음들. */
const metal = (base, k) => { const o = [1, 1.51, 2.27, 3.43, 5.11].map((r) => osc(() => base * r * 1)); return (t) => o.reduce((s, f, i) => s + (f(t) * exp(t, k * (1 + i * 0.5))) / (i + 1.4), 0); };
/** 짐승 목소리: 거친 톱니파를 공명 필터에 통과시킨다. */
const voice = (pitch, formants, rough, breath) => { let j = 0; const a = osc((t) => pitch(t) * (1 + (j = j * 0.995 + N() * 0.006)), "saw"), r = osc(() => rough), fs = formants.map(([f, q, g]) => [bp(f, q), g]); return (t) => { const x = a(t) * (0.6 + 0.4 * r(t)) + N() * breath; return fs.reduce((s, [f, g]) => s + f(x) * g, 0); }; };
/** 금관: 살짝 어긋난 톱니파가 밝아졌다 어두워진다. */
const brass = (freqs, d) => { const o = freqs.flatMap((f) => [osc(() => f * 0.997, "saw"), osc(() => f * 1.004, "saw")]), f = sweep((t) => 300 + 2600 * rise(t, 0.06) * exp(t, 1.8 / d)); return (t) => (t < 0 ? 0 : f(o.reduce((s, q) => s + q(t), 0) / Math.sqrt(o.length), t) * rise(t, 0.02) * Math.min(1, Math.max(0, (d - t) / (d * 0.45)))); };

// [길이(초), 음량, 울림, 변주 수, 만드는 법]
const RECIPES = {
  /* 사격 */
  bullet: [0.17, 0.3, 0.12, 5, () => { const th = osc(drop(near(230), 72, 55)), crack = bp(near(2300, 0.12), 0.7), tail = lp(1500), ring = metal(near(1450), 60); return (t) => { const n = N(); return sat(2.6 * (th(t) * exp(t, 34) * 0.8 + crack(n) * exp(t, 62) * 1.3 + tail(n) * exp(t, 24) * 0.35 + ring(t) * 0.1)); }; }],
  flame: [0.42, 0.34, 0.06, 3, () => { const f = sweep((t) => 260 + 1500 * hump(t, 0.36)), fl = osc(() => near(27, 0.3)), h = hp(110); return (t) => sat(3.4 * h(f(N(), t)) * hump(t, 0.42) * (0.75 + 0.25 * fl(t))); }],
  missile: [0.95, 0.42, 0.25, 3, () => { const th = osc(drop(170, 55, 26)), body = sweep((t) => 500 + 3800 * rise(t, 0.12) * exp(t, 3.4)), wh = osc((t) => 420 + 900 * t), h = hp(140); return (t) => { const n = N(); return sat(2 * (th(t) * exp(t, 18) * 0.9 + h(body(n, t)) * rise(t, 0.03) * exp(t, 4.6) * 1.5 + wh(t) * 0.05 * hump(t, 0.6))); }; }],
  shell: [1.25, 0.72, 0.4, 3, () => { const b = osc(drop(near(150), 36, 16)), blast = sweep(drop(5200, 240, 13)), clank = metal(near(540), 13); return (t) => sat(2.6 * (b(t) * exp(t, 5) + blast(N(), t) * exp(t, 7.5) * 1.5)) * 0.9 + clank(Math.max(0, t - 0.2)) * (t > 0.2 ? 0.09 : 0); }],
  /* 명중 */
  bulletHit: [0.11, 0.17, 0.05, 4, () => { const a = osc(drop(near(420, 0.15), 130, 45)), f = bp(near(1100, 0.2), 1.1); return (t) => sat(2 * (a(t) * exp(t, 48) * 0.6 + f(N()) * exp(t, 55) * 1.2)); }],
  missileHit: [0.85, 0.52, 0.35, 3, () => { const b = osc(drop(near(140), 42, 20)), f = sweep(drop(4600, 260, 11)); return (t) => sat(2.5 * (b(t) * exp(t, 8) + f(N(), t) * exp(t, 7) * 1.3)); }],
  shellHit: [1.7, 0.85, 0.5, 3, () => { const b = osc(drop(near(105), 28, 9)), f = sweep(drop(6000, 150, 8)), rub = bp(900, 0.8); let grit = 0; return (t) => { if (Math.random() < 0.0022 * exp(t, 1.6)) grit = 1; grit *= 0.994; return sat(3 * (b(t) * exp(t, 3.4) * 1.1 + f(N(), t) * exp(t, 4) * 1.4)) + rub(N()) * grit * 0.6 * exp(t, 1.5); }; }],
  /* 적 */
  claw: [0.24, 0.3, 0.12, 4, () => { const p = near(620, 0.18), v = voice((t) => p * (1.35 - t * 2.6), [[1150, 3, 1], [2700, 4, 0.8]], 46, 0.35), sp = lp(1300); return (t) => sat(2.6 * v(t) * rise(t, 0.008) * exp(t, 13) + sp(N()) * exp(t, 26) * 1.2); }],
  spit: [0.42, 0.34, 0.15, 3, () => { const bub = osc((t) => 170 + 120 * Math.sin(TAU * (9 + t * 22) * t)), f = sweep(drop(2600, 260, 12)); return (t) => sat(1.8 * (bub(t) * exp(t, 9) * 0.7 + f(N(), t) * exp(t, 11) * 1.6)); }],
  shellDie: [0.55, 0.42, 0.2, 3, () => { const v = voice(drop(170, 78, 7), [[480, 3, 1], [1250, 4, 0.6]], 31, 0.3), cr = bp(2400, 0.9); let c = 0; return (t) => { if (Math.random() < 0.006 * exp(t, 7)) c = 1; c *= 0.982; return sat(2.8 * (v(t) * rise(t, 0.01) * exp(t, 6) + cr(N()) * c * 1.1)); }; }],
  wing: [0.4, 0.3, 0.25, 3, () => { const p = near(1050, 0.12), v = voice((t) => p * (1 + 0.5 * hump(t, 0.16) - t * 1.3), [[1900, 4, 1], [3600, 5, 0.9]], 58, 0.25); return (t) => sat(2.4 * v(t) * rise(t, 0.012) * exp(t, 8)); }],
  titanDie: [2.3, 0.9, 0.6, 1, () => { const v = voice((t) => 92 - 24 * t, [[260, 2.4, 1.2], [620, 3, 1], [1500, 4, 0.4]], 23, 0.5), b = osc(drop(80, 27, 3)), f = sweep(drop(3000, 120, 4)); return (t) => sat(3 * v(t) * rise(t, 0.05) * exp(t, 1.7)) * 0.8 + sat(2 * (b(t) + f(N(), t)) * exp(t, 2.4)) * 0.6; }],
  titan: [2.6, 0.75, 0.7, 1, () => { const v = voice((t) => 58 + 46 * hump(t, 1.9), [[240, 2.4, 1.2], [560, 3, 1], [1350, 4, 0.5]], 19, 0.45), b = osc(() => 34); return (t) => sat(3.2 * v(t) * hump(t, 2.3)) * 0.85 + b(t) * hump(t, 2.6) * 0.45; }],
  leak: [0.95, 0.75, 0.35, 1, () => { const b = osc(drop(130, 34, 12)), f = sweep(drop(2600, 200, 12)), al = [osc(() => 622, "sq"), osc(() => 466, "sq")], l = lp(2300); return (t) => sat(2.3 * (b(t) + f(N(), t)) * exp(t, 6)) * 0.8 + l(al[t % 0.3 < 0.15 ? 0 : 1](t)) * 0.16 * hump(t - 0.08, 0.8); }],
  /* 건설과 조작 */
  place: [0.85, 0.6, 0.25, 2, () => { const b = osc(drop(120, 42, 18)), c1 = metal(near(390), 14), c2 = metal(near(720), 22), sv = osc((t) => 180 + 520 * rise(t - 0.2, 0.35), "saw"), f = sweep((t) => 500 + 1700 * rise(t, 0.5)), hiss = hp(3200); return (t) => { const u = t - 0.13; return sat(2 * b(t) * exp(t, 11)) * 0.8 + c1(t) * 0.34 + (u > 0 ? c2(u) * 0.28 : 0) + (t > 0.2 ? f(sv(t), t) * 0.2 * hump(t - 0.2, 0.5) : 0) + hiss(N()) * 0.14 * exp(Math.max(0, t - 0.05), 12) * rise(t, 0.05); }; }],
  upgrade: [0.95, 0.5, 0.35, 1, () => { const r = [osc(() => 1760), osc(() => 40)], ch = [523.25, 783.99, 1046.5].map((q) => osc(() => q)), ch2 = [524.9, 786, 1049].map((q) => osc(() => q)), sv = osc((t) => 140 * 2 ** (t * 5.5), "saw"), f = sweep((t) => 400 + 5200 * t); return (t) => { let y = t < 0.32 ? f(sv(t), t) * 0.4 * rise(t, 0.04) * Math.min(1, (0.32 - t) * 14) : 0; if (t < 0.24) y += r[0](t) * (r[1](t) > 0 ? 0.09 : 0); ch.forEach((q, i) => { const u = t - 0.28 - i * 0.055; if (u > 0) y += (q(t) + ch2[i](t)) * 0.2 * rise(u, 0.004) * exp(u, 6); }); return y; }; }],
  sell: [0.65, 0.5, 0.2, 1, () => { const c = metal(330, 11), c2 = metal(505, 13), sv = osc((t) => 620 * exp(t, 3.6), "saw"), f = lp(1300), h = hp(2600); return (t) => c(t) * 0.36 + (t > 0.17 ? c2(t - 0.17) * 0.36 : 0) + f(sv(t)) * 0.24 * exp(t, 5) + h(N()) * 0.2 * exp(t, 9); }],
  select: [0.2, 0.32, 0.12, 1, () => { const a = osc(() => 880), b = osc(() => 1318.5), n = bp(2600, 2); return (t) => a(t) * 0.5 * rise(t, 0.003) * exp(t, 34) + (t > 0.055 ? b(t) * 0.5 * rise(t - 0.055, 0.003) * exp(t - 0.055, 26) : 0) + n(N()) * 0.2 * exp(t, 60); }],
  arm: [0.16, 0.34, 0.08, 1, () => { const c = metal(960, 48), k = osc(drop(300, 110, 60)); return (t) => c(t) * 0.45 + k(t) * exp(t, 45) * 0.6; }],
  click: [0.08, 0.28, 0.05, 1, () => { const a = osc(drop(1500, 620, 90)), n = hp(2500); return (t) => a(t) * exp(t, 75) * 0.7 + n(N()) * exp(t, 170) * 0.5; }],
  error: [0.32, 0.4, 0.05, 1, () => { const a = osc(() => 155, "saw"), b = osc(() => 164, "saw"), f = lp(1100); return (t) => f(a(t) + b(t)) * 0.55 * (t < 0.12 || t > 0.165 ? 1 : 0) * rise(t, 0.004) * Math.min(1, (0.3 - t) * 25 > 0 ? (0.3 - t) * 25 : 0); }],
  /* 진행 */
  wave: [1.7, 0.55, 0.55, 1, () => { const a = brass([110, 164.81, 220], 0.55), b = brass([146.83, 220, 293.66], 1.1), d = osc(drop(110, 40, 9)); return (t) => sat(1.5 * (a(t) + b(t - 0.42))) * 0.75 + d(t) * exp(t, 5) * 0.6; }],
  perfect: [1.2, 0.45, 0.5, 1, () => { const ns = [587.33, 880, 1174.66, 1479.98].map((q) => [osc(() => q), osc(() => q * 2.004)]); return (t) => ns.reduce((s, [a, b], i) => { const u = t - i * 0.075; return u > 0 ? s + (a(t) + b(t) * 0.35 * exp(u, 9)) * 0.3 * rise(u, 0.004) * exp(u, 4.4) : s; }, 0); }],
  stage: [2.5, 0.6, 0.6, 1, () => { const p = [brass([146.83, 220, 293.66], 0.34), brass([174.61, 261.63, 349.23], 0.34), brass([220, 293.66, 369.99, 440], 1.7)], d = osc(drop(120, 45, 9)); return (t) => sat(1.5 * (p[0](t) + p[1](t - 0.26) + p[2](t - 0.52))) * 0.8 + (t > 0.52 ? d(t) * exp(t - 0.52, 4) * 0.5 : 0); }],
  win: [4, 0.65, 0.7, 1, () => { const p = [[[146.83, 220, 293.66], 0.5], [[174.61, 261.63, 349.23], 0.5], [[196, 293.66, 392], 0.5], [[146.83, 220, 293.66, 369.99, 587.33], 2.5]].map(([f, d]) => brass(f, d)), b = osc(() => 73.4); return (t) => sat(1.6 * p.reduce((s, q, i) => s + q(t - i * 0.4), 0)) * 0.8 + (t > 1.2 ? b(t) * 0.35 * exp(t - 1.2, 1.4) : 0); }],
  lose: [3.2, 0.7, 0.7, 1, () => { const p = [brass([146.83, 174.61, 220], 0.8), brass([130.81, 155.56, 196], 0.8), brass([110, 130.81, 155.56], 1.8)], b = osc(drop(90, 26, 1.6)), f = sweep(drop(2600, 90, 3)); return (t) => sat(1.4 * p.reduce((s, q, i) => s + q(t - i * 0.55), 0)) * 0.6 + sat(2 * (b(t) + f(N(), t)) * exp(t, 1.5)) * 0.55; }],
};
export const INFO = Object.fromEntries(Object.entries(RECIPES).map(([k, [, gain, wet, variants]]) => [k, { gain, wet, variants }]));
/** 한 변주를 만든다. 끝을 다듬고 최대 음량을 1로 맞춘다. */
export function render(name) {
  const [dur, , , , make] = RECIPES[name], n = Math.round(dur * RATE), out = new Float32Array(n), f = make(), dc = biquad("hp", 28); let peak = 0;
  for (let i = 0; i < n; i++) { out[i] = dc(f(i / RATE)) * Math.min(1, (n - i) / 900, (i + 1) / 40); peak = Math.max(peak, Math.abs(out[i])); }
  for (let i = 0; i < n; i++) out[i] /= peak || 1; return out;
}
