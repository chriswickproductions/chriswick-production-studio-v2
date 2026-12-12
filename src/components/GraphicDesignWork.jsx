import GraphicDesignHero from './GraphicDesignHero.jsx'
import { EditorialGallery } from './PhotographyGallery.jsx'
import { portfolio } from '../data/site.js'

const root = '/assets/graphic-design/'
const artwork = [
  { file: 'nccu-unc.png', title: 'NCCU vs. UNC', category: 'Athletics', width: 720, height: 900 },
  { file: 'circle-city-classic.png', title: 'Circle City Classic XL', category: 'Athletics', width: 720, height: 900 },
  { file: 'culture-over-scheme.png', title: 'Culture Over Scheme · NCCU 16, Morgan State 10', category: 'Athletics', width: 720, height: 890 },
  { file: 'dns-convocation.png', title: 'Durham Nativity School Convocation', category: 'School & community', width: 720, height: 900 },
  { file: 'bull-city-prince-to-kings.png', title: 'Bull City Prince to Kings', category: 'School & community', width: 720, height: 900 },
  { file: 'dns-fall-fair.jpg', title: 'Durham Nativity School Fall Fair', category: 'School & community', width: 695, height: 900 },
  { file: 'jadas-black-friday.png', title: 'Jada’s Black Friday Sale', category: 'Brand & editorial', width: 720, height: 720 },
  { file: 'luminate-your-style.webp', title: 'Luminate Your Style', category: 'Brand & editorial', width: 720, height: 480 },
  { file: 'nccu-morgan-state.png', title: 'NCCU vs. Morgan State', category: 'Athletics', width: 720, height: 900 },
  { file: 'nccu-alabama-state.png', title: 'NCCU vs. Alabama State', category: 'Athletics', width: 720, height: 900 },
].map(({ file, title, category, width, height }) => ({
  title, category, alt: title, original: root + file,
  variants: [{ src: root + 'previews/' + file.replace(/\.[^.]+$/, '.webp'), w: width, h: height }],
}))

const schoolCampaigns = portfolio.filter(item => item.category === 'graphic-design').map(item => ({
  title: item.title, category: 'School & community', alt: item.title, original: item.image,
  variants: [{ src: item.image }],
}))

const items = [...artwork, ...schoolCampaigns]

const categoryPreviews = {
  Athletics: root + 'previews/circle-city-classic.webp',
  'School & community': root + 'previews/dns-fall-fair.webp',
  'Brand & editorial': root + 'previews/jadas-black-friday.webp',
}

export default function GraphicDesignWork({ booking }) {
  return <>
    <GraphicDesignHero booking={booking} items={artwork} />
    <EditorialGallery id="related-work" title="Graphic Design" code="CW-04" items={items} headingLevel="h2"
      categoryPreviews={categoryPreviews} booking={booking} bookingLabel="Book graphic design" />
  </>
}
