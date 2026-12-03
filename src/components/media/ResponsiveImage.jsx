export default function ResponsiveImage({ photo, sizes = '100vw', ...props }) {
  const variants = [...photo.variants].sort((a, b) => a.w - b.w)
  const full = variants.at(-1)
  return <img src={full.src} srcSet={variants.map(v => `${v.src} ${v.w}w`).join(', ')}
    width={full.w} height={full.h} sizes={sizes} alt={photo.alt}
    decoding="async" {...props} />
}
