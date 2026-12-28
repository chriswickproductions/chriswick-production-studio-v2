export const HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ChrisWick | Marketing Studio</title><link rel="stylesheet" href="/studio.css"><script defer src="/studio.js"></script></head><body>
<div class="layout"><aside class="nav"><div class="brand"><span class="monogram">CW</span><div>CHRISWICK<small>MARKETING STUDIO</small></div></div><nav aria-label="Studio navigation"><button data-view="overview" aria-current="page">Overview</button><button data-view="campaigns">Campaigns</button><button data-view="calendar">Calendar</button><button data-view="analytics">Analytics</button></nav><div class="connection"><span class="dot"></span> Private workspace<br><small>Instagram not connected</small></div></aside>
<main><header><div><p class="eyebrow">CHRISWICK PRODUCTIONS</p><h1 id="heading">Campaign overview</h1></div><button class="primary" id="new">+ New campaign</button></header>
<div role="status" id="notice" class="notice">Loading private workspace…</div>
<section id="overview"><div class="hero"><div><p class="eyebrow">ORGANIC MARKETING</p><h2>Turn creative work<br>into client opportunities.</h2><p>Plan, approve and organize service campaigns in one place.</p></div><div class="hero-mark">CW<span>STUDIO</span></div></div><div class="kpis"><article><span>Campaign drafts</span><strong id="drafts">—</strong></article><article><span>Awaiting review</span><strong id="reviews">—</strong></article><article><span>Approved plans</span><strong id="approvals">—</strong></article><article><span>Qualified leads</span><strong>—</strong><small>Analytics not connected</small></article></div>
<h2>Service campaigns</h2><div class="services" id="services"></div><h2>Recently updated</h2><div id="recent" class="list"></div></section>
<section id="campaigns" hidden><div class="toolbar"><label>Filter by stage <select id="filter"><option value="">All stages</option><option value="draft">Draft</option><option value="review">Review</option><option value="approved">Approved plan</option></select></label></div><div id="campaign-list" class="list"></div></section>
<section id="calendar" hidden><p class="muted">Planned content · Eastern time. Dates are planning dates only and will not publish posts automatically.</p><div id="calendar-list" class="list"></div></section>
<section id="analytics" hidden><div class="empty"><h2>Analytics not connected</h2><p>Instagram authorization and website measurement must be configured before live reporting can begin.</p></div><div class="kpis"><article><span>Instagram reach</span><strong>—</strong></article><article><span>Website referrals</span><strong>—</strong></article><article><span>Qualified inquiries</span><strong>—</strong></article><article><span>Attributed revenue</span><strong>—</strong></article></div></section>
</main></div>
<dialog id="editor"><form id="form"><div class="dialog-head"><h2 id="editor-heading">New campaign</h2><button type="button" class="quiet" id="close" aria-label="Close editor">×</button></div><input type="hidden" name="id">
<label>Campaign title<input name="title" maxlength="100" required placeholder="Example: Athletic storytelling"></label><div class="fields"><label>Service<select name="service"><option>Photography</option><option>Videography</option><option>Sports Media</option><option>Strategic Communications</option><option>Graphic Design</option><option>Educational Technology</option></select></label><label>Format<select name="format"><option>Reel</option><option>Carousel</option><option>Photo</option><option>Story</option><option>Case Study</option></select></label></div>
<label>Target audience<input name="audience" maxlength="180" placeholder="Raleigh-Durham private schools"></label>
<label>Caption<textarea name="caption" maxlength="2200" rows="5" placeholder="Write or paste campaign copy…"></textarea></label>
<label>Approved media reference<input name="asset" maxlength="350" placeholder="Private R2 object key (no credentials or signed URLs)"><small>Reference only; this does not expose or upload any media.</small></label>
<div class="fields"><label>Planned date (your device time)<input type="datetime-local" name="scheduled"></label><label>Approval stage<select name="status"><option value="draft">Draft</option><option value="review">Ready for review</option><option value="approved">Approved plan</option></select></label></div>
<label class="check"><input type="checkbox" name="rights">I confirm media permission, privacy and caption approval for this plan.</label>
<p class="muted">Publishing and paid ads are disabled. Approval saves a plan only.</p><div id="form-error" role="alert" class="error"></div><button class="primary" type="submit" id="save">Save campaign</button></form></dialog>
</body></html>`;

export const CSS = `
:root{color-scheme:dark;--bg:#111216;--panel:#1b1d23;--border:#33343b;--gold:#d0b681;--text:#f4f1eb;--muted:#a9abb4;font:15px/1.5 system-ui,sans-serif}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text)}button,input,select,textarea{font:inherit}button{cursor:pointer;color:inherit}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--gold);outline-offset:3px}button:disabled{opacity:.55;cursor:wait}.layout{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:100vh}.nav{border-right:1px solid var(--border);padding:28px 19px;background:#15161b;display:flex;flex-direction:column;gap:34px}.brand{display:flex;gap:12px;align-items:center;letter-spacing:.1em;font-size:13px;font-weight:700}.monogram{display:grid;place-items:center;border:1px solid var(--gold);color:var(--gold);width:45px;height:45px;font-family:Georgia,serif;font-size:23px;letter-spacing:-.11em}.brand small{display:block;color:var(--muted);font:9px system-ui;letter-spacing:.13em;margin-top:4px}nav{display:grid;gap:7px}nav button,.quiet{border:0;background:none;border-radius:8px;text-align:left;padding:12px;color:var(--muted)}nav button[aria-current]{color:var(--gold);background:#29261f}nav button:hover{background:#24272e}.connection{margin-top:auto;border-top:1px solid var(--border);padding-top:18px;font-size:13px}.dot{display:inline-block;width:8px;height:8px;background:#8dab8d;border-radius:50%;margin-right:7px}.connection small,.muted,small{color:var(--muted)}main{width:100%;max-width:1440px;padding:32px clamp(18px,4vw,60px);margin:auto;align-self:start}header{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:22px}h1,h2,p{margin:0}h1{font-size:clamp(25px,3vw,38px);letter-spacing:-.045em;line-height:1.2}h2{font-size:21px;letter-spacing:-.025em;margin:26px 0 12px}.eyebrow{font-size:10px;letter-spacing:.18em;color:var(--gold);font-weight:650;margin-bottom:9px}.primary{background:var(--gold);color:#16120b;border:0;padding:12px 17px;font-weight:700;border-radius:7px;white-space:nowrap}.notice{border:1px solid var(--border);border-radius:8px;padding:12px 16px;margin-bottom:20px;color:var(--muted)}.hero{border:1px solid #514737;border-radius:13px;background:linear-gradient(115deg,#29231b,#19191d 55%,#121319);padding:32px;display:flex;align-items:center;justify-content:space-between;overflow:hidden}.hero h2{font-size:clamp(26px,4vw,47px);font-family:Georgia,serif;line-height:1.08;font-weight:400;margin:10px 0 15px}.hero p:not(.eyebrow){color:var(--muted);max-width:450px}.hero-mark{font:clamp(60px,12vw,146px)/1 Georgia,serif;color:#8b7755;opacity:.55;letter-spacing:-.14em;padding:20px}.hero-mark span{display:block;font:10px system-ui;letter-spacing:.48em;text-align:center;margin:12px 0 0 15px}.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}.kpis article,.list article,.services button,.empty{background:var(--panel);border:1px solid var(--border);border-radius:11px;padding:17px}.kpis span{display:block;color:var(--muted);font-size:12px}.kpis strong{display:block;font-size:30px;margin-top:5px;font-weight:500}.services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.services button{text-align:left;min-height:106px;background:linear-gradient(145deg,#2a271f,#1b1d23 80%)}.services button:hover,.list button:hover{border-color:var(--gold)}.services b{display:block;color:var(--gold);font-size:11px;letter-spacing:.13em;margin-bottom:10px}.services span{display:block;font-size:16px}.list{display:grid;gap:9px}.list article{display:flex;align-items:center;justify-content:space-between;gap:12px}.list h3{font-size:16px;margin:0 0 4px}.list p{font-size:13px;color:var(--muted)}.list button{border:1px solid var(--border);background:#202228;border-radius:6px;padding:7px 13px}.stage{font-size:12px;padding:4px 8px;border-radius:20px;background:#302b23;color:var(--gold);display:inline-block;margin-top:6px}.toolbar{margin-bottom:18px}.empty{margin:12px 0}.empty h2{margin-top:0}dialog{border:1px solid var(--border);border-radius:15px;background:#1b1d23;color:var(--text);padding:24px;width:min(620px,94vw);max-height:90vh;overflow:auto}dialog::backdrop{background:#08090bc9}.dialog-head{display:flex;align-items:center;justify-content:space-between}.dialog-head h2{margin:0}.quiet{font-size:25px}form{display:grid;gap:14px}label{display:grid;gap:5px;font-size:13px}input,select,textarea{width:100%;border:1px solid #484a53;padding:10px;border-radius:6px;background:#14151a;color:var(--text);min-width:0}textarea{resize:vertical}.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.check{display:flex;align-items:flex-start;gap:9px}.check input{width:auto;accent-color:var(--gold)}.error{color:#ffb1ad;min-height:1em}.muted{font-size:13px}.toolbar select{max-width:220px}[hidden]{display:none!important}@media(max-width:850px){.layout{display:block}.nav{gap:12px;padding:14px;border-right:0;border-bottom:1px solid var(--border)}nav{display:flex;overflow:auto}nav button{white-space:nowrap;padding:8px 11px}.connection{display:none}main{padding:22px 16px}.kpis{grid-template-columns:1fr 1fr}.services{grid-template-columns:1fr 1fr}.hero{padding:21px}.hero-mark{display:none}}@media(max-width:430px){header{align-items:flex-start;flex-direction:column}.fields{grid-template-columns:1fr}.services{grid-template-columns:1fr}.list article{align-items:flex-start}.primary{padding:10px 13px}}
`;

export const JS = `
'use strict';
const $=id=>document.getElementById(id);
const form=$('form'), dialog=$('editor');
const services=[
 ['Photography','Portraits and events','01'],['Videography','Films and production','02'],
 ['Sports Media','Athletic programs','03'],['Strategic Communications','Nonprofit and business growth','04'],
 ['Graphic Design','Visual brand identity','05'],['Educational Technology','Learning experiences','06']
];
let campaigns=[], loaded=false;
const eastern=new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short',timeZone:'America/New_York'});
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function openEditor(c,service){
 form.reset();$('form-error').textContent='';$('editor-heading').textContent=c?'Edit campaign':'New campaign';
 if(c){for(const key of ['id','title','service','format','caption','audience','asset','status'])form.elements[key].value=c[key]||'';
 if(c.scheduled){const d=new Date(c.scheduled);form.elements.scheduled.value=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);}
 form.elements.rights.checked=false; if(c.status==='approved')form.elements.status.value='review';
 }else if(service)form.elements.service.value=service;
 dialog.showModal();
}
function list(id,items,message){
 const root=$(id);root.replaceChildren();
 if(!loaded){root.append(el('p','Campaign data unavailable.','empty'));return;}
 if(!items.length){root.append(el('p',message,'empty'));return;}
 for(const c of items){
 const row=el('article'),info=el('div'); info.append(el('h3',c.title),el('p',c.service+' · '+c.format+(c.scheduled?' · '+eastern.format(new Date(c.scheduled)):'')),el('span',c.status==='approved'?'Approved plan':c.status==='review'?'Review':'Draft','stage'));
 const edit=el('button','Edit');edit.type='button';edit.addEventListener('click',()=>openEditor(c));row.append(info,edit);root.append(row);
 }
}
function render(){
 const filter=$('filter').value;
 for(const [id,status] of [['drafts','draft'],['reviews','review'],['approvals','approved']])$(id).textContent=loaded?String(campaigns.filter(c=>c.status===status).length):'—';
 list('recent',campaigns.slice(0,4),'No campaigns yet. Create your first campaign.');
 list('campaign-list',campaigns.filter(c=>!filter||c.status===filter),'No campaigns match this filter.');
 list('calendar-list',campaigns.filter(c=>c.scheduled).sort((a,b)=>a.scheduled.localeCompare(b.scheduled)),'No planned dates yet.');
}
async function refresh(){
 try{const r=await fetch('/api/campaigns'); if(!r.ok)throw new Error('Unable to load private campaign data.');
 const data=await r.json(); campaigns=data.campaigns;loaded=true;$('notice').textContent='Private planning workspace · Showing up to 250 recent records · Publishing disabled.';
 }catch(e){loaded=false;campaigns=[];$('notice').textContent=e.message+' Contact the studio administrator.';}render();
}
function navigate(view){
 const names={overview:'Campaign overview',campaigns:'Campaign manager',calendar:'Publishing calendar',analytics:'Performance intelligence'};
 for(const name of Object.keys(names))$(name).hidden=name!==view;
 document.querySelectorAll('[data-view]').forEach(b=>{if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 $('heading').textContent=names[view];
}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.view)));
for(const [service,desc,num] of services){const b=el('button');b.type='button';b.append(el('b',num),el('span',service),el('small',desc));b.addEventListener('click',()=>openEditor(null,service));$('services').append(b);}
$('new').addEventListener('click',()=>openEditor());$('close').addEventListener('click',()=>dialog.close());$('filter').addEventListener('change',render);
form.addEventListener('submit',async e=>{
 e.preventDefault();$('form-error').textContent='';$('save').disabled=true;
 try{
 const d=Object.fromEntries(new FormData(form));const id=d.id;delete d.id;d.rights=form.elements.rights.checked;
 d.scheduled=d.scheduled?new Date(d.scheduled).toISOString():'';
 const r=await fetch('/api/campaigns'+(id?'/'+id:''),{method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
 const result=await r.json();if(!r.ok)throw new Error(result.error||'Save failed');
 dialog.close();await refresh();navigate('campaigns');
 }catch(e){$('form-error').textContent=e.message;}finally{$('save').disabled=false;}
});
refresh();
`;
