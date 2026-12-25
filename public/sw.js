// Service Worker：只快取本站自己的程式檔案（HTML、JS、CSS、圖示），
// 不快取外部網站，也不快取 /api/ 的查詢結果。
const CACHE = 'dcc-v2'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/manifest.webmanifest', '/icon.svg'])))
  self.skipWaiting()
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return

  // 網頁本身：先抓最新版，沒網路才用快取
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          // 直接打開圖片（例如 stages.png）也算「開網頁」，不能把它存成首頁
          if (res.ok && (res.headers.get('content-type') || '').includes('text/html')) {
            const copy = res.clone()
            caches.open(CACHE).then((c) => c.put('/', copy))
          }
          return res
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  // 程式檔案（檔名有版本號）：先用快取
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icon')) {
    e.respondWith(
      caches.match(e.request).then(
        (hit) =>
          hit ||
          fetch(e.request).then((res) => {
            // 網站剛更新時，檔案可能還沒到位，伺服器會先回一頁 HTML；存起來的話版面會一直是亂的
            const isPage = (res.headers.get('content-type') || '').includes('text/html')
            if (res.ok && !isPage) {
              const copy = res.clone()
              caches.open(CACHE).then((c) => c.put(e.request, copy))
            }
            return res
          }),
      ),
    )
  }
})
