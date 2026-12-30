/* KaziLinks as a phone app: pages always come fresh from the internet, so old
   jobs never show. Only when there is no connection do we show this message. */
const OFFLINE = `<!DOCTYPE html><html lang="sw"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KaziLinks</title>
<style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box;background:#004aad;color:#fff;font:17px/1.5 system-ui,sans-serif}h1{font-size:26px;margin:0 0 8px}p{margin:0 0 6px;max-width:32ch}a{margin-top:22px;background:#fff;color:#004aad;font-weight:700;padding:14px 26px;border-radius:10px;text-decoration:none}</style></head>
<body><h1>Hakuna intaneti</h1><p>Washa data au Wi-Fi, kisha ujaribu tena.</p><p lang="en">No internet. Turn on data or Wi-Fi, then try again.</p><a href="">Jaribu tena</a></body></html>`;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
