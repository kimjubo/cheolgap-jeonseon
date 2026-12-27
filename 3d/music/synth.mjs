// 배경음악용 작은 합성기. 모든 소리를 고리 모양 버퍼에 써서 끝과 처음이 이음매 없이 이어진다.
export const SR = 44100;
const TAU = Math.PI * 2, NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = (n) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); if (!m) throw Error("note " + n); return NAMES[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + (+m[3] + 1) * 12; };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const QUAL = { "": [0, 4, 7], m: [0, 3, 7], 5: [0, 7, 12], sus2: [0, 2, 7], sus4: [0, 5, 7], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], add9: [0, 4, 7, 14], madd9: [0, 3, 7, 14], dim: [0, 3, 6], 7: [0, 4, 7, 10] };
export const chord = (name, oct) => { const m = /^([A-G][#b]?)(.*)$/.exec(name), r = midi(m[1] + oct); return QUAL[m[2]].map((i) => r + i); };
const root = (name, oct) => midi(/^[A-G][#b]?/.exec(name)[0] + oct);

/* ---------- 필터 ---------- */
export function biquad(type, f, q = 0.707, db = 0) {
  const w = (TAU * f) / SR, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q), A = 10 ** (db / 40); let b0, b1, b2, a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
  if (type === "lp") { b1 = 1 - c; b0 = b2 = b1 / 2; } else if (type === "hp") { b1 = -(1 + c); b0 = b2 = -b1 / 2; } else if (type === "bp") { b0 = al; b1 = 0; b2 = -al; }
  else { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a2 = 1 - al / A; }
  b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0; let z1 = 0, z2 = 0;
  return (x) => { const y = b0 * x + z1; z1 = b1 * x - a1 * y + z2; z2 = b2 * x - a2 * y; return y; };
}
const chain = (...fs) => (x) => { for (const f of fs) x = f(x); return x; };
/** 고리 버퍼에 상태가 있는 효과를 건다. 끝부분으로 예열해 처음과 이어지게 한다. */
function around(buf, fn, warm = 0.5) { const n = buf.length, w = Math.min(n, (warm * SR) | 0); for (let i = n - w; i < n; i++) fn(buf[i], i); for (let i = 0; i < n; i++) buf[i] = fn(buf[i], i); }

export class Track {
  constructor(bpm, bars, seed = 1) {
    this.step = 15 / bpm; this.bars = bars; this.len = Math.round(bars * 16 * this.step * SR); this.buses = {}; let a = seed * 7919;
    this.rand = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    this.cache = {};
  }
  bus(n) { return (this.buses[n] ??= [new Float32Array(this.len), new Float32Array(this.len)]); }
  add(name, at, s, gain = 1, pan = 0) { const [l, r] = this.bus(name), n = this.len; let p = (((Math.round(at * SR) % n) + n) % n); const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4) * 1.414, gr = gain * Math.sin(((pan + 1) * Math.PI) / 4) * 1.414; for (let i = 0; i < s.length; i++) { l[p] += s[i] * gl; r[p] += s[i] * gr; if (++p === n) p = 0; } }

  /* ---------- 악기 ---------- */
  /** 튕긴 줄 (Karplus–Strong). */
  pluck(m, dur, { bright = 0.6, t60 = 3, damp = 0.35, rel = 0.08, pick = 0.18, bend = 0 } = {}) {
    const f = hz(m), P = SR / f, N = Math.ceil(P * 1.2) + 4, line = new Float32Array(N), n = ((dur + rel) * SR) | 0, out = new Float32Array(n), g = 10 ** (-3 / (f * t60)); let lp = 0;
    const ex = new Float32Array(Math.ceil(P)); for (let i = 0; i < ex.length; i++) { lp += bright * (this.rand() * 2 - 1 - lp); ex[i] = lp; }
    const off = Math.max(1, (P * pick) | 0); let prev = 0, w = 0, mean = 0; for (const v of ex) mean += v / ex.length;
    for (let i = 0; i < n; i++) {
      const t = i / SR, per = P * (bend ? 2 ** ((bend * Math.max(0, 1 - t / 0.09)) / 12) : 1) - damp; let rp = w - per; while (rp < 0) rp += N; const a = rp | 0, fr = rp - a, d = line[a % N] * (1 - fr) + line[(a + 1) % N] * fr;
      const y = g * ((1 - damp) * d + damp * prev); prev = d; const x = i < ex.length ? ex[i] - mean - (i >= off ? ex[i - off] - mean : 0) : 0;
      line[w] = x + y; out[i] = line[w] * (t > dur ? Math.max(0, 1 - (t - dur) / rel) : 1); w = (w + 1) % N;
    }
    return out;
  }
  /** 대역 제한 톱니파/펄스 여러 개. */
  saws(m, dur, { voices = 1, spread = 0.1, a = 0.01, r = 0.1, vib = 0, vibDelay = 0.2, from = null, glide = 0.05, pulse = 0, side = 0 } = {}) {
    const n = ((dur + r) * SR) | 0, out = new Float32Array(n);
    for (let v = 0; v < voices; v++) {
      let ph = this.rand(); const det = voices > 1 ? ((v / (voices - 1)) * 2 - 1) * spread + side * 0.03 : 0, lfo = this.rand() * TAU;
      for (let i = 0; i < n; i++) {
        const t = i / SR; let mm = m + det; if (from != null && t < glide) mm = from + (m - from) * (t / glide) + det; if (vib && t > vibDelay) mm += vib * Math.min(1, (t - vibDelay) * 4) * Math.sin(TAU * 5.4 * t + (voices > 1 ? lfo : 0));
        const dt = hz(mm) / SR; ph += dt; if (ph >= 1) ph -= 1;
        const blep = (p) => (p < dt ? ((p /= dt), p + p - p * p - 1) : p > 1 - dt ? ((p = (p - 1) / dt), p * p + p + p + 1) : 0);
        let y = 2 * ph - 1 - blep(ph); if (pulse) { const q = (ph + pulse) % 1; y -= 2 * q - 1 - blep(q); }
        out[i] += y / Math.sqrt(voices);
      }
    }
    for (let i = 0; i < n; i++) { const t = i / SR; out[i] *= Math.min(1, t / a) * (t > dur ? Math.max(0, 1 - (t - dur) / r) : 1); }
    return out;
  }
  bell(m, dur) { const f = hz(m), n = (dur * SR) | 0, o = new Float32Array(n); for (const [k, g, d] of [[1, 1, 1], [2.01, 0.55, 0.6], [2.76, 0.4, 0.45], [5.4, 0.2, 0.2], [8.9, 0.08, 0.1]]) if (f * k < 16000) for (let i = 0; i < n; i++) { const t = i / SR; o[i] += g * Math.sin(TAU * f * k * t) * Math.exp((-5 * t) / (dur * d)) * Math.min(1, t * 400); } return o; }
  drum(kind) {
    if (this.cache[kind] && !"hosr".includes(kind)) return this.cache[kind];
    const R = () => this.rand() * 2 - 1, mk = (d, fn) => { const o = new Float32Array((d * SR) | 0); for (let i = 0; i < o.length; i++) o[i] = fn(i / SR) * Math.min(1, (o.length - i) / 200); return o; }; let ph = 0, o;
    const sweep = (t, f0, f1, k) => { ph += (f1 + (f0 - f1) * Math.exp(-t * k)) / SR; return Math.sin(TAU * ph); };
    if (kind === "k") { const lp = biquad("lp", 5000); o = mk(0.42, (t) => Math.tanh(1.8 * sweep(t, 190, 47, 34) * Math.exp(-t * 8.5)) + lp(R()) * Math.exp(-t * 260) * 0.5); }
    else if (kind === "s") { const bp = chain(biquad("hp", 900), biquad("lp", 8500)), body = biquad("bp", 1900, 0.8); o = mk(0.36, (t) => { const x = R(); return Math.tanh(1.5 * (sweep(t, 330, 185, 40) * Math.exp(-t * 22) * 0.8 + bp(x) * Math.exp(-t * 15) * 0.62 + body(x) * Math.exp(-t * 28) * 0.8)); }); }
    else if (kind === "r") { const bp = biquad("bp", 2600, 1.4); o = mk(0.06, (t) => (Math.sin(TAU * 1720 * t) * 0.6 + bp(R()) * 1.4) * Math.exp(-t * 75)); }
    else if (kind === "h" || kind === "o") { const f = chain(biquad("hp", 7200), biquad("hp", 7200)); const d = kind === "h" ? 62 : 11; o = mk(kind === "h" ? 0.09 : 0.4, (t) => f(R()) * Math.exp(-t * d) * 0.9); }
    else if (kind === "c") { const f = chain(biquad("hp", 3600), biquad("peak", 6200, 1, 5)); o = mk(2.4, (t) => f(R()) * (Math.exp(-t * 2.2) * 0.55 + Math.exp(-t * 18) * 0.5)); }
    else if ("123".includes(kind)) { const f = [0, 150, 108, 78][kind], lp = biquad("lp", 1500); o = mk(0.6, (t) => Math.tanh(1.7 * sweep(t, f * 1.7, f, 22) * Math.exp(-t * 6.5)) * 0.9 + lp(R()) * Math.exp(-t * 60) * 0.35); }
    else if (kind === "m") { const f = biquad("bp", 3100, 0.7); o = mk(0.9, (t) => { let y = 0; for (const [q, g] of [[411, 1], [683, 0.8], [1127, 0.7], [1741, 0.5], [2609, 0.4]]) y += g * Math.sin(TAU * q * t + 2 * Math.sin(TAU * q * 1.41 * t) * Math.exp(-t * 9)); return y * 0.3 * Math.exp(-t * 7) + f(R()) * Math.exp(-t * 70); }); }
    else if (kind === "z") { o = mk(1.5, (t) => sweep(t, 72, 31, 3) * Math.exp(-t * 2.6)); } // 땅울림
    return (this.cache[kind] = o);
  }

  /* ---------- 악보 도우미: 한 마디 = 16칸 ---------- */
  at(bar, s = 0) { return (bar * 16 + s) * this.step; }
  /** 드럼: { k: "x...", s: ... } 대문자는 세게. 여러 마디면 되풀이한다. */
  drums(bar, bars, pats, gain = 1) {
    const G = { k: 0.95, s: 0.72, r: 0.45, h: 0.26, o: 0.24, c: 0.42, 1: 0.7, 2: 0.75, 3: 0.85, m: 0.3, z: 0.9 }, PAN = { h: 0.25, o: 0.25, c: -0.3, 1: -0.35, 2: 0, 3: 0.35, m: 0.45, r: -0.2 };
    for (const [k, p] of Object.entries(pats)) { const q = p.replace(/\s/g, ""); for (let i = 0; i < bars * 16; i++) { const c = q[i % q.length]; if (c === ".") continue; this.add(k === "k" || k === "z" ? "kick" : "drum", this.at(bar, i) + (k === "k" ? 0 : (this.rand() - 0.5) * 0.004), this.drum(k), G[k] * gain * (c === "X" ? 1.2 : c === "g" ? 0.35 : 1) * (0.9 + this.rand() * 0.2), PAN[k] || 0); } }
  }
  /** 가락: "E4:4 r:2 G4:2" (길이는 16분음표 수). fn(midi, 초, 시각, 앞 음) */
  line(bar, text, fn) { let s = 0, prev = null; for (const tok of text.trim().split(/[\s|]+/)) { const [n, l] = tok.split(":"), len = +l; if (n !== "r") { const m = midi(n); fn(m, len * this.step, this.at(bar, s), prev); prev = m; } else prev = null; s += len; } if (s % 16) throw Error("박자가 안 맞음 " + s + ": " + text.slice(0, 50)); return s / 16; }
  /** 두 번 겹쳐 좌우로 벌린 파워코드. x=손바닥으로 막은 음, X=길게, '-'는 끌기. */
  chug(bar, roots, pat, { oct = 2, gain = 1 } = {}) {
    const p = pat.replace(/\s/g, "");
    roots.forEach((name, b) => { for (let i = 0; i < 16; i++) { const c = p[(b * 16 + i) % p.length]; if (c === "." || c === "-") continue; let n = 1; while (i + n < 16 && p[(b * 16 + i + n) % p.length] === "-") n++; const mute = c === "x", r = root(name, oct);
      for (const side of [-1, 1]) for (const iv of mute ? [0, 7] : [0, 7, 12]) this.add(side < 0 ? "gtrL" : "gtrR", this.at(bar + b, i) + this.rand() * 0.007, this.pluck(r + iv + side * 0.03, mute ? this.step * 0.8 : n * this.step * 0.97, mute ? { bright: 0.45, t60: 0.35, damp: 0.5, rel: 0.03 } : { bright: 0.7, t60: 5, damp: 0.22, rel: 0.05 }), gain * (mute ? 1.15 : 0.8)); } });
  }
  bass(bar, roots, pat, { oct = 1, gain = 1, growl = false } = {}) {
    const p = pat.replace(/\s/g, "");
    roots.forEach((name, b) => { for (let i = 0; i < 16; i++) { const c = p[(b * 16 + i) % p.length]; if (c === "." || c === "-") continue; let n = 1; while (i + n < 16 && p[(b * 16 + i + n) % p.length] === "-") n++; const m = root(name, oct) + ({ o: 12, f: 7, s: 10, b: 1 }[c] || 0), d = n * this.step * 0.94;
      this.add("bass", this.at(bar + b, i), this.pluck(m, d, { bright: 0.5, t60: 4, damp: 0.42, rel: 0.05, pick: 0.12 }), gain); this.add(growl ? "growl" : "bass", this.at(bar + b, i), this.saws(m, d, { a: 0.004, r: 0.04, voices: growl ? 2 : 1, spread: 0.12 }), gain * (growl ? 0.5 : 0.16)); } });
  }
  pad(bar, names, { bus = "pad", oct = 3, gain = 0.1, beats = 16, a = 0.5, r = 0.9, spread = 0.13 } = {}) { names.forEach((name, i) => { const d = beats * this.step; for (const m of chord(name, oct)) for (const side of [-1, 1]) this.add(bus, this.at(bar, i * beats), this.saws(m, d, { voices: 3, spread, a: Math.min(a, d / 2), r, vib: bus === "choir" ? 0.12 : 0, side }), gain, side * 0.8); }); }
  /** 화음을 순서대로 뜯기. 숫자는 화음 음 번호. */
  arp(bar, names, pat, play) { const p = pat.replace(/\s/g, ""); names.forEach((name, b) => { for (let i = 0; i < 16; i++) { const c = p[(b * 16 + i) % p.length]; if (c === "." || c === "-") continue; const k = +c, ch = chord(name, 0); let n = 1; while (i + n < 16 && p[(b * 16 + i + n) % p.length] === "-") n++; play(ch[k % ch.length] + 12 * Math.floor(k / ch.length), n * this.step, this.at(bar + b, i)); } }); }
  twang(gain = 0.5, pan = 0, oct = 0) { return (m, d, t, prev) => this.add("twang", t, this.pluck(m + oct * 12, d, { bright: 0.85, t60: 4.5, damp: 0.12, rel: 0.18, pick: 0.1, bend: prev === null ? 0.35 : 0 }), gain, pan); }
  lead(gain = 0.3) { return (m, d, t, prev) => this.add("lead", t, this.saws(m, d * 0.98, { a: 0.012, r: 0.07, vib: 0.28, from: prev ?? m - 1, glide: prev === null ? 0.05 : 0.035, pulse: 0.42 }), gain); }
  bells(gain = 0.12, pan = 0) { return (m, d, t) => this.add("bell", t, this.bell(m, Math.max(1.8, d * 2)), gain, pan); }
  synth(gain = 0.12, pan = 0) { return (m, d, t) => this.add("arp", t, this.saws(m, d * 0.7, { a: 0.003, r: 0.08, pulse: 0.3 }), gain, pan); }

  /* ---------- 믹스 ---------- */
  mix(levels) {
    const n = this.len, L = new Float32Array(n), R = new Float32Array(n), send = [new Float32Array(n), new Float32Array(n)], echo = [new Float32Array(n), new Float32Array(n)];
    const cab = () => chain(biquad("hp", 85), biquad("peak", 140, 1, 3), biquad("peak", 500, 0.9, -4), biquad("peak", 2400, 0.9, 5), biquad("lp", 4700, 0.8), biquad("lp", 5600));
    const drive = (g, k) => { const pre = biquad("hp", 130), c = cab(); return (x) => c(Math.tanh(pre(x) * g + 0.08) - 0.08) * k; };
    const FX = {
      gtrL: () => drive(13, 0.5), gtrR: () => drive(12, 0.5), lead: () => { const f = chain(biquad("hp", 200), biquad("peak", 900, 0.8, 3)), c = chain(biquad("lp", 4200), biquad("lp", 5200)); return (x) => c(Math.tanh(f(x) * 2.6)) * 0.55; },
      bass: () => { const f = chain(biquad("lp", 1500), biquad("peak", 90, 0.9, 3), biquad("peak", 750, 1, 3)); return (x) => Math.tanh(f(x) * 1.6) * 0.6; },
      growl: () => { let a = 0, b = 0; const rate = 1 / (this.step * 6 * SR); return (x, i) => { const w = 180 + 900 * (0.5 - 0.5 * Math.cos(TAU * i * rate)), k = 1 - Math.exp((-TAU * w) / SR); a += k * (Math.tanh(x * 3) - a); b += k * (a - b); return b * 0.6; }; },
      twang: () => { const f = chain(biquad("hp", 150), biquad("peak", 2800, 0.9, 5), biquad("lp", 6500)), cyc = Math.round(n / SR * 5.2); return (x, i) => Math.tanh(f(x) * 1.5) * 0.7 * (0.84 + 0.16 * Math.sin((TAU * cyc * i) / n)); },
      pad: () => { let a = 0, b = 0; return (x, i) => { const w = 850 + 450 * Math.sin((TAU * 3 * i) / n), k = 1 - Math.exp((-TAU * w) / SR); a += k * (x - a); b += k * (a - b); return b; }; },
      choir: () => { const fs = [[620, 5, 1], [1050, 6, 0.7], [2500, 7, 0.32], [3300, 8, 0.16]].map(([f, q, g]) => [biquad("bp", f, q), g]), low = biquad("lp", 420); return (x) => { let y = low(x) * 0.35; for (const [f, g] of fs) y += f(x) * g; return y * 1.6; }; },
      string: () => chain(biquad("hp", 180), biquad("lp", 3600), biquad("peak", 1200, 1, 2)), arp: () => chain(biquad("hp", 250), biquad("lp", 3200, 1.6)), drum: () => { const f = biquad("peak", 4200, 0.8, 2); return (x) => Math.tanh(f(x) * 1.1); }, kick: () => (x) => Math.tanh(x * 1.1),
    };
    for (const name in this.buses) {
      const [vol, rev = 0, dly = 0] = levels[name] || [1]; this.buses[name].forEach((b, c) => { if (name === "gtrL" && c || name === "gtrR" && !c) return; const src = name === "gtrL" || name === "gtrR" ? this.buses[name][c].map((v) => v) : b; if (FX[name]) around(src, FX[name]()); const O = c ? R : L; for (let i = 0; i < n; i++) { const v = src[i] * vol; O[i] += v; send[c][i] += v * rev; echo[c][i] += v * dly; } });
    }
    // 점8분 메아리: 좌우로 번갈아
    { const D = Math.round(this.step * 3 * SR) , dl = new Float32Array(D), dr = new Float32Array(D), fl = biquad("lp", 2600), fr = biquad("lp", 2600); let p = 0; for (let i = -Math.min(n, SR * 6); i < n; i++) { const j = (i + n) % n, a = dl[p], b = dr[p]; dl[p] = fl(echo[0][j] * 0.6 + echo[1][j] * 0.4 + b * 0.42); dr[p] = fr(a * 0.95); if (i >= 0) { L[i] += a; R[i] += b; send[0][i] += a * 0.25; send[1][i] += b * 0.25; } p = (p + 1) % D; } }
    // 울림
    [L, R].forEach((O, c) => { const combs = [1557, 1617, 1491, 1422, 1277, 1356, 1188, 1116].map((d) => ({ b: new Float32Array(Math.round(d * 1.25) + c * 23), p: 0, z: 0 })), aps = [225, 556, 441, 341].map((d) => ({ b: new Float32Array(d + c * 23), p: 0 })), hp = biquad("hp", 220), lp = biquad("lp", 6000);
      for (let i = -Math.min(n, SR * 5); i < n; i++) { const j = (i + n) % n, x = lp(hp(send[c][j] * 0.75 + send[1 - c][j] * 0.25)) * 0.03; let y = 0; for (const k of combs) { const v = k.b[k.p]; k.z = v * 0.72 + k.z * 0.28; k.b[k.p] = x + k.z * 0.87; if (++k.p === k.b.length) k.p = 0; y += v; } for (const k of aps) { const v = k.b[k.p], q = v - y * 0.5; k.b[k.p] = y + v * 0.5; y = q; if (++k.p === k.b.length) k.p = 0; } if (i >= 0) O[i] += y; } });
    // 마스터: 저역 정리, 완만한 압축, 음량 맞춤
    for (const b of [L, R]) around(b, chain(biquad("hp", 32), biquad("peak", 300, 0.8, -1.5), biquad("peak", 9000, 0.7, 2)));
    const rms = () => { let s = 0; for (let i = 0; i < n; i++) s += L[i] * L[i] + R[i] * R[i]; return Math.sqrt(s / n / 2); };
    let g = 0.15 / rms(), env = 0; for (let i = -SR; i < n; i++) { const j = (i + n) % n, e = Math.max(Math.abs(L[j]), Math.abs(R[j])) * g; env += (e > env ? 0.02 : 0.00012) * (e - env); if (i >= 0) { const c = g / (1 + Math.max(0, env - 0.35) * 0.9); L[i] *= c; R[i] *= c; } }
    g = 0.17 / rms(); for (const b of [L, R]) for (let i = 0; i < n; i++) { const x = b[i] * g; b[i] = Math.abs(x) < 0.6 ? x : Math.sign(x) * (0.6 + 0.34 * Math.tanh((Math.abs(x) - 0.6) / 0.34)); }
    return [L, R];
  }
}
/** 앞뒤에 이웃 소리를 덧붙여 저장한다. MP3의 앞뒤 빈틈이 반복 구간 밖으로 밀려난다. */
export const PRE = 0.25, POST = 0.4;
export function wav([L, R]) {
  const n = L.length, a = Math.round(PRE * SR), total = n + a + Math.round(POST * SR), b = Buffer.alloc(44 + total * 4);
  b.write("RIFF", 0); b.writeUInt32LE(36 + total * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(total * 4, 40);
  for (let i = 0; i < total; i++) { const j = (i - a + n) % n; b.writeInt16LE(Math.round(L[j] * 32000), 44 + i * 4); b.writeInt16LE(Math.round(R[j] * 32000), 46 + i * 4); } return b;
}
