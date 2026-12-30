// normandy.recordish.com: recordish.com/normandy/ 를 그대로 보여 준다. 게임을 배포하면 1분 안에 여기도 바뀐다.
const SRC = 'https://recordish.com/normandy', MAP = { '/': ['/', 60], '/index.html': ['/', 60], '/game.js': ['/game.js', 60], '/lib/three.min.js': ['/lib/three.min.js', 86400], '/icon.svg': ['/icon.svg', 3600], '/favicon.ico': ['/icon.svg', 3600] };
export default {
  async fetch(req) {
    const u = new URL(req.url), m = MAP[u.pathname];
    if (u.protocol === 'http:') { u.protocol = 'https:'; return Response.redirect(u.href, 301); }
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('', { status: 405 });
    if (!m) return new Response('없는 주소입니다', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    const r = await fetch(SRC + m[0], { cf: { cacheTtlByStatus: { '200-299': m[1], '300-599': 0 }, cacheEverything: true } });
    if (!r.ok) return new Response('잠시 뒤 다시 열어 주세요', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    return new Response(r.body, { headers: { 'content-type': r.headers.get('content-type'), 'cache-control': 'public, max-age=' + m[1], 'x-content-type-options': 'nosniff' } });
  }
};
