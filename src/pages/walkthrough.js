const steps = [
  ['Discovery','Who should your website reach?', 'We start with your audience and the action you want them to take. We choose a result you can measure, such as appointment requests in the first month.', 'Tell us who you serve, what you offer and what a good inquiry looks like.', 'Audience','Primary action','Creative brief'],
  ['Scope','What belongs on your website?', 'We agree on pages, sections, features, delivery dates and costs. Your proposal identifies who supplies the text, photographs and account access.', 'Approve the scope, payment schedule and any recurring fees before work starts.', 'Deliverables','Optional work','Written estimate'],
  ['Structure','Follow the visitor’s path.', 'We sketch where the headline, services, examples and contact details will go. The layout shows how a visitor can reach you from a phone.', 'Review the menu, section order and the route to your main action.', 'Navigation','Contact path','Page outline'],
  ['Design','Give your site a visual voice.', 'We pair type, color and photography with your message. You see how the key section looks before we build the rest.', 'Confirm the visual direction and send one consolidated round of feedback.', 'Brand palette','Hero image','Design preview'],
  ['Development','Make the site work.', 'We build the approved pages and menus for desktop and mobile. Selected upgrades such as forms or scheduling are connected to your accounts.', 'Open the private preview and try the main action on your phone.', 'Mobile layout','Booking action','Working preview'],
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
    items:['Choose a package. For Signature, choose up to five separate pages or one page with up to eight sections.',
      'Separate included work from optional integrations, creative services and recurring fees.',
      'Name the person supplying each asset and set deadlines for content and feedback.',
      'Agree on revision rounds, launch criteria and the metric we will track.'],
    sign:'Sign the scope and confirm the kickoff date. If you request new work later, we send the cost and timing change for written approval first.',
    money:'Essential is payable in full upfront. For Growth and Signature, the proposed schedule is 50% to reserve your project and 50% after final approval, before launch. Your signed proposal sets the terms.'
  },
  {
    time:'2 to 4 days',result:'A site map and mobile wireframe',
    heading:'Trace the path to an inquiry',
    items:['Identify the first message a visitor should see and place the main action beside it.',
      'Map the menu and page addresses. Arrange the offer, examples and contact options in reading order.',
      'Mark where photographs, testimonials and buttons belong on a small screen.',
      'Walk through a visit together, from the first headline to the final tap.'],
    sign:'Confirm the section order, navigation labels and destination of each button in writing. Flag any missing content before visual design.',
    money:'We quote pages or sections beyond your selected scope before adding them.'
  },
  {
    time:'3 to 5 days',result:'Desktop and phone design previews',
    heading:'Review the look and feel',
    items:['Compare the headline, type sizes and colors with your brand materials.',
      'Check photo crops, contrast and the prominence of the main action.',
      'Collect feedback from your team in one list, grouped by section.',
      'Review the revised design against the agreed brief.'],
    sign:'Have your decision maker approve the final visual direction in writing. Essential includes one revision round, Growth includes two and Signature includes three.',
    money:'Design approval moves the project into development. We quote extra revisions before work begins.'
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
      'Open each page and check its title and address. Try navigation, links, call buttons and booking from a phone and a computer.',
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
    money:'Essential is prepaid. For Growth and Signature, the remaining 50% is due after acceptance and before publication.'
  },
  {
    time:'1 to 2 days',result:'Account access and an owner guide',
    heading:'What you take with you',
    items:['Confirm you can access your domain, hosting and connected accounts.',
      'Review the owner guide together, including editing options, support contacts and renewal dates.',
      'Record who handles future updates, backups and changes to the page.',
      'Compare first month calls, inquiries or bookings with the goal from discovery.'],
    sign:'Acknowledge receipt of the site and account access in writing. Confirm the support period and choose whether you want ongoing care.',
    money:'The proposal sets the defect correction period. Monthly care is optional and starts at $43.95* per month. New features can be quoted separately.'
  }
]
// Store build prices and extras in cents for exact estimates.
const plans = [
 {name:'Essential',price:19900,reference:23999,upfront:true,weeks:'2–3',goal:'Get found and contacted',lead:'For solo founders who need a first website and a simple way to receive inquiries.',features:['One page with up to 4 sections using a studio layout','Your colors, logo and supplied content','Up to 6 photos and a testimonial','Inquiry form, direct call and social links','Search title and description','1 round of revisions'],included:[]},
 {name:'Growth',price:43900,reference:63999,upfront:false,weeks:'4–6',goal:'Turn visits into bookings',lead:'For service businesses ready to turn interest into scheduled appointments.',features:['Essential features on one page with up to 6 sections','Custom layout and a gallery of up to 15 photos','Copywriting for 3 key sections','Connect your existing booking calendar','Track inquiries and booking clicks','2 rounds of revisions'],included:[0,1,2,3,4]},
 {name:'Signature',price:74000,reference:153999,upfront:false,weeks:'6–8',goal:'Launch a complete website',lead:'Choose up to 5 separate pages or one scrolling page with up to 8 sections. Both cost $740.',features:['Growth features, including booking and analytics','Site navigation and search titles for each page','Brand strategy workshop and website copy','A featured case study and supplied video','Connect one CRM and an inquiry follow-up email','Campaign tracking and a 30 day results review','3 rounds of revisions'],included:[0,1,2,3,4,5,6]}
]
const formats=['Full website · Up to 5 pages','Single page · Up to 8 sections']
const extras=[['Expanded photo gallery',8999],['Booking integration',14999],['Copywriting for 3 sections',18999],['Inquiry and booking analytics',8999],['Custom section layout',14999],['CRM connection and follow-up email',28999],['Campaign tracking and 30 day review',24999],['One extra section',7999]]
const growthBundle=plans[1].included.reduce((sum,i)=>sum+extras[i][1],plans[0].price)
const goals=[
 ['My story','Introduce the person behind the business. Lead with a portrait, your story and a personal invitation to connect.'],
 ['My work','Let the work speak first. Open with a featured project, showcase your range and offer a clear booking action.'],
 ['My services','Show what customers can hire you for. Pair each service with a deliverable and a way to request a quote.'],
 ['My results','Lead with evidence. Show what changed for a client, explain your role and invite a similar project.']
]
const meetings=[
 ['Who should see themselves in your story?','A creative brief naming your audience, first impression and primary action.'],
 ['What must be ready on launch day?','An itemized scope with costs, responsibilities and dates.'],
 ['What should a visitor see first, second and third?','A site map and mobile outline showing how visitors reach your main action.'],
 ['Which images and words feel most like you?','A visual preview and a list of the revisions we agreed on.'],
 ['Can a customer complete the action you chose?','A working preview and the status of each integration.'],
 ['What still needs attention before we publish?','A test report showing fixes, open items and the approval decision.'],
 ['Are you ready for customers to visit?','The live link and a record of the checks we repeated after publishing.'],
 ['Who will manage updates and measure results?','Your owner guide, account access checklist and optional care plan.']
]
const percentOff=plan=>((plan.reference-plan.price)*100/plan.reference).toFixed(2)+'% off'
function paymentTerms(plan,add){
 const total=plan.price+add
 if(plan.upfront)return money(total)+' due in full upfront.'
 const deposit=Math.round(total/2)
 return money(deposit)+' to reserve your project and '+money(total-deposit)+' after approval, before launch.'
}
const buildPrice=(plan,add=0)=>money(plan.price+add)
const pad=n=>String(n).padStart(2,'0')
const money=cents=>(cents/100).toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:cents%100?2:0})
// One agenda for each development stage, in review-file order.
const agendas = [
 ['Who you want to reach','What makes your offer different','What visitors should do next','Creative brief'],
 ['Which features you need at launch','Who supplies text, photos and access','Budget, deadlines and revisions','Itemized proposal'],
 ['What visitors see first','Where to place services and proof','How customers reach you on mobile','Page outline'],
 ['The mood, colors and typography','Which images tell your story','What to change before we build','Design preview'],
 ['How the site adapts to each screen','How forms and booking tools connect','Where customer inquiries arrive','Working preview'],
 ['Mobile layout, speed and accessibility','Test inquiries from click to inbox','Final edits and approval to publish','Test report'],
 ['Domain access and launch timing','How to restore the previous site','Live checks of links and forms','Live website link'],
 ['Your logins and editing tools','Renewal dates and optional support','How to track inquiries after launch','Owner guide']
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
 <div class="webrow"><span class="eyeline" id="view">ChrisWick　/　Client walkthrough</span><button id="client">Client access ↗</button></div>
 <div class="webrow intro"><span class="eyeline">Website design &amp; development</span><button id="jump">Compare sale packages from ${money(plans[0].price)}* ↓</button></div>
 <h1>What do you want to <i>showcase?</i></h1>
 <p>Choose what visitors should notice first. Then walk through the eight stages of your website project.</p>
 <div id="directions" role="group" aria-label="What would you like to showcase?">${goals.map(([label],i)=>`<button data-goal="${i}" aria-pressed="false">${label}</button>`).join('')}</div>
 <p id="direction" aria-live="polite"></p>
 <div class="process"><strong>Eight steps guide every meeting.</strong> We review progress and the decision in front of you. After each meeting, you receive a written recap of what changed, what needs your approval and who does what next.</div>
 <div class="roadmap" role="group" aria-label="Explore the eight project steps">${steps.map(([name],i)=>`<button data-phase="${i}">${pad(i+1)}　${name}</button>`).join('')}</div>
 <div id="tour" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Website process. Use left and right arrow keys">
 <div class="orbit"></div>
 <svg class="leaders" aria-hidden="true"></svg>
 <div class="traces" aria-hidden="true"><span></span><span></span><span></span></div>
 </div>
 <div class="deck"><div aria-live="polite" id="caption"><span class="eyeline" id="step"></span><h2></h2><p id="story"></p><p id="action"></p></div>
 <div class="control"><div><button id="back" aria-label="Previous stage">←</button><button id="auto">Play tour</button><button id="next" aria-label="Next stage">→</button></div>
 <div class="ticks">${steps.map((s,i)=>`<button aria-label="${s[0]}" title="${s[0]}" data-index="${i}"></button>`).join('')}</div></div></div>
 <div class="meeting"><div><span class="eyeline" id="meetStep"></span><h3 id="meetQuestion"></h3></div><div><span class="eyeline">Your update</span><p id="meetResult"></p></div></div>
 <details id="phaseGuide">
 <summary><span>View the meeting agenda</span><span id="duration"></span></summary>
 <div id="phaseBody" aria-live="polite"></div>
 <div class="guideNav"><button id="fold">Close details ↑</button><button id="continue"></button></div>
 </details>
 </div>
 <section id="packages"><span class="eyeline">Website packages　/　Launch sale</span><h2>What should your website do?</h2>
 <p>Choose Essential for inquiries, Growth for bookings or Signature for a complete business website. All three include eight guided steps, mobile design, testing, launch and an owner guide.</p>
 <div class="plans">${plans.map((plan,i)=>`<button aria-pressed="false" data-plan="${i}"><b>${plan.name}</b>${i===1?'<mark>Recommended for bookings</mark>':''}<strong>${plan.goal}</strong><span class="salePrice"><s>${money(plan.reference)}</s><i>${percentOff(plan)}</i></span><span class="offerAmount">${buildPrice(plan)}* <i>Sale price</i></span><span class="payRule">${plan.upfront?'Pay in full upfront':'50% upfront · 50% before launch'}</span><small>${plan.lead}</small>${plan.features.map(r=>`<small>✓　${r}</small>`).join('')}<small>Estimated launch in ${plan.weeks} weeks</small><em></em></button>`).join('')}</div>
 <div id="siteFormat" hidden>
 <h3>Choose your Signature layout</h3>
 <p>Both options are included at the same $740 price. Choose one for your quote.</p>
 <div role="group" aria-label="Signature layout">${formats.map((label,i)=>`<button type="button" data-format="${i}" aria-pressed="false">${label}</button>`).join('')}</div>
 <p id="formatNote" aria-live="polite"></p>
 </div>
 <div class="bundle"><strong>Why choose Growth?</strong> Adding the expanded gallery, booking, copywriting, analytics and custom layout to Essential costs ${money(growthBundle)}* in total. Growth includes all five for ${money(plans[1].price)}*. <b>Save ${money(growthBundle-plans[1].price)} compared with buying them separately.</b></div>
 <div class="quote"><div><h3>Make the site yours</h3><p>Add a feature or compare what’s included in the next package.</p>
 ${extras.map(([label],i)=>`<label><input type="checkbox" value="${i}">${label}<span></span></label>`).join('')}</div>
 <div class="total"><span class="eyeline">One-time sale estimate</span><output aria-live="polite"></output><p id="detail" tabindex="-1"></p><p id="payment" aria-live="polite"></p><button id="switchPlan" hidden></button>
 <label class="careOffer"><input type="checkbox" id="care">Request monthly care from $43.95*</label>
 <p id="recurring"></p><a id="email">Request a written quote ↗</a><a id="book" target="_blank" rel="noopener">Schedule a consultation ↗</a>
 <p>Need original photography, video production or an online store? Ask for a separate quote.</p></div></div>
 <p class="terms">* Discounts compare the sale price with the starting price of each negotiable package, rounded to two decimal places. Essential and Growth cover one page. Signature covers either one page with up to eight sections or up to five separate pages. Prices are in USD and negotiable. Optional extras increase the estimate. Monthly care, domain registration, hosting and third party fees are separate.</p>
 <details><summary>Scope, timing and payment</summary>
 <p><strong>Content.</strong> You supply your logo, approved facts, photos and any video. Essential uses your finished text. Growth includes writing for three sections. Signature includes copy for all agreed pages and one case study based on your materials.</p>
 <p><strong>Timing.</strong> Estimates begin once we have your initial payment, materials and access. Stages can overlap. We confirm dates in the proposal. Each revision round covers one consolidated feedback list within the agreed scope.</p>
 <p><strong>Payment.</strong> Essential requires full payment upfront. Growth and Signature require 50% to reserve your project and 50% after approval, before launch. Work outside the agreement requires a written estimate and your approval. Your signed proposal sets the final terms.</p>
 <p><strong>Custom requests.</strong> Ask for a quote for branding, local search setup, animation, pages beyond your package, online stores or custom software connections.</p></details>
 <details><summary>Optional monthly care from $43.95* per month</summary><p>Essential starts at $43.95* per month for hosting oversight, backup checks, routine updates and up to 30 minutes of edits. Growth at $249.99* adds monthly reporting and search monitoring with 2 hours of edits. Executive at $489.99* includes 4 hours of edits, priority support and a monthly planning call. Care is billed separately only after you approve a plan.</p></details>
 </section>
 <dialog><button id="dismiss">Close ×</button><h2>Client access</h2><p>Open the encrypted review file from ChrisWick. Your file and key stay in this browser tab.</p>
 <form id="open"><label>Review file<input type="file" required accept=".cwreview" /></label><label>Separate access key<input type="password" autocomplete="off" required /></label><button>Open review</button></form>
 <details><summary>Prepare a client review</summary>
 <p>Add project notes or landscape images for any stage. Blank stages keep their meeting slides. Use PNG, JPEG or WebP up to 18 MB total.</p>
 <form id="create"><label>Project name<input required maxlength="90" /></label>
 ${steps.map(([name])=>`<label>${name}<textarea aria-label="${name} notes" maxlength="1200" placeholder="Client notes"></textarea><input type="file" aria-label="${name} image" accept="image/png,image/jpeg,image/webp"></label>`).join('')}
 <button>Encrypt review file</button></form>
 <div id="export" hidden><a download="project.cwreview">Download encrypted review</a><label>Save this key and share it separately<input readonly /></label><p>Closing this window clears the key and form.</p></div></details><p id="feedback" role="alert"></p></dialog>`
 let goal=null,index=0,timer,project=null,url,session=0,selected=0
 let screens=[],position=0
 const ticks=all('.ticks button')
 function buildFrames(){
   $('.orbit').classList.toggle('private',!!project)
   screens=steps.map(([name],k)=>{
     const el=document.createElement('div')
     el.className='screen'

     const custom=project?.frames[k].image
     if(custom){
       const image=new Image()
       image.src=custom
       image.alt=name+' project review'
       el.append(image)
     }else{
       const agenda=agendas[k]
       el.style.setProperty('--hue',[23,352,195,276,213,165,32,18][k])
       el.innerHTML=`<span class="paper">
        <span class="folio">Stage ${pad(k+1)} / 08</span>
        <span class="subject">${name}</span>
        <span class="topics">${agenda.slice(0,3).map((topic,j)=>`<span><i>${pad(j+1)}</i>${topic}</span>`).join('')}</span>
        <span class="takeaway">You receive <b>${agenda[3]}</b></span>
        <span class="meter">${steps.map((_,j)=>`<i class="${j<=k?'lit':''}"></i>`).join('')}</span>
       </span>`
     }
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
   const points=[[90,15],[91,88],[6,88]]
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
   const count=steps.length
   position=(n+count)%count
   index=position
   screens.forEach((el,i)=>{
     const d=(i-position+count*1.5)%count-count/2
     el.style.setProperty('--d',d)
     el.dataset.pos=Math.abs(d)>1?'out':d===0?'center':'side'
     el.tabIndex=-1
     el.setAttribute('aria-hidden',String(d!==0))
     el.setAttribute('role',d===0?'group':'button')
   })
   ticks.forEach((el,i)=>el.setAttribute('aria-current',String(i===index)))
   const [name,title,story,action,...tags]=steps[index]
   all('[data-phase]').forEach((el,i)=>el.setAttribute('aria-current',String(i===index)))
   $('#meetStep').textContent='Meeting focus · '+name
   $('#meetQuestion').textContent=meetings[index][0]
   $('#meetResult').textContent=meetings[index][1]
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
   $('#step').textContent=pad(index+1)+' / 08　'+name
   $('#caption h2').textContent=title
   $('#story').textContent=frame?.note||story
   $('#action').textContent='Your part · '+action
   all('.traces span').forEach((el,i)=>el.textContent=tags[i])
   drawLines()
   $('.traces').getAnimations({subtree:true}).forEach(a=>{if(a.animationName==='traceIn'){a.cancel();a.play()}})
 }
 function move(phase){pause();show(phase)}
 function shift(delta){pause();show(position+delta)}
 all('[data-index]').forEach(el=>el.onclick=()=>move(Number(el.dataset.index)))
 function focusTour(){
   guide.open=false
   $('#tour').scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'})
 }
 all('[data-goal]').forEach((el,i)=>el.onclick=()=>{
   goal=i
   all('[data-goal]').forEach((option,j)=>option.setAttribute('aria-pressed',String(i===j)))
   $('#direction').textContent=goals[i][1]
   pause()
   update()
 })
 all('[data-phase]').forEach((el,i)=>el.onclick=()=>{move(i);focusTour()})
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
 let format=0
 const layoutButtons=all('[data-format]')
 layoutButtons.forEach((el,i)=>el.onclick=()=>{format=i;update()})
 function update(){
   const plan=plans[selected]
   const signature=selected===2
   const layout=signature?formats[format]:(selected===0?'One page · Up to 4 sections':'One page · Up to 6 sections')
   $('#siteFormat').hidden=!signature
   layoutButtons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===format)))
   $('#formatNote').textContent=format===0
     ?'Home, About, Services, Portfolio and Contact can each have a separate address and a place in your menu. We’ll choose the page names together.'
     :'Visitors scroll through one page. Your menu jumps to sections such as services, testimonials and booking.'
   let add=0,chosen=[]
   all('[data-plan]').forEach((el,i)=>{
     el.setAttribute('aria-pressed',String(i===selected))
     el.querySelector('em').textContent=i===selected?'Selected ✓':'Choose '+plans[i].name+' →'
   })
   all('.quote input[value]').forEach((el,i)=>{
     el.disabled=plan.included.includes(i)
     el.nextElementSibling.textContent=el.disabled?'Included':'+'+money(extras[i][1])+'*'
     if(el.checked&&!el.disabled){add+=extras[i][1];chosen.push(extras[i][0])}
   })
   const estimate=buildPrice(plan,add)
   const offer=$('#switchPlan')
   const options=all('.quote input[value]')
   const target=plans.findIndex((candidate,j)=>j>selected && candidate.price<plan.price+add &&
     options.every((el,i)=>!el.checked||candidate.included.includes(i)))
   offer.hidden=target<0
   offer.onclick=null
   if(target>=0){
     const nextPlan=plans[target]
     const saving=plan.price+add-nextPlan.price
     offer.textContent=nextPlan.name+' includes your selections and saves you '+money(saving)+'. Switch to '+nextPlan.name+' →'
     offer.onclick=()=>{selected=target;update();$('#detail').focus({preventScroll:true})}
   }
   const care=$('#care').checked?'Requested separately from $43.95 per month':'No monthly care selected'
   $('output').textContent=estimate+'*'
   $('#detail').textContent=[plan.name,layout,...chosen].join(' · ')
   const terms=paymentTerms(plan,add)
   $('#payment').textContent=terms
   $('#recurring').textContent=care
   $('#email').href='mailto:chriswickproductions@gmail.com?subject=Website%20project%20inquiry&body='+encodeURIComponent([
    'Hi Christopher,','','I’m interested in '+plan.name+'.','Website layout: '+layout,'I want to showcase: '+(goal===null?'Let’s discuss':goals[goal][0]),
    'Optional additions: '+(chosen.join(', ')||'None'),'Sale estimate: '+estimate+' (negotiable)','Payment: '+terms,'Care: '+care,
    '','Business name: ','Target launch: ','Other requests: '
   ].join('\n'))
 }
 all('[data-plan]').forEach((el,i)=>el.onclick=()=>{selected=i;update()})
 all('.quote input').forEach(el=>el.onchange=update)
 const dialog=$('dialog')
 function present(data){
   project=data
   $('#directions').hidden=!!data
   $('#direction').hidden=!!data
   $('#view').textContent=data?'Private review / '+data.name:'ChrisWick　/　Client walkthrough'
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
