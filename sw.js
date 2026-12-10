self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method === 'POST' && url.searchParams.get('share') === '1') {
    event.respondWith((async () => {
      const formData = await event.request.formData();
      const file = formData.get('berkas_spph');
      if (file) {
        const cache = await caches.open('kbihu-share-cache');
        await cache.put('/shared-spph', new Response(file, {
          headers: {
            'Content-Type': file.type || 'application/pdf',
            'X-File-Name': encodeURIComponent(file.name || 'SPPH_Jamaah.pdf')
          }
        }));
      }
      return Response.redirect('./index.html?received=1', 303);
    })());
  }
});
