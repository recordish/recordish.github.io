// 시험용: 가짜 D1(node:sqlite), 가짜 Firebase 열쇠·Firestore, Worker 불러오기
const fs = require('fs'), path = require('path'), C = require('crypto'), { DatabaseSync } = require('node:sqlite');
const load = async f => (await import('data:text/javascript;base64,' + fs.readFileSync(path.join(__dirname, f)).toString('base64'))).default;
exports.d1 = () => {
  const q = new DatabaseSync(':memory:'); q.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  const st = (s, b = []) => ({ bind: (...a) => st(s, a), exec() { if (b.some(v => v === undefined)) throw Error('undefined 값: ' + s); return /\?\d/.test(s) ? q.prepare(s).all(Object.fromEntries(b.map((v, i) => ['?' + (i + 1), v]))) : q.prepare(s).all(...b); }, async run() { return { results: this.exec() }; }, async all() { return { results: this.exec().map(r => ({ ...r })) }; }, async first() { const r = this.exec()[0]; return r ? { ...r } : null; } });
  return { q, prepare: s => st(s), batch: async a => { q.exec('BEGIN'); try { const r = a.map(x => x.exec()); q.exec('COMMIT'); return r; } catch (e) { q.exec('ROLLBACK'); throw e; } } };
};
const k = C.generateKeyPairSync('rsa', { modulusLength: 2048 }), b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
exports.jwt = (o = {}, key = k.privateKey) => { const uid = o.sub || 'u1', h = b({ alg: 'RS256', kid: 'k' }) + '.' + b({ aud: 'recordish', iss: 'https://securetoken.google.com/recordish', exp: Date.now() / 1e3 + 600, sub: uid, firebase: { sign_in_provider: 'google.com', identities: { 'google.com': ['g-' + uid] } }, ...o }); return h + '.' + C.sign('RSA-SHA256', Buffer.from(h), key).toString('base64url'); };
exports.other = () => C.generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
exports.docs = new Set(['admins/boss']); exports.firestoreDown = { on: false };
exports.fetch = async (u, o = {}) => {
  u = String(u); if (u.includes('/jwk/')) return Response.json({ keys: [{ ...k.publicKey.export({ format: 'jwk' }), kid: 'k' }] });
  const m = u.match(/documents\/(.+)$/); if (!m) throw Error('모르는 주소 ' + u); if (exports.firestoreDown.on) return new Response('', { status: 503 });
  const uid = JSON.parse(Buffer.from(o.headers.authorization.split('.')[1], 'base64url')).sub; if (!m[1].endsWith('/' + uid)) return new Response('', { status: 403 });
  return new Response('{}', { status: exports.docs.has(m[1]) ? 200 : 404 });
};
exports.id = () => load('worker.js'); exports.save = () => load('../redsand/save/worker.js'); exports.log = () => load('../redsand/log/worker.js');
exports.kv = () => { const m = new Map(); return { m, get: async (q, t) => Array.isArray(q) ? new Map(q.map(x => [x, m.has(x) ? JSON.parse(m.get(x)) : null])) : m.has(q) ? (t === 'json' ? JSON.parse(m.get(q)) : m.get(q)) : null, put: async (a, v) => void m.set(a, v), delete: async a => void m.delete(a), list: async () => ({ keys: [...m.keys()].map(name => ({ name })), list_complete: true }) }; };
