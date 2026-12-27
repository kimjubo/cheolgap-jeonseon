// 마우스 포인터: 입체 화살촉의 면마다 빛을 계산해 그린다. CSS 포인터로 쓰므로 움직임이 늦지 않는다.
const LIGHT = [-0.42, -0.62, 0.66];
// 화살촉(x, y, 높이). 끝점이 (2, 2), 가운데 등줄기가 솟아 있다.
const TIP = [2, 2, 0], RIGHT = [28, 13.5, 0], NOTCH = [16.2, 16.2, 1.5], LEFT = [13.5, 28, 0], SPINE = [11.6, 11.6, 6.5];
const shade = ([a, b, c]) => {
  const u = b.map((v, i) => v - a[i]), v = c.map((w, i) => w - a[i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const len = Math.hypot(...n) * (n[2] < 0 ? -1 : 1); n = n.map((w) => w / len); return Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
};
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

function draw(scale, rim, core) {
  const c = document.createElement("canvas"); c.width = c.height = 34 * scale; const x = c.getContext("2d"); x.scale(scale, scale); x.lineJoin = "round";
  const poly = (pts, fill, stroke, w = 0.5) => { x.beginPath(); pts.forEach((p, i) => x[i ? "lineTo" : "moveTo"](p[0], p[1])); x.closePath(); x.fillStyle = fill; x.fill(); if (stroke) { x.strokeStyle = stroke; x.lineWidth = w; x.stroke(); } };
  const outline = [TIP, RIGHT, NOTCH, LEFT], rgb = (v) => `rgb(${v.join()})`;
  // 두께: 아래로 밀어 낸 옆면
  x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 2.5 * scale; x.shadowOffsetX = scale; x.shadowOffsetY = 2 * scale; poly(outline.map(([a, b]) => [a + 1.1, b + 2.2]), rgb(mix(rim, [0, 0, 0], 0.72)), "#05090d", 1.6); x.shadowColor = "transparent";
  poly(outline, "#05090d", "#05090d", 1.8);
  const faces = [[TIP, RIGHT, SPINE], [RIGHT, NOTCH, SPINE], [NOTCH, LEFT, SPINE], [LEFT, TIP, SPINE]];
  const lit = (base, k) => rgb(k < 0.62 ? mix([8, 14, 20], base, k / 0.62) : mix(base, [255, 255, 255], (k - 0.62) * 1.7));
  for (const f of faces) { const s = lit(rim, shade(f)); poly(f, s, s, 0.4); }
  // 안쪽에 박힌 빛나는 판
  const inner = (p, k = 0.56) => [SPINE[0] + (p[0] - SPINE[0]) * k, SPINE[1] + (p[1] - SPINE[1]) * k, p[2] + 3];
  poly(outline.map((p) => inner(p, 0.64)), "#071018"); x.shadowColor = rgb(core); x.shadowBlur = 3 * scale;
  for (const f of faces) { const g = f.map((p) => (p === SPINE ? p : inner(p))), s = lit(core, 0.38 + shade(f) * 0.52); poly(g, s, s, 0.3); }
  x.shadowColor = "transparent"; x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = 0.7; x.beginPath(); x.moveTo(TIP[0] + 1, TIP[1] + 1); x.lineTo(SPINE[0], SPINE[1]); x.stroke();
  return c.toDataURL("image/png");
}

/** 평소=강철, 고를 수 있는 것=초록, 할 수 없는 자리=빨강. */
export function installCursor() {
  if (!matchMedia("(pointer: fine)").matches) return;
  const css = [["body, #board, button:disabled", [150, 176, 200], [40, 170, 255], "default"], ["button:not(:disabled), a, #board[data-aim=pick]", [150, 196, 160], [60, 240, 90], "pointer"], ["#board[data-aim=bad]", [205, 140, 140], [255, 48, 60], "not-allowed"]]
    .map(([sel, rim, core, fallback]) => { const one = draw(1, rim, core), two = draw(2, rim, core); return `${sel}{cursor:url(${one}) 2 2,${fallback};cursor:image-set(url(${one}) 1x,url(${two}) 2x) 2 2,${fallback}}`; }).join("\n");
  const el = document.createElement("style"); el.textContent = css + "\ninput{cursor:text}"; document.head.append(el);
}
