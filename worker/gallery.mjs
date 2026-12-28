import { studio } from "./studio.mjs";
import { collect, collectPath, pruneAnalytics } from "./analytics.mjs";

const filmPath = "/media/destiny.mp4";
const reelFiles = new Set([
  "dns-reading-camp.mp4","dns-reading-camp.jpg",
  "whoever-wants-to-lose.mp4","whoever-wants-to-lose.jpg",
  "defensive-highlights-howard.mp4","defensive-highlights-howard.jpg",
  "they-not-like-us.mp4","they-not-like-us.jpg",
  "marseille-jada-commercial-2.mp4","marseille-jada-commercial-2.jpg",
  "chris-mosely.mp4","chris-mosely.jpg",
  "brandon-condrington.mp4","brandon-condrington.jpg",
  "jadasmens-marseille.mp4","jadasmens-marseille.jpg","chris-promo.mp4","chris-promo.jpg",
  "replacement-reel-01.mp4","replacement-reel-01.jpg","dns-open-house.mp4","dns-open-house.jpg",
  "replacement-reel-02.mp4","replacement-reel-02.jpg"
]);
const reelPrefix = "/media/social-reels/";
const videographyPrefix = "/media/videography-films/";
const videographyFiles = new Set([
  "cody-smith.mp4","cody-smith.jpg",
  "dns-convocation.mp4","dns-convocation.jpg",
  "dns-durham-rescue.mp4","dns-durham-rescue.jpg",
  "jadas-new-store.mp4","jadas-new-store.jpg",
  "kobe-dns.mp4","kobe-dns.jpg",
  "selected-film.mp4","selected-film.jpg",
  "southeast-bulldogs.mp4","southeast-bulldogs.jpg",
  "suba-what-i-like.mp4","suba-what-i-like.jpg",
  "whoop-that-trick.mp4","whoop-that-trick.jpg",
]);

const maintenancePage = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Destiny XVI | Gallery under construction</title>
<style>html{color-scheme:dark}body{margin:0;min-height:100svh;display:grid;place-items:center;background:#17251e;color:#faf6ea;font:1.1rem/1.55 system-ui}main{max-width:36rem;padding:2rem}h1{font:normal clamp(2.7rem,8vw,5rem)/1.05 Georgia,serif;margin:.4em 0}a{color:#dfebca;text-underline-offset:.25em}</style>
</head><body><main><p>ChrisWick Productions · Destiny XVI</p><h1>Gallery under construction</h1><p>We’re updating Destiny’s Sweet Sixteen collection. Please check back soon.</p><a href="/">Return to ChrisWick Studio</a></main></body></html>`;

export default {
  async scheduled(_controller, env, ctx) { ctx.waitUntil(pruneAnalytics(env)); },
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname;
    if (pathname === collectPath) return collect(request, env);
    if (pathname === "/studio-upload" || pathname.startsWith("/studio-upload/") || pathname.startsWith("/studio-images/")) {
      return studio(request, env);
    }
    if (env.DESTINY_GALLERY_ON_HOLD === "true") {
      const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
      if (["/destiny-xvi", "/destiny-xvi/", "/destiny-xvi/index", "/destiny-xvi/index.html"].includes(pathname)) {
        return new Response(request.method === "HEAD" ? null : maintenancePage, {
          headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
        });
      }
      if (pathname.startsWith("/assets/photography/destiny-xvi/") || pathname.startsWith("/destiny-xvi/") || pathname === filmPath) {
        return new Response(null, { status: 404, headers });
      }
    }
    const reelName = pathname.startsWith(reelPrefix) ? pathname.slice(reelPrefix.length) : "";
    const videographyName = pathname.startsWith(videographyPrefix) ? pathname.slice(videographyPrefix.length) : "";
    if ((pathname.startsWith(reelPrefix) && !reelFiles.has(reelName)) ||
        (pathname.startsWith(videographyPrefix) && !videographyFiles.has(videographyName))) return new Response(null, { status: 404 });
    if (pathname !== filmPath && !reelFiles.has(reelName) && !videographyFiles.has(videographyName)) {
      return env.ASSETS.fetch(request);
    }
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const key = videographyName ? "videography-films/" + videographyName : reelName ? "social-reels/" + reelName : "destiny.mp4";
    const meta = await env.MEDIA.head(key);
    if (!meta || !meta.size) return new Response("Film unavailable", { status: 404 });

    const headers = new Headers({
      "Content-Type": key.endsWith(".jpg") ? "image/jpeg" : "video/mp4",
      "Accept-Ranges": "bytes",
      "Content-Length": String(meta.size),
      ETag: meta.httpEtag,
    });
    if (request.method === "HEAD") return new Response(null, { headers });

    const range = request.headers.get("Range");
    let options;
    if (range && (!request.headers.has("If-Range") || request.headers.get("If-Range") === meta.httpEtag)) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match && (match[1] || match[2])) {
        const start = match[1] ? Number(match[1]) : Math.max(0, meta.size - Number(match[2]));
        const end = match[1] && match[2] ? Math.min(Number(match[2]), meta.size - 1) : meta.size - 1;
        if (start > end || start >= meta.size) {
          return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + meta.size } });
        }
        options = { range: { offset: start, length: end - start + 1 } };
      }
    }
    const file = await env.MEDIA.get(key, options);
    if (!file) return new Response("Film unavailable", { status: 404 });
    headers.set("ETag", file.httpEtag);
    if (options && file.range) {
      const { offset, length } = file.range;
      headers.set("Content-Range", `bytes ${offset}-${offset + length - 1}/${file.size}`);
      headers.set("Content-Length", String(length));
      return new Response(file.body, { status: 206, headers });
    }
    headers.set("Content-Length", String(file.size));
    return new Response(file.body, { headers });
  },
};
