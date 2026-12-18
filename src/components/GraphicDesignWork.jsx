import GraphicDesignHero from './GraphicDesignHero.jsx'
import { EditorialGallery } from './PhotographyGallery.jsx'
import { portfolio } from '../data/site.js'

const root = '/assets/graphic-design/'
const artwork = [
  { caption: 'The matchup leads a compact game day announcement for fans checking the schedule on a phone.', file: 'nccu-unc.png', title: 'NCCU vs. UNC', category: 'Athletics', width: 720, height: 900 },
  { caption: 'A stadium backdrop ties the players to the host city and identifies the Classic for traveling fans.', file: 'circle-city-classic.png', title: 'Circle City Classic XL', category: 'Athletics', width: 720, height: 900 },
  { caption: 'The final score anchors a postgame graphic built around the team’s own language.', file: 'culture-over-scheme.png', title: 'Culture Over Scheme · NCCU 16, Morgan State 10', category: 'Athletics', width: 720, height: 890 },
  { caption: 'A speaker portrait and name introduce the convocation guest to students and families.', file: 'dns-convocation.png', title: 'Durham Nativity School Convocation', category: 'School & community', width: 720, height: 900 },
  { caption: 'The event date and QR code give families a direct route from a printed invitation to registration.', file: 'bull-city-prince-to-kings.png', title: 'Bull City Prince to Kings', category: 'School & community', width: 720, height: 900 },
  { caption: 'Warm autumn colors set the season. The large event name helps families recognize the fundraiser at a glance.', file: 'dns-fall-fair.jpg', title: 'Durham Nativity School Fall Fair', category: 'School & community', width: 695, height: 900 },
  { caption: 'High contrast separates the offer from the fashion photograph so shoppers can scan the sale in a feed.', file: 'jadas-black-friday.png', title: 'Jada’s Black Friday Sale', category: 'Brand & editorial', width: 720, height: 720 },
  { caption: 'Gold lettering echoes the light in the photograph and draws attention to the campaign line.', file: 'luminate-your-style.webp', title: 'Luminate Your Style', category: 'Brand & editorial', width: 720, height: 480 },
  { caption: 'A consistent game day template lets fans locate the new opponent without relearning the layout.', file: 'nccu-morgan-state.png', title: 'NCCU vs. Morgan State', category: 'Athletics', width: 720, height: 900 },
  { caption: 'Team colors hold the series together while the featured athlete and opponent distinguish this matchup.', file: 'nccu-alabama-state.png', title: 'NCCU vs. Alabama State', category: 'Athletics', width: 720, height: 900 },
].map(({ file, title, caption, category, width, height }) => ({
  title, category, caption, alt: title + " campaign graphic", original: root + file,
  variants: [{ src: root + 'previews/' + file.replace(/\.[^.]+$/, '.webp'), w: width, h: height }],
}))

const schoolCampaigns = portfolio.filter(item => item.category === 'graphic-design').map(item => ({
  title: item.title, caption: item.id === 1 ? 'A parent portrait introduces the family behind the school feature.' : 'The enrollment message gives prospective families a reason to explore admissions.', category: 'School & community', alt: item.title, original: item.image,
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
