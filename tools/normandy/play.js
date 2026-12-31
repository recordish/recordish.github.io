// 자동 플레이: 장애물 뒤에 숨었다 달리는 사람(careful)과 그냥 달리는 사람(rush)이 끝까지 갈 수 있는지 본다.
// 독일은 쏘지 않고 숨기만 하면 져야 맞고, 미국은 증원에, 프랑스는 들켜서, 영국은 바깥 기관총에 져도 달리기만 하면 정상이다.
// node tools/normandy/play.js   (나라만 고르려면 N=FR,FR / 실제 주소는 U=https://normandy.recordish.com/)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path')
const root = path.join(__dirname, '../../public/normandy'), PORT = +process.env.PORT || 8124, U = process.env.U || `http://localhost:${PORT}/`
const srv = http.createServer((q, r) => { let f = q.url.split('?')[0]; if (f === '/') f = '/index.html'; try { const b = fs.readFileSync(path.join(root, f)); r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' }[path.extname(f)] || 'text/plain' }); r.end(b) } catch { r.writeHead(404); r.end() } }).listen(PORT)
const bot = async careful => {
  const g = window.G, P = g.P, D = 1 / 30, log = []; let t = 0, st = -1, last = 0, stuck = 0, side = 1
  const go = (x, z) => { P.yaw = Math.atan2(-(x - P.x), -(z - P.z)) + (stuck > 0 ? side * 1.2 : 0); g.K.add('ArrowUp') }, stop = () => g.K.delete('ArrowUp')
  let hx = [], cov = null, ct = 0 // 8초 넘게 못 닿은 엄폐물은 버리고 다음으로 간다
  while (t < 900 && g.mode !== 'end') {
    const S = g.G; if (g.mode === 'dead') { log.push(`죽음 단계${S.stage} z=${P.z.toFixed(0)}`); g.revive(); cov = null; if (S.deaths > 25) break }
    if (S.stage !== st) { log.push(`단계${S.stage} ${(t - last).toFixed(0)}초`); last = t; st = S.stage }
    const on = g.NEST.some(n => n.on); g.act(false); if (careful && g.canB()) g.cover(); if (careful && g.canS() && on && P.z < 60 && Math.random() < .02) { P.yaw = 0; P.pit = .1; g.step(.001); g.smoke() }
    if (S.stage === 11) { stop(); P.cr = P.hp < 60 || P.rl > 0 || (t % 4 < 1.6); const e = g.SQ.filter(s => !s.dead && !g.blocked({ x: P.x, y: P.y + 1.6, z: P.z }, { x: s.x, y: g.H(s.x, s.z) + 1, z: s.z })).sort((a, b) => a.z - b.z)[0]; if (e && !P.cr && P.eye > 1.5) { P.aim = true; P.yaw = Math.atan2(-(e.x - P.x), -(e.z - P.z)); P.pit = Math.atan2(g.H(e.x, e.z) + (e.run ? 1.15 : .73) - P.y - P.eye, Math.hypot(e.x - P.x, e.z - P.z)) + (Math.random() - .5) * .012; g.step(.001); if (careful && Math.random() < .05) g.fire() } }
    if (S.stage === 1) { if (careful) { if (P.safe && on) { stop(); P.cr = true } else { P.cr = !P.safe && on && false; if (!cov || Math.hypot(cov[0] - P.x, cov[1] - P.z) < .6 || t - ct > 8 && !on) { ct = t; let b = null, bd = 99; for (const o of g.COV) { const z = o[1] + o[2] + (o[2] > 1.5 ? 1.6 : .5), dz = P.z - z; if (dz < 3) continue; const q = Math.hypot(o[0] - P.x, dz); if (q < bd && Math.abs(o[0]) < 30) { bd = q; b = [o[0], z] } } cov = P.z < 18 || !b ? [6, 3] : b } if (on && Math.hypot(cov[0] - P.x, cov[1] - P.z) < 1) { stop(); P.cr = true } else if (!on || !P.safe) go(...cov) } } else go(6, 3) }
    if (S.stage === 2) { P.cr = false; go(6.5, 3.2); if (Math.hypot(P.x - 6.5, P.z - 3.2) < 1.5) { stop(); g.act(true) } }
    if (S.stage === 3) { P.cr = false; if (P.z > .5 && Math.abs(P.x) > 2) go(1, 3); else if (P.z > -2.6) go(0, -3.5); else { stop(); g.act(true) } }
    if (S.stage === 4) { if (P.z < 1.5) go(0, 3); else if (P.x < 8) go(9, 3); else stop() }
    if (S.stage === 5) { const n = g.NEST.filter(n => !n.dead && !n.m && n.g < 2).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]; const mg = g.NEST.find(n => !n.dead && n.m && Math.hypot(n.x - P.x, n.z - P.z) < 45 && !g.blocked({ x: P.x, y: P.y + 1.6, z: P.z }, n.gun)), e = mg ? { x: mg.gun.x, z: mg.gun.z, y: mg.gun.y - 1.2 } : g.EN.find(e => !e.dead && e.up && Math.hypot(e.x - P.x, e.z - P.z) < 30) // 바깥 기관총은 사수를 쏜다
      if (P.z > -7) { if (P.z > .5 && Math.abs(P.x) > 2) go(0, 3); else go(0, -8) } else if (e && careful && Math.random() < .5) { stop(); P.yaw = Math.atan2(-(e.x - P.x), -(e.z - P.z)); P.pit = Math.atan2(e.y + 1.2 - P.y - P.eye, Math.hypot(e.x - P.x, e.z - P.z)); g.step(.001); if (Math.random() < .12) g.fire() } else if (P.z > n.z - 3.2) { const wx = n.x + (P.x > n.x ? 5 : -5); if (P.z > n.z - 1 && Math.abs(P.x - n.x) < 4.5) go(wx, n.z + 1); else go(P.z > n.z - 3 ? wx : n.x, n.z - 4) } else if (Math.hypot(P.x - n.x, P.z - n.z + 3.8) > .8) go(n.x, n.z - 3.8); else { stop(); g.act(true) } }
    const e7 = S.stage > 22 && S.stage < 30 && careful && g.EN.find(e => !e.dead && e.up && Math.hypot(e.x - P.x, e.z - P.z) < 26 && !g.blocked({ x: P.x, y: P.y + 1.6, z: P.z }, { x: e.x, y: e.y + 1.4, z: e.z }))
    if (e7) { stop(); P.yaw = Math.atan2(-(e7.x - P.x), -(e7.z - P.z)); P.pit = Math.atan2(e7.y + 1.2 - P.y - P.eye, Math.hypot(e7.x - P.x, e7.z - P.z)); P.aim = true; g.step(.001); if (Math.random() < .08) g.fire() } else P.aim = false
    if (S.stage === 6) { if (P.z > -30 && Math.abs(P.x) > 4) go(0, -24); else if (Math.hypot(P.x, P.z + 51) > 3) go(0, -51); else { stop(); g.act(true) } }
    if (S.stage > 30 && S.stage < 38) { // 잠입: 숙여서 길을 따라가다 초병이 이쪽을 보면 멈추고, 등을 보이면 다가가 제압한다
      const R = [[25, -76.8], [18, -76.3], [12.5, -76.3], [5, -75], [-1, -74.4], [-3, -79], [-11, -76.5], [-15, -75], [-24, -74.5], [-31, -72.6], [-33, -78], [-46, -76], [-51, -74], [-61.5, -73], [-61.2, -60], [-61, -51]]
      const live = g.EN.filter(e => !e.dead && Math.hypot(e.x - P.x, e.z - P.z) < 20 && !g.blocked({ x: P.x, y: P.y + 1.5, z: P.z }, { x: e.x, y: e.y + 1.4, z: e.z })).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z)), e = live[0], d = e ? Math.hypot(e.x - P.x, e.z - P.z) : 99, back = e && Math.abs(g.turn(e.face, P.x - e.x, P.z - e.z)) > 1.2
      while (S.ri === undefined || S.ri < R.length - 1 && Math.hypot(R[S.ri][0] - P.x, R[S.ri][1] - P.z) < 1) S.ri = (S.ri ?? -1) + 1
      if (S.deaths !== S.rd) { S.rd = S.deaths; if (S.ri > 0) S.ri = R.map((q, i) => [Math.hypot(q[0] - P.x, q[1] - P.z), i]).sort((a, b) => a[0] - b[0])[0][1] }
      P.cr = careful
      if (careful && S.al > 0 && e) { stop(); P.aim = true; P.yaw = Math.atan2(-(e.x - P.x), -(e.z - P.z)); P.pit = Math.atan2(e.y + 1.1 - P.y - P.eye, d); g.step(.001); if (Math.random() < .08) g.fire() }
      else if (careful && e && S.stage < 35 && d < 13 && !back) stop()
      else if (careful && e && S.stage < 35 && d < 11 && back) { if (d < 1.9) { stop(); g.act(true) } else go(e.x, e.z) }
      else if (S.stage === 33 && Math.hypot(P.x - g.PH[0], P.z - g.PH[1]) < 1.8 || S.stage === 34 && Math.hypot(P.x - g.SAT[0], P.z - g.SAT[1]) < 1.9) { stop(); g.act(true) }
      else if (S.stage === 33) go(...g.PH)
      else if (S.stage === 32 && g.EN[2] && !g.EN[2].dead && P.x < -22) { go(g.EN[2].x, g.EN[2].z); if (Math.hypot(P.x - g.EN[2].x, P.z - g.EN[2].z) < 1.9) { stop(); g.act(true) } }
      else if (S.stage > 34) { P.cr = false; if (Math.hypot(P.x + 60, P.z + 68) > 2.5) go(-60, -68); else { stop(); if (S.stage === 36) g.act(true) } }
      else go(...R[S.ri])
    }
    if (S.stage === 21) { const c = g.COV.filter(o => o[0] > 78 && o[0] < 108 && o[1] > 11 && o[1] < P.z - 3).sort((a, b) => Math.hypot(a[0] - P.x, a[1] - P.z) - Math.hypot(b[0] - P.x, b[1] - P.z))[0]; if (careful && on && P.safe) { stop(); P.cr = true } else { P.cr = false; if (careful && c) go(c[0], c[1] + c[2] + .4); else go(92, 7.6) } }
    if (S.stage === 22) { P.cr = false; if (S.climb) { P.yaw = 0; g.K.add('ArrowUp') } else if (Math.hypot(P.x - 92, P.z - 7.6) > .9) go(92, 7.6); else { stop(); g.act(true) } }
    if (S.stage === 23 && !e7) go(92, -29)
    if (S.stage === 24 && !e7) { const q = g.HG.find((q, i) => !S.guns[i]); if (P.z > -38 && Math.abs(P.x - 92) < 8 && P.z < -26) { if (Math.abs(P.x - 92) < 6 && P.z < -26.4) go(92, -25); else go(101, -25.6) } else if (P.z > -39) { if (P.x < 100) go(102, -25); else go(102, -42) } else if (P.z > -57) go(92, -59); else if (P.z > -62) go(92, -65); else if (Math.hypot(P.x - q.x, P.z - q.z) > 2.8) go(q.x, q.z); else { stop(); g.act(true) } }
    if (S.stage === 25 && !e7) { if (P.z < -62) { if (Math.abs(P.x - 92) > 2) go(92, -65); else go(92, -57) } else if (P.z < -38) { if (P.x < 100) go(102, -42); else go(102, -36) } else if (P.z < -26 && P.x > 99) go(101, -24); else if (Math.hypot(P.x - 92, P.z + 26) > 2.4) go(92, -25.5); else { stop(); g.act(true) } }
    g.step(D); t += D; hx.push([P.x, P.z]); if (hx.length > 40) { const o = hx.shift(); if (g.K.has('ArrowUp') && S.stage && stuck <= 0 && Math.hypot(o[0] - P.x, o[1] - P.z) < .5) { stuck = .7; side = -side; hx = [] } } stuck -= D
  }
  return [g.mode + (g.G.lost ? ' 패배' : ''), `${t.toFixed(0)}초`, `죽음 ${g.G.deaths}`, `맞힘 ${g.G.downs}`, `남은 사람 ${g.alive() + 1}`, log.join(' / ')].join(' | ')
}
;(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--ignore-gpu-blocklist'] }); let bad = 0, idle = [] // 독일 편에서 숨기만 한 결과: 운이 있어 두 번 돌리고, 두 번 다 이기면 실패로 본다
  await Promise.all((process.env.N ? process.env.N.split(',').flatMap(k => k === 'DE' ? [[k, true], [k, false], [k, false]] : [[k, true], [k, false]]) : [['US', true], ['US', false], ['GB', true], ['GB', false], ['FR', true], ['FR', false], ['DE', true], ['DE', false], ['DE', false]]).map(async ([k, c]) => { const p = await b.newPage({ viewport: { width: 320, height: 200 } }); p.on('pageerror', e => { bad = 1; console.log('오류', e.stack) }); p.setDefaultTimeout(240000); await p.goto(U); await p.waitForFunction('window.G', null, { timeout: 240000 }); await p.evaluate(k => { window.G.manual(true); window.G.nation(k); window.G.begin() }, k); await p.waitForTimeout(1500); const r = await p.evaluate(`(${bot})(${c})`); if (!r.startsWith('end') || (k !== 'DE' && !c ? false : k === 'DE' && !c ? (idle.push(!r.includes('패배')), false) : r.includes('패배'))) bad = 1; console.log(k, c ? '숨는 사람' : '달리는 사람', r) }))
  if (idle.length > 1 && idle.every(Boolean)) bad = 1; await b.close(); srv.close(); console.log(bad ? '실패' : '모두 통과'); process.exit(bad)
})()
