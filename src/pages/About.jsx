import { useState } from 'react'
import { profile } from '../data/site.js'

const campaignPosters = ['/assets/images/chriswick-about-poster-2.webp', '/assets/images/chriswick-about-poster.webp']
const metrics = [
  ['800K+', 'Cumulative video views in collegiate athletics'],
  ['5,480%', 'Growth in monthly Instagram views in nonprofit education'],
  ['134%', 'Instagram follower growth across two seasons'],
  ['13', 'Active strategic partner relationships cultivated']
]
const values = [
  ['STRATEGY', 'Understand the audience.'],
  ['CREATIVITY', 'Influence perception.'],
  ['IMPACT', 'Inspire action.']
]

// Route-scoped styles reproduce the approved preview without altering shared navigation or other pages.
const publications = [
  {
    source: 'Impact Reporting · Durham Nativity School · 2025–2026',
    title: '25 Years of Serving With Purpose',
    summary: 'I helped tell the story of the school’s first 25 years through the experiences of the students and community behind the numbers.',
    label: 'View the 2025–2026 report',
    href: 'https://www.durhamnativity.org/annual-impact-report',
  },
  {
    source: 'Human Interest Storytelling · Durham Nativity School',
    title: 'A Mother’s Reflection',
    summary: 'What does a school’s impact look like at home? For the school’s Untold Stories series, I told that story through one mother’s eyes.',
    label: 'Read the feature',
    href: 'https://www.durhamnativity.org/a-mothers-reflection',
  },
  {
    source: 'Public Policy Journalism · Duke University · Nicholas Institute for Environmental Policy Solutions',
    title: 'Forum Helps Decision Makers Develop Opinions with Facts',
    summary: 'For the institute’s 2018 annual report, I covered a conversation across political divides about how North Carolina should meet its future energy needs.',
    label: 'Read the article (PDF, p. 30)',
    href: 'https://nicholasinstitute.duke.edu/sites/default/files/Nicholas-Institute-Annual-Report-2018.pdf#page=30',
  },
]

const aboutStyles = `
.cw-about-editorial .cw-writing{scroll-margin-top:100px;padding-bottom:clamp(38px,6vw,84px)}
.cw-about-editorial .cw-writing article{border-top:1px solid #ffffff35;padding:30px 0;display:grid;grid-template-columns:1.1fr 1fr;gap:6%;align-items:center}
.cw-about-editorial .cw-writing h3{font-size:clamp(23px,2.4vw,38px);letter-spacing:-.03em;line-height:1.14;margin:0;color:#fff}
.cw-about-editorial .cw-writing .cw-about-kicker{line-height:1.6;letter-spacing:1.4px}
.cw-about-editorial .cw-writing .cw-about-body{margin:0;font-size:16px;line-height:1.65}
.cw-about-editorial .cw-writing a{gap:8px;text-decoration:underline;text-underline-offset:5px}
.cw-about-editorial .cw-writing a:focus-visible,.cw-about-editorial a[href="#writing"]:focus-visible{outline:2px solid #8bdee4;outline-offset:4px}
@media(max-width:740px){.cw-about-editorial .cw-writing article{grid-template-columns:1fr;gap:16px}}

.cw-about-editorial{background:#07080b;color:#f4f0e9;line-height:1.6;font-family:Arial,Helvetica,sans-serif}
.cw-about-editorial .cw-about-wrap{max-width:1260px;margin:auto;padding:0 52px}
.cw-about-editorial .cw-about-hero{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:center;min-height:780px;padding:40px 0 50px}
.cw-about-editorial .cw-about-poster{isolation:isolate;position:relative;margin:0;align-self:center;min-width:0}
.cw-about-editorial .cw-about-poster:before{content:'';position:absolute;inset:9% 0;background:radial-gradient(ellipse,rgba(13,122,139,.12),transparent 68%);z-index:-1}
.cw-about-editorial .cw-about-poster img{display:block;width:100%;height:auto;object-fit:contain}
.cw-about-editorial .cw-about-poster.is-campaign-poster img{-webkit-mask-image:linear-gradient(to right,transparent,#000 9%,#000 91%,transparent),linear-gradient(to bottom,transparent,#000 2%,#000 95%,transparent);mask-image:linear-gradient(to right,transparent,#000 9%,#000 91%,transparent),linear-gradient(to bottom,transparent,#000 2%,#000 95%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect}
.cw-about-editorial .cw-about-kicker{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:2.4px;color:#8bdee4;font-weight:700;margin:0 0 18px}
.cw-about-editorial .cw-about-name{font-size:15px;font-weight:700;letter-spacing:.7px;color:#f4f0e9;margin:0}
.cw-about-editorial .cw-about-role{color:#9ca9b1;font-size:13px;margin:4px 0 26px}
.cw-about-editorial h1{font-size:clamp(38px,4.1vw,65px);letter-spacing:-.055em;line-height:1.03;margin:0 0 26px;font-weight:800;overflow-wrap:break-word}
.cw-about-editorial h1 em{font-style:normal;color:#84dce5}
.cw-about-editorial .cw-about-lead{font-size:18px;color:#e4e9eb;line-height:1.5;margin:0 0 18px}
.cw-about-editorial .cw-about-body{font-size:15px;color:#b1bbc4;line-height:1.75;margin:0 0 18px}
.cw-about-editorial .cw-about-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap;margin-top:26px}
.cw-about-editorial .cw-about-button{display:inline-flex;align-items:center;justify-content:space-between;gap:28px;padding:14px 22px;background:#83e0e6;color:#071317;font-weight:700;font-size:13px;min-height:48px;transition:background .2s}
.cw-about-editorial .cw-about-button:hover{background:#b4f3f5}
.cw-about-editorial .cw-about-secondary{display:inline-flex;align-items:center;min-height:44px;color:#e1e7e9;font-size:13px;font-weight:700}
.cw-about-editorial .cw-about-secondary:hover{color:#84dce5}
.cw-about-editorial a:focus-visible{outline:2px solid #7fe2e8;outline-offset:5px}
.cw-about-editorial .cw-about-proof{padding:52px 0 76px;scroll-margin-top:96px}
.cw-about-editorial .cw-about-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px;margin:26px 0 20px}
.cw-about-editorial .cw-about-stat strong{display:block;color:#86dfe7;font-size:clamp(32px,4.4vw,64px);line-height:1.1;letter-spacing:-3px;font-variant-numeric:tabular-nums}
.cw-about-editorial .cw-about-stat span{display:block;font-size:14px;line-height:1.4;margin-top:12px;color:#c1c9d1;max-width:210px}
.cw-about-editorial .cw-about-note{font-size:11px;color:#89949d;max-width:840px}
.cw-about-editorial .cw-about-story{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:72px;padding:34px 0 70px}
.cw-about-editorial h2{font-size:clamp(31px,3.4vw,48px);line-height:1.12;letter-spacing:-.045em;margin:0 0 22px}
.cw-about-editorial .cw-about-values{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;padding:0 0 60px}
.cw-about-editorial .cw-about-values h3{font-size:19px;line-height:1.35;margin:0}
.cw-about-editorial .cw-about-cta{padding:52px 24px 84px;text-align:center;background:radial-gradient(ellipse at center,rgba(10,98,113,.15),transparent 70%)}
.cw-about-editorial .cw-about-cta .cw-about-body{margin:0 0 22px}
.cw-about-editorial .cw-about-cta .cw-about-secondary{margin-left:18px}
.cw-about-editorial .cw-about-footer{font-size:11px;letter-spacing:1.4px;color:#89949d;padding:24px 6% 32px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
@media(max-width:850px){
  .cw-about-editorial .cw-about-wrap{padding:0 24px}
  .cw-about-editorial .cw-about-hero{grid-template-columns:1fr;gap:12px;padding-top:18px;min-height:0}
  .cw-about-editorial .cw-about-poster{width:min(100%,470px);margin:auto}
  .cw-about-editorial .cw-about-copy{padding-bottom:20px}
  .cw-about-editorial .cw-about-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px}
  .cw-about-editorial .cw-about-story{grid-template-columns:1fr;gap:8px}
  .cw-about-editorial .cw-about-values{grid-template-columns:1fr;gap:24px}
  .cw-about-editorial .cw-about-proof{padding:28px 0 45px}
  .cw-about-editorial .cw-about-stat strong{letter-spacing:-1px}
  .cw-about-editorial .cw-about-cta{padding:40px 20px 60px}
  .cw-about-editorial .cw-about-cta .cw-about-secondary{display:flex;justify-content:center;margin:12px 0 0}
}
@media(max-width:360px){.cw-about-editorial .cw-about-wrap{padding:0 18px}.cw-about-editorial .cw-about-stats{gap:18px}.cw-about-editorial .cw-about-stat strong{font-size:30px}}
`

export default function About() {
  const [posterIndex, setPosterIndex] = useState(0)
  const posterAvailable = posterIndex < campaignPosters.length
  return (
    <main className="cw-about-editorial" id="about">
      <style>{aboutStyles}</style>
      <div className="cw-about-wrap">
        <section className="cw-about-hero" aria-labelledby="cw-about-title">
          <figure className={`cw-about-poster${posterAvailable ? ' is-campaign-poster' : ''}`}>
            <img src={posterAvailable ? campaignPosters[posterIndex] : profile.portrait} alt={posterAvailable ? 'Christopher Gloetzel holding a camera, Chris Wick Creative Target Locked campaign poster' : 'Christopher of ChrisWick'} width={1024} height={1536} decoding="async" fetchPriority="high" onError={() => { if (posterAvailable) setPosterIndex(i => i + 1) }} />
          </figure>
          <div className="cw-about-copy">
            <p className="cw-about-kicker">PERSONNEL FILE / CW-00</p>
            <p className="cw-about-name">Christopher Gloetzel</p>
            <p className="cw-about-role">Creative Director · Strategic Communications · Multimedia Producer</p>
            <h1 id="cw-about-title">I don't just create content. <em>I create reasons to pay attention.</em></h1>
            <p className="cw-about-lead">In a world where everyone is competing for attention, being seen is no longer enough. The real challenge is becoming memorable.</p>
            <p className="cw-about-body">My approach to creative production begins with understanding people. What captures their attention? What influences their decisions? What makes them emotionally connect with a brand, believe in its mission or take the next step?</p>
            <p className="cw-about-body">With an academic background in Public Relations and Educational Technology, combined with professional experience in strategic communications, integrated marketing and multimedia production, I operate at the intersection of human behavior, technology and visual storytelling.</p>
            <div className="cw-about-actions">
              <a className="cw-about-button" href={`mailto:${profile.email}`}>Start a project <span aria-hidden="true">↗</span></a>
              <a className="cw-about-secondary" href="#results" onClick={event => { event.preventDefault(); document.getElementById('results')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }}>See the results <span aria-hidden="true">↓</span></a>
              <a className="cw-about-secondary" href="#writing" onClick={event => { event.preventDefault(); document.getElementById('writing')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }}>Writing samples <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <section className="cw-about-proof" id="results" aria-labelledby="cw-about-results-title">
          <p className="cw-about-kicker">01 / STRATEGY IN ACTION</p>
          <h2 id="cw-about-results-title">Creative work. Measurable impact.</h2>
          <div className="cw-about-stats">
            {metrics.map(([number, label]) => <div className="cw-about-stat" key={number}><strong>{number}</strong><span>{label}</span></div>)}
          </div>
          <p className="cw-about-note">Historical career results from collegiate athletics and nonprofit education, as reported in my résumé. Results vary by project.</p>
        </section>
        <section className="cw-writing" id="writing" aria-labelledby="cw-writing-title">
          <p className="cw-about-kicker">02 / PUBLICATIONS</p>
          <h2 id="cw-writing-title">Writing &amp; Publications</h2>
          {publications.map(({ source, title, summary, label, href }) => (
            <article key={href}>
              <div>
                <p className="cw-about-kicker">{source}</p>
                <h3>{title}</h3>
              </div>
              <div>
                <p className="cw-about-body">{summary}</p>
                <a className="cw-about-secondary" href={href} target="_blank" rel="noreferrer" aria-label={label + ' — ' + title}>{label} <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </section>
        <section className="cw-about-story" aria-labelledby="cw-about-approach-title">
          <div><p className="cw-about-kicker">03 / THE APPROACH</p><h2 id="cw-about-approach-title">Make people feel, remember and act.</h2></div>
          <div>
            <p className="cw-about-body">Throughout my career, I have helped organizations transform how they communicate, strengthen their brand identity and expand their digital presence. These results are rooted in more than creative ability. They come from understanding audiences, identifying opportunities, developing intentional messaging and executing with purpose.</p>
            <p className="cw-about-body">Through ChrisWick Productions, I bring that same strategic approach to photography, cinematography, graphic design, social media marketing and creative consulting. Whether you are building a brand, documenting a meaningful moment, launching a campaign or looking to expand your audience, my objective is to create work that connects with people and supports what you are trying to accomplish.</p>
          </div>
        </section>
        <section className="cw-about-values" aria-label="Our principles">
          {values.map(([label, line]) => <div key={label}><p className="cw-about-kicker">{label}</p><h3>{line}</h3></div>)}
        </section>
      </div>
      <section className="cw-about-cta" aria-labelledby="cw-about-cta-title">
        <p className="cw-about-kicker">04 / LET'S CREATE</p>
        <h2 id="cw-about-cta-title">Let's create something worth remembering.</h2>
        <p className="cw-about-body">Your vision. My strategy. Meaningful impact.</p>
        <a className="cw-about-button" href={`mailto:${profile.email}`}>Let's build something <span aria-hidden="true">↗</span></a>
        <a className="cw-about-secondary" href={profile.booking} target="_blank" rel="noreferrer">Book a consultation ↗</a>
      </section>
      <footer className="cw-about-footer"><span>CHRISWICK PRODUCTIONS</span><span>CREATIVE TARGET LOCKED</span></footer>
    </main>
  )
}
