const filmPath = "/media/destiny.mp4";

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== filmPath) {
      return env.ASSETS.fetch(request);
    }
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const key = "destiny.mp4";
    const meta = await env.MEDIA.head(key);
    if (!meta) return new Response("Film unavailable", { status: 404 });

    const headers = new Headers({
      "Content-Type": "video/mp4",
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
