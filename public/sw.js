// Recordish 서비스 워커
// - 화면(HTML): 항상 서버에 최신인지 확인하고 받습니다(브라우저 저장본 10분 캐시를 건너뜀).
//   그래서 배포하면 다음에 열 때 바로 바뀝니다. 인터넷이 끊기면 마지막으로 받은 앱 화면을,
//   그것도 없으면 오프라인 안내 화면을 보여줍니다 (메모 내용은 여기 저장하지 않습니다)
// - 빌드된 파일(/assets/*): 이름에 버전이 들어 있어 바뀌지 않으므로 한 번 받으면 저장해 두고 씁니다
// - 그 외(Firebase 등 다른 주소): 건드리지 않습니다
const CACHE = 'recordish-v2'
const OFFLINE_URL = '/offline.html'

// 앱 첫 화면(/)과 거기서 쓰는 /assets/ 파일을 함께 저장합니다.
// 파일을 모두 받은 뒤에만 화면을 바꿔서, 화면과 파일의 버전이 어긋나지 않게 합니다
async function saveShell(response) {
  if (!response.ok || response.redirected) return
  const html = await response.text()
  const files = [...html.matchAll(/(?:src|href)="\.?\/?(assets\/[^"]+)"/g)].map((m) => `/${m[1]}`)
  if (files.length === 0) return
  const cache = await caches.open(CACHE)
  await Promise.all(files.map(async (file) => (await cache.match(file)) || cache.add(file)))
  await cache.put('/', new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([OFFLINE_URL])))
  event.waitUntil(fetch('/', { cache: 'no-cache' }).then(saveShell).catch(() => {}))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    // redirect: 'manual' — 주소 이동(/admin → /admin/)은 브라우저가 직접 따라가게 넘깁니다 (여기서 따라가면 오류가 남)
    const isShell = url.pathname === '/'
    const page = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' })
    if (isShell) event.waitUntil(page.then((response) => saveShell(response.clone())).catch(() => {}))
    event.respondWith(page.catch(async () => (isShell && (await caches.match('/'))) || caches.match(OFFLINE_URL)))
    return
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          }),
      ),
    )
  }
})
