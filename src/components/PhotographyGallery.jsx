import { useRef, useState } from 'react'
import photos from '../data/photography.json'
import './PhotographyGallery.css'

const categories = ['All', ...new Set(photos.map(photo => photo.category))]

function Photo({ photo, sizes, ...props }) {
  const full = photo.variants.at(-1)
  return <img src={full.src} srcSet={photo.variants.map(v => `${v.src} ${v.w}w`).join(', ')}
    sizes={sizes} width={full.w} height={full.h} alt={photo.alt} {...props} />
}

export default function PhotographyGallery({ booking }) {
  const dialog = useRef(null)
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(0)
  const visible = category === 'All' ? photos : photos.filter(photo => photo.category === category)
  const active = visible[selected]
  function move(delta) {
    setSelected(index => (index + delta + visible.length) % visible.length)
  }
  return <section className="cw-index" aria-label="CW-01 Photography">
    <header className="cw-index-head">
      <div><span className="cw-code">CW-01</span><h1>Photography</h1></div>
      <a href={booking} target="_blank" rel="noreferrer">Book a session ↗</a>
    </header>
    <div className="cw-filter" aria-label="Filter photography" role="group">
      {categories.map(item => <button key={item} aria-pressed={category === item}
        onClick={() => { setSelected(0); setCategory(item) }}>{item}</button>)}
    </div>
    <div className="cw-contact-sheet">
      {visible.map((photo, i) => <button className="cw-print" key={photo.title}
        onClick={() => { setSelected(i); dialog.current.showModal() }}>
        <Photo photo={photo} sizes="(max-width: 640px) 90vw, (max-width: 960px) 46vw, 30vw"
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
