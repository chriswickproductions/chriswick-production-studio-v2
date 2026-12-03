import './EditorialGrid.css'

// Compact editorial rhythm, preserving source order as the collection grows.
const patterns = [[3,3,3,3],[4,2,3,3],[3,3,2,4]]
export function editorialSpans(count) {
  return Array.from({ length: count }, (_, index) =>
    patterns[Math.floor(index / 4) % patterns.length][index % 4])
}
export function editorialSizes(span) {
  return `(max-width: 599px) 50vw, (max-width: 1023px) 33vw, min(${Math.ceil(span / 12 * 100)}vw, 360px)`
}
export default function EditorialGrid({ items, getKey, renderItem }) {
  const spans = editorialSpans(items.length)
  return <ul className="editorial-grid">
    {items.map((item,index) => <li key={getKey(item)} className="editorial-grid-item"
      style={{ '--editorial-span': spans[index] }} data-scroll-reveal>
      {renderItem(item, index, editorialSizes(spans[index]))}
    </li>)}
  </ul>
}
