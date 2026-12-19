import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { createHandler } from '../worker.mjs';

const env={ACCESS_ISSUER:'https://example.cloudflareaccess.com',ACCESS_AUD:'test-application-audience',OWNER_EMAIL:'test@example.com',STUDIO_HOST:'studio.example.com'};
const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const jwk={...await crypto.subtle.exportKey('jwk',pair.publicKey),kid:'test'};
const b64=x=>Buffer.from(typeof x==='string'?x:new Uint8Array(x)).toString('base64url');
const token=async override=>{
 const h=b64(JSON.stringify({alg:'RS256',kid:'test'})),p=b64(JSON.stringify({iss:env.ACCESS_ISSUER,aud:[env.ACCESS_AUD],email:env.OWNER_EMAIL,exp:Date.now()/1000+300,...override}));
 return h+'.'+p+'.'+b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',pair.privateKey,new TextEncoder().encode(h+'.'+p)));
};
const fetcher=async url=>{assert.equal(url,env.ACCESS_ISSUER+'/cdn-cgi/access/certs');return Response.json({keys:[jwk]});};
const handler=createHandler(fetcher);
const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('../migrations/0001_campaigns.sql',import.meta.url),'utf8'));
env.DB={prepare(sql){const stmt=db.prepare(sql);let params=[];return {bind(...p){params=p;return this;},async all(){return {results:stmt.all(...params)};},async run(){return {meta:stmt.run(...params)};}};}};
const jwt=await token();
const request=(path='/',method='GET',data,auth=jwt,origin='https://studio.example.com',host=env.STUDIO_HOST)=>new Request('https://'+host+path,{method,headers:{...(auth?{'Cf-Access-Jwt-Assertion':auth}:{}),Origin:origin,'Content-Type':'application/json'},...(data===undefined?{}:{body:JSON.stringify(data)})});
const campaign={title:'Portrait campaign',service:'Photography',format:'Carousel',status:'draft',caption:'Editorial photos',audience:'Durham families',asset:'approved/portrait.jpg',scheduled:'2026-12-23T14:00:00.000Z',rights:false};
test('all routes deny anonymous and bad config',async()=>{
 for(const path of ['/','/studio.js','/studio.css','/api/campaigns'])assert.equal((await handler(request(path,'GET',undefined,null),env)).status,403);
 assert.equal((await handler(request(),{...env,ACCESS_AUD:''})).status,403);
 assert.equal((await handler(request('/','GET',undefined,jwt,undefined,'other.example.com'),env)).status,403);
});
test('invalid signatures, email, audience and expired claims are denied',async()=>{
 const altered=jwt.split('.');altered[2]=(altered[2][0]==='A'?'B':'A')+altered[2].slice(1);
 for(const t of [altered.join('.'),await token({email:'other@example.com'}),await token({aud:['wrong']}),await token({exp:0})])assert.equal((await handler(request('/','GET',undefined,t),env)).status,403);
});
test('owner can view page and assets with security headers',async()=>{
 for(const path of ['/','/studio.css','/studio.js']){const r=await handler(request(path),env);assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store, private');assert.match(r.headers.get('content-security-policy'),/frame-ancestors 'none'/);}
});
test('cross-origin writes, bad requests and unapproved media are rejected',async()=>{
 assert.equal((await handler(request('/api/campaigns','POST',campaign,jwt,'https://evil.example'),env)).status,403);
 assert.equal((await handler(request('/api/campaigns','POST',{...campaign,status:'approved'}),env)).status,400);
 assert.equal((await handler(request('/api/campaigns','POST',{...campaign,asset:'https://example.com/?token=secret'}),env)).status,400);
 assert.equal((await handler(request('/api/campaigns','POST',{...campaign,caption:'a'.repeat(17000)}),env)).status,400);
});
test('save, list, edit, approve and publishing remains disabled',async()=>{
 const saved=await handler(request('/api/campaigns','POST',campaign),env);assert.equal(saved.status,201);const {id}=await saved.json();
 const r=await handler(request('/api/campaigns'),env);const payload=await r.json();assert.equal(payload.campaigns[0].title,campaign.title);assert.equal(payload.publishing,false);
 const approved=await handler(request('/api/campaigns/'+id,'PUT',{...campaign,status:'approved',rights:true}),env);assert.equal(approved.status,200);assert.equal((await approved.json()).publishing,false);
 assert.equal((await handler(request('/api/publish','POST',{}),env)).status,404);
 assert.equal((await handler(request('/api/campaigns'),{...env,DB:null})).status,503);
});
