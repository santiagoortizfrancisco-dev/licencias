// Licencias: recibe los avisos (notificaciones) aunque el app esté cerrado.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('push', (e) => {
  let d = {}
  try { d = e.data ? e.data.json() : {} } catch { d = { body: e.data && e.data.text() } }
  e.waitUntil(self.registration.showNotification(d.title || 'Licencias', {
    body: d.body || 'Hay algo nuevo en tus licencias.', icon: 'icono-192.png', badge: 'icono-192.png', data: { url: d.url || './' }, tag: 'licencias', renotify: true,
  }))
})
self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil((async () => {
    const abiertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (const c of abiertas) if ('focus' in c) return c.focus()
    return self.clients.openWindow(e.notification.data.url || './')
  })())
})
