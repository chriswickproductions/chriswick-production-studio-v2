/* ChrisWick first-party analytics. No form values, fingerprints, full URLs or screen recordings. */
(() => {
  'use strict';
  const HOST = 'chriswick-production-studio-v2.chriswickproductions.workers.dev';
  if (location.hostname !== HOST || window.__cwAnalytics) return;
  window.__cwAnalytics = true;
  const endpoint = '/api/analytics/collect', optKey = 'cw-analytics-optout', sessionKey = 'cw-analytics-session';
  const pages = new Set(['/', '/home', '/about', '/qualifications', '/service/photography', '/service/videography', '/service/graphic-design', '/service/social-media-campaigns', '/service/web-design', '/service/consultation', '/destiny-xvi']);
  const normalized = p => p.replace(/\/index(?:\.html)?$/, '').replace(/\/$/, '') || '/';
  const slug = value => /^[a-z0-9][a-z0-9_-]{0,63}$/.test(value || '') ? value : '';
  const pathNow = () => normalized(location.pathname);
  const uuid = () => crypto.randomUUID();
  const disabled = () => {
    try { return localStorage.getItem(optKey) === '1' || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1'; } catch { return true; }
  };
  function device() { return innerWidth < 600 ? 'mobile' : innerWidth < 1024 ? 'tablet' : 'desktop'; }
  let session, view, path, queue = [], elapsed = 0, last = performance.now(), lastActivity = Date.now(), initialized = false;
  function campaign() {
    const p = new URLSearchParams(location.search);
    let ref = '';
    try { ref = new URL(document.referrer).hostname.toLowerCase(); } catch {}
    let fallback = ref.includes('google.') ? 'google' : ref.includes('bing.') ? 'bing' : ref.includes('instagram.') ? 'instagram' : ref.includes('facebook.') ? 'facebook' : ref.includes('linkedin.') ? 'linkedin' : ref === HOST || !ref ? 'direct' : 'referral';
    return { campaign: slug(p.get('utm_campaign')), source: slug(p.get('utm_source')) || fallback, medium: slug(p.get('utm_medium')) || (fallback === 'direct' ? 'direct' : ['google','bing'].includes(fallback) ? 'organic' : 'referral'), content: slug(p.get('utm_content')) };
  }
  function getSession() {
    let old;
    try { old = JSON.parse(sessionStorage.getItem(sessionKey) || 'null'); } catch {}
    const tagged = new URLSearchParams(location.search).has('utm_campaign');
    const current = campaign();
    if (!old || Date.now() - old.last > 1800000 || (tagged && ['campaign','source','medium','content'].some(k => old[k] !== current[k]))) old = { id: uuid(), ...current };
    old.last = Date.now();
    try { sessionStorage.setItem(sessionKey, JSON.stringify(old)); } catch {}
    return old;
  }
  function record(kind, details = {}) {
    if (disabled() || !session || !view || !pages.has(path)) return;
    const { id, campaign, source, medium, content } = session;
    queue.push({ id:uuid(), session:id, view, path, kind, campaign, source, medium, content, device:device(), ...details });
    if (queue.length >= 12) flush();
  }
  function flush() {
    if (!queue.length) return;
    if (disabled()) { queue = []; return; }
    const events = queue.splice(0, 12), body = JSON.stringify({ events });
    if (!navigator.sendBeacon?.(endpoint, new Blob([body], { type:'application/json' }))) {
      fetch(endpoint, { method:'POST', body, headers:{'Content-Type':'application/json'}, keepalive:true, credentials:'same-origin', cache:'no-store' }).catch(() => {});
    }
  }
  function tick() {
    const now = performance.now(), delta = Math.min(5, Math.max(0,(now-last)/1000)); last = now;
    if (document.visibilityState === 'visible' && (Date.now()-lastActivity < 60000 || Array.from(document.querySelectorAll('video')).some(v => !v.paused && !v.ended))) elapsed += delta;
  }
  function engagement() {
    tick();
    if (elapsed >= 1) { const seconds = Math.min(60, Math.floor(elapsed)); elapsed -= seconds; record('engagement', { seconds }); }
  }
  function enter() {
    const next = pathNow();
    if (initialized && next === path) return;
    if (initialized) { engagement(); flush(); }
    initialized = true; path = next; elapsed = 0; last = performance.now(); lastActivity = Date.now();
    if (!pages.has(path) || disabled()) { session = null; view = null; return; }
    session = getSession(); view = uuid(); record('view'); flush();
  }
  for (const name of ['pushState','replaceState']) {
    const original = history[name];
    history[name] = function(...args) { const result = original.apply(this,args); enter(); return result; };
  }
  window.addEventListener('popstate', enter);
  for (const name of ['pointerdown','keydown','scroll','touchstart']) window.addEventListener(name, () => {
    if (Date.now() - lastActivity > 1800000) { engagement(); flush(); initialized = false; enter(); }
    lastActivity = Date.now();
    if (session && Date.now()-session.last > 60000) { session.last=Date.now(); try {sessionStorage.setItem(sessionKey,JSON.stringify(session));} catch {} }
  }, { passive:true });
  document.addEventListener('click', e => {
    if (!e.isTrusted || !(e.target instanceof Element) || e.target.closest('form,input,textarea,select,[contenteditable],#cw-privacy')) return;
    const el = e.target.closest('a,button,[role="button"],video,img') || e.target;
    const region = el.closest('header,nav,main,footer,section,article,aside,dialog');
    const tag = region?.tagName.toLowerCase() || 'page';
    const safeId = slug((region?.id || '').toLowerCase());
    let target = el.tagName.toLowerCase();
    if (el instanceof HTMLAnchorElement) {
      try { const url = new URL(el.href); const p = normalized(url.pathname); target = url.origin === location.origin && pages.has(p) ? 'link:' + p : url.protocol === 'mailto:' ? 'contact-email' : url.protocol === 'tel:' ? 'contact-phone' : url.origin === 'https://cal.com' ? 'consultation-scheduler' : 'external-link'; } catch {}
    } else { const id = slug((el.id || '').toLowerCase()); if(id) target += ':' + id; }
    const h = Math.max(document.documentElement.scrollHeight,innerHeight), w = Math.max(document.documentElement.scrollWidth,innerWidth);
    const coord = (v,max) => Math.max(0,Math.min(11,Math.floor(v/max*12)));
    record('click', { area: tag + (safeId ? ':'+safeId : ''), target, x: e.detail ? coord(e.clientX+scrollX,w) : null, y: e.detail ? coord(e.clientY+scrollY,h) : null });
    flush();
  }, true);
  document.addEventListener('play', e => { if (e.isTrusted && e.target instanceof HTMLVideoElement) { record('video', { area:'video',target:'play' }); flush(); } }, true);
  document.addEventListener('visibilitychange', () => { engagement(); flush(); last=performance.now(); });
  window.addEventListener('pagehide', () => { engagement(); flush(); });
  window.addEventListener('pageshow', e => { if(e.persisted){ initialized=false; enter(); } });
  setInterval(tick, 1000);
  setInterval(() => { engagement(); flush(); }, 30000);
  // A restrained footer control, visible without affecting the portfolio components.
  function privacy() {
    if (document.getElementById('cw-privacy')) return;
    const wrap=document.createElement('details'); wrap.id='cw-privacy';
    wrap.style.cssText='position:fixed;bottom:8px;left:8px;z-index:1000;color:#fff;background:#181b20e8;border:1px solid #777;border-radius:6px;padding:6px 9px;font:11px/1.4 system-ui;max-width:min(290px,90vw)';
    const summary=document.createElement('summary');summary.textContent='Analytics privacy';summary.style.cursor='pointer';
    const p=document.createElement('p');p.textContent='ChrisWick measures anonymous tab visits, page engagement, campaign links and coarse click locations. No form inputs, raw IPs, recordings or personal profiles. Data is retained for 90 days. Your browser privacy signals are respected.';
    const b=document.createElement('button');b.type='button';b.style.cssText='font:inherit;padding:5px 8px;cursor:pointer';
    const update=()=>{b.textContent=disabled()?'Enable analytics on this browser':'Disable analytics on this browser';b.disabled=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';};
    b.onclick=()=>{try{if(disabled()){localStorage.removeItem(optKey);initialized=false;enter();}else{localStorage.setItem(optKey,'1');sessionStorage.removeItem(sessionKey);queue=[];session=null;view=null;}update();}catch{}};
    wrap.append(summary,p,b); document.body.append(wrap); update();
  }
  privacy(); enter();
})();
