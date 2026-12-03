import { useEffect, useRef } from 'react'
import ResponsiveImage from './ResponsiveImage.jsx'
export default function PhotoViewer({ photos, selected, onSelect, onClose, opener }) {
  const dialog = useRef(null)
  const active = selected === null ? null : photos[selected]
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (active && !node.open) node.showModal()
    else if (!active && node.open) node.close()
  }, [active])
  const move = delta => onSelect((selected + delta + photos.length) % photos.length)
  return <dialog ref={dialog} className="cw-viewer" aria-label="Photography viewer"
    onClose={() => { onClose(); opener.current?.focus({ preventScroll: true }) }}
    onKeyDown={event => {
      if (photos.length < 2) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    {active && <>
      <div className="cw-viewer-head"><span aria-live="polite">{active.title} · {selected + 1} / {photos.length}</span>
        <button type="button" onClick={() => dialog.current.close()} autoFocus>Close ×</button></div>
      <ResponsiveImage photo={active} sizes="90vw" />
      {photos.length > 1 && <div className="cw-viewer-nav">
        <button type="button" onClick={() => move(-1)}>← Previous</button>
        <button type="button" onClick={() => move(1)}>Next →</button>
      </div>}
    </>}
  </dialog>
}
