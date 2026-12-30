// 자동 플레이: 장애물 뒤에 숨었다 달리는 사람(careful)과 그냥 달리는 사람(rush)이 끝까지 갈 수 있는지 본다.
// 독일은 쏘지 않고 숨기만 하면 져야 맞고, 미국은 쏘지 않고 달리기만 하면 증원에 져도 정상이다.
// node tools/normandy/play.js   (실제 주소는 U=https://normandy.recordish.com/)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path')
const root = path.join(__dirname, '../../public/normandy'), PORT = 8124, U = process.env.U || `http://localhost:${PORT}/`
const srv = http.createServer((q, r) => { let f = q.url.split('?')[0]; if (f === '/') f = '/index.html'; try { const b = fs.readFileSync(path.join(root, f)); r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' }[path.extname(f)] || 'text/plain' }); r.end(b) } catch { r.writeHead(404); r.end() } }).listen(PORT)
const bot = async careful => {
  const g = window.G, P = g.P, D = 1 / 30, log = []; let t = 0, st = -1, last = 0, stuck = 0, side = 1
  const go = (x, z) => { P.yaw = Math.atan2(-(x - P.x), -(z - P.z)) + (stuck > 0 ? side * 1.2 : 0); g.K.add('KeyW') }, stop = () => g.K.delete('KeyW')
  let hx = [], cov = null
  while (t < 900 && g.mode !== 'end') {
    const S = g.G; if (g.mode === 'dead') { log.push(`죽음 단계${S.stage} z=${P.z.toFixed(0)}`); g.revive(); cov = null; if (S.deaths > 25) break }
    if (S.stage !== st) { log.push(`단계${S.stage} ${(t - last).toFixed(0)}초`); last = t; st = S.stage }
    const on = g.NEST.some(n => n.on); g.act(false); if (careful && g.canB()) g.cover(); if (careful && g.canS() && on && P.z < 60 && Math.random() < .02) { P.yaw = 0; P.pit = .1; g.step(.001); g.smoke() }
    if (S.stage === 11) { stop(); P.cr = P.hp < 60 || P.rl > 0 || (t % 4 < 1.6); const e = g.SQ.filter(s => !s.dead && !g.blocked({ x: P.x, y: P.y + 1.6, z: P.z }, { x: s.x, y: g.H(s.x, s.z) + 1, z: s.z })).sort((a, b) => a.z - b.z)[0]; if (e && !P.cr && P.eye > 1.5) { P.aim = true; P.yaw = Math.atan2(-(e.x - P.x), -(e.z - P.z)); P.pit = Math.atan2(g.H(e.x, e.z) + (e.run ? 1.15 : .73) - P.y - P.eye, Math.hypot(e.x - P.x, e.z - P.z)) + (Math.random() - .5) * .012; g.step(.001); if (careful && Math.random() < .05) g.fire() } }
    if (S.stage === 1) { if (careful) { if (P.safe && on) { stop(); P.cr = true } else { P.cr = !P.safe && on && false; if (!cov || Math.hypot(cov[0] - P.x, cov[1] - P.z) < .6) { let b = null, bd = 99; for (const o of g.COV) { const z = o[1] + o[2] + (o[2] > 1.5 ? 1.6 : .5), dz = P.z - z; if (dz < 3) continue; const q = Math.hypot(o[0] - P.x, dz); if (q < bd && Math.abs(o[0]) < 30) { bd = q; b = [o[0], z] } } cov = P.z < 18 || !b ? [6, 3] : b } if (on && Math.hypot(cov[0] - P.x, cov[1] - P.z) < 1) { stop(); P.cr = true } else if (!on || !P.safe) go(...cov) } } else go(6, 3) }
    if (S.stage === 2) { P.cr = false; go(6.5, 3.2); if (Math.hypot(P.x - 6.5, P.z - 3.2) < 1.5) { stop(); g.act(true) } }
    if (S.stage === 3) { P.cr = false; if (P.z > .5 && Math.abs(P.x) > 2) go(1, 3); else if (P.z > -2.6) go(0, -3.5); else { stop(); g.act(true) } }
    if (S.stage === 4) { if (P.z < 1.5) go(0, 3); else if (P.x < 8) go(9, 3); else stop() }
    if (S.stage === 5) { const n = g.NEST.filter(n => !n.dead).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]; const e = g.EN.find(e => !e.dead && e.up && Math.hypot(e.x - P.x, e.z - P.z) < 30)
      if (P.z > -7) { if (P.z > .5 && Math.abs(P.x) > 2) go(0, 3); else go(0, -8) } else if (e && careful && Math.random() < .5) { stop(); P.yaw = Math.atan2(-(e.x - P.x), -(e.z - P.z)); P.pit = Math.atan2(e.y + 1.2 - P.y - P.eye, Math.hypot(e.x - P.x, e.z - P.z)); g.step(.001); if (Math.random() < .12) g.fire() } else if (P.z > n.z - 3.2) { const wx = n.x + (P.x > n.x ? 5 : -5); if (P.z > n.z - 1 && Math.abs(P.x - n.x) < 4.5) go(wx, n.z + 1); else go(P.z > n.z - 3 ? wx : n.x, n.z - 4) } else if (Math.hypot(P.x - n.x, P.z - n.z + 3.8) > .8) go(n.x, n.z - 3.8); else { stop(); g.act(true) } }
    const e7 = (S.stage > 6 && S.stage < 10 || S.stage > 22) && careful && g.EN.find(e => !e.dead && e.up && Math.hypot(e.x - P.x, e.z - P.z) < 26 && !g.blocked({ x: P.x, y: P.y + 1.6, z: P.z }, { x: e.x, y: e.y + 1.4, z: e.z }))
    if (e7) { stop(); P.yaw = Math.atan2(-(e7.x - P.x), -(e7.z - P.z)); P.pit = Math.atan2(e7.y + 1.2 - P.y - P.eye, Math.hypot(e7.x - P.x, e7.z - P.z)); P.aim = true; g.step(.001); if (Math.random() < .08) g.fire() } else P.aim = false
    if (S.stage === 6) { if (P.z > -20 && Math.abs(P.x) > 4) go(0, -24); else if (Math.hypot(P.x, P.z + 51) > 3) go(0, -51); else { stop(); g.act(true) } }
    if (S.stage === 7 && !e7) { if (P.z > .5 && Math.abs(P.x) > 2) go(0, 3); else if (P.z > -12) go(0, -13); else if (Math.hypot(P.x - g.TC[0], P.z - g.TC[1]) > 4.6) go(g.TC[0], g.TC[1]); else { stop(); g.act(true) } }
    if (S.stage === 8 && !e7) { const tx = g.TC[1] < -48 ? g.TC[0] + 4 : g.TC[0], tz = g.TC[1] < -48 ? g.TC[1] : g.TC[1] + 4.5; P.cr = false; if (Math.hypot(P.x - tx, P.z - tz) > 1.5) go(tx, tz); else stop() }
    if (S.stage === 21) { const c = g.COV.filter(o => o[0] > 78 && o[0] < 108 && o[1] > 11 && o[1] < P.z - 3).sort((a, b) => Math.hypot(a[0] - P.x, a[1] - P.z) - Math.hypot(b[0] - P.x, b[1] - P.z))[0]; if (careful && on && P.safe) { stop(); P.cr = true } else { P.cr = false; if (careful && c) go(c[0], c[1] + c[2] + .4); else go(92, 7.6) } }
    if (S.stage === 22) { P.cr = false; if (S.climb) { P.yaw = 0; g.K.add('KeyW') } else if (Math.hypot(P.x - 92, P.z - 7.6) > .9) go(92, 7.6); else { stop(); g.act(true) } }
    if (S.stage === 23 && !e7) go(92, -29)
    if (S.stage === 24 && !e7) { const q = g.HG.find((q, i) => !S.guns[i]); if (P.z > -38 && Math.abs(P.x - 92) < 8 && P.z < -26) { if (Math.abs(P.x - 92) < 6 && P.z < -26.4) go(92, -25); else go(101, -25.6) } else if (P.z > -39) { if (P.x < 100) go(102, -25); else go(102, -42) } else if (P.z > -57) go(92, -59); else if (P.z > -62) go(92, -65); else if (Math.hypot(P.x - q.x, P.z - q.z) > 2.8) go(q.x, q.z); else { stop(); g.act(true) } }
    if (S.stage === 25 && !e7) { if (P.z < -62) { if (Math.abs(P.x - 92) > 2) go(92, -65); else go(92, -57) } else if (P.z < -38) { if (P.x < 100) go(102, -42); else go(102, -36) } else if (P.z < -26 && P.x > 99) go(101, -24); else if (Math.hypot(P.x - 92, P.z + 26) > 2.4) go(92, -25.5); else { stop(); g.act(true) } }
    if (S.stage === 9 && !e7) { if (P.x > -14) go(-14, -54.5); else if (Math.hypot(P.x + 40.5, P.z + 51) > 3) go(-40.5, -51); else { stop(); g.act(true) } }
    g.step(D); t += D; hx.push([P.x, P.z]); if (hx.length > 40) { const o = hx.shift(); if (g.K.has('KeyW') && S.stage && stuck <= 0 && Math.hypot(o[0] - P.x, o[1] - P.z) < .5) { stuck = .7; side = -side; hx = [] } } stuck -= D
  }
  return [g.mode + (g.G.lost ? ' 패배' : ''), `${t.toFixed(0)}초`, `죽음 ${g.G.deaths}`, `맞힘 ${g.G.downs}`, `남은 사람 ${g.alive() + 1}`, log.join(' / ')].join(' | ')
}
;(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--ignore-gpu-blocklist'] }); let bad = 0
  await Promise.all([['US', true], ['US', false], ['GB', true], ['GB', false], ['FR', true], ['FR', false], ['DE', true], ['DE', false]].map(async ([k, c]) => { const p = await b.newPage({ viewport: { width: 320, height: 200 } }); p.on('pageerror', e => { bad = 1; console.log('오류', e.stack) }); await p.goto(U); await p.waitForFunction('window.G'); await p.evaluate(k => { window.G.manual(true); window.G.nation(k); window.G.begin() }, k); await p.waitForTimeout(1500); const r = await p.evaluate(`(${bot})(${c})`); if (!r.startsWith('end') || (k === 'US' && !c ? false : r.includes('패배') !== (k === 'DE' && !c))) bad = 1; console.log(k, c ? '숨는 사람' : '달리는 사람', r) }))
  await b.close(); srv.close(); console.log(bad ? '실패' : '모두 통과'); process.exit(bad)
})()
