import './EditorialGrid.css'
const rows = [[6,6], [4,4,4], [7,5], [6,6]]
// Complete each row, including the last partial row; never reorder the DOM.
export function editorialSpans(count) {
  const spans = []
  let left = count, row = 0
  while (left > 0) {
    const pattern = rows[row++ % rows.length]
    const n = Math.min(left, pattern.length)
    spans.push(...(n === pattern.length ? pattern : n === 2 ? [6,6] : [8]))
    left -= n
  }
  return spans
}
export function editorialSizes(span, index, count) {
  const mobile = index === count - 1 && count % 2 ? '100vw' : '50vw'
  return `(max-width: 420px) ${mobile}, (max-width: 767px) ${mobile}, ${Math.ceil(span / 12 * 100)}vw`
}
export default function EditorialGrid({ items, getKey, renderItem }) {
  const spans = editorialSpans(items.length)
  return <ul className="editorial-grid">
    {items.map((item,index) => <li key={getKey(item)} className="editorial-grid-item"
      style={{ '--editorial-span': spans[index] }} data-scroll-reveal>
      {renderItem(item, index, editorialSizes(spans[index], index, items.length))}
    </li>)}
  </ul>
}
