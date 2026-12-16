import '../styles/service-previews.css'
import { useMemo, useRef, useState } from 'react'
import { Navigate, useOutletContext, useParams } from 'react-router-dom'
import { services, profile } from '../data/site.js'
import GraphicDesignWork from '../components/GraphicDesignWork.jsx'
import PortfolioGrid from '../components/PortfolioGrid.jsx'

import PhotographyGallery from '../components/PhotographyGallery.jsx'
import SocialReelShowcase from '../components/SocialReelShowcase.jsx'
import CinematicFilmExhibition from '../components/CinematicFilmExhibition.jsx'


const socialStyles = `
.cw-insights{padding:30px 0 58px;scroll-margin-top:100px}
.cw-insight-grid{display:grid;grid-template-columns:1fr 1fr;gap:6%;align-items:start;margin-top:28px}
.cw-insights button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left;padding:0}
.cw-insights button:focus-visible{outline:2px solid #83e0e6;outline-offset:3px}
.cw-insights .cw-report{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;border-top:1px solid #293239;padding:12px 8px;font-size:15px}
.cw-report small{display:block;text-align:right;color:#b1bbc4;font-size:13px}
.cw-report strong{font-size:20px;letter-spacing:-.04em;white-space:nowrap}
.cw-insights .cw-report:is(:hover,[aria-pressed=true]){background:#102427;color:#86dfe7;box-shadow:inset 3px 0 #86dfe7}
.cw-social-editorial .cw-insights .cw-social-kicker{font:700 11px/1.5 ui-monospace,monospace;margin:18px 0 8px}
.cw-insights figure{margin:0;position:sticky;top:92px}
.cw-insights .cw-expand{display:block;width:100%;background:#0c1014}
.cw-expand img{display:block;width:100%;height:clamp(320px,54vh,550px);object-fit:contain}
.cw-expand span{display:block;padding:10px 16px;background:#132126;color:#86dfe7;font-size:13px;text-align:right}
.cw-insights figcaption{margin-top:14px}
.cw-insights dialog{background:#0c1014;border:0;color:white;padding:0;max-width:96vw;max-height:96dvh;margin:auto}
.cw-insights dialog::backdrop{background:#000e}
.cw-insights dialog button{display:block;margin-left:auto;padding:12px 20px}
.cw-insights dialog img{display:block;max-width:95vw;max-height:calc(95dvh - 64px);object-fit:contain}
@media(max-width:760px){.cw-insight-grid{display:flex;flex-direction:column;gap:16px}.cw-insights figure{position:static;order:-1;width:100%}.cw-insight-list{width:100%}.cw-expand img{height:340px}.cw-insights .cw-report{font-size:14px}.cw-report strong{font-size:17px}}

.cw-social-editorial{background:#07080b;color:#f4f0e9;font-family:Arial,Helvetica,sans-serif;line-height:1.6}
.cw-social-editorial *{box-sizing:border-box}
.cw-social-wrap{max-width:1260px;margin:auto;padding:0 52px}
.cw-social-hero{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:center;padding:68px 0 56px}
.cw-social-visual{margin:0;min-width:0;position:relative;isolation:isolate}
.cw-social-visual:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse,rgba(13,122,139,.22),transparent 70%);z-index:-1}
.cw-social-visual img{display:block;width:100%;max-height:570px;object-fit:contain;mask-image:linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)}
.cw-social-visual figcaption{font:11px/1.5 ui-monospace,monospace;color:#a9b6bf;letter-spacing:1px;margin-top:12px}
.cw-social-kicker{font:700 11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:2px;color:#8bdee4;margin:0 0 18px;text-transform:uppercase}
.cw-social-editorial h1{font-size:clamp(38px,4.1vw,65px);line-height:1.03;letter-spacing:-.055em;margin:0 0 24px;font-weight:800;overflow-wrap:break-word}
.cw-social-editorial h1 em{font-style:normal;color:#84dce5}
.cw-social-editorial h2{font-size:clamp(29px,3.4vw,48px);line-height:1.12;letter-spacing:-.045em;margin:0 0 18px}
.cw-social-editorial h3{font-size:clamp(20px,2.4vw,29px);line-height:1.2;margin:0 0 12px}
.cw-social-lead{font-size:18px;color:#e4e9eb;line-height:1.5;margin:0 0 18px}
.cw-social-body{font-size:15px;color:#b1bbc4;line-height:1.65;margin:0 0 16px}
.cw-social-actions{display:flex;gap:16px 24px;align-items:center;flex-wrap:wrap;margin-top:24px}
.cw-social-button,.cw-social-link{display:inline-flex;align-items:center;justify-content:center;gap:16px;min-height:48px;font-weight:700;font-size:13px;text-decoration:none}
.cw-social-button{background:#83e0e6;color:#071317;padding:12px 20px}
.cw-social-button:hover{background:#b4f3f5}
.cw-social-link{color:#e1e7e9}
.cw-social-link:hover{color:#84dce5}
.cw-social-editorial a:focus-visible{outline:2px solid #83e0e6;outline-offset:5px}
.cw-social-proof{padding:44px 0 60px;scroll-margin-top:96px}
.cw-social-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px;margin:28px 0 18px}
.cw-social-stat strong{display:block;color:#86dfe7;font-size:clamp(29px,4.2vw,60px);line-height:1.1;letter-spacing:-.055em;font-variant-numeric:tabular-nums}
.cw-social-stat span{display:block;font-size:14px;line-height:1.4;color:#c1c9d1;margin-top:10px}
.cw-social-note{font-size:12px;line-height:1.5;color:#a0aab3;margin:0}
.cw-social-cases{padding:22px 0 55px}
.cw-social-case{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center;padding:34px 0}
.cw-social-case+.cw-social-case{border-top:1px solid rgba(170,200,210,.14)}
.cw-social-case:nth-of-type(2) .cw-social-case-copy{order:2}
.cw-social-case:nth-of-type(2) .cw-social-data{order:1}
.cw-social-case-image{display:block;width:100%;height:auto;max-height:300px;object-fit:contain;margin-bottom:20px}
.cw-social-case-copy dl{margin:18px 0 0}
.cw-social-case-copy dt{font:700 11px/1.5 ui-monospace,monospace;color:#8bdee4;letter-spacing:1.3px;text-transform:uppercase;margin:12px 0 4px}
.cw-social-case-copy dd{font-size:15px;color:#c1c9d1;margin:0}
.cw-social-data{min-width:0;padding:24px 0}
.cw-social-data .cw-social-result{display:block;color:#86dfe7;font-weight:800;font-size:clamp(40px,5vw,72px);letter-spacing:-.06em;line-height:1}
.cw-social-bar{margin:20px 0}
.cw-social-bar-label{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:#d8e1e6;margin-bottom:8px}
.cw-social-track{height:9px;background:#202a31;overflow:hidden;border-radius:8px}
.cw-social-track span{display:block;height:100%;background:#83dbe4;border-radius:8px}
.cw-social-track.is-baseline span{background:#8298a7}
.cw-social-audience{display:flex;height:12px;overflow:hidden;border-radius:8px;margin:18px 0 10px;background:#8298a7}
.cw-social-audience span{background:#83dbe4;width:49.9%}
.cw-social-legend{display:flex;flex-wrap:wrap;gap:12px 24px;color:#c1c9d1;font-size:12px}
.cw-social-legend i{display:inline-block;width:9px;height:9px;background:#83dbe4;margin-right:6px;border-radius:2px}
.cw-social-legend i.is-follower{background:#8298a7}
.cw-social-method{padding:36px 0 64px;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:48px}
.cw-social-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.cw-social-steps h3{font-size:18px;margin:0 0 6px}
.cw-social-steps .cw-social-kicker{margin:0 0 7px}
.cw-social-steps .cw-social-body{margin:0}
.cw-social-cta{text-align:center;padding:48px 24px 66px;background:radial-gradient(ellipse at center,rgba(10,98,113,.16),transparent 72%)}
.cw-social-cta .cw-social-actions{justify-content:center}
@media(max-width:850px){.cw-social-wrap{padding:0 24px}.cw-social-hero,.cw-social-case,.cw-social-method{grid-template-columns:1fr;gap:24px}.cw-social-hero{padding:36px 0 28px}.cw-social-visual{max-width:490px;margin:auto}.cw-social-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.cw-social-case:nth-of-type(2) .cw-social-case-copy,.cw-social-case:nth-of-type(2) .cw-social-data{order:0}.cw-social-data{padding:0}.cw-social-case{padding:26px 0}.cw-social-proof{padding:30px 0 40px}.cw-social-method{padding:24px 0 45px}}
@media(max-width:460px){.cw-social-wrap{padding:0 18px}.cw-social-steps{grid-template-columns:1fr}.cw-social-stats{gap:18px}.cw-social-stat span{font-size:13px}.cw-social-actions{gap:12px}.cw-social-cta .cw-social-actions{flex-direction:column}}
`

const socialMetrics = [
  ['800K+', 'Cumulative content views · NCCU Football'],
  ['5,480%', 'Monthly Instagram view growth · Durham Nativity School'],
  ['134%', 'Instagram follower growth · NCCU Football'],
  ['49.9%', 'Tracked views from nonfollowers · Durham Nativity School']
]
const socialMethod = [
  ['01 / DEFINE', 'Strategy & objectives', 'Connect campaign goals to brand visibility, recruitment, engagement or business priorities.'],
  ['02 / UNDERSTAND', 'Audience intelligence', 'Use audience behavior and platform data to shape messaging and channel selection.'],
  ['03 / CREATE', 'Creative direction', 'Build compelling narratives, visual identity and platform-specific multimedia.'],
  ['04 / OPTIMIZE', 'Performance & growth', 'Apply AIDA, clear calls to action and analytics to refine content and measure outcomes.']
]

function SocialBar({ label, value, width, baseline = false }) {
  return <div className="cw-social-bar"><div className="cw-social-bar-label"><span>{label}</span><strong>{value}</strong></div><div className={'cw-social-track' + (baseline ? ' is-baseline' : '')} aria-hidden="true"><span style={{width: width + '%'}} /></div></div>
}

const reports = [
  ['Durham Nativity School', [
    ['dns-303', '30.3K views', '814 followers', 'Instagram recorded 30.3K views over 30 days for @durhamnativity.'],
    ['dns-234', '23.4K views', '789 followers', 'Another snapshot covering 30 days shows 23.4K views for @durhamnativity.']
  ]],
  ['NCCU Football', [
    ['february', '493K views', 'February', 'NCCU Football recorded 493K Reels and post views in February, up 697% from January. Nonfollowers accounted for 68% of views.'],
    ['march', '205K views', 'March', 'In March, nonfollowers accounted for 73% of NCCU Football’s 205K Reels and post views. The account gained 58 followers from February.'],
    ['football-july', '+437 followers', 'Jul 13 to Aug 11', 'NCCU Football recorded 309.7K views and gained 437 followers while sharing 42 pieces of content.'],
    ['football-3097', '309.7K views', '10.7K followers', 'The @nccufb dashboard shows 309.7K views over 30 days.'],
    ['football-3069', '306.9K views', '10.7K followers', 'Another snapshot covering 30 days shows 306.9K views for @nccufb.'],
    ['football-1621', '162.1K views', '10.7K followers', 'The @nccufb profile shows 162.1K views over 30 days and 10.7K followers.'],
    ['football-houston', '6K views', 'Houston practice', 'The Houston practice post recorded 275 likes, 5 comments, 26 reposts and 26 shares.'],
    ['blackout', 'Game day', 'South Carolina State', 'The Black Out game day post recorded 651 likes, 23 comments, 31 reposts and 130 shares.']
  ]],
  ['Instagram Insights', [
    ['summer', '20.9K views', 'July 13 to August 11', 'The dashboard recorded 430 interactions and 22 new followers across a period with 76 pieces of content.']
  ]]
]

function InstagramReports() {
  const [active, select] = useState(() => {
    const football = new URLSearchParams(window.location.search).get('campaign') === 'football'
    return reports[football ? 1 : 0][1][0]
  })
  const dialog = useRef(null)
  const preview = useRef(null)
  const src = '/assets/social-insights/' + active[0] + '.png'
  return (
    <section className="cw-insights" id="instagram" aria-labelledby="instagram-title">
      <p className="cw-social-kicker">Instagram / Campaign archive</p>
      <h2 id="instagram-title">Inside the dashboards.</h2>
      <p className="cw-social-body">Choose a report to see the original figures. Reporting periods may overlap.</p>
      <div className="cw-insight-grid">
        <div className="cw-insight-list">
          {reports.map(([group, items]) => <div role="group" aria-label={group} key={group}>
            <h3 className="cw-social-kicker">{group}</h3>
            {items.map(item => <button key={item[0]} className="cw-report" aria-pressed={active === item}
              onClick={() => {
                select(item)
                if (window.matchMedia('(max-width:760px)').matches) preview.current.scrollIntoView({block:'center'})
              }}>
              <strong>{item[1]}</strong><small>{item[2]}</small>
            </button>)}
          </div>)}
        </div>
        <figure ref={preview}>
          <button className="cw-expand" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
            <img src={src} alt={active[3]} loading="lazy" decoding="async" />
            <span>Enlarge screenshot ↗</span>
          </button>
          <figcaption className="cw-social-body" aria-live="polite">{active[3]}</figcaption>
        </figure>
      </div>
      <dialog ref={dialog} aria-label="Instagram screenshot" onClick={e => {if(e.target === e.currentTarget) dialog.current.close()}}>
        <button onClick={() => dialog.current.close()}>Close ×</button>
        <img src={src} alt={active[3]} loading="lazy" />
      </dialog>
    </section>
  )
}

function SocialCampaigns({ service }) {
  const contact = 'mailto:' + profile.email
  return <div className="cw-social-editorial">
    <style>{socialStyles}</style>
    <div className="cw-social-wrap">
      <section className="cw-social-hero" aria-labelledby="cw-social-title">
        <figure className="cw-social-visual">
          <img src={service.hero} alt="NCCU Football social media campaign creative" decoding="async" fetchPriority="high" />
          <figcaption>SELECTED WORK / COLLEGIATE ATHLETICS</figcaption>
        </figure>
        <div>
          <p className="cw-social-kicker">CW-03 / SOCIAL MEDIA CAMPAIGNS</p>
          <h1 id="cw-social-title">Attention is earned. <em>Impact is engineered.</em></h1>
          <p className="cw-social-lead">Strategic communications, creative direction and digital audience growth.</p>
          <p className="cw-social-body">I connect public relations, audience intelligence and multimedia storytelling to build campaigns that expand visibility, strengthen brands and support organizational goals.</p>
          <div className="cw-social-actions"><a className="cw-social-button" href="#cw-social-results">Explore the results <span aria-hidden="true">↓</span></a><a className="cw-social-link" href="#instagram">View Instagram reports ↓</a><a className="cw-social-link" href={contact}>Discuss an opportunity <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </div>
    <SocialReelShowcase />
    <div className="cw-social-wrap">
      <section id="cw-social-results" className="cw-social-proof" aria-labelledby="cw-social-results-title">
        <p className="cw-social-kicker">01 / PERFORMANCE SNAPSHOT</p>
        <h2 id="cw-social-results-title">Creative strategy. Measurable growth.</h2>
        <div className="cw-social-stats">{socialMetrics.map(([value,label])=><div className="cw-social-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <p className="cw-social-note">Historical results reported in my résumé and campaign analytics; measurement periods differ by organization.</p>
      </section>
      <section className="cw-social-cases" aria-labelledby="cw-social-case-title">
        <p className="cw-social-kicker">02 / SELECTED CASE STUDIES</p>
        <h2 id="cw-social-case-title">From strategy to results.</h2>
        <article className="cw-social-case">
          <div className="cw-social-case-copy">
            <p className="cw-social-kicker">EDUCATION & NONPROFIT / 2024–2026</p>
            <h3>Durham Nativity School</h3>
            <img className="cw-social-case-image" src="/assets/images/dns-parent-feature.png" alt="Durham Nativity School parent feature campaign artwork" loading="lazy" decoding="async" />
            <dl><dt>Objective</dt><dd>Expand institutional visibility and reach prospective families, donors and community partners.</dd><dt>Strategy</dt><dd>Audience-focused messaging, student and community storytelling, visual campaigns and performance-led content refinement.</dd></dl>
          </div>
          <div className="cw-social-data">
            <strong className="cw-social-result">55.8×</strong><p className="cw-social-body">Monthly Instagram views relative to the 2024 baseline</p>
            <SocialBar label="2024 baseline" value="~500" width={500/27900*100} baseline />
            <SocialBar label="November 2026 Instagram views" value="27,900" width={100} />
            <p className="cw-social-kicker">AUDIENCE DISCOVERY / 54,525 TRACKED VIEWS</p>
            <div className="cw-social-audience" aria-hidden="true"><span /></div>
            <div className="cw-social-legend"><span><i />49.9% nonfollowers</span><span><i className="is-follower" />50.1% followers</span></div>
            <p className="cw-social-note">27,175 nonfollower views and 27,350 follower views; distinct from the monthly comparison above.</p>
          </div>
        </article>
        <article className="cw-social-case">
          <div className="cw-social-case-copy">
            <p className="cw-social-kicker">COLLEGIATE ATHLETICS / 2019–2023</p>
            <h3>North Carolina Central University Football</h3>
            <a className="cw-social-link" href="?campaign=football#instagram">View NCCU Football reports ↓</a>
            <img className="cw-social-case-image" src="/assets/images/athlete-social.png" alt="NCCU athlete social media campaign creative" loading="lazy" decoding="async" />
            <dl><dt>Objective</dt><dd>Build a distinctive digital identity and grow the football program’s audience.</dd><dt>Strategy</dt><dd>Led creative team execution, developed a consistent brand storytelling and content strategy, and established a repeatable approach designed to continue beyond my tenure.</dd></dl>
          </div>
          <div className="cw-social-data">
            <strong className="cw-social-result">800K+</strong><p className="cw-social-body">Cumulative content views over three years</p>
            <SocialBar label="Instagram follower baseline" value="2,776" width={2776/6500*100} baseline />
            <SocialBar label="After two seasons" value="6,500" width={100} />
            <p className="cw-social-kicker">134% FOLLOWER GROWTH</p>
            <div style={{marginTop:28,paddingTop:22,borderTop:"1px solid rgba(170,200,210,.14)"}}><p className="cw-social-kicker">POST-TENURE / STRATEGIC CONTINUITY</p><strong className="cw-social-result">11.1K</strong><p className="cw-social-body">Reported current views as of December 2026.</p><p className="cw-social-body">The creative team continued executing the strategic framework established during my tenure, demonstrating the value of building a sustainable content operation rather than relying on one individual.</p><p className="cw-social-note">Post-tenure performance reported by Christopher; view measurement period unspecified. Subsequent results reflect the ongoing work of the team and are not directly comparable with historical follower counts.</p></div>
          </div>
        </article>
      </section>
      <InstagramReports />
      <section className="cw-social-method" aria-labelledby="cw-social-method-title">
        <div><p className="cw-social-kicker">03 / HOW I WORK</p><h2 id="cw-social-method-title">Think strategically. Execute creatively.</h2><p className="cw-social-body">A repeatable approach informed by public relations, educational technology and audience behavior.</p></div>
        <div className="cw-social-steps">{socialMethod.map(([label,title,copy])=><div key={label}><p className="cw-social-kicker">{label}</p><h3>{title}</h3><p className="cw-social-body">{copy}</p></div>)}</div>
      </section>
    </div>
    <section className="cw-social-cta" aria-labelledby="cw-social-cta-title">
      <p className="cw-social-kicker">04 / LET'S CONNECT</p>
      <h2 id="cw-social-cta-title">Build the next chapter of your brand.</h2>
      <p className="cw-social-body">Available for campaign strategy, creative partnerships and communications leadership opportunities.</p>
      <div className="cw-social-actions"><a className="cw-social-button" href={profile.booking} target="_blank" rel="noreferrer">Book a consultation <span aria-hidden="true">↗</span></a><a className="cw-social-link" href={contact + '?subject=Communications%20leadership%20opportunity'}>Discuss a leadership role <span aria-hidden="true">↗</span></a></div>
    </section>
  </div>
}

export default function ServicePage() {
  const { slug } = useParams()
  const service = useMemo(() => services.find((item) => item.slug === slug), [slug])
  const { transitionTo } = useOutletContext()
  if (!service) return <Navigate to="/home" replace />

  return (
    <main className="service-page" style={{ '--page-accent': service.accent }}>
      {service.slug === 'photography' ? <PhotographyGallery booking={profile.booking} /> : service.slug === 'graphic-design' ? <GraphicDesignWork booking={profile.booking} /> : service.slug === 'social-media-campaigns' ? <SocialCampaigns service={service} /> : service.slug === 'videography' ? <CinematicFilmExhibition booking={profile.booking} /> : <section className="service-hero">
        <div className="service-image"><img src={service.hero} alt={`${service.title} work`} /></div>
        <div className="service-copy">
          <span>{service.code} // SERVICE DOSSIER</span>
          <h1>{service.title}</h1>
          <p>{service.copy}</p>
          <div className="service-hero-actions"><a href={profile.booking} target="_blank" rel="noreferrer" className="primary-button">Book {service.title}</a><button className="secondary-button button-reset" onClick={() => transitionTo('/home', 'RETURNING TO ARMORY')}>Back to armory</button></div>
        </div>
      </section>}
      <section className="deliverables" id={service.slug === 'videography' ? 'videography-services' : undefined}><div className="section-heading"><span>SCOPE</span><h2>What this contract can include.</h2></div><div className="deliverable-grid">{service.deliverables.map((item, i) => <div key={item}><small>0{i + 1}</small><strong>{item}</strong></div>)}</div></section>
      {!['photography', 'graphic-design'].includes(service.slug) && <section className="work-section" id="related-work"><div className="section-heading"><span>RELATED WORK</span><h2>{service.title} portfolio.</h2></div><PortfolioGrid filter={service.slug} /></section>}
      <section className="service-switcher cw-service-previews" aria-label="Explore other services">
        <span>Explore other services</span>
        <div>{services.filter(item => item.slug !== service.slug).map(item => (
          <button key={item.slug} type="button" onClick={() => transitionTo(`/service/${item.slug}`, `OPENING ${item.title.toUpperCase()}`)}>
            <img src={item.hero} alt="" loading="lazy" decoding="async" />
            <strong>{item.title}</strong><span aria-hidden="true">↗</span>
          </button>
        ))}</div>
      </section>
      <section className="booking-band"><div><span>PROJECT INQUIRY</span><h2>Put this service to work.</h2><p>Booking stays one click away on every service page.</p></div><a href={profile.booking} target="_blank" rel="noreferrer" className="primary-button">Schedule on Cal.com</a></section>
    </main>
  )
}

