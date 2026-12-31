// 장면 사진: node tools/normandy/look/scene.js public/normandy <저장 폴더> pc,port,land [장면,장면] (UI=1이면 단추까지)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path')
const [root, out, sizes = 'pc', only] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true })
const srv = http.createServer((q, r) => { let f = q.url.split('?')[0]; if (f === '/') f = '/index.html'; try { r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' }[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(path.join(root, f))) } catch { r.end() } }).listen(0)
const SZ = { pc: [1280, 720, 0], port: [390, 844, 1], land: [844, 390, 1] }
// 이름: [나라, 단계, x, z, yaw, pit, 앞서 흘려보낼 초, 추가]
const SC = {
  title: [null],
  hsOut: ['GB', 6, 8, -50, -.9, .12, 3], hsIn: ['GB', 6, 42, -35, 0.5, 0, 3], hsIn2: ['GB', 6, 42, -40.5, 3.14, -.1, 3], hsDoor: ['GB', 6, 27, -46, 0, .05, 3], hsRow: ['GB', 6, -20, -51, 1.57, .1, 3],
  mgGB: ['GB', 5, -41, -5, .5, -.08, 3], mgUS: ['US', 23, 97, -13, -.6, -.08, 3], mgDE: ['DE', 11, 3, -14, 2.2, -.1, 2], mgFR: ['FR', 31, 52, -51, -1.57, -.05, 1], mgVil: ['GB', 6, 33, -51, -1.57, -.05, 3],
  // 아홉째 값은 땅에서 띄울 높이(위층), 열째는 찍기 전에 돌릴 코드(돌려준 수만큼 1/60초씩 더 흘려보낸다)
  stair: ['GB', 6, 12, -40, 1.2, .15, 2], up2: ['GB', 6, 9.6, -34.2, 0, -.12, 2, 0, 2.95], upMG: ['GB', 5, 9, -23, 0, .42, 2], upMG2: ['FR', 31, -19, -52, 0, .5, 1], upHold: ['GB', 6, 9.05, -32.8, 3.14, 0, 2, 0, 3.4, 'const n = G.NEST[11]; n.dead = true; G.P.y = n.y; G.mount(G.mgNear()); G.P.pit = -.25; 20'], casIn: ['GB', 6, -52, -47, .5, 0, 2], casOut: ['GB', 6, -64, -47, -2, .05, 2], bkIn: ['GB', 6, -24, -15.3, 3.14, -.02, 2], bkOut: ['GB', 6, -27, -19, -2.6, 0, 2],
  boom1: ['GB', 6, 0, -44, 0, -.05, 2, 0, 0, 'G.boom(0, -52, .8); 5'], boom2: ['GB', 6, 0, -44, 0, -.05, 2, 0, 0, 'G.boom(0, -52, .8); 14'], boom3: ['GB', 6, 0, -44, 0, -.05, 2, 0, 0, 'G.boom(0, -52, .8); 40'], boom4: ['GB', 6, 0, -44, 0, -.05, 2, 0, 0, 'G.boom(0, -52, .8); 150'],
  mgHold: ['GB', 6, 9, -11, 0, 0, 2, 0, 0, 'G.NEST[5].dead = true; G.mount(G.mgNear()); G.P.yaw = 3.14; 20'], amg: ['GB', 5, 3, -3, .6, -.1, 6],
  boatUS: ['US', 0, 0, 0, 0, 0, 5], boatGB: ['GB', 0, 0, 0, .35, -.08, 5], boatFR: ['FR', 0, 0, 0, -.25, 0, 9],
  boatout: ['GB', 1, 6, 92, -2.4, -.05, 4], beach: ['GB', 1, 2, 80, .15, 0, 8], sand: ['GB', 1, -4, 40, .3, -.35, 3], sea: ['GB', 1, 0, 60, 3.0, -.05, 3], wall: ['GB', 2, -6, 3, -1.2, -.05, 3],
  cliff: ['US', 21, 92, 30, 0, .15, 6], cliffnear: ['US', 21, 90, 13, .3, .3, 3], clifftop: ['US', 23, 92, -3, 0, -.05, 3], battery: ['US', 24, 98, -48, 2.6, 0, 3], capeside: ['GB', 1, 40, 60, -.9, .03, 3],
  gap: ['GB', 5, 0, 3, 0, -.05, 3], edgeE: ['GB', 1, 46, 40, -1.2, -.02, 3], edgeW: ['GB', 1, -50, 20, 1.2, 0, 3], edgeN: ['GB', 6, 48, -20, -1.4, 0, 3], edgeS: ['GB', 6, 0, -98, 0, 0, 3], edgeSea: ['GB', 1, 0, 90, Math.PI, 0, 3], edgeDE: ['DE', 11, 3, -14, Math.PI, -.15, 2], edgeFR: ['FR', 31, -72, -50, .6, 0, 1], edgeFR2: ['FR', 31, 46, -85, -1.3, 0, 1], frbeach: ['FR', 31, 0, 0, 3.14, 0, 1], edgeUS: ['US', 23, 106, -20, -1.2, 0, 3],
  dune: ['GB', 5, 0, -7, .5, 0, 3], village: ['GB', 6, 0, -24, 0, .05, 3], lane: ['FR', 7, 3, -51, 1.4, .02, 3], tank: ['FR', 7, 1, -17, -.5, -.1, 3],
  fr0: ['FR', 0], fr1: ['FR', 0, 0, 0, 0, 0, 0, 'fr1'], fr2: ['FR', 0, 0, 0, 0, 0, 0, 'fr2'], aim: ['GB', 1, -4, 40, .3, -.02, 1, 'aim'], trench: ['DE', 11, 0, -17, Math.PI, -.03, 12], face: ['GB', 1, 0, 50, 0, 0, 1, 'face'], faceUS: ['US', 21, 94, 19, 0, 0, 1, 'face'], faceDE: ['DE', 11, 0, -17, Math.PI, 0, 1, 'faceDE'] }
;(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--ignore-gpu-blocklist'] }), names = only ? only.split(',') : Object.keys(SC)
  const jobs = sizes.split(',').flatMap(s => names.map(n => [s, n])); const work = async () => { for (let j; j = jobs.shift();) { const [s, n] = j, [w, h, t] = SZ[s], c = SC[n]
    const x = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!t, deviceScaleFactor: 1 }), p = await x.newPage(); p.on('pageerror', e => console.log('오류', n, e.message)); p.setDefaultTimeout(240000); p.on('console', m => /error|THREE/i.test(m.text()) && console.log(n, m.text().slice(0, 600)))
    await p.addInitScript(() => { let s = 7; Math.random = () => (s = s * 16807 % 2147483647) / 2147483647; localStorage.normandy_lang = 'ko' })
    await p.goto(`http://localhost:${srv.address().port}/${t ? '?touch' : ''}`); await p.waitForFunction('window.G')
    if (c[0]) { await p.evaluate(k => { G.manual(true); G.nation(k); G.begin() }, c[0]); await p.waitForTimeout(1300) } else await p.evaluate(() => { G.manual(true) })
    const i = await p.evaluate(([k, st, x, z, yaw, pit, sec, ex, dy, js]) => {
      const g = window.G, P = g.P, S = g.G; S.god = 1
      if (!k) { for (let i = 0; i < 60; i++) g.step(1 / 30) } else {
        if (st) { if (k !== 'DE') { S.boat = S.b1; for (const s of g.SQ) { s.out = true; s.w = .3; s.x = x + (g.SQ.indexOf(s) - 5) * 1.6; s.z = z - 5 - g.SQ.indexOf(s) % 4 * 3; s.tx = s.x; s.tz = s.z - 4 } } g.stage(st) }
        const put = () => { if (st) { P.x = x; P.z = z; P.y = g.H(x, z) + (dy || 0); P.vx = P.vz = 0 } P.yaw = yaw; P.pit = pit }
        for (let i = 0; i < sec * 30; i++) { put(); g.step(1 / 30) }
        if (ex && ex.startsWith('fr')) { const [X, Z, yw] = ex === 'fr1' ? [-8, -84, 0.6] : [-44, -66, 0.9]; P.x = X; P.z = Z; P.yaw = Math.PI + yw; for (let i = 0; i < 60; i++) { P.x = X; P.z = Z; g.step(1 / 30) } } else if (ex === 'aim') { P.aim = true; for (let i = 0; i < 30; i++) g.step(1 / 30) } else if (ex) { const L = ex === 'face' ? g.SQ : g.EN, dz = Math.cos(yaw), y0 = L.slice(0, 4); y0.forEach((s, i) => { const X = x + (i - 1.5) * .8 * dz, Z = z - (1.7 + i % 2 * .5) * dz; s.g.visible = true; s.g.position.set(X, g.H(X, Z), Z); s.fall=0; s.g.rotation.set(0, (dz > 0 ? Math.PI : 0) + (i - 1.5) * .35, 0) }); put(); P.pit = -.03; P.y = g.H(x, z) }
      }
      if (js) { const n = (0, eval)(js); for (let i = 0; i < (n || 0); i++) g.step(1 / 60) } g.draw(); return g.info() }, c)
    if (!process.env.NOSHOT) await p.evaluate(() => { document.querySelectorAll('#say,#fade').forEach(e => e.style.visibility = 'hidden') })
    const d = await p.evaluate(() => { G.draw(); return document.querySelector('#c').toDataURL('image/jpeg', .9) }); if (process.env.UI || n === 'title') await p.screenshot({ path: `${out}/${n}-${s}.jpg`, type: 'jpeg', quality: 88 }); else fs.writeFileSync(`${out}/${n}-${s}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log(s, n, JSON.stringify(i)); await x.close() } }
  await Promise.all([work(), work(), work(), work()]); await b.close(); srv.close(); process.exit() })()
