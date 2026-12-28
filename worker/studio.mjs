import portal from "./studio.html";
import analyticsPortal from "./analytics.html";
import { analyticsData, saveCampaignLink } from "./analytics.mjs";

const root = "/studio-upload";
const publicRoot = "/studio-images";
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const formats = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", avif: "image/avif" };
const privateKey = id => "studio/originals/" + id;
const publishedKey = id => "studio/published/" + id;
const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const decode = token => Uint8Array.from(atob(token.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
let cachedKeys;
async function authorized(request, env) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return false;
  try {
    const [header, body, signature, extra] = token.split(".");
    if (extra !== undefined) return false;
    const parse = s => JSON.parse(new TextDecoder().decode(decode(s)));
    const { alg, kid } = parse(header);
    const claims = parse(body);
    const now = Date.now() / 1000;
    if (alg !== "RS256" || claims.iss !== env.STUDIO_ISSUER || !Array.isArray(claims.aud) ||
        !claims.aud.includes(env.STUDIO_AUDIENCE) || claims.email !== env.STUDIO_OWNER ||
        !Number.isFinite(claims.exp) || claims.exp <= now || claims.nbf > now) return false;
    if (!cachedKeys || cachedKeys.until <= now || !cachedKeys.keys.some(k => k.kid === kid)) {
      const response = await fetch(env.STUDIO_ISSUER + "/cdn-cgi/access/certs");
      if (!response.ok) return false;
      cachedKeys = { keys: (await response.json()).keys, until: now + 300 };
    }
    const jwk = cachedKeys.keys.find(k => k.kid === kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    return crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, decode(signature), new TextEncoder().encode(header + "." + body));
  } catch { return false; }
}

async function serveOriginal(request, bucket, id, isPublic) {
  if (!["GET", "HEAD"].includes(request.method) || !uuid.test(id)) return json("Unavailable", 404);
  if (isPublic && !await bucket.head(publishedKey(id))) return json("Unavailable", 404);
  const obj = await (request.method === "HEAD" ? bucket.head(privateKey(id)) : bucket.get(privateKey(id)));
  if (!obj) return json("Unavailable", 404);
  const type = obj.httpMetadata?.contentType || "application/octet-stream";
  const headers = {
    "Content-Type": type, "Content-Length": String(obj.size), ETag: obj.httpEtag,
    "Content-Security-Policy": "default-src 'none'; sandbox", "X-Content-Type-Options": "nosniff",
    "Cache-Control": "private, no-store", "Content-Disposition": type.startsWith("image/") ? "inline" : "attachment"
  };
  return new Response(obj.body || null, { headers });
}

export async function studio(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  const bucket = env.MEDIA;
  if (path.startsWith(publicRoot + "/")) return serveOriginal(request, bucket, path.slice(publicRoot.length + 1), true);
  if (!await authorized(request, env)) return json("Sign in with the studio owner account.", 403);
  if (method !== "GET" && method !== "HEAD" && request.headers.get("Origin") !== url.origin) return json("Origin rejected", 403);
  const route = path.slice(root.length);
  if ((route === "/analytics" || route === "/analytics/") && method === "GET") {
    return new Response(analyticsPortal, { headers: {
      "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer", "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
      "Content-Security-Policy": "default-src 'none'; script-src 'sha256-hwP9oP2IiLN/KWKV4jK3wex2SDqbxQVvWwwrjz/q8Mw='; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
    } });
  }
  if (route === "/analytics/data") return analyticsData(request, env);
  if (route === "/analytics/links") return saveCampaignLink(request, env);

  if ((!route || route === "/") && method === "GET") {
    return new Response(portal, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "X-Frame-Options": "DENY" } });
  }
  if (route === "/files" && method === "GET") {
    const page = await bucket.list({ prefix: "studio/originals/", cursor: url.searchParams.get("cursor") || undefined, limit: 40, include: ["customMetadata", "httpMetadata"] });
    const files = await Promise.all(page.objects.map(async obj => {
      const id = obj.key.split("/").pop();
      return { id, name: obj.customMetadata.name, size: obj.size, viewable: Object.values(formats).includes(obj.httpMetadata.contentType), published: Boolean(await bucket.head(publishedKey(id))) };
    }));
    return json({ files, cursor: page.truncated ? page.cursor : null });
  }
  if (route === "/uploads" && method === "POST") {
    const { name } = await request.json();
    if (typeof name !== "string" || !name.trim() || new TextEncoder().encode(name).length > 1024) return json("Invalid filename", 400);
    const id = crypto.randomUUID();
    const extension = name.split(".").pop().toLowerCase();
    const contentType = Object.hasOwn(formats, extension) ? formats[extension] : "application/octet-stream";
    const upload = await bucket.createMultipartUpload(privateKey(id), { httpMetadata: { contentType }, customMetadata: { name } });
    return json({ id, uploadId: upload.uploadId });
  }
  const [, action, id, part] = route.split("/");
  if (!uuid.test(id)) return json("Unavailable", 404);
  if (action === "original") return serveOriginal(request, bucket, id, false);
  if (action === "publish" && ["PUT", "DELETE"].includes(method)) {
    if (method === "DELETE") await bucket.delete(publishedKey(id));
    else {
      const obj = await bucket.head(privateKey(id));
      if (!obj || !Object.values(formats).includes(obj.httpMetadata.contentType)) return json("Use a browser compatible image to publish.", 400);
      await bucket.put(publishedKey(id), "");
    }
    return json({ url: publicRoot + "/" + id });
  }
  const uploadId = url.searchParams.get("upload");
  if (action !== "uploads" || !uploadId) return json("Unavailable", 404);
  const key = privateKey(id);
  const upload = bucket.resumeMultipartUpload(key, uploadId);
  if (method === "PUT" && /^[1-9]\d{0,3}$|^10000$/.test(part) && request.body) return json(await upload.uploadPart(Number(part), request.body));
  if (method === "POST" && part === "finish") {
    const { parts } = await request.json();
    if (!Array.isArray(parts) || !parts.length || parts.length > 10000 || parts.some((p,i) => p?.partNumber !== i+1 || typeof p.etag !== "string")) return json("Invalid parts", 400);
    const obj = await bucket.head(key) || await upload.complete(parts);
    return json({ size: obj.size });
  }
  if (method === "DELETE") { await upload.abort(); return json(true); }
  return json("Unavailable", 404);
}
