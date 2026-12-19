import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './SocialReelShowcase.css'

const base = '/media/social-reels/'
const entries = [
  { id:'dns-reading-camp', title:'Durham Nativity Reading Camp', video:true },
  { id:'whoever-wants-to-lose', title:'Whoever Wants to Lose', video:true },
  { id:'defensive-highlights-howard', title:'Defensive Highlights vs. Howard', video:true },
  { id:'they-not-like-us', title:'They Not Like Us', video:true },
  { id:'marseille-jada-commercial-2', title:'Marseille Jada Commercial 2', video:true },
  { id:'chris-mosely', title:'Chris Mosely', video:true },
  { id:'brandon-condrington', title:'Brandon Condrington', video:true },
  { id:'jadasmens-marseille', title:'Jadasmens Marseille', video:true },
  { id:'chris-promo', title:'Handkerchief promo', video:true },
  { id:'replacement-reel-01', title:'Football highlights', video:true },
  { id:'dns-open-house', title:'Durham Nativity School open house', video:true },
  { id:'replacement-reel-02', title:'Football player spotlight', video:true }
]
const url = (entry, ext) => base + entry.id + '.' + ext
const wrap = (v, n) => ((v + n/2) % n + n) % n - n/2

export default function SocialReelShowcase() {
  const [items, setItems] = useState([])
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(true)
  const [auto, setAuto] = useState(true)
  const [expanded, setExpanded] = useState(false)
  const [reduced, setReduced] = useState(false)
  const root = useRef(null), stage = useRef(null), dialog = useRef(null)
  const cards = useRef([]), videos = useRef([]), position = useRef({ value:0 })
  const tween = useRef(null), drag = useRef(null), suppressClick = useRef(false)
  const target = useRef(0), modalVideo = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    Promise.all(entries.map(async entry => {
      try {
        const checks = await Promise.all([url(entry,'jpg'), ...(entry.video ? [url(entry,'mp4')] : [])].map(src => fetch(src,{method:'HEAD',signal:controller.signal})))
        return checks.every((response,i) => response.ok && response.headers.get('content-type')?.startsWith(i===0?'image/':'video/')) ? entry : null
      } catch { return null }
    })).then(result => { if(!controller.signal.aborted) setItems(result.filter(Boolean)) })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {setReduced(query.matches); if(query.matches) setAuto(false)}
    sync(); query.addEventListener('change',sync)
    return () => query.removeEventListener('change',sync)
  }, [])

  useEffect(() => {
    if(!root.current || !items.length) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold:.35})
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [items.length])

  function paint() {
    if(!stage.current || !items.length) return
    const width = stage.current.clientWidth
    const cardWidth = Math.min(width*.46, 312, stage.current.clientHeight*.5625)
    const spacing = cardWidth * .99
    cards.current.forEach((card,i) => {
      if(!card) return
      const d = wrap(i-position.current.value,items.length)
      const distance = Math.abs(d)
      const scale = 1 - Math.min(distance,2)*.055
      card.style.transform = 'translate3d(calc(-50% + '+(d*spacing)+'px),-50%,'+(-distance*36)+'px) rotateY('+(-d*6)+'deg) scale('+scale+')'
      card.style.zIndex = String(20-Math.round(distance*4))
      card.style.opacity = String(distance>2.35 ? Math.max(0,(2.5-distance)/.15) : 1)
      card.style.visibility = distance>2.48 ? 'hidden':'visible'
      card.style.width = cardWidth+'px'
    })
  }

  function moveTo(next, immediate=false) {
    if(!items.length) return
    tween.current?.kill()
    target.current = next
    setActive(((Math.round(next)%items.length)+items.length)%items.length)
    if(immediate || reduced) {position.current.value=next;paint();return}
    tween.current = gsap.to(position.current,{value:next,duration:.78,ease:'power3.out',onUpdate:paint})
  }
  function move(step) { moveTo(Math.round(target.current)+step) }

  useEffect(() => {
    if(!items.length || !stage.current) return
    position.current.value=0;target.current=0;setActive(0);paint()
    const observer = new ResizeObserver(paint)
    observer.observe(stage.current)
    return () => { observer.disconnect();tween.current?.kill() }
  }, [items])

  useEffect(() => {
    if(!auto || !visible || expanded || reduced || items.length<2) return
    const timer = setInterval(() => {if(!drag.current) move(1)}, 5500)
    return () => clearInterval(timer)
  }, [auto,visible,expanded,reduced,items,active])

  useEffect(() => {
    videos.current.forEach((video,i) => {
      if(!video) return
      video.muted=muted
      if(i===active && visible && playing && !expanded) video.play().catch(()=>{})
      else video.pause()
    })
  }, [active,visible,playing,muted,expanded,items])

  function open(index) {
    if(suppressClick.current) return
    if(index!==active) {setAuto(false);moveTo(position.current.value+wrap(index-position.current.value,items.length));return}
    setAuto(false);setExpanded(true);dialog.current?.showModal()
  }
  function close() {modalVideo.current?.pause();setExpanded(false);dialog.current?.close()}
  function pointerDown(e) {
    if(e.button!==0) return
    suppressClick.current=false
    drag.current={x:e.clientX,start:position.current.value,time:performance.now(),moved:false}
    tween.current?.kill()
  }
  function pointerMove(e) {
    const state=drag.current
    if(!state) return
    const dx=e.clientX-state.x
    if(!state.moved && Math.abs(dx)<8) return
    if(!state.moved){state.moved=true;stage.current.setPointerCapture(e.pointerId);setAuto(false)}
    const spacing=Math.min(stage.current.clientWidth*.46,312,stage.current.clientHeight*.5625)*.99
    position.current.value=state.start-dx/spacing;paint()
  }
  function pointerEnd(e) {
    const state=drag.current
    if(!state) return
    drag.current=null
    if(state.moved){
      suppressClick.current=true
      const delta=position.current.value-state.start
      const elapsed=Math.max(80,performance.now()-state.time)
      moveTo(Math.round(position.current.value+Math.max(-.6,Math.min(.6,delta*140/elapsed))))
      setTimeout(()=>{suppressClick.current=false},0)
    } else moveTo(Math.round(position.current.value))
  }
  if(!items.length) return null
  const current=items[active] || items[0]
  return <section ref={root} className="cw-reel-exhibition" id="motion-reels" aria-label="Selected motion work"
    onKeyDown={e=>{if(expanded)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setAuto(false);move(e.key==='ArrowLeft'?-1:1)}}}>
    <div className="cw-reel-brand">CHRISWICK PRODUCTIONS</div>
    <div ref={stage} className="cw-reel-stage" onPointerDown={pointerDown} onPointerMove={pointerMove}
      onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onPointerLeave={e=>{if(drag.current&&!drag.current.moved)pointerEnd(e)}}>
      {items.map((entry,i)=><button type="button" key={entry.id} ref={node=>{cards.current[i]=node}} className="cw-reel-card"
        aria-label={(i===active?'Open ':'Focus ')+entry.title} aria-current={i===active?'true':undefined} onClick={()=>open(i)}>
        <img src={url(entry,'jpg')} alt="" draggable="false" />
        {entry.video && i===active && <video ref={node=>{videos.current[i]=node}} src={url(entry,'mp4')} poster={url(entry,'jpg')} muted={muted} playsInline loop preload="metadata" aria-hidden="true" />}
      </button>)}
    </div>
    <h2 className="cw-reel-heading">SELECTED REELS</h2>
    <p className="cw-reel-descriptor">School life, collegiate athletics and retail campaigns in vertical video.</p>
    <div className="cw-reel-controls" aria-label="Showcase controls">
      <button type="button" aria-label="Previous reel" onClick={()=>{setAuto(false);move(-1)}}>←</button>
      <span aria-live={auto?'off':'polite'}>{String(active+1).padStart(2,'0')} / {String(items.length).padStart(2,'0')} · {current.title}</span>
      <button type="button" aria-label="Next reel" onClick={()=>{setAuto(false);move(1)}}>→</button>
      <button type="button" onClick={()=>setAuto(x=>!x)} aria-pressed={auto} disabled={reduced}>{auto?'Pause rotation':'Rotate'}</button>
      {current.video&&<><button type="button" onClick={()=>{setAuto(false);setPlaying(x=>!x)}}>{playing?'Pause video':'Play video'}</button><button type="button" onClick={()=>{setAuto(false);setMuted(x=>!x)}}>{muted?'Sound on':'Mute'}</button></>}
      <button type="button" onClick={()=>open(active)}>Expand</button>
    </div>
    <dialog ref={dialog} className="cw-reel-dialog" aria-label={current.title} onClose={()=>setExpanded(false)} onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <button type="button" className="cw-reel-close" onClick={close}>Close ×</button>
      {expanded&&(current.video?<video ref={modalVideo} src={url(current,'mp4')} poster={url(current,'jpg')} autoPlay muted={muted} playsInline controls />:<img src={url(current,'jpg')} alt={current.title}/>)}
    </dialog>
  </section>
}
