// normandy.recordish.com: 배포 전용 브랜치 normandy-live 에 있는 게임 파일을 보여 준다. 배포는 bash tools/deploy-game.sh normandy (레코디시 사이트와 따로 올라간다. 최대 6분 안에 바뀐다)
const BR = 'normandy-live', MAP = { '/': ['index.html', 60], '/index.html': ['index.html', 60], '/game.js': ['game.js', 60], '/lib/three.min.js': ['lib/three.min.js', 86400], '/icon.svg': ['icon.svg', 3600], '/favicon.ico': ['icon.svg', 3600] };
const RAW = 'https://raw.githubusercontent.com/recordish/recordish.github.io/' + BR + '/', CDN = 'https://cdn.jsdelivr.net/gh/recordish/recordish.github.io@' + BR + '/';
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', glb: 'model/gltf-binary', hdr: 'application/octet-stream', mp3: 'audio/mpeg', txt: 'text/plain; charset=utf-8' };
// 새 그래픽 화면: us/ 는 미국, gb/ fr/ de/ 는 영국·프랑스·독일(코드와 재료는 us/ 의 것을 함께 쓴다). 파일이 많아 목록 대신 규칙으로 찾는다. 그림·모형·소리는 주소 뒤에 판 번호(?v=)가 붙어 오므로 브라우저에는 오래 두고, 여기서는 5분만 둔다
const us = p => { const m = /^\/(us|gb|fr|de)(\/(index\.html)?)?$/.exec(p); return m ? m[2] ? [m[1] + '/index.html', 60] : 0 : p === '/us/us.js' || p === '/us/eu.js' ? [p.slice(1), 60] : /^\/us\/a\/[\w-]+\.(webp|glb|hdr|mp3|txt)$/.test(p) ? ['us' + p.slice(3), 300, 2592000] : null }
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), m = MAP[u.pathname] || us(u.pathname);
    if (u.protocol === 'http:') { u.protocol = 'https:'; return Response.redirect(u.href, 301); }
    if (m === 0) { u.pathname += '/'; return Response.redirect(u.href, 301); }
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('', { status: 405 });
    if (!m) return new Response('없는 주소입니다', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    const [f, age, keep = age] = m, key = new Request(u.origin + '/_keep/' + f), get = b => fetch(b + f, { cf: { cacheTtlByStatus: { '200-299': age, '300-599': 0 }, cacheEverything: true } }).catch(() => null);
    const send = (body, a) => new Response(body, { headers: { 'content-type': TYPE[f.split('.').pop()], 'cache-control': 'public, max-age=' + a, 'x-content-type-options': 'nosniff' } });
    let r = await get(RAW);
    if (r && r.ok) { // 새로 받은 것은 따로 보관해 두고, GitHub가 응답하지 않을 때 그것을 보여 준다
      if (r.headers.get('cf-cache-status') !== 'HIT') { const c = r.clone(); ctx.waitUntil(c.arrayBuffer().then(b => caches.default.put(key, new Response(b, { headers: { 'cache-control': 'public, max-age=2592000' } })))); }
      return send(r.body, keep);
    }
    r = await caches.default.match(key); if (r) return send(r.body, 60);
    r = await get(CDN); if (r && r.ok) return send(r.body, 60);
    return new Response('잠시 뒤 다시 열어 주세요', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  }
};
