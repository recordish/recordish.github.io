// 붉은 모래 진행 저장. 구글 로그인 표를 확인하고 회원 번호(해시)로만 저장한다. 이메일·이름은 저장하지 않는다.
const ORIGIN = ['https://redsand.recordish.com', 'https://cityarcade21.com', 'https://recordish.com', 'https://localhost'], DAYS = 90, MAX = 8192;
const enc = new TextEncoder(), dec = new TextDecoder();
const unb = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const from = req => { const o = req.headers.get('origin'); return ORIGIN.includes(o) ? o : ORIGIN[0]; };
const reply = req => (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'access-control-allow-origin': from(req), vary: 'Origin' } });
const hkey = env => crypto.subtle.importKey('raw', enc.encode(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

export async function google(jwt, aud) {
  const p = String(jwt).split('.'); if (p.length !== 3 || !aud) return null;
  const h = JSON.parse(dec.decode(unb(p[0]))), c = JSON.parse(dec.decode(unb(p[1])));
  if (h.alg !== 'RS256') return null;
  const { keys } = await (await fetch('https://www.googleapis.com/oauth2/v3/certs', { cf: { cacheTtl: 3600 } })).json();
  const k = keys.find(k => k.kid === h.kid); if (!k) return null;
  const key = await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb(p[2]), enc.encode(p[0] + '.' + p[1]))) return null;
  if (c.aud !== aud || !['https://accounts.google.com', 'accounts.google.com'].includes(c.iss) || !(c.exp > Date.now() / 1000) || !c.sub) return null;
  return c;
}
// 통합 계정(tools/id)이 준 짧은 확인표. aud 는 redsand(본인 기록) 또는 admin(관리자 집계)
export async function sso(env, t, aud) {
  const p = String(t || '').split('.'); if (p.length !== 2 || !env.SSO_KEY) return null;
  const k = await crypto.subtle.importKey('raw', enc.encode(env.SSO_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('HMAC', k, unb(p[1]), enc.encode(p[0]))) return null;
  const c = JSON.parse(dec.decode(unb(p[0]))); return c.a === aud && c.e > Date.now() / 1000 && c.s ? c : null;
}
async function ticket(env, id) { const b = id + '.' + (Math.floor(Date.now() / 1000) + DAYS * 86400); return b + '.' + b64(await crypto.subtle.sign('HMAC', await hkey(env), enc.encode(b))); }
async function who(env, req) {
  const p = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.'); if (p.length !== 3) return null;
  return await crypto.subtle.verify('HMAC', await hkey(env), unb(p[2]), enc.encode(p[0] + '.' + p[1])) && +p[1] > Date.now() / 1000 ? p[0] : null;
}
// 관리자 집계: 허용한 구글 계정(비밀값 ADMIN)만. 사람을 가리키는 값(회원 해시)은 내보내지 않고 합친 수만 준다
async function stats(env) {
  const o = { players: 0, playing: 0, day: 0, week: 0, month: 0, sols: {}, ends: {}, endCount: {}, recent: [], more: false }, now = Date.now(); let cursor, all = [];
  for (let n = 0; n < 20; n++) {
    const l = await env.SAVE.list({ cursor, limit: 1000 }), ks = l.keys.map(k => k.name);
    for (let i = 0; i < ks.length; i += 100) { const m = await env.SAVE.get(ks.slice(i, i + 100), 'json'); for (const v of m.values()) if (v) all.push(v); }
    if (l.list_complete) { cursor = null; break; } cursor = l.cursor;
  }
  o.more = !!cursor;
  for (const d of all) {
    const at = +d.at || 0, sol = d.save ? Math.max(1, Math.floor(+d.save.sol) || 1) : 0, ends = [...new Set((d.ends || []).filter(e => /^[a-z0-9]{1,12}$/.test(e)))];
    o.players++; if (sol) { o.playing++; o.sols[sol] = (o.sols[sol] || 0) + 1; }
    if (now - at < 864e5) o.day++; if (now - at < 7 * 864e5) o.week++; if (now - at < 30 * 864e5) o.month++;
    ends.forEach(e => o.ends[e] = (o.ends[e] || 0) + 1); o.endCount[ends.length] = (o.endCount[ends.length] || 0) + 1;
    if (at) o.recent.push({ at, sol, ends: ends.length });
  }
  o.recent = o.recent.sort((a, b) => b.at - a.at).slice(0, 20); return o;
}
async function admin(env, req) {
  const t = (req.headers.get('authorization') || '').replace(/^Bearer /, ''); if (t.split('.').length === 2) return await sso(env, t, 'admin') ? 200 : 401;
  const c = await google((req.headers.get('authorization') || '').replace(/^Bearer /, ''), env.CLIENT_ID); if (!c) return 401;
  const ok = String(env.ADMIN || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  return c.email_verified === true && ok.includes(String(c.email).toLowerCase()) ? 200 : 403;
}
export default {
  async fetch(req, env) {
    const out = reply(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': from(req), vary: 'Origin', 'access-control-allow-methods': 'GET,PUT,POST,DELETE', 'access-control-allow-headers': 'authorization,content-type', 'access-control-max-age': '86400' } });
    const path = new URL(req.url).pathname;
    try {
      if (path === '/login' && req.method === 'POST') {
        const t = await req.text(); if (t.length > MAX) return out({ error: 'big' }, 413);
        // 통합 계정 확인표에도 같은 구글 회원 번호가 들어 있어, 예전에 구글로 바로 로그인해 저장한 기록이 그대로 이어진다
        const d = JSON.parse(t), c = d.ticket ? await sso(env, d.ticket, 'redsand') : await google(d.credential, env.CLIENT_ID); if (!c) return out({ error: 'login' }, 401);
        const id = b64(await crypto.subtle.sign('HMAC', await hkey(env), enc.encode('user:' + (d.ticket ? c.s : c.sub))));
        if (d.forget) { await env.SAVE.delete(id); return out({ ok: true }); } // 레코디시에서 계정을 지울 때
        return out({ tok: await ticket(env, id), data: await env.SAVE.get(id, 'json') });
      }
      if (path === '/admin' && req.method === 'GET') { const k = await admin(env, req).catch(() => 401); return k === 200 ? out(await stats(env)) : out({ error: 'admin' }, k); }
      if (path === '/save') {
        const id = await who(env, req); if (!id) return out({ error: 'login' }, 401);
        if (req.method === 'GET') return out({ data: await env.SAVE.get(id, 'json') });
        if (req.method === 'DELETE') { await env.SAVE.delete(id); return out({ ok: true }); }
        if (req.method === 'PUT') {
          const t = await req.text(); if (t.length > MAX) return out({ error: 'big' }, 413);
          const d = JSON.parse(t); if (!d || typeof d !== 'object' || !Array.isArray(d.ends)) return out({ error: 'bad' }, 400);
          await env.SAVE.put(id, JSON.stringify({ save: d.save && typeof d.save === 'object' ? d.save : null, ends: d.ends.filter(e => typeof e === 'string').slice(0, 20), at: +d.at || 0 })); return out({ ok: true });
        }
      }
      return out({ error: 'none' }, 404);
    } catch (e) { return out({ error: 'bad' }, 400); }
  }
};
