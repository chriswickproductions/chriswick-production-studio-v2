import { useRef, useState } from 'react'
import photos from '../data/photography.json'
import EditorialGrid from './media/EditorialGrid.jsx'
import ResponsiveImage from './media/ResponsiveImage.jsx'
import PhotoViewer from './media/PhotoViewer.jsx'
import { usePageMotion, useScrollReveal } from '../hooks/usePageMotion.js'
import './PhotographyGallery.css'
const categories = ['All', ...new Set(photos.map(photo => photo.category))]
export default function PhotographyGallery({ booking }) {
  const gallery = useRef(null)
  const opener = useRef(null)
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = category === 'All' ? photos : photos.filter(photo => photo.category === category)
  usePageMotion()
  useScrollReveal(gallery, category)
  return <section ref={gallery} className="cw-index" aria-labelledby="cw-gallery-title">
    <header className="cw-index-head">
      <div><span className="cw-code">CW-01</span><h1 id="cw-gallery-title">Photography</h1></div>
      <a href={booking} target="_blank" rel="noreferrer">Book a session ↗</a>
    </header>
    <div className="cw-filter" role="group" aria-label="Filter photography">
      {categories.map(item => <button type="button" key={item} aria-pressed={category === item}
        onClick={() => { setSelected(null); setCategory(item) }}>{item}</button>)}
    </div>
    <p className="cw-sr-only" role="status">{visible.length} photographs</p>
    <EditorialGrid items={visible} getKey={photo => photo.variants[0].src}
      renderItem={(photo, index, sizes) => <button type="button" className="cw-print"
        aria-label={`View ${photo.title}: ${photo.alt}`} onClick={event => { opener.current = event.currentTarget; setSelected(index) }}>
        <ResponsiveImage photo={photo} sizes={sizes} loading={index < 2 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'} />
        <span className="cw-caption"><strong>{photo.title}</strong><small>{photo.category}</small></span>
      </button>} />
    <PhotoViewer photos={visible} selected={selected} onSelect={setSelected}
      onClose={() => setSelected(null)} opener={opener} />
  </section>
}
