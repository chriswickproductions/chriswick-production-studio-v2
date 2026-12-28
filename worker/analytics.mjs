const HOST = 'chriswick-production-studio-v2.chriswickproductions.workers.dev';
export const analyticsRoot = '/studio-upload/analytics';
export const collectPath = '/api/analytics/collect';
const pages = new Set(['/', '/home','/about','/qualifications','/service/photography','/service/videography','/service/graphic-design','/service/social-media-campaigns','/service/web-design','/service/consultation','/destiny-xvi']);
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const slug = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const safe = /^[a-z0-9_:/-]{1,100}$/;
const headers = { 'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow','X-Frame-Options':'DENY' };
const json = (value,status=200) => Response.json(value,{status,headers});
function cleanSlug(v) { return typeof v==='string' && slug.test(v) ? v : ''; }
function cleanSafe(v) { return typeof v==='string' && safe.test(v) ? v : ''; }
const cleanCoordinate = v => Number.isInteger(v) && v>=0 && v<12 ? v : null;
export function sanitize(event, now = Date.now()) {
  if(!event || ![event.id,event.session,event.view].every(v=>typeof v==='string' && uuid.test(v)) || !pages.has(event.path) || !['view','engagement','click','video'].includes(event.kind) || !['desktop','tablet','mobile'].includes(event.device)) return null;
  const kind=event.kind;
  const seconds=kind==='engagement' && Number.isInteger(event.seconds) && event.seconds>=1 && event.seconds<=60 ? event.seconds : 0;
  if(kind==='engagement' && !seconds) return null;
  return [event.id,now,new Date(now).toISOString().slice(0,10),event.session,event.view,event.path,kind,cleanSlug(event.campaign),cleanSlug(event.source)||'direct',cleanSlug(event.medium)||'direct',cleanSlug(event.content),event.device,
    kind==='click'||kind==='video' ? cleanSafe(event.area)||'page':'',kind==='click'||kind==='video' ? cleanSafe(event.target)||'element':'',kind==='click'?cleanCoordinate(event.x):null,kind==='click'?cleanCoordinate(event.y):null,seconds];
}
async function bodyWithin(request) {
  if(Number(request.headers.get('Content-Length'))>24000) return null;
  const reader=request.body?.getReader(); if(!reader)return null;
  let length=0;const chunks=[];
  while(true){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>24000){await reader.cancel();return null;}chunks.push(value);}
  const bytes=new Uint8Array(length);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.length;}
  try{return JSON.parse(new TextDecoder().decode(bytes));}catch{return null;}
}
export async function collect(request,env) {
  const url=new URL(request.url);
  if(url.hostname!==HOST || url.pathname!==collectPath) return json('Not found',404);
  if(request.method!=='POST') return json('Method not allowed',405);
  if(request.headers.get('Origin')!==url.origin || !['same-origin',null].includes(request.headers.get('Sec-Fetch-Site'))) return json('Origin rejected',403);
  if(request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1') return new Response(null,{status:204,headers});
  if(!request.headers.get('Content-Type')?.startsWith('application/json')) return json('Expected JSON',415);
  // Ignore recognizable automated agents (not a guarantee of human identity).
  if(/bot\b|crawler|spider|headless|preview|curl\//i.test(request.headers.get('User-Agent')||'')) return new Response(null,{status:204,headers});
  if(!env.ANALYTICS) return json('Analytics unavailable',503);
  const body=await bodyWithin(request);
  if(!Array.isArray(body?.events)||!body.events.length||body.events.length>12) return json('Invalid batch',400);
  const now=Date.now(), rows=body.events.map(e=>sanitize(e,now));
  if(rows.some(r=>!r))return json('Invalid event',400);
  try {
    const sql='INSERT OR IGNORE INTO analytics_events (id,received,day,session,view_id,path,kind,campaign,source,medium,content,device,area,target,x,y,seconds) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)';
    const results=await env.ANALYTICS.batch(rows.map(row=>env.ANALYTICS.prepare(sql).bind(...row)));
    if(results.some(r=>!r.success))return json('Storage unavailable',503);
    return new Response(null,{status:204,headers});
  }catch{return json('Storage unavailable',503);}
}
export async function saveCampaignLink(request,env) {
  if(request.method!=='POST')return json('Method not allowed',405);
  if(!env.ANALYTICS)return json('Analytics unavailable',503);
  const body=await bodyWithin(request);
  if(!body || !pages.has(body.path) || !cleanSlug(body.campaign) || !cleanSlug(body.source) || !cleanSlug(body.medium) || (body.content && !cleanSlug(body.content)))return json('Invalid campaign link',400);
  const {campaign,source,medium,path}=body, content=cleanSlug(body.content);
  try{
    await env.ANALYTICS.prepare('INSERT OR IGNORE INTO analytics_links(campaign,source,medium,content,path,created) VALUES (?,?,?,?,?,?)').bind(campaign,source,medium,content,path,Date.now()).run();
    const url=new URL(path,'https://'+HOST);
    for(const [key,val] of Object.entries({campaign,source,medium,content}))if(val)url.searchParams.set('utm_'+key,val);
    return json({url:url.href});
  }catch{return json('Unable to save campaign link',503);}
}
export async function analyticsData(request,env) {
  if(request.method!=='GET') return json('Method not allowed',405);
  if(!env.ANALYTICS) return json('Analytics unavailable',503);
  const p=new URL(request.url).searchParams;
  const days=[7,30,90].includes(Number(p.get('days')))?Number(p.get('days')):30;
  const cutoff=new Date().setUTCHours(0,0,0,0)-(days-1)*86400000;
  const filter=cleanSlug(p.get('campaign'));
  const path=pages.has(p.get('path'))?p.get('path'):'/home';
  const device=['desktop','tablet','mobile'].includes(p.get('device'))?p.get('device'):'';
  const where='received >= ?'+(filter?' AND campaign = ?':'');
  const args=filter?[cutoff,filter]:[cutoff];
  const measure="COUNT(DISTINCT CASE WHEN kind='view' THEN session END) AS visits, SUM(kind='view') AS views, SUM(seconds) AS seconds, SUM(kind='click') AS clicks, SUM(kind='video') AS videos, SUM(kind='click' AND target IN ('contact-email','contact-phone')) AS contact_clicks";
  const q=(sql,bindings=args)=>env.ANALYTICS.prepare(sql).bind(...bindings);
  try{
    const results=await env.ANALYTICS.batch([
      q('SELECT '+measure+' FROM analytics_events WHERE '+where),
      q('SELECT day, '+measure+' FROM analytics_events WHERE '+where+' GROUP BY day ORDER BY day'),
      q('SELECT path, '+measure+' FROM analytics_events WHERE '+where+' GROUP BY path ORDER BY views DESC'),
      q('SELECT campaign,source,medium,content, '+measure+' FROM analytics_events WHERE '+where+' GROUP BY campaign,source,medium,content ORDER BY visits DESC LIMIT 150'),
      q('SELECT area,target,COUNT(*) AS clicks FROM analytics_events WHERE '+where+' AND path=? AND kind=\'click\''+(device?' AND device=?':'')+' GROUP BY area,target ORDER BY clicks DESC LIMIT 50',[...args,path,...(device?[device]:[])]),
      q('SELECT x,y,COUNT(*) AS clicks FROM analytics_events WHERE '+where+" AND path=? AND kind='click' AND x IS NOT NULL AND y IS NOT NULL"+(device?' AND device=?':'')+' GROUP BY x,y',[...args,path,...(device?[device]:[])]),
      q("SELECT DISTINCT campaign FROM analytics_events WHERE received>=? AND campaign<>'' ORDER BY campaign LIMIT 150",[cutoff]),
      q('SELECT day, events FROM analytics_daily_budget WHERE day>=? ORDER BY day DESC',[new Date(cutoff).toISOString().slice(0,10)]),
      q('SELECT campaign,source,medium,content,path,created FROM analytics_links'+(filter?' WHERE campaign=?':'')+' ORDER BY created DESC LIMIT 250',filter?[filter]:[]),
      q('SELECT DISTINCT campaign FROM analytics_links ORDER BY campaign LIMIT 250',[])
    ]);
    const [summary,daily,paths,campaigns,areas,heat,campaignNames,budget,links,registeredNames]=results.map(r=>r.results||[]);
    const key=r=>[r.campaign,r.source,r.medium,r.content].join('|');
    const seen=new Set(campaigns.map(key));
    for(const link of links){if(!seen.has(key(link))){campaigns.push({...link,visits:0,views:0,seconds:0,clicks:0,videos:0,contact_clicks:0});seen.add(key(link));}}
    return json({days,summary:summary[0],daily,paths,campaigns,areas,heat,campaignNames:[...new Set([...campaignNames,...registeredNames].map(r=>r.campaign))].sort(),budget,links,generatedAt:new Date().toISOString()});
  }catch{return json('Analytics database unavailable',503);}
}
export async function pruneAnalytics(env,now=Date.now()) {
  if(!env.ANALYTICS)return;
  const cutoff=now-90*86400000;
  await env.ANALYTICS.batch([
    env.ANALYTICS.prepare('DELETE FROM analytics_events WHERE received<?').bind(cutoff),
    env.ANALYTICS.prepare('DELETE FROM analytics_daily_budget WHERE day<?').bind(new Date(cutoff).toISOString().slice(0,10))
  ]);
}
