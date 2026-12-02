import { useRef, useState } from 'react'
import photos from '../data/photography.json'
import './PhotographyGallery.css'

const categories = ['All', ...new Set(photos.map(photo => photo.category))]

function Photo({ photo, sizes, ...props }) {
  const full = photo.variants.at(-1)
  return <img src={full.src} srcSet={photo.variants.map(v => `${v.src} ${v.w}w`).join(', ')}
    sizes={sizes} width={full.w} height={full.h} alt={photo.alt} {...props} />
}

export default function PhotographyGallery({ booking, related = false }) {
  const dialog = useRef(null)
  const track = useRef(null)
  const drag = useRef(null)
  const [pan, setPan] = useState(true)
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(0)
  const visible = category === 'All' ? photos : photos.filter(photo => photo.category === category)
  const active = visible[selected]
  function move(delta) {
    setSelected(index => (index + delta + visible.length) % visible.length)
  }
  return <section className={related ? 'cw-index cw-related' : 'cw-index'} aria-label={related ? 'Related photography gallery' : 'CW-01 Photography'}>
    {!related && <header className="cw-index-head">
      <div><span className="cw-code">CW-01</span><h1>Photography</h1></div>
      <a href={booking} target="_blank" rel="noreferrer">Book a session ↗</a>
    </header>}
    <div className="cw-filter" aria-label="Filter photography" role="group">
      {categories.map(item => <button key={item} aria-pressed={category === item}
        onClick={() => { setSelected(0); setCategory(item); track.current.scrollTo(0, 0) }}>{item}</button>)}
      <button className="cw-pan-toggle" aria-pressed={pan} onClick={() => setPan(value => !value)}>Pan view</button>
    </div>
    {related && pan && <p className="cw-pan-help">Drag or swipe in any direction. Select a photo to enlarge it.</p>}
    <div ref={track} className={pan ? 'cw-contact-sheet cw-pan' : 'cw-contact-sheet'}
      tabIndex={pan ? 0 : undefined} aria-label={pan ? (related ? 'Pan photographs in four directions' : 'Drag or scroll to browse photographs') : undefined}
      role={pan ? 'region' : undefined}
      onPointerDown={event => {
        drag.current = null
        if (pan && event.pointerType === 'mouse' && event.button === 0) {
          drag.current = { x: event.clientX, y: event.clientY, offset: track.current.scrollLeft, top: track.current.scrollTop, moved: false }
        }
      }}
      onPointerMove={event => {
        const start = drag.current
        if (!start || !(event.buttons & 1)) return
        const distance = event.clientX - start.x
        const vertical = related ? event.clientY - start.y : 0
        if (!start.moved && Math.hypot(distance, vertical) < 6) return
        start.moved = true
        event.currentTarget.setPointerCapture(event.pointerId)
        track.current.scrollLeft = start.offset - distance
        if (related) track.current.scrollTop = start.top - vertical
      }}
      onPointerCancel={() => { drag.current = null }}
      onKeyDown={event => {
        if (!pan || event.target !== event.currentTarget) return
        const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
        const direction = directions[event.key]
        if (!direction || (!related && direction[1])) return
        event.preventDefault()
        track.current.scrollBy({
          left: direction[0] * track.current.clientWidth * 0.65,
          top: direction[1] * track.current.clientHeight * 0.65
        })
      }}
      onDragStart={event => { if (pan) event.preventDefault() }}
      onClickCapture={event => {
        if (event.detail > 0 && drag.current?.moved) {
          drag.current = null
          event.stopPropagation()
        }
      }}>

      {visible.map((photo, i) => <button className="cw-print" key={photo.title}
        onClick={() => { setSelected(i); dialog.current.showModal() }}>
        <Photo photo={photo} sizes={pan ? "(max-width: 640px) 74vw, (max-width: 960px) 50vw, 32vw" : "(max-width: 640px) 90vw, (max-width: 960px) 46vw, 30vw"}
          loading={i < 3 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} />
        <span className="cw-caption"><strong>{photo.title}</strong><small>{photo.category}</small></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="cw-viewer" aria-label="Photography viewer"
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="cw-viewer-head"><span aria-live="polite">{active.title} · {selected + 1} / {visible.length}</span>
        <button onClick={() => dialog.current.close()} autoFocus>Close ×</button></div>
      <Photo photo={active} sizes="90vw" loading="lazy" />
      {visible.length > 1 && <div className="cw-viewer-nav"><button onClick={() => move(-1)}>← Previous</button><button onClick={() => move(1)}>Next →</button></div>}
    </dialog>
  </section>
}
