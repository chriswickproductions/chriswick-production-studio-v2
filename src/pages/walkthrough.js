const steps = [
  ['Discovery','Who should this page reach?', 'We start with your audience and the action you want them to take. For this sample portrait studio, the goal is a session inquiry.', 'Tell us who you serve, what you offer and what a good inquiry looks like.', 'Audience','Primary action','Creative brief'],
  ['Scope','What belongs on the page?', 'We agree on sections, features, delivery dates and costs. Your proposal identifies who supplies the text, photographs and account access.', 'Approve the scope, payment schedule and any recurring fees before work starts.', 'Deliverables','Optional work','Written estimate'],
  ['Structure','Follow the visitor’s path.', 'We sketch where the headline, services, examples and contact details will go. The layout shows how a visitor can reach you from a phone.', 'Review the section order and the route to your main action.', 'Navigation','Contact path','Page outline'],
  ['Design','Give the page a visual voice.', 'We pair type, color and photography with your message. You see how the key section looks before we build the rest.', 'Confirm the visual direction and send one consolidated round of feedback.', 'Brand palette','Hero image','Design preview'],
  ['Development','Make the page work.', 'We build the approved sections for desktop and mobile. Selected upgrades such as forms or scheduling are connected to your accounts.', 'Open the private preview and try the main action on your phone.', 'Mobile layout','Booking action','Working preview'],
  ['Testing','Try it as a customer.', 'We review screen sizes, keyboard navigation, contrast, links and loading speed. We test any forms through to the destination inbox.', 'Verify names, hours and contact details. Confirm the site is ready to publish.', 'Device checks','Lead delivery','Launch checklist'],
  ['Launch','Go live on your domain.', 'We publish the approved site, confirm HTTPS and repeat the main customer journey on the live address. For replacements we plan a rollback.', 'Confirm domain access and the launch window. Check the live page with us.', 'Domain setup','Live check','Published site'],
  ['Handoff','Take ownership.', 'We give you access, a guide to the site and a list of renewals. We explain how to request changes and measure inquiries after launch.', 'Confirm access and choose whether you want ongoing support.', 'Site access','Next steps','Owner guide']
]
const plans = [
 ['Essential',200,'For a first online presence.', 'Up to 3 sections','A studio layout with your text and images','Call or email button','1 revision round',[]],
 ['Growth',400,'For businesses collecting inquiries.', 'Up to 5 sections','Custom colors and typography','Inquiry form and basic search setup','2 revision rounds',[0,1]],
 ['Signature',650,'For businesses taking appointments.', 'Up to 7 sections','Everything in Growth','Booking integration and photo gallery','2 revision rounds',[0,1,2,3]]
]
const extras = [['Inquiry form',100],['Search titles and descriptions',75],['Booking integration',150],['Photo gallery',100],['Copywriting for up to 3 sections',150],['Additional page section',50],['Analytics setup',75]]
const pad=n=>String(n).padStart(2,'0')
const money=n=>'$'+n.toLocaleString('en-US')
const mockups=[
 '<div class="brief"><small>01 &nbsp; / &nbsp; PORTRAIT STUDIO</small><strong>Portraits for<br>local founders.</strong><em>Request a session ↗</em></div>',
 '<small>PROJECT SCOPE</small><strong>One page</strong><p>01　 Introduction　　 ✓</p><p>02　 Selected work　 ✓</p><p>03　 Inquiries　　　 + Form</p>',
 '<div class="wire"><b></b><i></i><i></i><em></em><span></span></div>',
 '<div class="palette"></div><small>ART DIRECTION</small><strong>Aa &nbsp; Studio</strong><div class="swatch"></div>',
 '<div class="phone"></div><small>RESPONSIVE BUILD</small><strong>Studio<br>sessions.</strong><em>Book a time ↗</em>',
 '<small>REVIEW / SAMPLE</small><strong>Preflight</strong><p>✓　Phone & desktop</p><p>✓　Keyboard access</p><p>✓　Test inquiry received</p>',
 '<small>PUBLIC RELEASE</small><strong>Studio is live.</strong><p>https://studio.example</p><em>View site ↗</em>',
 '<small>CLIENT RESOURCES</small><strong>Owner guide</strong><p>01　 Account access</p><p>02　 Editing your page</p><p>03　 Support & renewals</p>'
]
const encode=bytes=>btoa(Array.from(bytes,n=>String.fromCharCode(n)).join(''))
const decode=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0))
const algo='AES-GCM'
async function seal(data){
 const key=await crypto.subtle.generateKey({name:algo,length:256},true,['encrypt'])
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const encrypted=await crypto.subtle.encrypt({name:algo,iv},key,new TextEncoder().encode(JSON.stringify(data)))
 return [new Blob([iv,encrypted]),encode(new Uint8Array(await crypto.subtle.exportKey('raw',key)))]
}
async function unlock(file,code){
 if(!file||file.size>26000000) throw Error()
 const raw=new Uint8Array(await file.arrayBuffer())
 const key=await crypto.subtle.importKey('raw',decode(code.trim()),algo,false,['decrypt'])
 const bytes=await crypto.subtle.decrypt({name:algo,iv:raw.slice(0,12)},key,raw.slice(12))
 const result=JSON.parse(new TextDecoder().decode(bytes))
 if(result.version!==1||typeof result.name!=='string'||result.frames?.length!==8||!Array.isArray(result.frames)||!result.frames.every(f=>typeof f.note==='string'&&typeof f.image==='string'&&(!f.image||/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(f.image))))throw Error()
 return result
}
const readImage=file=>new Promise((ok,no)=>{
 if(!file)return ok('')
 if(!['image/png','image/jpeg','image/webp'].includes(file.type))return no(Error())
 const reader=new FileReader()
 reader.onload=()=>ok(reader.result)
 reader.onerror=no
 reader.readAsDataURL(file)
})
export function mountWalkthrough(root,booking){
 const $=s=>root.querySelector(s)
 const all=s=>[...root.querySelectorAll(s)]
 root.innerHTML=`
 <div class="theatre">
 <div class="webrow"><span class="eyeline" id="view">ChrisWick　/　Public preview</span><button id="client">Client access ↗</button></div>
 <h1>Website design <i>&amp;</i> development</h1>
 <div class="webrow intro"><span>From first conversation to launch and handoff.</span><button id="jump">One page from $200* ↓</button></div>
 <div id="tour" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Website process. Use left and right arrow keys">
 <div class="orbit">${steps.map((s,i)=>`<button class="screen v${i}" aria-label="Show ${s[0]}" data-index="${i}"><div class="paper" aria-hidden="true">${mockups[i]}</div></button>`).join('')}</div>
 <div class="traces" aria-hidden="true"><span></span><span></span><span></span></div>
 </div>
 <div class="deck"><div aria-live="polite" id="caption"><span class="eyeline" id="step"></span><h2></h2><p id="story"></p><p id="action"></p></div>
 <div class="control"><div><button id="back" aria-label="Previous stage">←</button><button id="auto">Play tour</button><button id="next" aria-label="Next stage">→</button></div>
 <div class="ticks">${steps.map((s,i)=>`<button aria-label="${s[0]}" title="${s[0]}" data-index="${i}"></button>`).join('')}</div></div></div>
 </div>
 <section id="packages"><span class="eyeline">Single page websites　/　Pricing</span><h2>Choose your starting point.</h2>
 <p>Every build includes a mobile layout, basic testing, launch on your account and a handoff guide. Supply your own copy and images or request creative support.</p>
 <div class="plans">${plans.map(([name,price,desc,...rest],i)=>`<button aria-pressed="false" data-plan="${i}"><b>${name}</b><span>From ${money(price)}*</span><small>${desc}</small>${rest.slice(0,4).map(r=>`<small>✓　${r}</small>`).join('')}<em></em></button>`).join('')}</div>
 <div class="quote"><div><h3>Optional upgrades</h3><p>Choose only the features you need.</p>
 ${extras.map(([label,price],i)=>`<label><input type="checkbox" value="${i}">${label}<span></span></label>`).join('')}</div>
 <div class="total"><span class="eyeline">Your estimate</span><output aria-live="polite"></output><p id="detail"></p><a id="email">Request this quote ↗</a><a id="book" target="_blank" rel="noopener">Schedule a consultation ↗</a>
 <p>Need photography, video, a store or custom features? Ask for a separate quote.</p></div></div>
 <p class="terms">* All prices are in USD and negotiable based on scope. These estimates cover a single page. Domain registration, hosting and third party subscriptions are separate. We agree on deliverables, timing and final pricing in writing before work begins.</p>
 <details><summary>Optional monthly care from $99*</summary><p>Essential $99* includes hosting oversight, backups, updates and 30 minutes of edits. Growth $249* adds monthly reporting and search monitoring with 2 hours of edits. Executive $499* includes 4 hours of edits, priority support and a monthly planning call. Request care separately.</p></details>
 </section>
 <dialog><button id="dismiss">Close ×</button><h2>Client access</h2><p>Open the encrypted review file from ChrisWick. Your file and key stay in this browser tab.</p>
 <form id="open"><label>Review file<input type="file" required accept=".cwreview" /></label><label>Separate access key<input type="password" autocomplete="off" required /></label><button>Open review</button></form>
 <details><summary>Prepare a client review</summary>
 <p>Add project notes or landscape images for any stage. Blank stages use the public example. Use PNG, JPEG or WebP up to 18 MB total.</p>
 <form id="create"><label>Project name<input required maxlength="90" /></label>
 ${steps.map(([name])=>`<label>${name}<textarea aria-label="${name} notes" maxlength="1200" placeholder="Client notes"></textarea><input type="file" aria-label="${name} image" accept="image/png,image/jpeg,image/webp"></label>`).join('')}
 <button>Encrypt review file</button></form>
 <div id="export" hidden><a download="project.cwreview">Download encrypted review</a><label>Save this key and share it separately<input readonly /></label><p>Closing this window clears the key and form.</p></div></details><p id="feedback" role="alert"></p></dialog>`
 let index=0,timer,project=null,url,session=0,selected=0
 const screens=all('.screen'),ticks=all('.ticks button')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function pause(){clearTimeout(timer);timer=null;$('#auto').textContent='Play tour';$('#caption').setAttribute('aria-live','polite')}
 function show(n){
   index=(n+8)%8
   screens.forEach((el,i)=>{
     const d=(i-index+12)%8-4
     el.style.setProperty('--d',d)
     el.dataset.pos=Math.abs(d)>1?'out':d===0?'center':'side'
     el.tabIndex=-1
     el.setAttribute('aria-hidden','true')
     ticks[i].setAttribute('aria-current',String(i===index))
   })
   const [name,title,story,action,...tags]=steps[index]
   const frame=project?.frames[index]
   $('#step').textContent=pad(index+1)+' / 08　'+name+(project&&!frame.image&&!frame.note?' · Sample':'')
   $('#caption h2').textContent=title
   $('#story').textContent=frame?.note||story
   $('#action').textContent='Your part · '+action
   all('.traces span').forEach((el,i)=>el.textContent=tags[i])
   $('.traces').getAnimations({subtree:true}).forEach(a=>{if(a.animationName==='traceIn'){a.cancel();a.play()}})
 }
 function move(n){pause();show(n)}
 all('[data-index]').forEach(el=>el.onclick=()=>move(Number(el.dataset.index)))
 $('#back').onclick=()=>move(index-1)
 $('#next').onclick=()=>move(index+1)
 $('#auto').onclick=()=>{
   if(timer)return pause()
   if(index===7)show(0)
   $('#auto').textContent='Pause'
   $('#caption').setAttribute('aria-live','off')
   function advance(){if(index===7||document.hidden)return pause();show(index+1);timer=setTimeout(advance,12000)}
   timer=setTimeout(advance,12000)
 }
 $('#tour').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(index+(e.key==='ArrowLeft'?-1:1))}}
 let start
 $('#tour').ontouchstart=e=>{start=e.touches[0].clientX}
 $('#tour').ontouchend=e=>{let delta=start-e.changedTouches[0].clientX;if(Math.abs(delta)>45)move(index+Math.sign(delta))}
 $('#jump').onclick=()=>{pause();$('#packages').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})}
 $('#book').href=booking
 function update(){
  const [name,price,,,,,,included]=plans[selected]
  let total=price,chosen=[]
  all('[data-plan]').forEach((el,i)=>{el.setAttribute('aria-pressed',String(i===selected));el.querySelector('em').textContent=i===selected?'Selected ✓':'Select package →'})
  all('.quote input').forEach((el,i)=>{
   el.disabled=included.includes(i)
   el.nextElementSibling.textContent=el.disabled?'Included':'+'+money(extras[i][1])+'*'
   if(el.checked&&!el.disabled){total+=extras[i][1];chosen.push(extras[i][0])}
  })
  $('output').textContent=money(total)+'*'
  $('#detail').textContent=[name,...chosen].join(' · ')
  $('#email').href='mailto:chriswickproductions@gmail.com?subject=One%20page%20website%20inquiry&body='+encodeURIComponent('Hi Christopher,\n\nI’m interested in '+name+'.\nOptional additions: '+(chosen.join(', ')||'None')+'\nEstimated build: '+money(total)+' (negotiable)\n\nBusiness name: \nTarget launch: \nOther requests: ')
 }
 all('[data-plan]').forEach((el,i)=>el.onclick=()=>{selected=i;update()})
 all('.quote input').forEach(el=>el.onchange=update)
 const dialog=$('dialog')
 function present(data){
   project=data
   $('#view').textContent=data?'Private review / '+data.name:'ChrisWick　/　Public preview'
   $('#client').textContent=data?'Close review ×':'Client access ↗'
   screens.forEach((el,i)=>{
     el.querySelector('img')?.remove()
     const src=data?.frames[i].image
     el.querySelector('.paper').hidden=!!src
     if(src){const image=new Image();image.src=src;image.alt='';el.append(image)}
   })
   move(0)
 }
 $('#client').onclick=()=>{pause();if(project)present(null);else dialog.showModal()}
 $('#dismiss').onclick=()=>dialog.close()
 function clear(){
   session++
   if(url)URL.revokeObjectURL(url)
   url=null
   $('#export').hidden=true;$('#export input').value='';$('#feedback').textContent=''
   $('#create').reset();$('#open').reset();$('dialog details').open=false
 }
 dialog.onclose=clear
 $('#open').onsubmit=async e=>{
   e.preventDefault()
   const id=session
   try{
     const data=await unlock($('#open input').files[0],$('#open input[type=password]').value)
     if(id!==session)return
     present(data);dialog.close()
   }catch{if(id===session)$('#feedback').textContent='Unable to open. Check the file and key.'}
 }
 $('#create').onsubmit=async e=>{
   e.preventDefault()
   const id=session,button=$('#create button')
   button.disabled=true;$('#feedback').textContent='';$('#export').hidden=true
   try{
     const files=all('#create input[type=file]').map(el=>el.files[0])
     if(files.reduce((sum,f)=>sum+(f?.size||0),0)>18000000)throw Error()
     const frames=await Promise.all(all('textarea').map(async(el,i)=>({note:el.value,image:await readImage(files[i])})))
     const [blob,key]=await seal({version:1,name:$('#create input').value,frames})
     if(id!==session)return
     if(url)URL.revokeObjectURL(url)
     url=URL.createObjectURL(blob)
     $('#export a').href=url;$('#export input').value=key;$('#export').hidden=false
     $('#export input').select()
   }catch{if(id===session)$('#feedback').textContent='Check your image formats, total size and HTTPS connection.'}
   finally{button.disabled=false}
 }
 const leave=()=>{clear();if(project)present(null);pause()}
 window.addEventListener('pagehide',leave)
 show(0);update()
 return ()=>{window.removeEventListener('pagehide',leave);leave();root.replaceChildren()}
}
