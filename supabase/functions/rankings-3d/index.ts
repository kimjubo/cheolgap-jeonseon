// 3D판 순위표. 로그인이 없는 공개 함수라 JWT 검증을 끄고 배포한다 (supabase/config.toml).
const cors = {'Access-Control-Allow-Origin':'https://kimjubo.github.io','Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Cache-Control':'no-store'};
const whole = (v: unknown, min: number, max: number) => Number.isInteger(v) && (v as number) >= min && (v as number) <= max;
Deno.serve(async (request: Request) => {
  const reply = (data: unknown, status = 200) => new Response(JSON.stringify(data), {status, headers: {...cors, 'Content-Type': 'application/json'}});
  if (request.method === 'OPTIONS') return new Response(null, {headers: cors});
  const secretKeys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}');
  const key = secretKeys.default || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const headers: Record<string, string> = {apikey: key, 'Content-Type': 'application/json'};
  if (!key.startsWith('sb_secret_')) headers.Authorization = 'Bearer ' + key;
  const rpc = (name: string, body: unknown) => fetch(Deno.env.get('SUPABASE_URL') + '/rest/v1/rpc/' + name, {method: 'POST', headers, body: JSON.stringify(body), signal: AbortSignal.timeout(10000)});
  if (request.method === 'GET') {
    try { const r = await rpc('list_game3d_ranks', {}); return r.ok ? reply({version: 1, rows: await r.json()}) : reply({error: 'read failed'}, 503); }
    catch { return reply({error: 'read failed'}, 503); }
  }
  if (request.method !== 'POST') return reply({error: 'method'}, 405);
  let r;
  try {
    const text = await request.text(); if (text.length > 2048) return reply({error: 'size'}, 413);
    r = JSON.parse(text);
  } catch { return reply({error: 'invalid request'}, 400); }
  const name = typeof r?.name === 'string' ? r.name.trim() : '', endless = r?.difficulty === 'endless';
  if (r?.version !== 1 || !name || name.length > 10 || /[\u0000-\u001f\u007f]/.test(name) || !['easy', 'normal', 'hard', 'endless'].includes(r.difficulty)
    || !(endless ? whole(r.wave, 1, 100000) : r.wave === 30) || !whole(r.lives, endless ? 0 : 1, 20) || !whole(r.gold, 0, 2147483647) || !whole(r.kills, 0, 2147483647) || !/^\d{10,20}$/.test(r.runId)) return reply({error: 'invalid record'}, 400);
  try {
    const saved = await rpc('submit_game3d_rank', {p_run_id: r.runId, p_name: name, p_difficulty: r.difficulty, p_wave: r.wave, p_gold: r.gold, p_lives: r.lives, p_kills: r.kills});
    return saved.ok ? reply(await saved.json()) : reply({error: 'save failed'}, 503);
  } catch { return reply({error: 'save failed'}, 503); }
});
