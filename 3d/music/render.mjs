// node music/render.mjs <출력 폴더> [곡 이름...] : 곡을 WAV로 만든다.
import fs from "node:fs";
import { SONGS } from "./songs.mjs";
import { wav, SR } from "./synth.mjs";
const [, , out, ...names] = process.argv;
for (const name of names.length ? names : Object.keys(SONGS)) { const [t, levels] = SONGS[name](), lr = t.mix(levels); fs.writeFileSync(`${out}/${name}.wav`, wav(lr)); console.log(name, (t.len / SR).toFixed(4) + "초", Object.keys(t.buses).join(",")); }
