import { useState } from 'react'
import { profile } from '../data/site.js'

const campaignPoster = '/assets/images/chriswick-about-poster.webp'

export default function About() {
  const [posterAvailable, setPosterAvailable] = useState(true)
  return (
    <main className="about-page">
      <section className="about-layout">
        <div className={`about-portrait${posterAvailable ? " is-campaign-poster" : ""}`}><img src={posterAvailable ? campaignPoster : profile.portrait} alt={posterAvailable ? "Christopher Gloetzel holding a camera, Chris Wick Creative Target Locked campaign poster" : "Christopher of ChrisWick"} onError={() => { if (posterAvailable) setPosterAvailable(false) }} /></div>
        <div className="about-copy"><span>PERSONNEL FILE // CW-00</span><h1>{profile.name}</h1><h2>{profile.role}</h2><p>{profile.bio}</p><div className="credential-grid"><div><small>FOCUS</small><strong>Story + Strategy</strong></div><div><small>METHOD</small><strong>Audience First</strong></div><div><small>OUTPUT</small><strong>Visual Systems</strong></div></div><div className="about-actions"><a href={profile.booking} target="_blank" rel="noreferrer" className="primary-button">Start a project</a><a href={`mailto:${profile.email}`} className="secondary-button">Email ChrisWick</a></div></div>
      </section>
    </main>
  )
}
