// 언어 시험: 12개 언어의 글이 빠짐없는지, 기기 언어대로 뜨는지, 언어 창으로 바뀌고 남는지, 글이 화면·단추 밖으로 넘치지 않는지 본다
// 나눠서 돌리기: LOC=fr,vi PORT=8131 node …
// node tools/normandy/lang.js   (사진은 OUT 폴더, 없으면 임시 폴더에 nl_<언어>_*.png)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path')
const root = path.join(__dirname, '../../public/normandy'), PORT = +process.env.PORT || 8125, O = (process.env.OUT || require('os').tmpdir()) + '/'
const src = fs.readFileSync(root + '/game.js', 'utf8'), a = src.indexOf('const TX = {'), TX = new Function(src.slice(a, src.indexOf('// 나라: 총', a)) + ';return TX')()
const ALL = ['en', 'ko', 'ja', 'es', 'pt', 'id', 'de', 'it', 'th', 'sv', 'fr', 'vi']; let bad = 0
const ok = (n, v, x = '') => { if (!v) bad++; if (!v || process.env.V) console.log(v ? 'ok  ' : 'FAIL', n, x) }
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => typeof v === 'object' ? flat(v, p + k + '.') : [[p + k, v]])
const base = flat(TX.en), nums = s => (s.match(/\d+/g) || []).join()
ok('언어 12개', ALL.every(l => TX[l]) && Object.keys(TX).length === 12)
for (const l of ALL) { const m = new Map(flat(TX[l])); for (const [k, v] of base) { const w = m.get(k); ok(`${l} ${k} 있음`, w !== undefined && (typeof w === typeof v) && (k === 's.0' || w !== '') || (/^n\..*\.3$/.test(k) && w === undefined), w); if (typeof w === 'function') ok(`${l} ${k} 값`, nums(w(11, 22, 33, 44)) === nums(v(11, 22, 33, 44))); if (l !== 'ko' && typeof w === 'string') ok(`${l} ${k} 한글 없음`, !/[가-힣]/.test(w), w) } ok(l + ' 남는 글 없음', [...m.keys()].every(k => base.some(b => b[0] === k)), [...m.keys()].filter(k => !base.some(b => b[0] === k))) }
const srv = http.createServer((q, r) => { let f = q.url.split('?')[0]; if (f === '/') f = '/index.html'; try { const b = fs.readFileSync(root + f); r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' }[path.extname(f)] || 'text/plain' }); r.end(b) } catch { r.writeHead(404); r.end() } }).listen(PORT)
;(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--ignore-gpu-blocklist'] })
  const loc = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', es: 'es-MX', pt: 'pt-BR', id: 'id-ID', de: 'de-DE', it: 'it-IT', th: 'th-TH', sv: 'sv-SE', fr: 'fr-FR', vi: 'vi-VN', nl: 'nl-NL' }
  const one = async l => {
    const want = l === 'nl' ? 'en' : l, c = await b.newContext({ locale: loc[l], viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true }), p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message))
    await p.goto(`http://localhost:${PORT}/?gb=old&fr=old&de=old&us=old`); await p.waitForFunction('window.G', null, { timeout: 90000 }); await p.evaluate(() => window.G.manual(true))
    ok(`${l} → ${want}`, await p.evaluate(() => document.documentElement.lang) === want && await p.textContent('#pG') === TX[want].resume)
    if (l !== 'nl') {
      await p.screenshot({ path: O + `nl_${l}_1.png`, timeout: 60000 })
      const over = () => p.evaluate(() => [...document.querySelectorAll('.m.on *, #mT.on button, .t, #act, #obj, #life, #ammo, #cov')].filter(e => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).display !== 'none' && (r.right > innerWidth + 1 || r.left < -1 || (e.tagName === 'BUTTON' && e.scrollWidth > e.clientWidth + 1)) }).map(e => e.id + ' ' + e.textContent.slice(0, 40)))
      ok(l + ' 첫 화면 안 넘침', !(await over()).length, await over())
      await p.click('#tS'); ok(l + ' 설정 안 넘침', !(await over()).length, await over()); await p.click('#kB'); ok(l + ' 단축키 안 넘침', await p.locator('#kL div').count() === 12 && !(await over()).length, await over()); await p.screenshot({ path: O + `nl_${l}_2.png`, timeout: 60000 }); await p.click('#kX'); await p.click('#oX')
      const near = await p.evaluate(() => { const r = [...document.querySelectorAll('#nl b')].map(e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect() }); return r.slice(1).map((x, i) => Math.round(x.left - r[i].right)) }); ok(l + ' 나라 이름이 안 붙음', near.every(v => v >= 4), near)
      await p.evaluate(() => document.querySelector('#nGB').click()); await p.waitForTimeout(1200)
      // 단추·행동 글 너비
      const w = await p.evaluate(X => { const o = []; for (const e of document.querySelectorAll('.t')) { const off = e.classList.contains('off'); e.classList.remove('off'); const r = document.createRange(); r.selectNodeContents(e); const w = r.getBoundingClientRect().width; if (w > e.clientWidth - 2) o.push(e.textContent + ' ' + w); e.classList.toggle('off', off) } { const l = document.querySelector('#life').getBoundingClientRect(), m = document.querySelector('#ammo').getBoundingClientRect(), f = document.querySelector('#bF').getBoundingClientRect(); if (m.left < l.right || m.top < f.bottom) o.push('탄약 글 겹침 ' + [m.left, l.right, m.top, f.bottom].map(Math.round)) } const a = document.querySelector('#act'); a.style.setProperty('display', 'block', 'important'); for (const k in X.a) { a.textContent = X.a[k]; const r = a.getBoundingClientRect(); if (r.width > innerWidth - 16 || r.height > 60) o.push(X.a[k] + ' ' + r.width + 'x' + r.height) } a.style.removeProperty('display'); return o }, { a: TX[l].a })
      ok(l + ' 게임 단추 안 넘침', !w.length, w); ok(l + ' 게임 화면 안 넘침', !(await over()).length, await over()); await p.screenshot({ path: O + `nl_${l}_3.png`, timeout: 60000 })
      // 언어 창
      await p.reload(); await p.waitForFunction('window.G', null, { timeout: 90000 }); await p.evaluate(() => { window.G.manual(true); document.querySelector('#lg').click() })
      ok(l + ' 언어 창 열세 줄', await p.locator('#lL [data-v]').count() === 13); if (l === 'en' || l === 'th') await p.screenshot({ path: O + `nl_${l}_4.png`, timeout: 60000 })
      await p.keyboard.press('Escape'); ok(l + ' Esc로 닫힘', !await p.$('#lL'))
      const to = l === 'de' ? 'it' : 'de'; await p.evaluate(to => { document.querySelector('#lg').click(); document.querySelector(`#lL [data-v=${to}]`).click() }, to); ok(l + ' 바꾸기', await p.textContent('#pG') === TX[to].resume && !await p.$('#lL'))
      await p.reload(); await p.waitForFunction('window.G', null, { timeout: 90000 }); ok(l + ' 고른 언어가 남음', await p.textContent('#pG') === TX[to].resume)
      await p.evaluate(() => { document.querySelector('#lg').click(); document.querySelector('#lL [data-v=""]').click() }); ok(l + ' 기기 언어로 돌아옴', await p.textContent('#pG') === TX[l].resume)
    }
    ok(l + ' 오류 없음', !err.length, err); await c.close(); console.log(l, '끝')
  }
  const q = process.env.LOC ? process.env.LOC.split(',') : Object.keys(loc); await Promise.all([1, 2, 3].map(async () => { while (q.length) await one(q.shift()) }))
  await b.close(); srv.close(); console.log(bad ? '실패 ' + bad : '모두 통과'); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('FAIL', e.message.slice(0, 500)); process.exit(1) })
