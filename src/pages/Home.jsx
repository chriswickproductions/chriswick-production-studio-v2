import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PortfolioGrid from '../components/PortfolioGrid.jsx'
import { profile, services } from '../data/site.js'
import { useHomeParallax } from '../hooks/useHomeParallax.js'
import '../styles/home-parallax.css'

export default function Home() {
  const { transitionTo } = useOutletContext()
  const pageRef = useRef(null)
  const [posterAvailable, setPosterAvailable] = useState(true)
  useHomeParallax(pageRef)

  return (
    <main ref={pageRef} className="cw-editorial-home">
      <section className="cw-scene" aria-labelledby="cw-hero-title">
        <div className="cw-scene-depth" aria-hidden="true">
          <div className="cw-depth-atmosphere" data-cw-depth="background" />
          <div className="cw-depth-light" data-cw-depth="middle" />
          <div className="cw-depth-grain" />
        </div>
        <div className="cw-scene-inner">
          <div className="cw-scene-copy" data-cw-depth="copy">
            <p className="cw-kicker">Christopher Gloetzel / ChrisWick Productions</p>
            <h1 id="cw-hero-title">Strategic Communications. <em>Creative Direction.</em> Visual Storytelling.</h1>
            <p className="cw-intro">Christopher Gloetzel helps schools explain their impact, athletic programs build an audience and businesses introduce their work. His Raleigh and Durham studio offers photography, film, design and social media strategy.</p>
            <div className="hero-actions">
              <a href="#services" className="primary-button">Production services <span aria-hidden="true">↘</span></a>
              <button className="secondary-button button-reset" type="button" onClick={() => transitionTo('/qualifications', 'PROFESSIONAL EXPERTISE')}>Explore qualifications</button>
              <a className="cw-editorial-link" href="#work">View selected work ↓</a>
              <a className="cw-editorial-link" href={profile.booking} target="_blank" rel="noreferrer">Discuss a project ↗</a>
            </div>
          </div>
          <aside className="cw-scene-profile" aria-label="Active disciplines and availability">
            <div className="cw-discipline-summary">
              <div><span className="cw-kicker">STUDIO SERVICES</span><strong>{String(services.length).padStart(2, '0')}</strong></div>
              <div><p>PHOTO · VIDEO · SOCIAL · DESIGN · CONSULT</p><p className="cw-availability"><i aria-hidden="true" />{profile.availability}</p></div>
            </div>
            {posterAvailable && (
              <figure className="cw-scene-poster" data-cw-depth="foreground">
                <img src="/assets/images/chriswick-disciplines-poster.webp" alt="ChrisWick Productions — Creative Target Locked cinematic portrait" width={1024} height={1536} decoding="async" fetchPriority="high" onError={() => setPosterAvailable(false)} />
              </figure>
            )}
          </aside>
        </div>
        <a href="#services" className="cw-scroll-cue"><span aria-hidden="true">↓</span> EXPLORE SERVICES</a>
        <span className="cw-scene-index" aria-hidden="true">01 / EXECUTIVE PORTFOLIO</span>
      </section>
      <div className="cw-art-reveal" aria-hidden="true"><span>CW</span></div>
      <section className="cw-chapter cw-services" id="services" aria-labelledby="cw-services-title">
        <header className="cw-chapter-heading">
          <div><p className="cw-kicker">02 / STUDIO SERVICES</p><h2 id="cw-services-title">Production services.</h2></div>
          <p>Production services for a specific assignment or start with a consultation to plan a campaign across several channels.</p>
        </header>
        <div className="cw-service-sequence">
          {services.map((service, index) => (
            <article key={service.slug} className="cw-service-story" style={{ '--cw-service-accent': service.accent }}>
              <div className="cw-service-visual">
                <img data-cw-parallax-image src={service.hero} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="cw-service-copy">
                <p className="cw-kicker">{service.code} / {String(index + 1).padStart(2, '0')}</p>
                <h3>{service.title}</h3>
                <p className="cw-service-subtitle">{service.subtitle}</p>
                <p>{service.short}</p>
                <button type="button" className="cw-editorial-link" onClick={() => transitionTo(`/service/${service.slug}`, `OPENING ${service.title.toUpperCase()}`)}>Explore {service.title} <span aria-hidden="true">↗</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cw-chapter cw-selected-work" id="work" aria-labelledby="cw-work-title">
        <header className="cw-chapter-heading">
          <div><p className="cw-kicker">03 / PORTFOLIO</p><h2 id="cw-work-title">Selected work.</h2></div>
          <p>A parent profile for prospective families, an alumni interview and a football reel each give a different audience a way into an institution’s story.</p>
        </header>
        <p className="cw-work-hint">SWIPE OR SCROLL SIDEWAYS TO EXPLORE <span aria-hidden="true">↔</span></p>
        <div className="cw-work-track" role="region" aria-label="Selected portfolio work, horizontal scrolling" tabIndex={0}>
          <PortfolioGrid />
        </div>
      </section>
      <section className="cw-chapter cw-final-cta">
        <p className="cw-kicker">04 / CONTACT THE STUDIO</p>
        <h2>Discuss a project.</h2>
        <p>Bring a goal, an audience and a target date. The consultation covers formats, scope and where the work will appear.</p>
        <a href={profile.booking} target="_blank" rel="noreferrer" className="primary-button">Book a consultation <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  )
}
