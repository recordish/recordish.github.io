// Recordish 통합 로그인: 게임과 새 서비스가 이 파일 하나만 불러오면 같은 계정을 쓴다. 서버는 tools/id/worker.js, 설명은 docs/AccountHandoff.md
//   RecordishID.ready              → { user: {id} | null, out: 다른 서비스에서 로그아웃했는지 }  (서버에 닿지 않으면 { user: null, off: true })
//   RecordishID.login()            → recordish.com 에서 로그인하고 지금 화면으로 돌아온다
//   RecordishID.logout()           → 모든 서비스에서 로그아웃
//   RecordishID.load() / save(값) / clear()  → 이 서비스의 저장 기록 (8KB 이하)
//   RecordishID.ticket()           → 따로 있는 저장 서버에 본인임을 보이는 짧은 확인표
//   RecordishID.hit({ s, r, k, sec })  → 이름 없는 플레이 기록. 추적 거부(GPC·DNT)나 자동 시험이면 보내지 않는다
//   RecordishID.event('sol', { n, ends })  → 로그인한 회원의 활동 기록 한 건. 받는 이름은 worker.js 의 ACTS
(function () {
  if (window.RecordishID) return
  var API = 'https://id.recordish.com', n = navigator, ua = n.userAgent, pid = null
  var tab = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) || (/Macintosh/.test(ua) && n.maxTouchPoints > 1)
  var dev = tab ? 'tablet' : /Mobi|iPhone/.test(ua) ? 'phone' : 'pc'
  var os = /Android/.test(ua) ? 'android' : /iPhone|iPad/.test(ua) || tab ? 'ios' : /Windows/.test(ua) ? 'windows' : /Mac/.test(ua) ? 'mac' : /Linux|CrOS/.test(ua) ? 'linux' : 'other'
  var lang = function () { return (document.documentElement.lang || n.language || '').slice(0, 2).toLowerCase() }
  function call(method, path, body, keep) {
    var c = new AbortController(), t = setTimeout(function () { c.abort() }, 8000)
    // text/plain 이면 브라우저가 미리 묻는 요청(OPTIONS)을 한 번 더 보내지 않는다
    return fetch(API + path, { method: method, credentials: 'include', signal: c.signal, keepalive: !!keep, headers: body ? { 'content-type': 'text/plain' } : {}, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (o) { if (!r.ok) { var e = new Error(o.error || r.status); e.status = r.status; throw e } return o }) })
      .finally(function () { clearTimeout(t) })
  }
  function id() {
    if (pid) return pid
    try {
      pid = localStorage.getItem('recordish_pid')
      if (!/^[a-z0-9]{16}$/.test(pid || '')) { pid = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return (b % 36).toString(36) }).join(''); localStorage.setItem('recordish_pid', pid) }
    } catch (e) { pid = null }
    return pid
  }
  var quiet = n.webdriver || n.globalPrivacyControl || n.doNotTrack === '1', test = /[?&]logtest\b/.test(location.search)
  var R = window.RecordishID = {
    user: null,
    login: function () { location.assign('https://recordish.com/#/login?next=' + encodeURIComponent(location.href)) },
    logout: function () { R.user = null; return call('POST', '/logout') },
    ticket: function () { return call('POST', '/ticket') },
    load: function () { return call('GET', '/save') },
    save: function (d) { return call('PUT', '/save', d, true) },
    clear: function () { return call('DELETE', '/save') },
    hit: function (o) { if ((quiet && !test) || !id()) return; call('POST', '/hit', Object.assign({ p: pid, lang: lang(), dev: dev, os: os }, o, test ? { test: 1 } : {}), true).catch(function () {}) },
    event: function (a, d) { if (!R.user || (quiet && !test)) return; call('POST', '/event', { lang: lang(), dev: dev, os: os, list: [{ a: a, d: d }] }, true).catch(function () {}) },
    // 로그인 화면은 카카오톡·인스타그램 같은 앱 속 브라우저에서 구글이 막는다
    inApp: /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|\bLine\/|DaumApps/i.test(ua)
  }
  R.ready = call('POST', '/me', { visit: n.webdriver ? 0 : 1, lang: lang(), dev: dev, os: os }).then(function (o) { R.user = o.user; return o }, function () { return { user: null, off: true } })
  dispatchEvent(new Event('recordish-id'))
})()
