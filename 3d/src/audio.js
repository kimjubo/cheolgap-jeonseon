// 효과음과 배경음악 재생기. 효과음은 sounds.js에서 계산하고, 곡은 music/ 폴더의 악보 코드로 만든다.
import { INFO, RATE, render } from "./sounds.js";
const sfx = (() => {
  let ctx, master, sfxBus, bgmBus, space, muted = false;
  let bgmWanted = false, want = "menu", playing = null;
  const songs = new Map(), loading = new Set(), failed = new Map(), LEAD_IN = 0.25;
  // 되풀이 길이(초) = 마디 수 × 240 ÷ 빠르기
  const SECONDS = { menu: (24 * 240) / 82, stage1: (32 * 240) / 108, stage2: (40 * 240) / 128, stage3: (28 * 240) / 94, stage4: (32 * 240) / 100, stage5: (28 * 240) / 90, stage6: (48 * 240) / 140 };
  const BGM_GAIN = 0.48;
  const SFX_GAIN = 0.95;
  function limiter(threshold, ratio) {
    const c = ctx.createDynamicsCompressor();
    c.threshold.value = threshold; c.knee.value = 6; c.ratio.value = ratio; c.attack.value = 0.003; c.release.value = 0.15;
    return c;
  }
  function unlock() {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    if (!ctx) {
      ctx = new C();
      const out = limiter(-3, 20); out.connect(ctx.destination);
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.7; master.connect(out);
      const sfxLimit = limiter(-10, 12); sfxLimit.connect(master);
      sfxBus = ctx.createGain(); sfxBus.gain.value = SFX_GAIN; sfxBus.connect(sfxLimit);
      bgmBus = ctx.createGain(); bgmBus.gain.value = BGM_GAIN; bgmBus.connect(master);
      // 짧은 야외 울림
      const n = (ctx.sampleRate * 1.3) | 0, tail = ctx.createBuffer(2, n, ctx.sampleRate); space = ctx.createConvolver();
      for (let c = 0; c < 2; c++) { const d = tail.getChannelData(c); let y = 0; for (let k = 0; k < n; k++) { const t = k / n; y += (0.65 - t * 0.5) * (Math.random() * 2 - 1 - y); d[k] = y * (1 - t) * Math.exp(-t * 5); } }
      space.buffer = tail; const back = ctx.createGain(); back.gain.value = 0.5; space.connect(back); back.connect(sfxBus);
      warmUp();
    }
    if (ctx.state === "suspended") ctx.resume();
    bgmWanted = true;
    ensureBgm();
  }
  /** 지금 틀 곡을 정한다. 곡은 처음 필요할 때 받고, 준비되면 앞 곡과 겹쳐 넘어간다. */
  function ensureBgm() {
    if (!ctx || !bgmWanted || muted || (playing && playing.name === want)) return;
    const name = want, buf = songs.get(name);
    if (buf) { startBgm(name, buf); return; }
    if (loading.has(name) || (failed.get(name) || 0) > Date.now()) return;
    loading.add(name);
    fetch("music/" + name + ".mp3").then((r) => {
      if (!r.ok) throw new Error("bgm " + r.status);
      return r.arrayBuffer();
    }).then((ab) => ctx.decodeAudioData(ab)).then((decoded) => {
      songs.set(name, decoded); while (songs.size > 2) songs.delete(songs.keys().next().value); // 메모리를 아끼려고 두 곡만 들고 있는다
    }).catch(() => failed.set(name, Date.now() + 15000)).finally(() => { loading.delete(name); ensureBgm(); });
  }
  function startBgm(name, buf) {
    stopBgm(1.2);
    const src = ctx.createBufferSource(), g = ctx.createGain(), now = ctx.currentTime;
    // 파일 앞뒤에는 이웃한 소리가 덧붙어 있어, 그 안쪽만 되풀이하면 MP3의 빈틈이 들리지 않는다
    src.buffer = buf; src.loop = true; src.loopStart = LEAD_IN; src.loopEnd = LEAD_IN + SECONDS[name];
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(1, now + 0.4);
    src.connect(g); g.connect(bgmBus); src.start(now, LEAD_IN); playing = { name, src, g };
  }
  function stopBgm(fade = 0.05) {
    if (!playing) return;
    const { src, g } = playing, now = ctx.currentTime; playing = null;
    g.gain.cancelScheduledValues(now); g.gain.setTargetAtTime(0, now, fade / 4); src.stop(now + fade); src.onended = () => g.disconnect();
  }
  /* ---------- 효과음: 미리 계산한 소리를 골라 튼다 ---------- */
  const bank = {}, last = {}, live = {};
  // 같은 소리가 한꺼번에 쏟아질 때의 최소 간격(초)과 동시 재생 수
  const LIMIT = { bullet: [0.055, 4], flame: [0.12, 3], missile: [0.08, 3], shell: [0.09, 3], bulletHit: [0.06, 3], missileHit: [0.09, 3], shellHit: [0.12, 3], claw: [0.05, 4], spit: [0.07, 3], shellDie: [0.07, 3], wing: [0.06, 3], leak: [0.3, 2] };
  function prepare(name) {
    return (bank[name] ??= Array.from({ length: INFO[name].variants }, () => { const data = render(name), b = ctx.createBuffer(1, data.length, RATE); b.copyToChannel(data, 0); return b; }));
  }
  /** 화면이 끊기지 않게 한 번에 하나씩 미리 만든다. */
  function warmUp() { const todo = Object.keys(INFO); const next = () => { const name = todo.shift(); if (!name) return; prepare(name); setTimeout(next, 30); }; setTimeout(next, 60); }
  function play(name, pan = 0, gain = 1) {
    if (!ctx || muted || ctx.state !== "running") return;
    const now = ctx.currentTime, [gap, max] = LIMIT[name] || [0.04, 3];
    if (now - (last[name] ?? -9) < gap || (live[name] || 0) >= max) return;
    const list = prepare(name), src = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(), wet = ctx.createGain(), info = INFO[name];
    last[name] = now; live[name] = (live[name] || 0) + 1;
    src.buffer = list[(Math.random() * list.length) | 0]; if (info.variants > 1) src.playbackRate.value = 0.94 + Math.random() * 0.12;
    g.gain.value = info.gain * gain; p.pan.value = Math.max(-0.75, Math.min(0.75, pan || 0)); wet.gain.value = info.wet;
    src.connect(g); g.connect(p); p.connect(sfxBus); p.connect(wet); wet.connect(space);
    src.onended = () => { live[name]--; p.disconnect(); wet.disconnect(); }; src.start();
  }
  const HIT = { bullet: "bulletHit", missile: "missileHit", shell: "shellHit" }, DIE = { claw: "claw", spit: "spit", shell: "shellDie", wing: "wing", titan: "titanDie" };
  return {
    unlock, play,
    setMuted(v) {
      muted = v;
      if (master && ctx) master.gain.setTargetAtTime(v ? 0 : 0.7, ctx.currentTime, 0.03);
      if (v) stopBgm(); else if (bgmWanted) ensureBgm();
    },
    shot(kind, pan) { play(kind, pan); },
    hit(kind, pan) { if (HIT[kind]) play(HIT[kind], pan); },
    kill(kind, pan) { play(DIE[kind], pan); },
    music(name) { if (want !== name) { want = name; ensureBgm(); } },
    now: () => playing && playing.name,
    pump() { if (bgmWanted && !muted) ensureBgm(); },
  };
})();
export default sfx;
