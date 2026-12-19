import { HTML, CSS, JS } from './ui.mjs';

const HEADERS = {
  'Cache-Control': 'no-store, private', 'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex, nofollow', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"
};
const response = (body, status=200, type='text/plain; charset=utf-8') =>
  new Response(body, {status, headers:{...HEADERS,'Content-Type':type}});
const json = (body, status=200) => response(JSON.stringify(body),status,'application/json');
const services = ['Photography','Videography','Sports Media','Strategic Communications','Graphic Design','Educational Technology'];
const formats = ['Reel','Carousel','Photo','Story','Case Study'];
const states = ['draft','review','approved'];
const decode = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')), c=>c.charCodeAt(0));
const parse = s => JSON.parse(new TextDecoder().decode(decode(s)));
const validConfig = env => /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_ISSUER||'') &&
  /^[a-zA-Z0-9_-]{12,}$/.test(env.ACCESS_AUD||'') &&
  typeof env.OWNER_EMAIL === 'string' && env.OWNER_EMAIL.includes('@') &&
  /^[a-z0-9.-]+\.[a-z]{2,}$/.test(env.STUDIO_HOST||'');

export async function authenticate(request, env, fetcher=fetch) {
  if (!validConfig(env) || new URL(request.url).hostname !== env.STUDIO_HOST) return false;
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token || token.length>10000) return false;
  try {
    const parts=token.split('.');
    if(parts.length!==3 || parts.some(p=>!p || !/^[\w-]+$/.test(p))) return false;
    const [h,p,s]=parts, header=parse(h), claims=parse(p);
    if(header.alg!=='RS256' || typeof header.kid!=='string' || claims.iss!==env.ACCESS_ISSUER ||
      !Array.isArray(claims.aud) || !claims.aud.includes(env.ACCESS_AUD) ||
      !Number.isFinite(claims.exp) || claims.exp<=Date.now()/1000 ||
      (claims.nbf!==undefined && (!Number.isFinite(claims.nbf)||claims.nbf>Date.now()/1000)) ||
      typeof claims.email!=='string' || claims.email.toLowerCase()!==env.OWNER_EMAIL.toLowerCase()) return false;
    const result=await fetcher(env.ACCESS_ISSUER+'/cdn-cgi/access/certs',{redirect:'error'});
    if(!result.ok) return false;
    const {keys}=await result.json();
    const jwk=keys?.find(k=>k.kid===header.kid && k.kty==='RSA');
    if(!jwk) return false;
    const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
    return crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),new TextEncoder().encode(h+'.'+p));
  } catch {return false;}
}

async function body(req) {
  if(!req.headers.get('Content-Type')?.startsWith('application/json')) throw new Error('JSON required');
  if(!req.body) throw new Error('Body required');
  const reader=req.body.getReader(); let bytes=0; const chunks=[];
  try {while(true){const {done,value}=await reader.read(); if(done)break; bytes+=value.byteLength;if(bytes>16000){await reader.cancel();throw new Error('Request too large');}chunks.push(value);}}
  finally {reader.releaseLock();}
  const joined=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){joined.set(chunk,offset);offset+=chunk.byteLength;}
  return JSON.parse(new TextDecoder().decode(joined));
}

const textField=(v,max,required=false)=>{
  if(typeof v!=='string')throw new Error('Invalid text field');
  const t=v.trim();if(t.length>max||(required&&!t))throw new Error('Invalid field length');return t;
};
export function validate(input) {
  if(!input||typeof input!=='object'||Array.isArray(input))throw new Error('Invalid campaign');
  const title=textField(input.title,100,true), service=input.service, format=input.format, status=input.status;
  if(!services.includes(service)||!formats.includes(format)||!states.includes(status))throw new Error('Invalid campaign type or stage');
  const caption=textField(input.caption,2200), audience=textField(input.audience,180), asset=textField(input.asset,350);
  if(asset && (/^[a-z][a-z0-9+.-]*:/i.test(asset)||/[?#]/.test(asset)))throw new Error('Use an object key, not a URL or token');
  const scheduled=textField(input.scheduled,40);
  if(scheduled && (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(scheduled) || !Number.isFinite(Date.parse(scheduled))))throw new Error('Use a valid UTC schedule');
  const rights=input.rights===true;
  if(status==='approved'&&(!rights||!caption||!asset||!scheduled))throw new Error('Approval requires caption, approved media reference, date, and rights confirmation');
  return {title,service,format,status,caption,audience,asset,scheduled,rights};
}
export function createHandler(fetcher=fetch) {
  return async (req,env) => {
    if(!await authenticate(req,env,fetcher))return response('Access denied',403);
    const url=new URL(req.url), path=url.pathname;
    if(req.method==='GET'&&path==='/')return response(HTML,200,'text/html; charset=utf-8');
    if(req.method==='GET'&&path==='/studio.css')return response(CSS,200,'text/css; charset=utf-8');
    if(req.method==='GET'&&path==='/studio.js')return response(JS,200,'text/javascript; charset=utf-8');
    if(!path.startsWith('/api/'))return response('Not found',404);
    if(req.method!=='GET' && req.headers.get('Origin')!==url.origin)return json({error:'Invalid origin'},403);
    if(!env.DB)return json({error:'Campaign database not configured'},503);
    try {
      if(req.method==='GET'&&path==='/api/campaigns'){
        const {results}=await env.DB.prepare('SELECT * FROM campaigns ORDER BY updated DESC LIMIT 250').all();
        return json({campaigns:results, publishing:false, analytics:false});
      }
      const match=path.match(/^\/api\/campaigns\/([a-f0-9-]{36})$/);
      if((req.method==='POST'&&path==='/api/campaigns')||(req.method==='PUT'&&match)){
        let value;try{value=validate(await body(req));}catch(e){return json({error:e.message},400);}
        const {title,service,format,status,caption,audience,asset,scheduled,rights}=value;
        const updated=new Date().toISOString(), id=match?match[1]:crypto.randomUUID();
        if(match){
          const r=await env.DB.prepare('UPDATE campaigns SET title=?,service=?,format=?,status=?,caption=?,audience=?,asset=?,scheduled=?,rights=?,updated=? WHERE id=?').bind(title,service,format,status,caption,audience,asset,scheduled,Number(rights),updated,id).run();
          if(!r.meta.changes)return json({error:'Not found'},404);
        }else{
          await env.DB.prepare('INSERT INTO campaigns (id,title,service,format,status,caption,audience,asset,scheduled,rights,updated) VALUES (?,?,?,?,?,?,?,?,?,?,?)').bind(id,title,service,format,status,caption,audience,asset,scheduled,Number(rights),updated).run();
        }
        return json({id,status,publishing:false},match?200:201);
      }
      return json({error:'Not found'},404);
    }catch{
      console.error(JSON.stringify({message:'Marketing studio database request failed',method:req.method}));
      return json({error:'Campaign data unavailable'},503);
    }
  };
}
export default {fetch:createHandler()};
