// 붉은 모래 진행 저장. 구글 로그인 표를 확인하고 회원 번호(해시)로만 저장한다. 이메일·이름은 저장하지 않는다.
const ORIGIN = ['https://redsand.recordish.com', 'https://cityarcade21.com', 'https://recordish.com'], DAYS = 90, MAX = 8192;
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
async function ticket(env, id) { const b = id + '.' + (Math.floor(Date.now() / 1000) + DAYS * 86400); return b + '.' + b64(await crypto.subtle.sign('HMAC', await hkey(env), enc.encode(b))); }
async function who(env, req) {
  const p = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.'); if (p.length !== 3) return null;
  return await crypto.subtle.verify('HMAC', await hkey(env), unb(p[2]), enc.encode(p[0] + '.' + p[1])) && +p[1] > Date.now() / 1000 ? p[0] : null;
}
export default {
  async fetch(req, env) {
    const out = reply(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': from(req), vary: 'Origin', 'access-control-allow-methods': 'GET,PUT,POST,DELETE', 'access-control-allow-headers': 'authorization,content-type', 'access-control-max-age': '86400' } });
    const path = new URL(req.url).pathname;
    try {
      if (path === '/login' && req.method === 'POST') {
        const t = await req.text(); if (t.length > MAX) return out({ error: 'big' }, 413);
        const c = await google(JSON.parse(t).credential, env.CLIENT_ID); if (!c) return out({ error: 'login' }, 401);
        const id = b64(await crypto.subtle.sign('HMAC', await hkey(env), enc.encode('user:' + c.sub)));
        return out({ tok: await ticket(env, id), data: await env.SAVE.get(id, 'json') });
      }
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
