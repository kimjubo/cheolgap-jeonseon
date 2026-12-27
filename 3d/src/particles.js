// 파편(입체 조각)과 빛·연기(점 스프라이트). 고정 크기 풀을 돌려 쓴다.
import * as THREE from "three";

const vertexShader = `attribute float size; attribute vec4 tint; varying vec4 v; uniform float scale;
void main(){ v = tint; vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_PointSize = size * scale / -p.z; }`;
const fragmentShader = `varying vec4 v; uniform float hard;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = mix(pow(max(0., 1. - d), 1.8), smoothstep(1., .45, d), hard); if (a * v.a < .004) discard; gl_FragColor = vec4(v.rgb, a * v.a); }`;

class Points {
  constructor(scene, cap, additive) {
    this.cap = cap; this.at = 0; this.list = Array.from({ length: cap }, () => ({ life: 0 })); this.additive = additive;
    const g = (this.geo = new THREE.BufferGeometry());
    this.pos = new Float32Array(cap * 3); this.size = new Float32Array(cap); this.tint = new Float32Array(cap * 4);
    for (const [n, a, s] of [["position", this.pos, 3], ["size", this.size, 1], ["tint", this.tint, 4]]) g.setAttribute(n, new THREE.BufferAttribute(a, s).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { scale: { value: 800 }, hard: { value: additive ? 0 : 1 } }, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    const m = new THREE.Points(g, this.mat); m.frustumCulled = false; m.renderOrder = additive ? 11 : 10;
    m.onBeforeRender = (r, _s, cam) => { this.mat.uniforms.scale.value = r.domElement.height / (2 * Math.tan((cam.fov * Math.PI) / 360)); };
    scene.add(m);
  }
  add(o) { const p = this.list[this.at++ % this.cap]; Object.assign(p, o); p.max = p.life; }
  update(dt) {
    let n = 0;
    for (const p of this.list) {
      if (p.life <= 0) continue;
      p.life -= dt; if (p.life <= 0) continue;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const k = p.life / p.max;
      this.pos[n * 3] = p.x; this.pos[n * 3 + 1] = p.y; this.pos[n * 3 + 2] = p.z;
      this.size[n] = p.size * (this.additive ? 0.5 + k * 0.5 : 1.7 - k * 0.8);
      this.tint[n * 4] = p.c.r; this.tint[n * 4 + 1] = p.c.g; this.tint[n * 4 + 2] = p.c.b; this.tint[n * 4 + 3] = this.additive ? k : k * 0.5;
      n++;
    }
    this.geo.setDrawRange(0, n); for (const a of Object.values(this.geo.attributes)) a.needsUpdate = true;
  }
}
const cache = {};
// 셰이더가 색을 그대로 출력하므로 sRGB 값을 쓴다
const srgb = (hex) => (cache[hex] ||= (() => { const c = new THREE.Color(hex); return c.convertLinearToSRGB(); })());

export class Particles {
  constructor(scene) {
    this.lights = new Points(scene, 500, true); this.fumes = new Points(scene, 500, false);
    this.cap = 320; this.at = 0; this.bits = Array.from({ length: this.cap }, () => ({ life: 0 }));
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 0.4 }), this.cap);
    this.mesh.setColorAt(0, new THREE.Color()); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.count = 0; scene.add(this.mesh);
    this.o = new THREE.Object3D(); this.c = new THREE.Color();
  }
  glow(x, y, z, vx, vy, vz, life, size, color) { this.lights.add({ x, y, z, vx, vy, vz, life, size, c: srgb(color) }); }
  smoke(x, y, z, spread, size, color) { const r = () => (Math.random() - 0.5) * spread; this.fumes.add({ x: x + r() * 0.3, y, z: z + r() * 0.3, vx: r() * 1.6, vy: 0.25 + Math.random() * spread, vz: r() * 1.6, life: 0.35 + Math.random() * 0.45, size: size * (0.7 + Math.random() * 0.6), c: srgb(color) }); }
  debris(x, y, z, color, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = speed * (0.25 + Math.random() * 0.5), life = 0.45 + Math.random() * 0.4;
      Object.assign(this.bits[this.at++ % this.cap], { x, y, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: speed * (0.5 + Math.random() * 0.6), life, max: life, size: 0.028 + Math.random() * 0.045, color });
    }
  }
  clear() { for (const l of [this.lights.list, this.fumes.list, this.bits]) for (const p of l) p.life = 0; }
  update(dt) {
    this.lights.update(dt); this.fumes.update(dt);
    let n = 0;
    for (const p of this.bits) {
      if (p.life <= 0) continue;
      p.life -= dt; p.vy -= 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.03) { p.y = 0.03; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; }
      this.o.position.set(p.x, p.y, p.z); this.o.scale.setScalar(p.size * Math.min(1, Math.max(0.01, p.life / p.max) * 2)); this.o.updateMatrix();
      this.mesh.setMatrixAt(n, this.o.matrix); this.mesh.setColorAt(n++, this.c.set(p.color));
    }
    this.mesh.count = n; this.mesh.visible = n > 0; this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true;
  }
}
