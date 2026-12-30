// Red Sand 익명 집계. 이름·이메일·IP는 받지도 저장하지도 않는다. 게임 저장(redsand-save)과 따로 두어 서로 막지 않는다. 표는 schema.sql
const ORIGIN = 'https://redsand.recordish.com', KEEP = 365 * 864e5;
const LANG = ['en', 'ko', 'ja', 'es', 'pt', 'id', 'de', 'it', 'th', 'sv', 'fr', 'vi'], DEV = ['phone', 'tablet', 'pc'], OS = ['android', 'ios', 'windows', 'mac', 'linux', 'other'], END = ['home', 'call', 'five', 'stay', 'o2', 'water', 'food'];
const enc = new TextEncoder(), dec = new TextDecoder(), unb = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const HOME = 'https://recordish.com', cors = { 'access-control-allow-origin': ORIGIN, 'access-control-allow-methods': 'GET,POST', 'access-control-allow-headers': 'authorization,content-type', 'access-control-max-age': '86400', 'cache-control': 'no-store', vary: 'Origin' };
const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', ...cors } });
const open = (req, r) => { if (req.headers.get('origin') === HOME) r.headers.set('access-control-allow-origin', HOME); return r; }; // 관리자 페이지는 recordish.com 에 있다
const kst = t => new Date(t + 324e5).toISOString().slice(0, 10), pick = (v, a) => a.includes(v) ? v : '', int = (v, lo, hi) => Math.min(hi, Math.max(lo, Math.floor(+v) || 0));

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
// 통합 관리자 페이지(recordish.com/admin/)가 가져오는 짧은 확인표. tools/id/worker.js 의 ticket()
async function sso(env, t) {
  const p = t.split('.'); if (!env.SSO_KEY) return false;
  const k = await crypto.subtle.importKey('raw', enc.encode(env.SSO_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('HMAC', k, unb(p[1]), enc.encode(p[0]))) return false;
  const c = JSON.parse(dec.decode(unb(p[0]))); return c.a === 'admin' && c.e > Date.now() / 1000;
}
async function admin(env, req) {
  const t = (req.headers.get('authorization') || '').replace(/^Bearer /, ''); if (t.split('.').length === 2) return await sso(env, t) ? 200 : 401;
  const c = await google((req.headers.get('authorization') || '').replace(/^Bearer /, ''), env.CLIENT_ID); if (!c) return 401;
  const ok = String(env.ADMIN || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  return c.email_verified === true && ok.includes(String(c.email).toLowerCase()) ? 200 : 403;
}
async function hit(env, req) {
  if (req.headers.get('origin') !== ORIGIN) return out({ error: 'origin' }, 403);
  const t = await req.text(); if (t.length > 600) return out({ error: 'big' }, 413);
  const d = JSON.parse(t), p = String(d.p || ''); if (!/^[a-z0-9]{16}$/.test(p)) return out({ error: 'bad' }, 400);
  if (d.test) return out({ ok: 'test' });
  if (d.del) { await env.DB.batch([env.DB.prepare('DELETE FROM players WHERE pid=?').bind(p), env.DB.prepare('DELETE FROM days WHERE pid=?').bind(p)]); return out({ ok: true }); }
  const now = Date.now(), day = kst(now), v = d.v ? 1 : 0, s = d.s ? 1 : 0, sec = int(d.sec, 0, 900), sol = int(d.sol, 0, 99), end = pick(d.end, END), cc = String(req.cf && req.cf.country || ''), co = /^[A-Z]{2}$/.test(cc) ? cc : '';
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO players(pid,first,last,country,lang,dev,os,visits,starts,sec,sol,best,ends) VALUES(?1,?2,?2,?3,?4,?5,?6,?7,?8,?9,?10,?10,?11)
      ON CONFLICT(pid) DO UPDATE SET last=?2,country=CASE WHEN ?3='' THEN country ELSE ?3 END,lang=CASE WHEN ?4='' THEN lang ELSE ?4 END,dev=?5,os=?6,visits=visits+?7,starts=starts+?8,sec=sec+?9,sol=CASE WHEN ?10=0 THEN sol ELSE ?10 END,best=max(best,?10),
      ends=CASE WHEN ?11='' OR instr(','||ends||',',','||?11||',')>0 THEN ends WHEN ends='' THEN ?11 ELSE ends||','||?11 END`).bind(p, now, co, pick(d.lang, LANG), pick(d.dev, DEV), pick(d.os, OS), v, s, sec, sol, end),
    env.DB.prepare('INSERT INTO days(day,pid,visits,starts,sec,sol) VALUES(?1,?2,?3,?4,?5,?6) ON CONFLICT(day,pid) DO UPDATE SET visits=visits+?3,starts=starts+?4,sec=min(86400,sec+?5),sol=max(sol,?6)').bind(day, p, v, s, sec, sol)]);
  return out({ ok: true });
}
async function report(env) {
  const now = Date.now(), all = async (q, ...b) => (await env.DB.prepare(q).bind(...b).all()).results, by = c => all(`SELECT ${c} k,COUNT(*) n FROM players GROUP BY ${c} ORDER BY n DESC LIMIT 12`);
  await env.DB.batch([env.DB.prepare('DELETE FROM players WHERE last<?').bind(now - KEEP), env.DB.prepare('DELETE FROM days WHERE day<?').bind(kst(now - KEEP))]);
  const [tot, days, country, lang, dev, os, quit, ends, list] = await Promise.all([
    all('SELECT COUNT(*) players,COALESCE(SUM(starts>0),0) started,COALESCE(SUM(sec),0) sec,COALESCE(SUM(visits),0) visits FROM players'),
    all('SELECT day,COUNT(*) people,SUM(visits) visits,SUM(starts>0) started,SUM(sec) sec FROM days WHERE day>=? GROUP BY day ORDER BY day DESC', kst(now - 89 * 864e5)),
    by('country'), by('lang'), by('dev'), by('os'),
    all('SELECT sol k,COUNT(*) n FROM players WHERE starts>0 AND sol>0 AND last<? GROUP BY sol ORDER BY sol', now - 3 * 864e5),
    all("SELECT ends k,COUNT(*) n FROM players WHERE ends<>'' GROUP BY ends"),
    all('SELECT pid,first,last,country,lang,dev,os,visits,starts,sec,sol,best,ends FROM players ORDER BY last DESC LIMIT 100')]);
  const dd = list.length ? await all('SELECT day,pid,visits,starts,sec,sol FROM days WHERE pid IN (SELECT pid FROM players ORDER BY last DESC LIMIT 100) ORDER BY day DESC LIMIT 3000') : [], e = {};
  ends.forEach(r => r.k.split(',').forEach(k => e[k] = (e[k] || 0) + r.n));
  // 익명 번호는 앞 여섯 글자만 내보낸다
  return { today: kst(now), tot: tot[0], days, country, lang, dev, os, quit, ends: e, list: list.map(p => ({ ...p, pid: p.pid.slice(0, 6), days: dd.filter(x => x.pid === p.pid).slice(0, 60).map(({ pid, ...x }) => x) })) };
}
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return open(req, new Response(null, { status: 204, headers: cors }));
    const path = new URL(req.url).pathname;
    try {
      if (path === '/hit' && req.method === 'POST') return await hit(env, req);
      if (path === '/admin' && req.method === 'GET') { const k = await admin(env, req).catch(() => 401); return open(req, k === 200 ? out(await report(env)) : out({ error: 'admin' }, k)); }
      return out({ error: 'none' }, 404);
    } catch (e) { return out({ error: 'bad' }, 400); }
  }
};
