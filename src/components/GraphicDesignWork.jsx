import '../styles/graphic-design.css'

const artwork = [
  { file: 'nccu-unc.png', title: 'NCCU vs. UNC', type: 'Game day series' },
  { file: 'circle-city-classic.png', title: 'Circle City Classic XL', type: 'Football campaign' },
  { file: 'culture-over-scheme.png', title: 'Culture Over Scheme · NCCU 16, Morgan State 10', type: 'Final score graphic' },
  { file: 'dns-convocation.png', title: 'Durham Nativity School Convocation', type: 'Convocation poster' },
  { file: 'bull-city-prince-to-kings.png', title: 'Bull City Prince to Kings', type: 'Community event flyer' },
  { file: 'dns-fall-fair.jpg', title: 'Durham Nativity School Fall Fair', type: 'Fundraiser flyer' },
  { file: 'jadas-black-friday.png', title: 'Jada’s Black Friday Sale', type: 'Retail campaign' },
  { file: 'luminate-your-style.webp', title: 'Luminate Your Style', type: 'Editorial poster' },
  { file: 'nccu-morgan-state.png', title: 'NCCU vs. Morgan State', type: 'Game day series' },
  { file: 'nccu-alabama-state.png', title: 'NCCU vs. Alabama State', type: 'Game day series' },
]

export default function GraphicDesignWork() {
  return (
    <div className="portfolio-grid graphic-design-grid">
      {artwork.map(({ file, title, type }) => (
        <article className="project-card" key={file}>
          <a href={'/assets/graphic-design/' + file} aria-label={'View full resolution artwork for ' + title}>
            <img src={'/assets/graphic-design/previews/' + file.split('.')[0] + '.webp'} alt={title} loading="lazy" />
          </a>
          <div className="project-meta"><span>{type}</span><h3>{title}</h3></div>
        </article>
      ))}
    </div>
  )
}

