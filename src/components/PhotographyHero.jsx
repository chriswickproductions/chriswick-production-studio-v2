import './PhotographyHero.css'

const portrait = '/assets/images/chriswick-about-poster-2.webp'
const chosen = ['Garden in blue','The blue tie','Among the flowers','Under red light','On the staircase','Tie study']
const disciplines = [
  ['Portraits','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a8 8 0 0 1 16 0v2'],
  ['Sports','M4 18 12 5l8 13M8 18h8M12 5v13'],
  ['Editorial','M3 4h18v16H3zM7 8h5v6H7zM15 8h3M15 12h3M7 17h11'],
  ['Product','M3 8 12 3l9 5v10l-9 4-9-4zM3 8l9 5 9-5M12 13v9']
]
export default function PhotographyHero({ items, booking }) {
  const photos = chosen.map(title => items.find(item => item.title === title)).filter(Boolean)
  return <section className="cw-ph-hero" aria-labelledby="cw-ph-title">
    <div className="cw-ph-environment" aria-hidden="true"/>
    <div className="cw-ph-copy">
      <p className="cw-ph-kicker"><span>CW-01</span> / PHOTOGRAPHY</p>
      <h1 id="cw-ph-title"><span>Photography that</span><em>tells your story</em></h1>
      <p className="cw-ph-categories">PORTRAITS <i>/</i> SPORTS <i>/</i> EDITORIAL <i>/</i> PRODUCT</p>
    </div>
    <div className="cw-ph-panels" aria-hidden="true">
      {photos.map((photo,index) => {
        const src = photo.original || photo.variants.at(-1).src
        return <div className={'cw-ph-panel cw-ph-panel-'+index} key={photo.title}>
          <div className="cw-ph-face" style={{backgroundImage:'url("'+src+'")'}}>
            <img src={src} alt="" decoding="async"/>
          </div>
          <img className="cw-ph-reflection" src={src} alt="" decoding="async"/>
        </div>
      })}
    </div>
    <figure className="cw-ph-portrait">
      <img src={portrait} alt="Christopher Gloetzel holding his camera" width="1024" height="1536" fetchPriority="high" decoding="async"/>
    </figure>
    <div className="cw-ph-footer">
      <div className="cw-ph-disciplines" aria-hidden="true">{disciplines.map(([label,path])=><span key={label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={path}/></svg>{label}</span>)}</div>
      <a className="cw-ph-primary" href="#photography-portfolio">Explore photography <span aria-hidden="true">→</span></a>
      <a className="cw-ph-signature" href={booking} target="_blank" rel="noreferrer">Book a session <span aria-hidden="true">↗</span></a>
    </div>
  </section>
}
