import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePerformanceTier } from '../hooks/usePerformanceTier.js'
import './GraphicDesignHero.css'

gsap.registerPlugin(ScrollTrigger)

const newPoster = '/assets/images/chriswick-graphic-design-hero.png'
const fallbackPoster = '/assets/images/chriswick-about-poster.webp'

export default function GraphicDesignHero({ booking, items }) {
  const root = useRef(null)
  const tier = usePerformanceTier()
  const [poster, setPoster] = useState(newPoster)
  const [posterFailed, setPosterFailed] = useState(false)
  const left = [items[6], items[0], items[1]].filter(Boolean)
  const right = [items[3], items[4], items[8]].filter(Boolean)

  useEffect(() => {
    if (!root.current || tier === 'reduced') return
    const element = root.current
    const media = gsap.matchMedia()
    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 821px)', compact: '(max-width: 820px)' }, context => {
      if (!context.conditions.motion) return
      const strength = context.conditions.desktop ? (tier === 'high' ? 1 : 0.8) : 0.36
      const trigger = { trigger: element, start: 'top top', end: 'bottom top', scrub: 0.55, invalidateOnRefresh: true }
      const animate = (selector, vars) => {
        const target = element.querySelector(selector)
        if (target) gsap.to(target, { ...vars, ease: 'none', scrollTrigger: { ...trigger } })
      }
      animate('.cw-gd-atmosphere', { yPercent: 18 * strength })
      animate('.cw-gd-left', { y: -92 * strength, x: -40 * strength })
      animate('.cw-gd-right', { y: -92 * strength, x: 40 * strength })
      animate('.cw-gd-center', { y: 100 * strength, scale: 1 + 0.055 * strength })
      if (context.conditions.desktop) animate('.cw-gd-copy', { y: -35 * strength })
    }, element)
    return () => media.revert()
  }, [tier, posterFailed])

  const wing = (side, cards) => <div className={'cw-gd-wing cw-gd-' + side} aria-hidden="true">
    {cards.map((item, index) => <div key={item.title} className="cw-gd-panel" style={{ '--panel-index': index }}>
      <img src={item.variants[0].src} alt="" decoding="async" />
    </div>)}
  </div>

  return <section ref={root} className="cw-gd-hero" aria-labelledby="cw-gd-title">
    <div className="cw-gd-atmosphere" aria-hidden="true" />
    <div className="cw-gd-copy">
      <p className="cw-gd-kicker">CW-04 / GRAPHIC DESIGN</p>
      <h1 id="cw-gd-title">Visual design<br />that moves <em>people.</em></h1>
      <p className="cw-gd-description">Brand identity, digital campaigns and editorial design. Built to make the message impossible to overlook.</p>
      <div className="cw-gd-actions">
        <a className="cw-gd-primary" href="#related-work">Explore the work <span aria-hidden="true">↓</span></a>
        <a className="cw-gd-secondary" href={booking} target="_blank" rel="noreferrer">Book a project ↗</a>
      </div>
    </div>
    <div className="cw-gd-stage">
      <div className="cw-gd-floor" aria-hidden="true" />
      {wing('left', left)}
      {wing('right', right)}
      {!posterFailed && <figure className="cw-gd-center">
        <img src={poster} alt="Christopher Gloetzel, ChrisWick Productions cinematic campaign portrait" width="1024" height="1536" fetchPriority="high" decoding="async" onError={() => poster === newPoster ? setPoster(fallbackPoster) : setPosterFailed(true)} />
      </figure>}
      <span className="cw-gd-stage-label" aria-hidden="true">ART DIRECTION / VISUAL STRATEGY</span>
    </div>
    <a className="cw-gd-scroll" href="#related-work">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
  </section>
}
