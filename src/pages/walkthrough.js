const steps = [
  ['Discovery','Who should this page reach?', 'We start with your audience and the action you want them to take. For ChrisWick, one goal is a project inquiry.', 'Tell us who you serve, what you offer and what a good inquiry looks like.', 'Audience','Primary action','Creative brief'],
  ['Scope','What belongs on the page?', 'We agree on sections, features, delivery dates and costs. Your proposal identifies who supplies the text, photographs and account access.', 'Approve the scope, payment schedule and any recurring fees before work starts.', 'Deliverables','Optional work','Written estimate'],
  ['Structure','Follow the visitor’s path.', 'We sketch where the headline, services, examples and contact details will go. The layout shows how a visitor can reach you from a phone.', 'Review the section order and the route to your main action.', 'Navigation','Contact path','Page outline'],
  ['Design','Give the page a visual voice.', 'We pair type, color and photography with your message. You see how the key section looks before we build the rest.', 'Confirm the visual direction and send one consolidated round of feedback.', 'Brand palette','Hero image','Design preview'],
  ['Development','Make the page work.', 'We build the approved sections for desktop and mobile. Selected upgrades such as forms or scheduling are connected to your accounts.', 'Open the private preview and try the main action on your phone.', 'Mobile layout','Booking action','Working preview'],
  ['Testing','Try it as a customer.', 'We review screen sizes, keyboard navigation, contrast, links and loading speed. We test any forms through to the destination inbox.', 'Verify names, hours and contact details. Confirm the site is ready to publish.', 'Device checks','Lead delivery','Launch checklist'],
  ['Launch','Go live on your domain.', 'We publish the approved site, confirm HTTPS and repeat the main customer journey on the live address. For replacements we plan a rollback.', 'Confirm domain access and the launch window. Check the live page with us.', 'Domain setup','Live check','Published site'],
  ['Handoff','Take ownership.', 'We give you access, a guide to the site and a list of renewals. We explain how to request changes and measure inquiries after launch.', 'Confirm access and choose whether you want ongoing support.', 'Site access','Next steps','Owner guide']
]
const guides = [
  {
    time:'1 to 2 days', result:'A one page creative brief',
    heading:'Questions for our first call',
    items:['What does your business do, how long have you been open and what is your mission?',
      'Who is your ideal customer and how do they find you today?',
      'Which service brings in the most revenue? Why do customers choose you over a competitor?',
      'What gets in the way of a sale today? Should visitors call, book, donate or request a quote?',
      'What branding, photos, video and copy can you share? Who owns your domain?',
      'What is your budget, target launch date and measure of success? Who can approve the work?'],
    sign:'Confirm the audience, main offer and one measurable goal by email. For example, we might track project inquiries in the first 30 days.',
    money:'We discuss your budget before proposing a package. The brief is yours to review before committing to a build.'
  },
  {
    time:'2 to 3 days',result:'An itemized proposal and schedule',
    heading:'What your estimate covers',
    items:['Choose a starting package and list the sections in order of priority.',
      'Separate included work from optional integrations, creative services and recurring fees.',
      'Name the person supplying each asset and set deadlines for content and feedback.',
      'Agree on revision rounds, launch criteria and the metric we will track.'],
    sign:'Sign the scope and confirm the kickoff date. If you request new work later, we send the cost and timing change for written approval first.',
    money:'Example only for a $200 build — $80 at kickoff, $60 after design approval and $60 before launch. Your signed proposal sets the actual terms.'
  },
  {
    time:'2 to 4 days',result:'A section map and mobile wireframe',
    heading:'Trace the path to an inquiry',
    items:['Identify the first message a visitor should see and place the main action beside it.',
      'Arrange the offer, examples and contact options in reading order.',
      'Mark where photographs, testimonials and buttons belong on a small screen.',
      'Walk through a visit together, from the first headline to the final tap.'],
    sign:'Confirm the section order, navigation labels and destination of each button in writing. Flag any missing content before visual design.',
    money:'If the outline needs more sections than your plan includes, we price those separately before adding them.'
  },
  {
    time:'3 to 5 days',result:'Desktop and phone design previews',
    heading:'Review the look and feel',
    items:['Compare the headline, type sizes and colors with your brand materials.',
      'Check photo crops, contrast and the prominence of the main action.',
      'Collect feedback from your team in one list, grouped by section.',
      'Review the revised design against the agreed brief.'],
    sign:'Have your decision maker approve the final visual direction in writing. Essential includes one revision round. Growth and Signature include two.',
    money:'Under the sample payment schedule, 30% is due at design approval. Additional revisions require an agreed quote.'
  },
  {
    time:'5 to 15 days',result:'A working preview for review',
    heading:'What we connect and build',
    items:['Build the approved layout for mobile, tablet and desktop.',
      'Place approved copy and media, then optimize images for loading speed.',
      'Connect the phone or email button and any selected forms, analytics or booking tools.',
      'Use account invitations to grant the access we need. Keep your passwords private.'],
    sign:'Try the preview on your phone. Send one list of issues with the page section, device and expected result. We separate fixes from new requests.',
    money:'Third party subscriptions are separate. We confirm any ongoing cost before connecting a paid service.'
  },
  {
    time:'2 to 4 days',result:'A test report and correction list',
    heading:'Before you approve launch',
    items:['Verify names, pricing, hours, spelling, image permissions and contact details.',
      'Try navigation, links, call buttons and booking from a phone and a computer.',
      'Submit a test inquiry where included. Confirm required fields, errors, confirmation and inbox delivery.',
      'Check keyboard navigation, visible focus, image descriptions, contrast and form labels.',
      'Check browser layouts, zoom, image loading, broken links and page speed.',
      'Retest fixes and document any outstanding items before signoff.'],
    sign:'Review the test results and confirm acceptance in writing. If a core action fails, we correct it and repeat the test before release.',
    money:'We correct defects in agreed functionality within scope. New features receive a separate estimate.'
  },
  {
    time:'1 to 2 days',result:'A live site and launch confirmation',
    heading:'What happens on launch day',
    items:['Confirm domain ownership, the release window and who can authorize publication.',
      'For an existing site, preserve a restorable copy and agree on a rollback plan. Protect business email settings.',
      'Publish the approved build and check the secure address, redirects and mobile layout.',
      'Repeat the customer journey on the live domain. Confirm inquiries arrive and any agreed tracking works.',
      'Check search visibility settings and submit the sitemap where included. Search rankings are not guaranteed.'],
    sign:'Authorize publication in writing after final review. We send the live link and results of our checks for your confirmation.',
    money:'Under the sample schedule, the final 30% is due after acceptance and before publication.'
  },
  {
    time:'1 to 2 days',result:'Account access and an owner guide',
    heading:'What you take with you',
    items:['Confirm you can access your domain, hosting and connected accounts.',
      'Review the owner guide together, including editing options, support contacts and renewal dates.',
      'Record who handles future updates, backups and changes to the page.',
      'Compare first month calls, inquiries or bookings with the goal from discovery.'],
    sign:'Acknowledge receipt of the site and account access in writing. Confirm the support period and choose whether you want ongoing care.',
    money:'The proposal sets the defect correction period. Monthly care is optional and starts at $99*. New features can be quoted separately.'
  }
]
const plans = [
 ['Essential',200,'For a first online presence.', 'Up to 3 sections','A studio layout with your text and images','Call or email button','1 revision round',[]],
 ['Growth',400,'For businesses collecting inquiries.', 'Up to 5 sections','Custom colors and typography','Inquiry form and basic search setup','2 revision rounds',[0,1]],
 ['Signature',650,'For businesses taking appointments.', 'Up to 7 sections','Everything in Growth','Booking integration and photo gallery','2 revision rounds',[0,1,2,3]]
]
const extras = [['Inquiry form',100],['Search titles and descriptions',75],['Booking integration',150],['Photo gallery',100],['Copywriting for up to 3 sections',150],['Additional page section',50],['Analytics setup',75]]
const pad=n=>String(n).padStart(2,'0')
const money=n=>'$'+n.toLocaleString('en-US')
// Each public frame has one phase, page, teaching point and three callouts.
// Private reviews keep the existing eight-frame file format.
const examples = [
 [0,'about','About','/about','The About page pairs Christopher’s portrait with his background in communications. We start by asking who needs to trust your business and what they want to know before they reach out.','Credentials','Contact','Portrait'],
 [0,'social','Social Media Campaigns','/service/social-media-campaigns','The campaign page pairs a vertical reel with audience data. We use evidence like this to decide who your website should reach and what visitors should do next.','Audience','Campaign goal','Reel'],
 [1,'consult','Consultation','/service/consultation','The consultation page lists specific deliverables. We use the same approach in your proposal so you know which services, revisions and launch tasks are included.','Deliverables','Next service','Scope'],
 [1,'impact','Expertise & Impact','/qualifications','The expertise page puts results beside the work behind them. Before designing your page, we agree on one outcome to track, such as qualified inquiries or bookings.','Experience','Partnerships','Results'],
 [2,'home','Home','/home','The home page gives a visitor three paths to explore services, review qualifications or discuss a project. We map the shortest route from your headline to a customer action.','Studio identity','Portrait','Service links'],
 [2,'writing','Writing & Publications','/about#writing','A short headline, a summary and a link give readers a way to scan each publication. We organize your content so visitors can choose what to read without opening every item.','Navigation','Article links','Headlines'],
 [3,'photo','Photography','/service/photography','The portrait anchors the photography page while the surrounding work shows the range of the portfolio. We review image crops and make sure the booking button stands out.','Gallery','Booking','Portrait'],
 [3,'design','Graphic Design','/service/graphic-design','The graphic design page uses angled posters, a central portrait and bold type. We choose which elements should draw attention first and check that the artwork stays readable on phones.','Typography','Explore work','Artwork'],
 [4,'film','Videography','/service/videography','The film page brings widescreen playback and film selection together. We build and connect the interactions in your scope, then test how they behave on different screens.','Film selection','Controls','Film title'],
 [5,'web','Web Design pricing','/service/web-design#packages','Try the calculator below. Adding a $100 inquiry form to Essential should change $200 to $300. Switching to Growth should show $400 because the form is included. This is the kind of customer journey we test.','Packages','Estimate','Add-ons'],
 [6,'entry','Landing page','/','The first public screen invites visitors to enter the portfolio. At launch we open the live address, follow the main button and confirm that the next page and its images load.','Brand','Entry button','First impression'],
 [7,'gallery','Destiny XVI gallery','/destiny-xvi/index.html','This gallery gives a client a dedicated link to share. At handoff we walk through the finished experience, confirm access and explain how to request updates.','Gallery menu','Photo controls','Story link']
]
// Percentage targets in each page capture, ordered top right, bottom right, bottom left.
const targets={
 about:[[75,31],[62,85],[26,65]],social:[[77,50],[60,80],[27,62]],
 consult:[[85,42],[83,83],[28,29]],impact:[[81,39],[77,86],[16,88]],
 home:[[81,23],[75,63],[19,89]],writing:[[76,9],[81,83],[29,70]],
 photo:[[82,45],[60,81],[44,60]],design:[[77,26],[60,81],[22,61]],
 film:[[86,19],[85,92],[17,94]],web:[[82,31],[67,89],[18,86]],
 entry:[[68,39],[55,71],[16,67]],gallery:[[84,6],[62,85],[55,93]]
}
const pageImage=example=>'/web-examples/'+example[1]+'.jpg'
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
 <div class="orbit"></div>
 <svg class="leaders" aria-hidden="true"></svg>
 <div class="traces" aria-hidden="true"><span></span><span></span><span></span></div>
 </div>
 <div class="deck"><div aria-live="polite" id="caption"><span class="eyeline" id="step"></span><h2></h2><a id="sourcePage" target="_blank" rel="noopener noreferrer"></a><p id="story"></p><p id="action"></p></div>
 <div class="control"><div><button id="back" aria-label="Previous example">←</button><button id="auto">Play tour</button><button id="next" aria-label="Next example">→</button></div>
 <div class="ticks">${steps.map((s,i)=>`<button aria-label="${s[0]}" title="${s[0]}" data-index="${i}"></button>`).join('')}</div></div></div>
 <details id="phaseGuide">
 <summary><span>Explore This Phase</span><span id="duration"></span></summary>
 <div id="phaseBody" aria-live="polite"></div>
 <div class="guideNav"><button id="fold">Close details ↑</button><button id="continue"></button></div>
 </details>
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
 let frames=[],screens=[],position=0
 const ticks=all('.ticks button')
 function buildFrames(){
   $('.orbit').classList.toggle('private',!!project)
   frames=project?steps.map((_,i)=>examples.find(e=>e[0]===i)):examples
   screens=frames.map((example,k)=>{
     const el=document.createElement('button')
     el.className='screen'
     el.type='button'
     const image=new Image()
     image.src=project?.frames[example[0]].image||pageImage(example)
     image.alt=''
     image.decoding='async'
     el.append(image)
     el.onclick=()=>{pause();show(k)}
     return el
   })
   $('.orbit').replaceChildren(...screens)
 }
 buildFrames()
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function pause(){clearTimeout(timer);timer=null;$('#auto').textContent='Play tour';$('#caption').setAttribute('aria-live','polite')}
 const guide=$('#phaseGuide')
 const reveal=()=>guide.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
 guide.ontoggle=()=>{if(guide.open){pause();reveal()}}
 $('#fold').onclick=()=>{
   guide.open=false
   $('#phaseGuide summary').focus({preventScroll:true})
   $('#caption').scrollIntoView({block:'center'})
 }
 $('#continue').onclick=()=>{
   if(index===7){$('#jump').click();$('#packages button').focus({preventScroll:true});return}
   move(index+1)
   $('#phaseGuide summary').focus({preventScroll:true})
   reveal()
 }
 function drawLines(){
   if(!root.isConnected||!$('#tour'))return
   const svg=$('.leaders'),w=svg.clientWidth,h=svg.clientHeight
   if(project){svg.innerHTML='';return}
   const sw=screens[position].offsetWidth,sh=screens[position].offsetHeight
   const points=targets[frames[position][1]]
   svg.innerHTML=all('.traces span').map((label,i)=>{
     const x=label.offsetLeft+(i===2?label.offsetWidth+6:-6)
     const y=label.offsetTop+label.offsetHeight/2
     const tx=(w-sw)/2+sw*points[i][0]/100,ty=(h-sh)/2+sh*points[i][1]/100
     const elbow=x+(i===2?1:-1)*Math.min(w*.045,Math.abs(x-tx)*.4)
     return `<path d="M${x} ${y} H${elbow} L${tx} ${ty}" fill="none" stroke="#ffe3b9" stroke-width="1.3"/>
       <circle cx="${tx}" cy="${ty}" r="5" fill="#fff1cf" stroke="#deaa6b70" stroke-width="6"/>`
   }).join('')
 }
 const observer=new ResizeObserver(drawLines)
 observer.observe($('#tour'))
 function show(n){
   const count=frames.length
   position=(n+count)%count
   const example=frames[position]
   index=example[0]
   screens.forEach((el,i)=>{
     const d=(i-position+count*1.5)%count-count/2
     el.style.setProperty('--d',d)
     el.dataset.pos=Math.abs(d)>1?'out':d===0?'center':'side'
     el.tabIndex=-1
     el.setAttribute('aria-hidden','true')
   })
   ticks.forEach((el,i)=>el.setAttribute('aria-current',String(i===index)))
   const [name,title,story,action,...tags]=steps[index]
   const g=guides[index]
   $('#duration').textContent='Est. '+g.time
   $('#phaseBody').innerHTML=`
    <div><span class="eyeline">Phase ${pad(index+1)} / ${name}</span><h3>${g.heading}</h3>
     <ol>${g.items.map(item=>`<li>${item}</li>`).join('')}</ol>
    </div>
    <aside><h4>What you receive</h4><p>${g.result}</p>
     <h4>Approval</h4><p>${g.sign}</p>
     <h4>Cost &amp; timing</h4><p>${g.money}</p>
     <small>Time estimates depend on scope, materials and feedback. Your proposal sets the schedule.</small>
    </aside>`
   $('#continue').textContent=index===7?'Compare packages ↓':'Next · '+steps[index+1][0]+' →'
   const frame=project?.frames[index]
   $('#step').textContent=pad(index+1)+' / 08　'+name+(project&&!frame.image&&!frame.note?' · ChrisWick example':'')
   $('#caption h2').textContent=title
   const link=$('#sourcePage')
   link.hidden=!!frame?.image
   link.href=example[3]
   link.textContent=(project?'ChrisWick example':('Example '+pad(position+1)+' / '+frames.length))+'　'+example[2]+' ↗'
   $('#story').textContent=frame?.note||(project?story:example[4])
   $('#action').textContent='Your part · '+action
   all('.traces span').forEach((el,i)=>el.textContent=project?tags[i]:example[5+i])
   drawLines()
   $('.traces').getAnimations({subtree:true}).forEach(a=>{if(a.animationName==='traceIn'){a.cancel();a.play()}})
 }
 function move(phase){pause();show(frames.findIndex(item=>item[0]===phase))}
 function shift(delta){pause();show(position+delta)}
 all('[data-index]').forEach(el=>el.onclick=()=>move(Number(el.dataset.index)))
 $('#back').onclick=()=>shift(-1)
 $('#next').onclick=()=>shift(1)
 $('#auto').onclick=()=>{
   if(timer)return pause()
   guide.open=false
   if(index===7)show(0)
   $('#auto').textContent='Pause'
   $('#caption').setAttribute('aria-live','off')
   function advance(){if(index===7||document.hidden)return pause();show(position+1);timer=setTimeout(advance,12000)}
   timer=setTimeout(advance,12000)
 }
 $('#tour').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shift((e.key==='ArrowLeft'?-1:1))}}
 let start
 $('#tour').ontouchstart=e=>{start=e.touches[0].clientX}
 $('#tour').ontouchend=e=>{let delta=start-e.changedTouches[0].clientX;if(Math.abs(delta)>45)shift(Math.sign(delta))}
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
   buildFrames()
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
 return ()=>{observer.disconnect();window.removeEventListener('pagehide',leave);leave();root.replaceChildren()}
}
