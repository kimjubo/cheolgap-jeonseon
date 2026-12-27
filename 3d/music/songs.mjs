// 대기화면 1곡과 스테이지 6곡. 모두 이 게임을 위해 새로 쓴 곡이다.
import { Track } from "./synth.mjs";
const rep = (a, n) => Array.from({ length: n }, () => a).flat();

export const SONGS = {
  /* 대기화면: 우주 변방의 서부극. 느린 트왱 기타와 신스 */
  menu() {
    const t = new Track(82, 24, 11), A = ["Dm", "Bb", "F", "C"], B = ["Gm", "Dm", "Bb", "A"];
    t.pad(0, [...A, ...A, ...B, ...B, ...A, "Bb", "C", "Dm", "Dm"], { gain: 0.1, a: 1.2, r: 1.6 });
    t.arp(0, rep(A, 2), "0.2.1.2.3.2.1.2.", (m, d, at) => t.twang(0.26, -0.35)(m + 48, d * 2, at, 0));
    t.arp(16, [...A, "Bb", "C", "Dm", "Dm"], "0.2.1.2.4.3.1.2.", (m, d, at) => t.twang(0.26, -0.35)(m + 48, d * 2, at, 0));
    const mel = t.twang(0.62, 0.15);
    t.line(2, "r:8 A3:2 C4:2 D4:4 | F4:6 E4:2 C4:8", mel); t.line(4, "D4:6 F4:2 A4:6 G4:2 | F4:4 D4:4 Bb3:8 | C4:6 D4:2 F4:4 A4:4 | G4:12 r:4", mel);
    t.line(8, "Bb4:6 A4:2 G4:4 D4:4 | F4:4 E4:2 D4:2 A3:8 | D4:4 F4:4 Bb4:6 A4:2 | A4:8 C#4:8 | Bb4:4 D5:4 C5:2 Bb4:2 G4:4 | A4:6 F4:2 D4:8 | F4:4 G4:4 Bb4:4 D5:4 | C#5:8 A4:8", t.lead(0.2));
    t.line(16, "D4:2 F4:2 A4:8 G4:2 F4:2 | D4:12 C4:2 D4:2 | F4:4 A4:4 C5:6 A4:2 | G4:10 r:6 | Bb4:4 A4:4 F4:4 D4:4 | E4:4 G4:4 C5:8 | A4:6 F4:2 D4:8 | r:16", mel);
    t.bass(4, [...A, ...B, ...B, ...A, "Bb", "C", "Dm", "Dm"], "x-----x-o---f---", { gain: 0.8 }); t.drums(4, 4, { k: "x.....x.........", r: "....x.......x...", h: "..x...x...x...x." }, 0.8);
    t.drums(8, 16, { k: "x.....x.x.......", s: "....x.......x...", h: "x.xgx.x.x.xgx.x.", m: "..............x." }, 0.85); t.drums(8, 1, { c: "x..............." }); t.drums(16, 1, { c: "x..............." }); t.drums(15, 1, { 1: "........x.x.....", 2: "............x...", 3: "..............x." });
    t.pad(8, [...B, ...B], { bus: "choir", oct: 4, gain: 0.07, a: 0.8 }); t.drums(0, 1, { z: "x..............." });
    return [t, { twang: [0.9, 0.7, 0.35], lead: [0.8, 0.6, 0.45], pad: [0.9, 0.5], choir: [0.7, 0.9], bass: [0.8], kick: [0.8, 0.05], drum: [0.65, 0.35] }];
  },
  /* 1 모래 관문: 흙먼지 나는 사막 록 */
  stage1() {
    const t = new Track(108, 32, 21), G = ["E", "E", "G", "A"], P = ["E5", "G5", "A5", "C5", "E5", "G5", "D5", "D5"];
    const riff = "E4:2 G4:2 A4:4 G4:2 E4:2 D4:4 | E4:8 r:4 B3:2 D4:2 | G4:2 A4:2 B4:4 A4:2 G4:2 D4:4 | A4:4 G4:2 E4:6 r:4";
    t.bass(0, rep(G, 2), "x--x..x.x--xs-o-"); t.line(0, riff, t.twang(0.6, -0.1)); t.line(4, riff, t.twang(0.6, -0.1)); t.line(4, riff, t.twang(0.28, 0.6, -1));
    t.drums(0, 8, { k: "x..x....x.x.....", s: "....x..g....x..g", h: "x.x.x.x.x.x.x.o." }); t.drums(0, 1, { c: "x..............." });
    t.chug(8, P, "X---xxX-xxX-X-xx"); t.bass(8, P, "x---xxx-xxx-x-xx"); t.drums(8, 8, { k: "x...xxx...x.x...", s: "....x.......x..g", o: "x...x...x...x..." }); t.drums(8, 1, { c: "x..............." });
    t.line(8, "B4:6 D5:2 E5:8 | D5:4 B4:4 G4:8 | A4:4 C5:4 E5:6 D5:2 | C5:4 B4:4 G4:8 | B4:6 D5:2 E5:4 G5:4 | F#5:4 D5:4 B4:8 | A4:4 B4:4 D5:4 E5:4 | F#5:12 r:4", t.lead(0.24));
    const C = ["Em", "C", "Am", "B"]; t.pad(16, rep(C, 2), { gain: 0.1 }); t.arp(16, rep(C, 2), "0.1.2.3.4.3.2.1.", (m, d, at) => t.twang(0.34, -0.45)(m + 36, d * 2, at, 0)); t.bass(16, rep(C, 2), "x-------x---f---");
    t.drums(16, 8, { k: "x.........x.....", r: "....x.......x...", h: "..x...x...x...x.", m: "......x........." }, 0.85); t.line(20, "E5:8 D5:4 B4:4 | C5:8 G4:8 | A4:6 B4:2 C5:4 E5:4 | D#5:8 F#5:8", t.lead(0.18)); t.drums(23, 1, { 1: "x.x.............", 2: "....x.x.x.......", 3: "..........x.x.xx", s: "............x.xx" });
    const D = ["E5", "E5", "G5", "A5", "E5", "E5", "C5", "D5"]; t.chug(24, D, "X--xX-xxX--xX-X-"); t.bass(24, D, "x--xx-xxx--xx-o-"); t.line(24, riff, t.lead(0.24)); t.line(28, "E5:2 G5:2 A5:4 G5:2 E5:2 D5:4 | E5:8 D5:4 B4:4 | C5:4 E5:4 G5:8 | F#5:4 E5:4 D5:4 B4:4", t.lead(0.24));
    t.drums(24, 8, { k: "x..x..x.x..x..x.", s: "....x.......x...", o: "x.x.x.x.x.x.x.x." }); t.drums(24, 1, { c: "x..............." }); t.drums(28, 1, { c: "x..............." });
    return [t, { twang: [0.95, 0.4, 0.22], lead: [0.72, 0.4, 0.3], gtrL: [0.62, 0.08], gtrR: [0.62, 0.08], bass: [0.95], pad: [0.8, 0.4], kick: [0.95], drum: [0.78, 0.18] }];
  },
  /* 2 붉은 협곡: 몰아치는 질주 */
  stage2() {
    const t = new Track(128, 40, 31), A = ["A5", "A5", "Bb5", "A5", "A5", "A5", "C5", "Bb5"], B = ["F5", "G5", "A5", "A5", "F5", "G5", "E5", "E5"];
    t.chug(0, A, "XxxXxxX-xxXxX-xx"); t.bass(0, A, "xxxxxxx-xxxxx-xx"); t.drums(0, 4, { k: "x...x...x...x...", h: "..x...x...x...x.", m: "....x.......x..." }); t.drums(4, 4, { k: "x..x..x.x..x..x.", s: "....x.......x...", h: "x.x.x.x.x.x.x.x." }); t.drums(0, 1, { c: "x..............." }); t.drums(4, 1, { c: "x..............." });
    t.chug(8, A, "XxxXxxX-xxXxX-xx"); t.bass(8, A, "xxxxxxx-xxxxx-xx"); t.drums(8, 8, { k: "x..x..x.x..x..x.", s: "....x.......x..g", o: "x...x...x...x..." });
    t.line(8, "A4:4 C#5:2 D5:2 E5:6 D5:2 | C#5:4 Bb4:4 A4:8 | Bb4:4 D5:4 F5:6 E5:2 | E5:4 C#5:4 A4:8 | A4:2 C#5:2 E5:4 G5:4 F5:4 | E5:6 D5:2 C#5:8 | E5:4 G5:4 C5:6 D5:2 | F5:4 E5:2 D5:2 Bb4:8", t.lead(0.23));
    t.chug(16, B, "X-------X---X---"); t.bass(16, B, "x-xxx-xxx-xxx-xx"); t.pad(16, ["F", "G", "Am", "Am", "F", "G", "E", "E"], { bus: "string", oct: 4, gain: 0.07, a: 0.15, r: 0.4 }); t.drums(16, 8, { k: "x.x...x.x.x...x.", s: "....x.......x...", o: "x...x...x...x..." }); t.drums(16, 1, { c: "x..............." });
    t.line(16, "C5:8 A4:4 F4:4 | D5:8 B4:4 G4:4 | E5:12 D5:2 C5:2 | A4:12 r:4 | F5:8 E5:4 C5:4 | D5:8 G5:8 | G#5:8 E5:8 | B4:4 D5:4 E5:4 G#5:4", t.lead(0.22));
    const C = ["Am", "Am", "Bb", "Bb", "Am", "Am", "Gm", "A"]; t.bass(24, C, "x.....x.x.....b.", { growl: true }); t.arp(24, C, "0120312043203120", (m, d, at) => t.synth(0.13, 0.4)(m + 60, d, at)); t.drums(24, 8, { k: "x.......x.......", r: "....x.......x...", h: "x.xxx.xxx.xxx.xx", m: "..........x....." }, 0.85); t.line(26, "r:16 | r:8 F4:2 E4:2 D4:4 | E4:12 r:4 | r:8 C#4:2 E4:2 A4:4 | Bb4:8 G4:8 | A4:16", t.twang(0.6, -0.2)); t.drums(31, 1, { s: "x.x.x.x.xxxxxxxx", 3: "........x...x..." });
    t.chug(32, A, "XxxXxxX-xxXxX-xx"); t.bass(32, A, "xxxxxxx-xxxxx-xx"); t.drums(32, 8, { k: "x.xx..x.x.xx..x.", s: "....x.......x...", o: "x.x.x.x.x.x.x.x." }); t.drums(32, 1, { c: "x..............." }); t.drums(36, 1, { c: "x..............." });
    t.line(32, "E5:4 A5:4 G5:2 F5:2 E5:4 | C#5:4 D5:2 E5:2 A4:8 | D5:4 F5:4 Bb5:6 A5:2 | A5:4 G5:2 F5:2 E5:8 | A4:2 C#5:2 E5:4 A5:8 | G5:4 F5:4 E5:4 C#5:4 | G5:4 E5:4 C5:8 | D5:4 F5:4 Bb4:4 Bb4:4", t.lead(0.23));
    return [t, { lead: [0.74, 0.35, 0.28], twang: [0.9, 0.6, 0.4], gtrL: [0.7, 0.05], gtrR: [0.7, 0.05], bass: [0.9], growl: [0.5], arp: [0.5, 0.3, 0.2], string: [0.7, 0.5], kick: [0.95], drum: [0.8, 0.14] }];
  },
  /* 3 이끼 분지: 고대 유적의 합창과 종 */
  stage3() {
    const t = new Track(94, 28, 41), A = ["Dm", "G", "Dm", "C"], B = ["F", "C", "G", "Dm"], C = ["Bb", "C", "Dm", "Dm"];
    t.pad(0, [...A, ...A, ...B, ...B, ...A, ...C, "Bb", "C", "Dsus4", "Dm"], { gain: 0.09, a: 1, r: 1.4 }); t.arp(0, rep(A, 2), "0..2..3.4..3..2.", (m, d, at) => t.bells(0.13, 0.35)(m + 60, d, at)); t.arp(16, A, "0..2..3.4..3..2.", (m, d, at) => t.bells(0.13, 0.35)(m + 60, d, at));
    t.drums(0, 28, { 3: "x.....x...x.....", 2: "...g..........g.", 1: "............g...", r: "......x......x.." }, 0.8); t.drums(8, 20, { k: "x.....x...x.....", s: "........x.......", h: "x..x..x.x..x..x." }, 0.8); t.bass(4, [...A, ...B, ...B, ...A, ...C, ...C], "x-----x---f-----", { gain: 0.85 });
    t.pad(4, A, { bus: "choir", oct: 4, gain: 0.08, a: 0.9, r: 1.2 }); t.pad(12, B, { bus: "choir", oct: 4, gain: 0.09, a: 0.7, r: 1.2 }); t.pad(20, [...C, "Bb", "C", "Dsus4", "Dm"], { bus: "choir", oct: 4, gain: 0.1, a: 0.6, r: 1.2 });
    t.line(4, "D4:6 E4:2 F4:4 A4:4 | B4:8 G4:4 D4:4 | F4:6 E4:2 D4:4 A3:4 | C4:8 E4:8", t.twang(0.5, -0.25)); t.line(8, "A4:6 G4:2 F4:4 C5:4 | G4:8 E4:8 | B4:6 A4:2 G4:4 D5:4 | A4:16 | C5:6 D5:2 F5:4 A4:4 | G4:4 C5:4 E5:8 | D5:6 B4:2 G4:4 B4:4 | A4:12 r:4", t.lead(0.17));
    t.arp(12, B, "0123432101234321", (m, d, at) => t.synth(0.08, -0.45)(m + 60, d, at)); t.arp(20, [...C, ...C], "0123432101234321", (m, d, at) => t.synth(0.08, -0.45)(m + 60, d, at)); t.line(20, "D5:8 F5:4 Bb4:4 | E5:8 G5:4 C5:4 | F5:12 E5:4 | D5:16 | D5:6 F5:2 Bb5:8 | G5:6 E5:2 C5:8 | A5:8 G5:8 | F5:4 E5:4 D5:8", t.lead(0.17)); t.drums(20, 1, { c: "x..............." }); t.drums(8, 1, { c: "x...............", z: "x..............." });
    return [t, { bell: [0.8, 0.8, 0.35], choir: [0.95, 0.8], pad: [0.85, 0.5], lead: [0.7, 0.7, 0.4], twang: [0.8, 0.7, 0.35], arp: [0.6, 0.5, 0.3], bass: [0.85], kick: [0.8], drum: [0.75, 0.4] }];
  },
  /* 4 황혼 능선: 비장한 행군과 긴 기타 가락 */
  stage4() {
    const t = new Track(100, 32, 51), A = ["Bm", "G", "D", "A"], B = ["Em", "Bm", "G", "F#"], P = ["B5", "G5", "D5", "A5"], Q = ["E5", "B5", "G5", "F#5"];
    t.pad(0, [...rep(A, 2), ...rep(B, 2), ...rep(A, 2), ...B, "G", "A", "F#", "F#"], { bus: "string", oct: 3, gain: 0.09, a: 0.35, r: 0.6 }); t.arp(0, rep(A, 2), "0-2-3-2-4-3-2-1-", (m, d, at) => t.twang(0.38, -0.4)(m + 36, d * 1.6, at, 0));
    t.drums(0, 8, { 3: "x...x.x.x...x...", s: "x..gx.ggx..gx.xg" }, 0.55); t.drums(0, 1, { z: "x..............." }); t.bass(4, A, "x-------x---x---");
    t.line(4, "F#4:6 E4:2 D4:4 B3:4 | D4:6 B3:2 G4:8 | F#4:6 G4:2 A4:4 D5:4 | C#5:4 B4:4 A4:8", t.lead(0.2));
    t.chug(8, [...Q, ...Q], "X-----xxX---X-xx"); t.bass(8, [...Q, ...Q], "x-----xxx---x-xx"); t.drums(8, 8, { k: "x.....x.x...x...", s: "....x.......x..g", o: "x...x...x...x..." }); t.drums(8, 1, { c: "x..............." }); t.drums(12, 1, { c: "x..............." });
    t.line(8, "G5:8 F#5:4 E5:4 | D5:6 C#5:2 B4:8 | B4:4 D5:4 G5:6 F#5:2 | F#5:8 A#4:4 C#5:4 | E5:4 G5:4 B5:8 | A5:4 F#5:4 D5:8 | G5:4 F#5:2 E5:2 D5:4 B4:4 | C#5:12 r:4", t.lead(0.24));
    t.arp(16, rep(A, 2), "0-2-3-4-5-4-3-2-", (m, d, at) => t.twang(0.38, -0.4)(m + 36, d * 1.6, at, 0)); t.pad(16, rep(A, 2), { bus: "choir", oct: 4, gain: 0.08, a: 0.8, r: 1 }); t.bass(16, rep(A, 2), "x-------x-----f-"); t.drums(16, 8, { k: "x.......x.x.....", r: "....x.......x...", h: "x.x.x.x.x.x.x.x." }, 0.85); t.line(20, "B4:8 F#5:8 | E5:6 D5:2 B4:8 | A4:4 D5:4 F#5:8 | E5:12 C#5:4", t.lead(0.18)); t.drums(23, 1, { 1: "........x.x.....", 2: "............x.x.", s: "............x.xx" });
    const R = [...Q, "G5", "A5", "F#5", "F#5"]; t.chug(24, R, "X--xX--xX---X-xx"); t.bass(24, R, "x--xx--xx---x-xx"); t.drums(24, 8, { k: "x..x..x.x..x..x.", s: "....x.......x...", o: "x.x.x.x.x.x.x.x." }); t.drums(24, 1, { c: "x..............." }); t.drums(28, 1, { c: "x..............." });
    t.line(24, "B5:8 G5:4 E5:4 | F#5:6 E5:2 D5:4 B4:4 | D5:4 G5:4 B5:6 A5:2 | A#5:8 F#5:8 | B5:6 A5:2 G5:4 D5:4 | C#5:4 E5:4 A5:8 | F#5:4 C#5:4 A#4:4 C#5:4 | F#4:12 r:4", t.lead(0.24));
    return [t, { lead: [0.78, 0.5, 0.35], twang: [0.8, 0.5, 0.25], gtrL: [0.6, 0.08], gtrR: [0.6, 0.08], string: [0.8, 0.5], choir: [0.8, 0.8], bass: [0.95], kick: [0.95], drum: [0.75, 0.25] }];
  },
  /* 5 독안개 늪: 괴물의 숨소리 같은 저음과 불협화음 */
  stage5() {
    const t = new Track(90, 28, 61), A = ["F", "F", "Gb", "F"], P = ["F5", "F5", "Gb5", "Ab5"];
    t.bass(0, rep(A, 7), "x---..x-x--b--x-", { growl: true }); t.pad(0, rep(["Fm", "Fm", "Gb", "Fm"], 7), { oct: 2, gain: 0.08, a: 1.5, r: 2 }); t.drums(0, 28, { 3: "x..x..x...x..x..", 2: "..............x.", 1: "....g.......g...", z: "x...............................", m: "..........x....................." }, 0.85);
    t.line(2, "C5:3 B4:3 r:10 | r:8 Gb5:3 F5:5 | r:16 | r:6 C5:2 Db5:4 C5:4 | r:16 | Ab4:3 G4:3 Gb4:10", t.bells(0.12, -0.4)); t.line(4, "F4:12 Gb4:4 | F4:8 Eb4:4 Db4:4 | Gb4:10 F4:2 Db4:4 | C4:16", t.twang(0.55, 0.2));
    t.drums(8, 8, { k: "x..x....x.....x.", s: "....x.......x...", h: "x.xgx.xgx.xgx.xg" }, 0.9); t.arp(8, rep(["Fm", "Fm", "Gb", "Fdim"], 2), "0.3.2.0.1.0.4.3.", (m, d, at) => t.synth(0.13, 0.45)(m + 48, d, at)); t.drums(8, 1, { c: "x..............." });
    t.line(12, "F4:4 Ab4:4 C5:4 B4:4 | Bb4:4 Ab4:4 F4:8 | Gb4:4 Bb4:4 Db5:6 C5:2 | B4:8 F4:8", t.lead(0.2));
    t.pad(16, ["Fm", "Gb", "Fm", "Edim"], { bus: "choir", oct: 4, gain: 0.1, a: 1.2, r: 1.6 }); t.line(16, "C5:6 Db5:2 C5:8 | Bb4:6 Ab4:2 Gb4:8 | F4:4 Ab4:4 C5:8 | Bb4:4 G4:4 E4:8", t.bells(0.14, 0.2)); t.drums(19, 1, { 1: "x.x.x...........", 2: "......x.x.x.....", 3: "............x.xx" });
    t.chug(20, [...P, ...P], "X---x.xxX--xx.x."); t.drums(20, 8, { k: "x...x.x.x..xx.x.", s: "....x.......x...", o: "x...x...x...x..." }); t.drums(20, 1, { c: "x..............." }); t.drums(24, 1, { c: "x..............." }); t.line(20, "F5:6 Gb5:2 F5:4 C5:4 | Db5:4 C5:4 Ab4:8 | Gb4:4 Bb4:4 Db5:4 Gb5:4 | Eb5:8 C5:8 | F5:4 Ab5:4 Gb5:4 F5:4 | C5:6 B4:2 C5:8 | Db5:4 Bb4:4 Gb4:8 | Ab4:4 C5:4 Eb5:8", t.lead(0.21));
    return [t, { growl: [0.85, 0.1], bass: [0.75], pad: [1, 0.5], choir: [0.9, 1], bell: [0.8, 0.9, 0.5], twang: [0.8, 0.8, 0.5], lead: [0.72, 0.6, 0.4], arp: [0.6, 0.4, 0.35], gtrL: [0.6, 0.1], gtrR: [0.6, 0.1], kick: [0.9], drum: [0.8, 0.35] }];
  },
  /* 6 군락 심장부: 합창과 질주가 겹치는 결전 */
  stage6() {
    const t = new Track(140, 48, 71), A = ["D5", "D5", "Eb5", "D5", "D5", "D5", "F5", "Eb5"], B = ["Bb5", "C5", "D5", "D5", "G5", "Bb5", "A5", "A5"], Bc = ["Bb", "C", "Dm", "Dm", "Gm", "Bb", "Asus4", "A"];
    t.pad(0, ["Dm", "Dm", "Eb", "Dm"], { bus: "choir", oct: 4, gain: 0.1, a: 0.5, r: 1 }); t.drums(0, 4, { 3: "x..x..x.x..x..x.", 2: "..........g.....", z: "x..............." }, 0.9); t.bass(0, ["D", "D", "Eb", "D"], "x--x--x-x--x--x-", { growl: true }); t.drums(3, 1, { s: "........x.x.xxxx" });
    t.chug(4, [...A, ...A], "xxXxxXxxXxxXX-xx"); t.bass(4, [...A, ...A], "xxxxxxxxxxxxx-xx"); t.drums(4, 16, { k: "x.xxx.xxx.xxx.xx", s: "....x.......x...", o: "x...x...x...x..." }); for (const b of [4, 12]) t.drums(b, 1, { c: "x..............." });
    t.line(12, "D5:4 F5:4 A5:6 G5:2 | F5:4 E5:4 D5:8 | Eb5:4 G5:4 Bb5:6 A5:2 | A5:4 F5:4 D5:8 | D5:2 E5:2 F5:4 A5:4 D5:4 | C5:4 D5:4 A4:8 | C5:4 F5:4 A5:8 | G5:4 Eb5:4 Bb4:8", t.lead(0.22));
    t.chug(20, B, "X-------X---X-xx"); t.bass(20, B, "x-xxx-xxx-xxx-xx"); t.pad(20, Bc, { bus: "choir", oct: 4, gain: 0.11, a: 0.15, r: 0.5 }); t.pad(20, Bc, { bus: "string", oct: 4, gain: 0.07, a: 0.1, r: 0.3 }); t.drums(20, 8, { k: "x.x...x.x.x...x.", s: "....x.......x...", o: "x.x.x.x.x.x.x.x." }); t.drums(20, 1, { c: "x..............." }); t.drums(24, 1, { c: "x..............." });
    t.line(20, "D5:8 F5:8 | E5:6 F5:2 G5:8 | A5:12 G5:2 F5:2 | D5:12 r:4 | Bb5:8 A5:4 G5:4 | F5:6 G5:2 D5:8 | E5:8 D5:8 | C#5:4 E5:4 A5:8", t.lead(0.22));
    const C = ["Dm", "Dm", "Eb", "Eb", "Dm", "Dm", "Gm", "A"]; t.bass(28, C, "x-----x-x-----b-", { growl: true }); t.arp(28, C, "0121323243423121", (m, d, at) => t.synth(0.12, 0.4)(m + 60, d, at)); t.drums(28, 8, { 3: "x..x..x.x..x..x.", m: "....x.......x...", h: "x.xxx.xxx.xxx.xx" }, 0.85); t.pad(32, ["Dm", "Dm", "Gm", "A"], { bus: "choir", oct: 4, gain: 0.1, a: 0.6, r: 0.9 }); t.line(28, "A4:6 Bb4:2 A4:8 | F4:4 E4:4 D4:8 | G4:6 Ab4:2 G4:8 | Eb4:16", t.twang(0.55, -0.2)); t.drums(35, 1, { k: "x...x...x.x.xxxx", s: "x.x.x.x.xxxxxxxx" });
    t.chug(36, A, "xxXxxXxxXxxXX-xx"); t.chug(44, ["Bb5", "C5", "D5", "D5"], "X---X---X-xxX-xx"); t.bass(36, [...A, "Bb", "C", "D", "D"], "xxxxxxxxxxxxx-xx"); t.pad(36, ["Dm", "Dm", "Eb", "Dm", "Dm", "Dm", "F", "Eb", "Bb", "C", "Dm", "Dm"], { bus: "choir", oct: 4, gain: 0.09, a: 0.12, r: 0.4 }); t.drums(36, 12, { k: "x.xxx.xxx.xxx.xx", s: "....x.......x...", o: "x.x.x.x.x.x.x.x." }); for (const b of [36, 40, 44]) t.drums(b, 1, { c: "x..............." });
    t.line(36, "A5:4 D6:4 C6:2 A5:2 F5:4 | A5:6 G5:2 F5:4 D5:4 | Bb5:4 G5:4 Eb5:6 G5:2 | A5:8 F5:4 D5:4 | D5:2 F5:2 A5:4 D6:8 | C6:4 A5:4 F5:8 | A5:4 C6:4 F5:8 | G5:4 Bb5:4 Eb5:8 | F5:4 Bb5:4 D6:8 | E5:4 G5:4 C6:8 | A5:6 G5:2 F5:4 E5:4 | D5:12 r:4", t.lead(0.22));
    return [t, { lead: [0.74, 0.4, 0.28], twang: [0.85, 0.7, 0.4], gtrL: [0.68, 0.05], gtrR: [0.68, 0.05], choir: [0.95, 0.6], string: [0.7, 0.4], bass: [0.85], growl: [0.7], arp: [0.5, 0.3, 0.25], kick: [0.85], drum: [0.8, 0.16] }];
  },
};
