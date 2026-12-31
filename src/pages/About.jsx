import { useState } from 'react'
import { profile } from '../data/site.js'

const campaignPosters = ['/assets/images/chriswick-about-poster-2.webp', '/assets/images/chriswick-about-poster.webp']
const metrics = [
  ['800K+', 'NCCU Football video views across platforms in three years'],
  ['30', 'Pages in Durham Nativity’s anniversary report, up from seven'],
  ['134%', 'NCCU Football Instagram follower growth over two seasons'],
  ['13', 'Active partnerships from 20 community introductions']
]
const values = [
  ['AUDIENCE', 'Whose question needs answering?'],
  ['FORMAT', 'What will show it most clearly?'],
  ['OUTCOME', 'What will count as progress?']
]

// Route-scoped styles reproduce the approved preview without altering shared navigation or other pages.
const publications = [
  {
    source: 'Impact Reporting · Durham Nativity School · 2025–2026',
    title: '25 Years of Serving With Purpose',
    summary: 'Christopher helped shape the 25th anniversary report for donors and community partners, pairing school results with accounts from families, alumni and staff.',
    label: 'View the 2025–2026 report',
    href: 'https://www.durhamnativity.org/annual-impact-report',
  },
  {
    source: 'Human Interest Storytelling · Durham Nativity School',
    title: 'A Mother’s Reflection',
    summary: 'For the Untold Stories series, Christopher traced a student’s growing independence through his mother’s observations at home. The feature gives prospective families a parent’s perspective on school life.',
    label: 'Read the feature',
    href: 'https://www.durhamnativity.org/a-mothers-reflection',
  },
  {
    source: '2018 · Policy reporting · Duke University · Nicholas Institute for Environmental Policy Solutions',
    title: 'Forum Helps Decision Makers Develop Opinions with Facts',
    summary: 'In the 2018 annual report, Christopher explained how a public forum brought different political perspectives to North Carolina’s energy choices. His reporting made the policy debate accessible to readers outside the field.',
    label: 'Read the article (PDF, printed p. 30)',
    href: 'https://nicholasinstitute.duke.edu/sites/default/files/Nicholas-Institute-Annual-Report-2018.pdf#page=32',
  },
]

const aboutStyles = `
.cw-about-editorial .cw-grants{border-top:1px solid #ffffff35;padding-top:16px}
.cw-about-editorial .cw-grants summary{cursor:pointer;font-weight:700;color:#8bdee4;line-height:1.5;padding:10px 0}
.cw-about-editorial .cw-grants summary:focus-visible{outline:2px solid #8bdee4;outline-offset:4px}
.cw-about-editorial .cw-grants ol{padding-left:1.5em;margin-top:12px}
.cw-about-editorial .cw-grants li{margin-bottom:14px}
.cw-about-editorial .cw-grants strong{color:#fff}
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
            <p className="cw-about-kicker">EXECUTIVE BIOGRAPHY</p>
            <p className="cw-about-name">ChrisWick Productions</p>
            <p className="cw-about-role">Strategic communications · Creative direction · Educational technology</p>
            <h1 id="cw-about-title">About <em>Christopher Gloetzel</em></h1>
            <p className="cw-about-lead">A school’s impact report and a football highlight reel ask the same editorial question. Which detail will matter to the audience?</p>
            <p className="cw-about-body">At Duke’s Nicholas Institute, Christopher reported on energy policy for a public audience. At North Carolina Central University, he directed football video operations and coached student producers. His graduate training in educational technology shaped how he taught the team to plan a shot, review an edit and explain a choice.</p>
            <p className="cw-about-body">As Assistant Director of Development at Durham Nativity School, he connected parent stories with admissions and donor communications. Today he runs ChrisWick Productions, working directly with clients from the first interview through publication.</p>
            <div className="cw-about-actions">
              <a className="cw-about-button" href={`mailto:${profile.email}`}>Start a project <span aria-hidden="true">↗</span></a>
              <a className="cw-about-secondary" href="#results" onClick={event => { event.preventDefault(); document.getElementById('results')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }}>See the results <span aria-hidden="true">↓</span></a>
              <a className="cw-about-secondary" href="#writing" onClick={event => { event.preventDefault(); document.getElementById('writing')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }}>Writing samples <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <section className="cw-about-proof" id="results" aria-labelledby="cw-about-results-title">
          <p className="cw-about-kicker">01 / STRATEGY IN ACTION</p>
          <h2 id="cw-about-results-title">Selected career results</h2>
          <div className="cw-about-stats">
            {metrics.map(([number, label]) => <div className="cw-about-stat" key={number}><strong>{number}</strong><span>{label}</span></div>)}
          </div>
          <p className="cw-about-note">Reported results span separate projects and periods. <a href="/qualifications">Explore the case studies and calculations ↗</a></p>
        </section>
        <section className="cw-writing" id="writing" aria-labelledby="cw-writing-title">
          <p className="cw-about-kicker">02 / PUBLICATIONS</p>
          <h2 id="cw-writing-title">Editorial Writing &amp; Institutional Storytelling</h2>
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
          <div><p className="cw-about-kicker">03 / PROFESSIONAL PHILOSOPHY</p><h2 id="cw-about-approach-title">Who needs this story?</h2></div>
          <div>
            <p className="cw-about-body">I start by asking what someone needs to understand before they can make a decision. A parent choosing a school and a donor deciding whether to support it can read the same story and look for different things.</p>
            <p className="cw-about-body">That changes how I work. Before I set up a camera, I want to know whose voice is missing and what detail will help the audience see the story for themselves.</p>
            <p className="cw-about-body">In <em>A Mother’s Reflection</em>, the question I care about is one only a parent could answer. What did you notice at home that told you your child was becoming more independent?</p>
            <p className="cw-about-body">Philanthropy and social impact work depend on relationships. When we let AI answer complex questions before we’ve listened to the people involved, we risk losing the very voices that give our work meaning. I can use AI to organize a draft. The deeper work takes conversation, reflection and the judgment that comes from experience.</p>
            <details className="cw-grants" id="grant-writing">
              <summary>Seven ways to strengthen a grant application in 2026</summary>
              <ol className="cw-about-body">
                <li><strong>Check the fit first.</strong> Compare the funder’s current priorities, geographic limits and recent awards with what residents say they need. Can you explain the overlap in one sentence?</li>
                <li><strong>Make the change easy to picture.</strong> In plain language, describe what someone wants to change, what you’ll do together and how you’ll measure progress by a specific date. Ask permission before sharing anyone’s story.</li>
                <li><strong>Check every requirement.</strong> Turn the instructions into a checklist covering each question, word limit, attachment, deadline and AI disclosure rule. Ask a colleague to review the final application against it.</li>
                <li><strong>Show how the budget works.</strong> Match each cost to a promised activity. For tutoring, show the number of tutors, paid hours and hourly rate. Check that the totals match the request.</li>
                <li><strong>Ask partners for specifics.</strong> When letters are welcome, ask each partner to describe their role in their own words. A library offering space twice a week tells a reviewer how the program will run.</li>
                <li><strong>Follow up thoughtfully.</strong> Save the submission receipt, share the decision timeline with partners and follow the funder’s contact guidelines before reaching out.</li>
                <li><strong>Revisit the plan before reapplying.</strong> Request feedback when available. Ask participants what has changed, revise the proposal with them and confirm the funder accepts another submission.</li>
              </ol>
            </details>
          </div>
        </section>
        <section className="cw-about-values" aria-label="Our principles">
          {values.map(([label, line]) => <div key={label}><p className="cw-about-kicker">{label}</p><h3>{line}</h3></div>)}
        </section>
      </div>
      <section className="cw-about-cta" aria-labelledby="cw-about-cta-title">
        <p className="cw-about-kicker">04 / LET'S CREATE</p>
        <h2 id="cw-about-cta-title">Work with Christopher</h2>
        <p className="cw-about-body">For a communications role, a creative partnership or a production brief, get in touch directly.</p>
        <a className="cw-about-button" href={`mailto:${profile.email}`}>Email Christopher <span aria-hidden="true">↗</span></a>
        <a className="cw-about-secondary" href={profile.booking} target="_blank" rel="noreferrer">Book a consultation ↗</a>
      </section>
      <footer className="cw-about-footer"><span>CHRISWICK PRODUCTIONS</span><span>RALEIGH / DURHAM, NC</span></footer>
    </main>
  )
}
