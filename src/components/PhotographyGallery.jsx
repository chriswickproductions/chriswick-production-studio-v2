import { useState } from 'react'
import photos from '../data/photography.json'
import './PhotographyGallery.css'

export default function PhotographyGallery() {
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  const full = photo.variants.at(-1)
  const move = delta => setIndex(i => (i + delta + photos.length) % photos.length)

  return <section className="cw-gallery" aria-label="Photography portfolio">
    <header><h2>Photography portfolio</h2><span aria-live="polite">{index + 1} / {photos.length}</span></header>
    <div className="cw-stage">
      <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}>‹</button>
      <a href={full.src} aria-label={`View full image: ${photo.alt}`}>
        <img src={full.src} srcSet={photo.variants.map(v => `${v.src} ${v.w}w`).join(', ')}
          sizes="(max-width: 700px) 78vw, 65vw" width={full.w} height={full.h} alt={photo.alt} fetchPriority="high" />
      </a>
      <button type="button" aria-label="Next photograph" onClick={() => move(1)}>›</button>
    </div>
    <div className="cw-thumbs">{photos.map((item, i) => {
      const thumb = item.variants[0]
      return <button key={thumb.src} aria-label={item.alt} aria-pressed={index === i} onClick={() => setIndex(i)}>
        <img src={thumb.src} width={thumb.w} height={thumb.h} alt="" loading="lazy" />
      </button>
    })}</div>
  </section>
}
