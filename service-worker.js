self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('teaser-cache').then(cache => {
      return cache.addAll([
        '/index.html',
        '/style.css',
        '/planos.html',
        '/historia.html',
        '/assinatura.html',
        '/termos.html'
      ])
    })
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request)
    })
  )
})

