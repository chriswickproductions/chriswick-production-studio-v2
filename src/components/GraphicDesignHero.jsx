import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePerformanceTier } from '../hooks/usePerformanceTier.js'
import './GraphicDesignHero.css'

gsap.registerPlugin(ScrollTrigger)
const original = '/assets/images/20261205_161911.jpg'
const fallback = '/assets/images/chriswick-about-poster.webp'

export default function GraphicDesignHero({ booking, items }) {
  const root = useRef(null)
  const tier = usePerformanceTier()
  const [source, setSource] = useState(original)
  const [failed, setFailed] = useState(false)
  const left = [items[6], items[2], items[1]].filter(Boolean)
  const right = [items[4], items[3], items[8]].filter(Boolean)

  useEffect(() => {
    if (!root.current || tier === 'reduced') return
    const element = root.current
    const mm = gsap.matchMedia()
    mm.add({motion:'(prefers-reduced-motion: no-preference)', desktop:'(min-width: 821px)', compact:'(max-width: 820px)'}, ctx => {
      if (!ctx.conditions.motion) return
      const s = ctx.conditions.desktop ? (tier === 'high' ? 1 : .72) : .28
      const trigger = {trigger:element,start:'top top',end:'bottom top',scrub:.55,invalidateOnRefresh:true}
      const move = (selector, vars) => {
        const target = element.querySelector(selector)
        if (target) gsap.to(target,{...vars,ease:'none',scrollTrigger:{...trigger}})
      }
      move('.cw-gd-atmosphere',{yPercent:15*s})
      move('.cw-gd-left',{x:-48*s,y:-84*s})
      move('.cw-gd-right',{x:48*s,y:-84*s})
      move('.cw-gd-center',{y:120*s,scale:1+.07*s})
      if(ctx.conditions.desktop) move('.cw-gd-copy',{y:-34*s})
      move('.cw-gd-floor',{y:32*s})
    },element)
    return () => mm.revert()
  },[tier,source,failed])

  const wing=(side,cards)=><div className={'cw-gd-wing cw-gd-'+side} aria-hidden="true">
    {cards.map((item,index)=><div className="cw-gd-panel" key={item.title} style={{'--panel-index':index}}>
      <div className="cw-gd-panel-face"><img src={item.variants[0].src} alt="" decoding="async"/></div>
      <img className="cw-gd-panel-reflection" src={item.variants[0].src} alt="" decoding="async"/>
    </div>)}
  </div>

  return <section ref={root} className="cw-gd-hero" aria-labelledby="cw-gd-title">
    <div className="cw-gd-atmosphere" aria-hidden="true"/>
    <div className="cw-gd-copy">
      <p className="cw-gd-kicker"><span>CW-04</span> / GRAPHIC DESIGN</p>
      <h1 id="cw-gd-title"><span>Visual design that</span><em>moves people.</em></h1>
      <p className="cw-gd-description">BRAND <i>/</i> POSTER <i>/</i> CAMPAIGN <i>/</i> DIGITAL <i>/</i> PRINT</p>
    </div>
    <div className="cw-gd-stage">
      <div className="cw-gd-floor" aria-hidden="true"/>
      {wing('left',left)}
      {wing('right',right)}
      {!failed && <figure className={'cw-gd-center'+(source===original?' cw-gd-original':' cw-gd-fallback')}>
        <img src={source} alt="Christopher Gloetzel holding his camera" width={source===original?2252:1024} height={source===original?4000:1536} fetchPriority="high" decoding="async" onError={()=>source===original?setSource(fallback):setFailed(true)}/>
      </figure>}
      <div className="cw-gd-footer">
        <div className="cw-gd-disciplines" aria-hidden="true">
          {['Branding','Posters','Social media','Print design'].map((label,i)=><span key={label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{i===0?<><path d="m12 2 10 6-10 6L2 8z"/><path d="m2 12 10 6 10-6M2 16l10 6 10-6"/></>:i===1?<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="m3 16 6-6 5 5 3-3 4 4"/><circle cx="16" cy="8" r="1.5"/></>:i===2?<><rect x="2" y="3" width="15" height="13" rx="1"/><path d="M7 21h7M10 16v5"/><rect x="18" y="9" width="4" height="12" rx="1"/></>:<><path d="M6 8V2h12v6M6 17H3V8h18v9h-3"/><rect x="6" y="13" width="12" height="9"/></>}</svg>{label}</span>)}
        </div>
        <a className="cw-gd-primary" href="#related-work">Explore graphic design <span aria-hidden="true">→</span></a>
        <a className="cw-gd-signature" href={booking} target="_blank" rel="noreferrer">CHRISWICK PRODUCTIONS <span>↗</span></a>
      </div>
    </div>
  </section>
}
