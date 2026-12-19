import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import photos from '../data/photography.json'
import PhotographyHero from './PhotographyHero.jsx'
import './PhotographyGallery.css'

gsap.registerPlugin(ScrollTrigger)


function Photo({ photo, sizes, ...props }) {
  const full = photo.variants.at(-1)
  return <img src={full.src} srcSet={full.w && photo.variants.map(v => `${v.src} ${v.w}w`).join(', ')}
    sizes={sizes} width={full.w} height={full.h} alt={photo.alt} decoding="async" {...props} />
}

export default function PhotographyGallery({ booking }) {
  return <>
    <PhotographyHero items={photos} booking={booking} />
    <EditorialGallery id="photography-portfolio" headingLevel="h2" items={photos} title="Photography" code="CW-01" booking={booking} bookingLabel="Book a session" />
  </>
}

export function EditorialGallery({ items, title, code, booking, bookingLabel, id, categoryPreviews, headingLevel = 'h1' }) {
  const Heading = headingLevel
  const categories = ['All', ...new Set(items.map(item => item.category))]
  const dialog = useRef(null)
  const gallery = useRef(null)
  const [category, setCategory] = useState('All')
  const [viewerOpen, setViewerOpen] = useState(false)
  const [selected, setSelected] = useState(0)
  const visible = category === 'All' ? items : items.filter(photo => photo.category === category)
  const active = visible[selected] || visible[0]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup = () => {}
    const setup = () => {
      cleanup()
      if (media.matches) { cleanup = () => {}; return }
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false, prevent: node => node instanceof Element && !!node.closest('.cw-viewer, .nav-menu-results') })
      const tick = time => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      document.documentElement.classList.add('cw-smooth-scroll')
      const onDialogClose = () => lenis.start()
      const viewer = dialog.current
      const onDialogOpen = () => { if (viewer?.open) lenis.stop() }
      const observer = new MutationObserver(onDialogOpen)
      if (viewer) { observer.observe(viewer, { attributes: true, attributeFilter: ['open'] }); viewer.addEventListener('close', onDialogClose) }
      cleanup = () => {
        observer.disconnect()
        viewer?.removeEventListener('close', onDialogClose)
        gsap.ticker.remove(tick)
        lenis.destroy()
        document.documentElement.classList.remove('cw-smooth-scroll')
      }
    }
    setup()
    media.addEventListener('change', setup)
    return () => { media.removeEventListener('change', setup); cleanup() }
  }, [])

  useEffect(() => {
    if (!gallery.current) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const prints = gallery.current.querySelectorAll('.cw-print')
      prints.forEach(print => {
        if (print.getBoundingClientRect().top < window.innerHeight) return
        gsap.from(print, { y: 18, opacity: 0.88, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: print, start: 'top 98%', once: true } })
      })
    })
    ScrollTrigger.refresh()
    return () => mm.revert()
  }, [category])

  function move(delta) {
    setSelected(index => (index + delta + visible.length) % visible.length)
  }

  return <section className="cw-index" id={id} aria-label={title}>
    <header className="cw-index-head">
      <div><span className="cw-code">{code}</span><Heading>{title}</Heading></div>
      <a href={booking} target="_blank" rel="noreferrer">{bookingLabel} ↗</a>
    </header>
    <div className={categoryPreviews ? "cw-filter cw-design-choices" : "cw-filter"} aria-label={`Filter ${title}`} role="group">
      {categories.map(item => <button key={item} aria-pressed={category === item}
        onClick={() => { setSelected(0); setCategory(item) }}>
          <span>{item}</span>
          {categoryPreviews?.[item] && <>
            <img className="cw-choice-preview" src={categoryPreviews[item]} alt="" />
            <span aria-hidden="true" className="cw-choice-arrow">↘</span>
          </>}
        </button>)}
    </div>
    <div ref={gallery} className="cw-contact-sheet">
      {visible.map((photo, i) => <button className="cw-print" key={photo.title}
        onClick={() => { setSelected(i); setViewerOpen(true); dialog.current.showModal() }}
        aria-label={`View ${photo.title}`}>
        <Photo photo={photo} sizes="(max-width: 767px) 50vw, (max-width: 1100px) 50vw, 42vw"
          loading={i < 3 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} />
        <span className="cw-caption"><strong>{photo.title}</strong><small>{photo.category}</small></span>
      </button>)}
    </div>
    {active && <dialog ref={dialog} className="cw-viewer" aria-label={`${title} viewer`}
      onClose={() => setViewerOpen(false)}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="cw-viewer-head"><span aria-live="polite">{active.title} · {selected + 1} / {visible.length}</span>
        <button onClick={() => dialog.current.close()} autoFocus>Close ×</button></div>
      {viewerOpen && (active.original ? <img src={active.original} alt={active.alt} /> : <Photo photo={active} sizes="90vw" />)}
      {active.caption && <p>{active.caption}</p>}
      {active.original && <a href={active.original}>Open original artwork ↗</a>}
      {visible.length > 1 && <div className="cw-viewer-nav"><button onClick={() => move(-1)}>← Previous</button><button onClick={() => move(1)}>Next →</button></div>}
    </dialog>}
  </section>
}
