// Recordish 통합 계정 서버 (id.recordish.com). 표는 schema.sql, 설명은 docs/AccountHandoff.md
// 로그인은 recordish.com 의 Firebase 로그인 한 곳에서만 하고, 그 확인표(ID 토큰)를 받아 모든 서비스가 함께 쓰는 로그인 쿠키를 준다.
// 이메일·이름·IP는 저장하지 않는다. 비밀값은 SSO_KEY 하나(다른 Worker에 주는 짧은 확인표의 서명용, redsand-save·redsand-log 와 같은 값)
//
// 새 서비스 더하기: 아래 SVC 에 한 줄 → Worker 다시 올리기 → 그 서비스에 https://recordish.com/sso.js 넣기 → src/services/ssoService.js 와 src/admin/labels.js 에 이름
const SVC = {
  recordish: { origin: 'https://recordish.com' },
  redsand: { origin: 'https://redsand.recordish.com' },
  normandy: { origin: 'https://normandy.recordish.com', modes: ['US', 'GB', 'FR', 'DE'] },
};
const PROJECT = 'recordish', DAY = 864e5, KEEP = 180 * DAY, MAX = 8192;
const LANG = ['ko', 'en', 'ja', 'es', 'pt', 'id', 'de', 'it', 'th', 'sv', 'fr', 'vi'], DEV = ['phone', 'tablet', 'pc'], OS = ['android', 'ios', 'windows', 'mac', 'linux', 'other'];
const enc = new TextEncoder(), dec = new TextDecoder();
const unb = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const kst = t => new Date(t + 324e5).toISOString().slice(0, 10);
const pick = (v, a) => a.includes(v) ? v : '', int = (v, lo, hi) => Math.min(hi, Math.max(lo, Math.floor(+v) || 0));
const country = req => { const c = String(req.cf && req.cf.country || ''); return /^[A-Z]{2}$/.test(c) ? c : ''; };
const sha = async s => b64(await crypto.subtle.digest('SHA-256', enc.encode(s)));
// 안드로이드 앱은 화면이 앱 안(https://localhost)에 있다. 다른 사이트라 쿠키는 오가지 않고, Firebase 확인표를 내는 일(가입·계정)만 된다
const APP = 'https://localhost';
const svcOf = req => { const o = req.headers.get('origin'); return o === APP ? 'recordish' : Object.keys(SVC).find(k => SVC[k].origin === o) || null; };
const cookie = (req, k) => ((req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + k + '=([^;]+)')) || [])[1] || '';
const setc = (k, v, age) => `${k}=${v}; Path=/; Max-Age=${age}; Secure; HttpOnly; SameSite=Lax`;

class Stop extends Error { constructor(status, code) { super(code); this.status = status; } }

// ---------- Firebase 확인표 ----------
async function firebase(jwt) {
  const p = String(jwt || '').split('.'); if (p.length !== 3) return null;
  let h, c; try { h = JSON.parse(dec.decode(unb(p[0]))); c = JSON.parse(dec.decode(unb(p[1]))); } catch { return null; }
  if (h.alg !== 'RS256') return null;
  const { keys } = await (await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com', { cf: { cacheTtl: 3600 } })).json();
  const k = keys.find(k => k.kid === h.kid); if (!k) return null;
  const key = await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb(p[2]), enc.encode(p[0] + '.' + p[1]))) return null;
  if (c.aud !== PROJECT || c.iss !== 'https://securetoken.google.com/' + PROJECT || !(c.exp > Date.now() / 1000) || !c.sub) return null;
  return c;
}
// 본인 확인표로 Firestore 문서가 있는지 본다 (볼 수 있는지는 firestore.rules 가 정한다)
async function hasDoc(jwt, path) {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/${path}`, { headers: { authorization: 'Bearer ' + jwt } });
  if (r.status >= 500 || r.status === 429) throw new Stop(503, 'busy');
  return r.status === 200;
}
const bearer = req => (req.headers.get('authorization') || '').replace(/^Bearer /, '');

// ---------- 로그인 쿠키 ----------
async function session(env, req) {
  const t = cookie(req, 'rid'); if (!/^[\w-]{43}$/.test(t)) return null;
  const h = await sha(t), s = await env.DB.prepare('SELECT s.uid,s.last,a.sub FROM sessions s JOIN accounts a ON a.uid=s.uid WHERE s.h=? AND s.exp>?').bind(h, Date.now()).first();
  return s && { ...s, h, t };
}
// ---------- 회원 활동 기록 (관리자 페이지의 '활동 기록') ----------
// 방침 9항에 알린 날(ACT_FROM)부터만, 추적 거부(Sec-GPC·DNT)를 켠 브라우저는 빼고 쌓는다. 메모 내용·이름·IP는 받지 않는다. 90일 뒤 지운다
const ACT_FROM = Date.parse('2026-12-31T00:00:00+09:00');
const REASON = ['spam', 'abuse', 'sexual', 'privacy', 'other'], ID = /^[\w-]{1,64}$/, END = /^[a-z0-9]{1,12}$/;
// 화면이 보내는 활동. 여기 없는 이름과 값은 버린다. 로그인·접속·게임 저장은 서버가 직접 적는다
const ACTS = {
  recordish: { view: { k: ['mine', 'feed', 'public', 'account'] }, more: {}, reveal: {}, copy: {}, memo_add: {}, memo_edit: {}, memo_pub: {}, memo_priv: {}, memo_del: {}, limit: { k: ['pubs', 'chars'] }, name: { k: ['set', 'reset'] }, lang: { k: ['auto', ...LANG] }, terms: {}, report: { k: REASON }, block: {}, unblock: {} },
  redsand: { sol: {}, clear: {} },
};
const actOn = (env, req) => Date.now() >= (env.ACT_FROM ?? ACT_FROM) && req.headers.get('sec-gpc') !== '1' && req.headers.get('dnt') !== '1';
function detail(o, rule) {
  const d = {}; if (!o || typeof o !== 'object') return d;
  if (rule.k && rule.k.includes(o.k)) d.k = o.k;
  if (o.pub !== undefined) d.pub = o.pub ? 1 : 0;
  for (const f of ['n', 'was']) if (Number.isFinite(o[f])) d[f] = int(o[f], 0, 1e5);
  if (typeof o.id === 'string' && ID.test(o.id) && d.pub !== 0) d.id = o.id; // 비공개 메모의 번호는 남기지 않는다
  if (Array.isArray(o.ends)) d.ends = o.ends.filter(e => typeof e === 'string' && END.test(e)).slice(0, 7);
  return d;
}
// 지운 계정에는 늦게 도착한 기록이 남지 않는다
const act = (env, req, uid, svc, name, d = {}, o = {}, at = Date.now()) => env.DB.prepare('INSERT INTO events(at,uid,svc,act,d,country,lang,dev,os) SELECT ?1,?2,?3,?4,?5,?6,?7,?8,?9 WHERE EXISTS(SELECT 1 FROM accounts WHERE uid=?2)')
  .bind(at, uid, svc, name, Object.keys(d).length ? JSON.stringify(d) : '', country(req), pick(o.lang, LANG), pick(o.dev, DEV), pick(o.os, OS));
async function acts(env, req, svc, d) {
  if (!ACTS[svc]) throw new Stop(404, 'none');
  if (!actOn(env, req)) return { off: true };
  const uid = svc === 'recordish' ? (await firebase(d.idToken))?.sub : (await session(env, req))?.uid; if (!uid) throw new Stop(401, 'login');
  const now = Date.now(), list = (Array.isArray(d.list) ? d.list : []).slice(0, 30).filter(e => e && Object.hasOwn(ACTS[svc], e.a));
  if (!list.length) return { ok: true };
  if ((await env.DB.prepare('SELECT COUNT(*) n FROM events WHERE uid=? AND at>?').bind(uid, now - 36e5).first()).n > 1000) return { ok: true }; // 한 사람이 표를 채우지 못하게
  await env.DB.batch(list.map(e => act(env, req, uid, svc, e.a, detail(e.d, ACTS[svc][e.a]), d, now - int(e.ago, 0, 36e5))));
  return { ok: true };
}

async function visit(env, uid, svc, d, req) {
  const now = Date.now();
  await env.DB.batch([
    ...(actOn(env, req) ? [act(env, req, uid, svc, 'visit', {}, d, now)] : []),
    env.DB.prepare("UPDATE accounts SET last=?2,visits=visits+1,country=CASE WHEN ?3='' THEN country ELSE ?3 END,lang=CASE WHEN ?4='' THEN lang ELSE ?4 END,dev=CASE WHEN ?5='' THEN dev ELSE ?5 END,os=CASE WHEN ?6='' THEN os ELSE ?6 END WHERE uid=?1").bind(uid, now, country(req), pick(d.lang, LANG), pick(d.dev, DEV), pick(d.os, OS)),
    env.DB.prepare('INSERT INTO uses(uid,svc,first,last,visits) VALUES(?1,?2,?3,?3,1) ON CONFLICT(uid,svc) DO UPDATE SET last=?3,visits=visits+1').bind(uid, svc, now),
    env.DB.prepare('INSERT INTO days(day,uid,svc,visits) VALUES(?1,?2,?3,1) ON CONFLICT(day,uid,svc) DO UPDATE SET visits=visits+1').bind(kst(now), uid, svc)]);
}
// Firebase 로그인 → 통합 계정 만들기(처음이면 모든 서비스에 함께 가입) + 로그인 쿠키
async function link(env, req, d, put) {
  const c = await firebase(d.idToken); if (!c) throw new Stop(401, 'login');
  const via = c.firebase && c.firebase.sign_in_provider, g = c.firebase && c.firebase.identities && c.firebase.identities['google.com'];
  // 이메일 계정은 초대 코드로 가입한 사람(members 문서)만. 이용 제한(banned)은 레코디시 글쓰기에만 걸린다
  if (via !== 'google.com' && !(via === 'password' && await hasDoc(d.idToken, 'members/' + c.sub))) throw new Stop(403, 'member');
  if (cookie(req, 'rout') && !d.fresh) return { out: true }; // 다른 서비스에서 로그아웃했다: 레코디시도 로그아웃한다
  const app = req.headers.get('origin') === APP, now = Date.now(), svc = SVC[d.svc] ? d.svc : 'recordish', sub = g && g[0] ? String(g[0]) : 'fb:' + c.sub, joined = int(d.joined, 0, now) || now;
  const old = await session(env, req), t = b64(crypto.getRandomValues(new Uint8Array(32)));
  // 같은 사람이 이미 로그인돼 있으면 쿠키를 새로 만들지 않는다
  const same = old && old.uid === c.sub, q = [
    env.DB.prepare("INSERT INTO accounts(uid,sub,via,svc0,joined,first,last,visits,country,lang,dev,os) VALUES(?1,?2,?3,?4,?5,?6,?6,0,'','','','') ON CONFLICT(uid) DO UPDATE SET sub=?2,via=?3").bind(c.sub, sub, via === 'password' ? 'email' : 'google', svc, joined, now)];
  const known = await env.DB.prepare('SELECT 1 x FROM accounts WHERE uid=?').bind(c.sub).first();
  if (!same && !app) q.push(env.DB.prepare('INSERT INTO sessions(h,uid,created,last,exp) VALUES(?1,?2,?3,?3,?4)').bind(await sha(t), c.sub, now, now + KEEP));
  if (!same && (!app || !known)) q.push(env.DB.prepare('INSERT INTO logins(at,uid,svc,country,dev,os) VALUES(?,?,?,?,?,?)').bind(now, c.sub, svc, country(req), pick(d.dev, DEV), pick(d.os, OS)));
  if (!same && (!app || !known) && actOn(env, req)) q.push(act(env, req, c.sub, svc, 'login', { k: known ? 'again' : 'new' }, d, now));
  if (old && !same) q.push(env.DB.prepare('DELETE FROM sessions WHERE h=?').bind(old.h));
  await env.DB.batch(q);
  if (d.visit) await visit(env, c.sub, 'recordish', d, req);
  if (!app) { if (!same) put.push(setc('rid', t, KEEP / 1000)); put.push(setc('rout', '', 0)); }
  return { user: { id: c.sub } };
}

// ---------- 다른 Worker에 보이는 짧은 확인표 ----------
async function ticket(env, sub, aud, sec) {
  const b = b64(enc.encode(JSON.stringify({ s: sub, a: aud, e: Math.floor(Date.now() / 1000) + sec })));
  const k = await crypto.subtle.importKey('raw', enc.encode(env.SSO_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b + '.' + b64(await crypto.subtle.sign('HMAC', k, enc.encode(b)));
}

// ---------- 이름 없는 플레이 기록 (게임용, 로그인과 연결하지 않음) ----------
async function hit(env, req, svc, d) {
  const p = String(d.p || ''), modes = SVC[svc].modes; if (!modes || !/^[a-z0-9]{16}$/.test(p)) throw new Stop(400, 'bad');
  if (d.test) return { ok: 'test' };
  if (d.del) { await env.DB.batch(['players', 'pdays'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE svc=? AND pid=?`).bind(svc, p))); return { ok: true }; }
  const now = Date.now(), day = kst(now), v = d.v ? 1 : 0, s = d.s ? 1 : 0, w = d.r === 'win' ? 1 : 0, l = d.r === 'lose' ? 1 : 0, sec = int(d.sec, 0, 900), k = pick(d.k, modes), q = [
    env.DB.prepare(`INSERT INTO players(svc,pid,first,last,country,lang,dev,os,visits,starts,wins,losses,sec) VALUES(?1,?2,?3,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12)
      ON CONFLICT(svc,pid) DO UPDATE SET last=?3,country=CASE WHEN ?4='' THEN country ELSE ?4 END,lang=CASE WHEN ?5='' THEN lang ELSE ?5 END,dev=?6,os=?7,visits=visits+?8,starts=starts+?9,wins=wins+?10,losses=losses+?11,sec=sec+?12`).bind(svc, p, now, country(req), pick(d.lang, LANG), pick(d.dev, DEV), pick(d.os, OS), v, s, w, l, sec),
    env.DB.prepare('INSERT INTO pdays(svc,day,pid,visits,starts,sec) VALUES(?1,?2,?3,?4,?5,?6) ON CONFLICT(svc,day,pid) DO UPDATE SET visits=visits+?4,starts=starts+?5,sec=min(86400,sec+?6)').bind(svc, day, p, v, s, sec)];
  if (k && (s || w || l)) q.push(env.DB.prepare('INSERT INTO modes(svc,day,k,starts,wins,losses) VALUES(?1,?2,?3,?4,?5,?6) ON CONFLICT(svc,day,k) DO UPDATE SET starts=starts+?4,wins=wins+?5,losses=losses+?6').bind(svc, day, k, s, w, l));
  await env.DB.batch(q); return { ok: true };
}

// ---------- 관리자 (보기 전용) ----------
async function admin(req) {
  const t = bearer(req), c = await firebase(t); if (!c) throw new Stop(401, 'login');
  if (!await hasDoc(t, 'admins/' + c.sub)) throw new Stop(403, 'admin');
}
// 보관 기간이 지난 기록 지우기 (개인정보처리방침의 90일·1년). 하루 한 번 저절로, 그리고 관리자가 볼 때
async function clean(env) {
  const now = Date.now();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE exp<?').bind(now), env.DB.prepare('DELETE FROM logins WHERE at<?').bind(now - 90 * DAY), env.DB.prepare('DELETE FROM events WHERE at<?').bind(now - 90 * DAY), env.DB.prepare('DELETE FROM days WHERE day<?').bind(kst(now - 365 * DAY)),
    env.DB.prepare('DELETE FROM players WHERE last<?').bind(now - 365 * DAY), env.DB.prepare('DELETE FROM pdays WHERE day<?').bind(kst(now - 365 * DAY))]);
}
async function overview(env) {
  const now = Date.now(), all = async (q, ...b) => (await env.DB.prepare(q).bind(...b).all()).results, from = kst(now - 89 * DAY);
  await clean(env);
  const [accounts, uses, daily, dailyAll, logins, sessions, saves, lastUse] = await Promise.all([
    all('SELECT uid,via,svc0,joined,first,last,visits,country,lang,dev,os FROM accounts ORDER BY joined DESC LIMIT 5000'),
    all('SELECT uid,svc,first,last,visits FROM uses LIMIT 20000'),
    all('SELECT day,svc,COUNT(*) people,SUM(visits) visits FROM days WHERE day>=? GROUP BY day,svc ORDER BY day', from),
    all('SELECT day,COUNT(DISTINCT uid) people FROM days WHERE day>=? GROUP BY day ORDER BY day', from),
    all('SELECT at,uid,svc,country,dev,os FROM logins ORDER BY at DESC LIMIT 200'),
    all('SELECT COUNT(*) n,COUNT(DISTINCT uid) people FROM sessions WHERE exp>?', now),
    all('SELECT svc,COUNT(*) n,MAX(at) last FROM saves GROUP BY svc'),
    all('SELECT day,uid FROM days WHERE day>=? GROUP BY day,uid', kst(now - 34 * DAY))]);
  return { now, today: kst(now), services: Object.keys(SVC), accounts, uses, daily, dailyAll, logins, sessions: sessions[0], saves, lastUse };
}
// 활동 기록을 최신 것부터 한 쪽씩. next 를 before 로 다시 보내면 그다음(더 오래된) 쪽
async function events(env, p) {
  const n = 200, w = ['1=1'], b = [], [at, row] = (p.get('before') || '').split('.').map(Number), names = (p.get('act') || '').split(',').filter(a => /^[a-z_]{1,20}$/.test(a)).slice(0, 30);
  if (at && row) { w.push('(at<? OR (at=? AND rowid<?))'); b.push(at, at, row); }
  if (p.get('uid')) { w.push('uid=?'); b.push(p.get('uid')); }
  if (SVC[p.get('svc')]) { w.push('svc=?'); b.push(p.get('svc')); }
  if (names.length) { w.push(`act IN (${names.map(() => '?')})`); b.push(...names); }
  const list = (await env.DB.prepare(`SELECT rowid id,at,uid,svc,act,d,country,lang,dev,os FROM events WHERE ${w.join(' AND ')} ORDER BY at DESC,rowid DESC LIMIT ${n + 1}`).bind(...b).all()).results, more = list.length > n, last = more && list[n - 1];
  return { from: env.ACT_FROM ?? ACT_FROM, list: list.slice(0, n).map(e => ({ ...e, d: e.d ? JSON.parse(e.d) : {} })), next: more ? `${last.at}.${last.id}` : null };
}
async function game(env, svc) {
  if (!SVC[svc] || !SVC[svc].modes) throw new Stop(404, 'none');
  const now = Date.now(), all = async (q, ...b) => (await env.DB.prepare(q).bind(svc, ...b).all()).results, by = c => all(`SELECT ${c} k,COUNT(*) n FROM players WHERE svc=? GROUP BY ${c} ORDER BY n DESC LIMIT 20`);
  const [tot, days, modes, country, lang, dev, os, list] = await Promise.all([
    all('SELECT COUNT(*) players,COALESCE(SUM(starts>0),0) started,COALESCE(SUM(wins>0),0) won,COALESCE(SUM(visits>1),0) again,COALESCE(SUM(sec),0) sec,COALESCE(SUM(visits),0) visits,COALESCE(SUM(starts),0) starts FROM players WHERE svc=?'),
    all('SELECT day,COUNT(*) people,SUM(visits) visits,SUM(starts>0) started,SUM(sec) sec FROM pdays WHERE svc=? AND day>=? GROUP BY day ORDER BY day', kst(now - 89 * DAY)),
    all('SELECT k,SUM(starts) starts,SUM(wins) wins,SUM(losses) losses FROM modes WHERE svc=? GROUP BY k'),
    by('country'), by('lang'), by('dev'), by('os'),
    all('SELECT pid,first,last,country,lang,dev,os,visits,starts,wins,losses,sec FROM players WHERE svc=? ORDER BY last DESC LIMIT 100')]);
  return { today: kst(now), tot: tot[0], days, modes, country, lang, dev, os, list: list.map(p => ({ ...p, pid: p.pid.slice(0, 6) })) };
}

async function route(env, req, put) {
  const u = new URL(req.url), at = req.method + ' ' + u.pathname, svc = svcOf(req);
  if (at === 'GET /health') { await env.DB.prepare('SELECT 1').first(); return { ok: true, at: Date.now() }; }
  if (!svc) throw new Stop(403, 'origin'); // 우리 서비스에서 온 요청만 받는다(쿠키를 빌린 남의 사이트 요청 막기)
  const body = async () => { const t = await req.text(); if (t.length > MAX) throw new Stop(413, 'big'); let d; try { d = JSON.parse(t || '{}'); } catch { throw new Stop(400, 'bad'); } if (!d || typeof d !== 'object') throw new Stop(400, 'bad'); return d; };
  const mine = async () => { const s = await session(env, req); if (!s) throw new Stop(401, 'login'); return s; };
  if (at === 'POST /hit') return hit(env, req, svc, await body());
  if (at === 'POST /event') return acts(env, req, svc, await body());
  if (at === 'POST /me') { // 지금 로그인한 사람. visit 이면 방문으로 센다
    const d = await body(), s = await session(env, req); if (!s) return { user: null, out: !!cookie(req, 'rout') };
    if (d.visit) await visit(env, s.uid, svc, d, req);
    if (Date.now() - s.last > DAY) { await env.DB.prepare('UPDATE sessions SET last=?,exp=? WHERE h=?').bind(Date.now(), Date.now() + KEEP, s.h).run(); put.push(setc('rid', s.t, KEEP / 1000)); }
    return { user: { id: s.uid } };
  }
  if (at === 'POST /logout') { const s = await session(env, req); if (s) await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE h=?').bind(s.h), ...(actOn(env, req) ? [act(env, req, s.uid, svc, 'logout')] : [])]); put.push(setc('rid', '', 0), setc('rout', '1', KEEP / 1000)); return { ok: true }; }
  if (at === 'POST /ticket') { const s = await mine(); return { ticket: await ticket(env, s.sub, svc, 120), id: s.uid }; }
  if (u.pathname === '/save') {
    const s = await mine();
    if (req.method === 'GET') { const r = await env.DB.prepare('SELECT json,at FROM saves WHERE uid=? AND svc=?').bind(s.uid, svc).first(); return { data: r ? JSON.parse(r.json) : null, at: r ? r.at : 0 }; }
    if (req.method === 'PUT') { 
      const d = await body(), q = [env.DB.prepare('INSERT INTO saves(uid,svc,json,at) VALUES(?1,?2,?3,?4) ON CONFLICT(uid,svc) DO UPDATE SET json=?3,at=?4').bind(s.uid, svc, JSON.stringify(d), Date.now())];
      if (actOn(env, req)) { // 달라진 최고 기록만 적는다
        const was = await env.DB.prepare('SELECT json FROM saves WHERE uid=? AND svc=?').bind(s.uid, svc).first(), old = (was && JSON.parse(was.json).best) || {}, best = {};
        for (const k of SVC[svc].modes || []) { const v = d.best && d.best[k]; if (Number.isFinite(v) && v !== old[k]) best[k] = int(v, 0, 1e7); }
        if (!was || JSON.stringify(d) !== was.json) q.push(act(env, req, s.uid, svc, 'save', Object.keys(best).length ? { best } : {}));
      }
      await env.DB.batch(q); return { ok: true };
    }
    if (req.method === 'DELETE') { await env.DB.batch([env.DB.prepare('DELETE FROM saves WHERE uid=? AND svc=?').bind(s.uid, svc), ...(actOn(env, req) ? [act(env, req, s.uid, svc, 'clear')] : [])]); return { ok: true }; }
  }
  // 아래는 레코디시(recordish.com)에서만: 로그인, 계정, 관리자
  if (svc !== 'recordish') throw new Stop(404, 'none');
  if (at === 'POST /link') return link(env, req, await body(), put);
  if (u.pathname === '/account') {
    const c = await firebase(bearer(req)); if (!c) throw new Stop(401, 'login');
    if (req.method === 'GET') return { uses: (await env.DB.prepare('SELECT svc,first,last,visits FROM uses WHERE uid=?').bind(c.sub).all()).results };
    if (req.method === 'DELETE') { await env.DB.batch(['sessions', 'uses', 'days', 'logins', 'saves', 'events', 'accounts'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE uid=?`).bind(c.sub))); put.push(setc('rid', '', 0)); return { ok: true }; }
  }
  if (at === 'POST /account/ticket') { // 계정 삭제 때 Red Sand 기록도 지우기 위한 확인표
    const c = await firebase(bearer(req)); if (!c) throw new Stop(401, 'login');
    const g = c.firebase && c.firebase.identities && c.firebase.identities['google.com'];
    return { ticket: await ticket(env, g && g[0] ? String(g[0]) : 'fb:' + c.sub, 'redsand', 120) };
  }
  if (at === 'GET /admin/overview') { await admin(req); return { ...await overview(env), ticket: await ticket(env, 'admin', 'admin', 600) }; }
  if (at === 'GET /admin/events') { await admin(req); return events(env, u.searchParams); }
  if (at === 'GET /admin/game') { await admin(req); return game(env, u.searchParams.get('svc')); }
  throw new Stop(404, 'none');
}
export default {
  async scheduled(_, env) { await clean(env); },
  async fetch(req, env) {
    const put = [], svc = svcOf(req), h = new Headers({ 'content-type': 'application/json', 'cache-control': 'no-store', vary: 'Origin', 'x-content-type-options': 'nosniff' });
    if (svc) { h.set('access-control-allow-origin', req.headers.get('origin')); h.set('access-control-allow-credentials', 'true'); }
    if (req.method === 'OPTIONS') { h.set('access-control-allow-methods', 'GET,POST,PUT,DELETE'); h.set('access-control-allow-headers', 'authorization,content-type'); h.set('access-control-max-age', '86400'); return new Response(null, { status: 204, headers: h }); }
    let o, status = 200;
    try { o = await route(env, req, put); } catch (e) { status = e instanceof Stop ? e.status : 500; o = { error: e instanceof Stop ? e.message : 'server' }; if (status === 500) console.error(e); }
    if (status === 200) put.forEach(c => h.append('set-cookie', c));
    return new Response(JSON.stringify(o), { status, headers: h });
  },
};
