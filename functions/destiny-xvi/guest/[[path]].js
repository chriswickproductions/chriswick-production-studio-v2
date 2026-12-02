const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff' };

export async function onRequest({ request, env }) {
  const reply = (text, status, extra = {}) => new Response(text, { status, headers: { ...headers, ...extra } });
  if (!env.DESTINY_PHOTOS || !env.DESTINY_GUEST_PASSWORD) {
    return reply('The guest gallery is awaiting activation.', 503);
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') return reply(null, 405);
  const token = request.headers.get('Authorization') || '';
  const expected = 'Basic ' + btoa('guest:' + env.DESTINY_GUEST_PASSWORD);
  const digest = value => crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  const [left, right] = await Promise.all([digest(token), digest(expected)]);
  let difference = 0;
  const a = new Uint8Array(left), b = new Uint8Array(right);
  for (let i = 0; i < a.length; i++) difference |= a[i] ^ b[i];
  if (difference) return reply('Sign in with username guest and your gallery password.', 401, {
    'WWW-Authenticate': 'Basic realm="Destiny XVI (username: guest)"'
  });
  const path = new URL(request.url).pathname.replace(/^\/destiny-xvi\/guest\/?/, '');
  if (!path) {
    const manifest = await env.DESTINY_PHOTOS.get('destiny-xvi/manifest.json');
    if (!manifest) return reply('The guest collection is awaiting import.', 503);
    const photos = await manifest.json();
    const template = await env.ASSETS.fetch(new URL('/destiny-xvi/', request.url));
    const html = await template.text();
    const marker = /window\.DESTINY_PHOTOS\s*=\s*\[[\s\S]*?\];\s*window\.DESTINY_FILM/;
    if (!template.ok || !marker.test(html) || !Array.isArray(photos) || !photos.length) return reply('Gallery unavailable.', 503);
    const json = JSON.stringify(photos).replaceAll('<', '\\u003c');
    return reply(request.method === 'HEAD' ? null : html.replace(marker, () => 'window.DESTINY_PHOTOS = ' + json + '; window.DESTINY_FILM').replace(/<a id="guest-link"[^>]*>[^<]*<\/a>/, ''), 200, { 'Content-Type': 'text/html; charset=utf-8' });
  }
  if (!/^[a-f0-9]{64}\.webp$/.test(path)) return reply(null, 404);
  const object = await env.DESTINY_PHOTOS.get('destiny-xvi/' + path);
  if (!object) return reply(null, 404);
  return reply(request.method === 'HEAD' ? null : object.body, 200, { 'Content-Type': 'image/webp' });
}
