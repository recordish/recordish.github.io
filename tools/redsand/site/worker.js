// redsand.recordish.com: 배포 전용 브랜치 redsand-live 에 있는 게임 파일을 보여 준다. 배포는 bash tools/deploy-game.sh redsand (레코디시 사이트와 따로 올라간다. 최대 6분 안에 바뀐다)
const BR = 'redsand-live', MAP = { '/': ['index.html', 60], '/index.html': ['index.html', 60], '/lib/three.min.js': ['lib/three.min.js', 86400], '/privacy': ['privacy.html', 300], '/privacy.html': ['privacy.html', 300], '/admin': ['admin/index.html', 60], '/admin/': ['admin/index.html', 60], '/title_tall.webp': ['title_tall.webp', 3600], '/title_wide.webp': ['title_wide.webp', 3600], '/icon.svg': ['icon.svg', 3600], '/icon-48.png': ['icon-48.png', 3600], '/icon-180.png': ['icon-180.png', 3600], '/favicon.ico': ['icon-48.png', 3600] };
const RAW = 'https://raw.githubusercontent.com/recordish/recordish.github.io/' + BR + '/', CDN = 'https://cdn.jsdelivr.net/gh/recordish/recordish.github.io@' + BR + '/';
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp' };
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), m = MAP[u.pathname];
    if (u.protocol === 'http:') { u.protocol = 'https:'; return Response.redirect(u.href, 301); }
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('', { status: 405 });
    if (!m) return new Response('없는 주소입니다', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    const [f, age] = m, key = new Request(u.origin + '/_keep/' + f), get = b => fetch(b + f, { cf: { cacheTtlByStatus: { '200-299': age, '300-599': 0 }, cacheEverything: true } }).catch(() => null);
    const send = (body, a) => new Response(body, { headers: { 'content-type': TYPE[f.split('.').pop()], 'cache-control': 'public, max-age=' + a, 'x-content-type-options': 'nosniff' } });
    let r = await get(RAW);
    if (r && r.ok) { // 새로 받은 것은 따로 보관해 두고, GitHub가 응답하지 않을 때 그것을 보여 준다
      if (r.headers.get('cf-cache-status') !== 'HIT') { const c = r.clone(); ctx.waitUntil(c.arrayBuffer().then(b => caches.default.put(key, new Response(b, { headers: { 'cache-control': 'public, max-age=2592000' } })))); }
      return send(r.body, age);
    }
    r = await caches.default.match(key); if (r) return send(r.body, 60);
    r = await get(CDN); if (r && r.ok) return send(r.body, 60);
    return new Response('잠시 뒤 다시 열어 주세요', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  }
};
