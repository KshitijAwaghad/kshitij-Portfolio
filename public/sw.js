const offlinePage = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline</title><style>html{color-scheme:light dark}body{max-width:40rem;margin:4rem auto;padding:0 1rem;font-family:system-ui,sans-serif}</style>
</head><body><main><h1>You’re offline</h1><p>Reconnect to view the portfolio.</p><a href="/">Try again</a></main></body></html>`;

self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate" || event.request.method !== "GET") return;

  event.respondWith(fetch(event.request).catch(() => new Response(offlinePage, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  })));
});
