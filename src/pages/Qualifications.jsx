import { Link } from 'react-router-dom'
import { profile } from '../data/site.js'
import '../styles/qualifications.css'

const disciplines = [
  ['social-strategy', 'Social strategy and reputation management'],
  ['multimedia', 'Brand development and multimedia production'],
  ['community', 'Institutional advancement and partnerships'],
  ['writing', 'Strategic writing'],
  ['analytics', 'Audience analytics'],
  ['instructional-design', 'Instructional design and team leadership'],
  ['web-management', 'Digital publishing and admissions'],
  ['learning-lab', 'Educational technology and AI experiments'],
]

const evidence = [
  { value: '800K+', label: 'Video views across platforms', detail: 'NCCU Football · three years' },
  { value: '134%', label: 'Instagram follower growth', detail: 'NCCU Football · 2,776 to 6,500' },
  { value: '13', label: 'Strategic partner relationships', detail: 'Durham Nativity · 20 introductions' },
]

function Qualification({ id, title, context, visual, children }) {
  return (
    <section className="cw-q-case" id={id} aria-labelledby={id + '-title'}>
      <div className="cw-q-case-heading">
        <p className="cw-q-context">{context}</p>
        <h2 id={id + '-title'}>{title}</h2>
        {visual}
      </div>
      <div className="cw-q-case-body">{children}</div>
    </section>
  )
}

function Experience({ challenge, approach, evidence, children }) {
  return (
    <>
      <dl className="cw-q-experience">
        <div><dt>Challenge</dt><dd>{challenge}</dd></div>
        <div><dt>Strategy and execution</dt><dd>{approach}</dd></div>
        <div><dt>Results</dt><dd>{evidence}</dd></div>
      </dl>
      {children}
    </>
  )
}

export default function Qualifications() {
  return (
    <main className="cw-qualifications" aria-labelledby="cw-q-title">
      <div className="cw-q-wrap">
        <header className="cw-q-hero">
          <div>
            <p className="cw-q-context">Christopher Gloetzel · Career portfolio</p>
            <h1 id="cw-q-title">Professional Expertise <em>&amp; Impact</em></h1>
            <p className="cw-q-lead">Christopher Gloetzel works across strategic communications, creative production, institutional advancement and educational technology. These cases trace the decisions behind a campaign, a school publication and a team’s professional development.</p>
          </div>
          <aside className="cw-q-education" aria-label="Academic qualifications">
            <h2>Academic foundation</h2>
            <div><strong>B.A. in Mass Communication</strong><span>Public relations · North Carolina Central University, 2017</span></div>
            <div><strong>Master’s in Educational Technology</strong><span>Focus in instructional design · NCCU, 2022</span></div>
            <Link to="/about" className="cw-q-link">About Christopher <span aria-hidden="true">↗</span></Link>
          </aside>
        </header>

        <section className="cw-q-evidence" aria-labelledby="cw-q-evidence-title">
          <h2 id="cw-q-evidence-title">Selected career results</h2>
          <div className="cw-q-stats">
            {evidence.map(({ value, label, detail }) => (
              <div className="cw-q-stat" key={label}>
                <strong>{value}</strong>
                <p>{label}</p>
                <small>{detail}</small>
              </div>
            ))}
          </div>
          <p className="cw-q-note">Figures reflect Christopher’s project records and team results. Each case identifies the audience, the period where available and what the figures measure.</p>
        </section>

        <nav className="cw-q-index" aria-label="Qualifications on this page">
          <h2>Explore qualifications</h2>
          <ul>{disciplines.map(([id, name]) => <li key={id}><a href={'#' + id}>{name}<span aria-hidden="true">↓</span></a></li>)}</ul>
        </nav>

        <Qualification id="social-strategy" title="Audience Intelligence, Reputation Management & Creative Strategy" context="NCCU Football · MEAC/SWAC Challenge · Director of Video Operations">
          <Experience
            challenge={<>A promotional photo of quarterback Walker and linebacker U’Ren recreated a scene from <em>Step Brothers</em>. Some fans missed the reference. Rival fans used the image to mock both players and their coach.</>}
            approach={<>Christopher saw that the joke depended on knowing the film. He kept the concept, explained the reference in the caption and edited a reel pairing each player’s highlights from the previous season. Fans could now judge the two athletes by their play.</>}
            evidence="The revised Instagram reel recorded 2,022 interactions. The 315 reshares show how often viewers passed the piece along."
          >
            <div className="cw-q-timeline" role="group" aria-label="MEAC/SWAC Challenge reel engagement">
              <div><strong>1,611</strong><span>Likes</span></div>
              <div><strong>46</strong><span>Comments</span></div>
              <div><strong>315</strong><span>Reshares</span></div>
              <div><strong>50</strong><span>Saves</span></div>
            </div>
            <Link className="cw-q-link" to="/service/social-media-campaigns">Explore social media campaigns <span aria-hidden="true">↗</span></Link>
          </Experience>
        </Qualification>

        <Qualification
          id="multimedia"
          title="Institutional Brand Development, Strategic Storytelling & Community Engagement"
          context="Durham Nativity School · Assistant Director of Development"
          visual={
            <figure style={{ margin: '24px 0 0' }}>
              <a href="https://www.durhamnativity.org/a-mothers-reflection" target="_blank" rel="noreferrer" style={{ display: 'block' }}>
                <img src="/assets/images/dns-parent-feature.png" alt="Read A Mother’s Reflection, a Durham Nativity School parent feature" loading="lazy" decoding="async" style={{ display: 'block', width: '100%', maxHeight: '440px', objectFit: 'contain', objectPosition: 'left center' }} />
              </a>
              <figcaption className="cw-q-note">A Mother’s Reflection · Durham Nativity School</figcaption>
            </figure>
          }
        >
          <Experience
            challenge="Prospective families wanted to know what would change for their sons. Donors wanted to see how the school’s work carried beyond the classroom. Enrollment figures alone could answer neither question."
            approach={<>
              Christopher worked with admissions and philanthropy on a shared editorial standard. Each photograph, video edit and caption had to show something specific about student life. That standard carried through event coverage, social posts and donor materials.
              <p>In <em>A Mother’s Reflection</em>, a parent describes her son taking responsibility for his schoolwork. Christopher paired her account with photography so families could see what independence looked like at home.</p>
              For the 25th anniversary report, he paired institutional results with the voices of families, alumni and staff. Donors could read about the school’s history alongside the experiences of the people it served.
            </>}
            evidence="Christopher helped expand the annual impact report from seven pages in 2024 to 30 in 2026. The added space allowed for longer profiles and a broader range of perspectives."
          >
            <figure className="cw-q-comparison">
              <figcaption>Durham Nativity School · Instagram views by audience</figcaption>
              <div className="cw-q-bar-row">
                <div><span>Nonfollowers</span><strong>27,175</strong></div>
                <div className="cw-q-track" aria-hidden="true"><span style={{ width: '49.8%' }} /></div>
              </div>
              <div className="cw-q-bar-row">
                <div><span>Followers</span><strong>27,350</strong></div>
                <div className="cw-q-track" aria-hidden="true"><span className="cw-q-baseline" style={{ width: '50.2%' }} /></div>
              </div>
              <p><strong>49.8%</strong> of 54,525 Instagram views came from nonfollowers. This account total spans multiple posts and cannot be attributed to the report or parent feature.</p>
            </figure>
            <div className="cw-q-inline-links">
              <a href="https://www.durhamnativity.org/a-mothers-reflection" target="_blank" rel="noreferrer">Read the parent feature <span aria-hidden="true">↗</span></a>
              <a href="https://www.durhamnativity.org/annual-impact-report" target="_blank" rel="noreferrer">View the impact report <span aria-hidden="true">↗</span></a>
              <Link to="/service/social-media-campaigns#instagram">See Instagram reports <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="cw-q-inline-links">
              <Link to="/service/photography">Photography <span aria-hidden="true">↗</span></Link>
              <Link to="/service/videography">Videography <span aria-hidden="true">↗</span></Link>
              <Link to="/service/graphic-design">Graphic design <span aria-hidden="true">↗</span></Link>
            </div>
          </Experience>
        </Qualification>

        <Qualification id="community" title="Institutional advancement & partnerships" context="Durham Nativity School · community outreach and advancement">
          <Experience
            challenge="A meeting at a community event offered little lasting value unless it led to a useful opportunity for students."
            approach="As Assistant Director of Development, Christopher matched prospective partners’ experience with student interests. He prepared outreach materials and followed up with professionals about speaking and school partnerships."
            evidence="Of 20 introductions, 13 developed into active partnerships. That gave the school a group of professionals to draw on for student programming."
          >
            <div className="cw-q-single-metric"><strong>65%</strong><span>13 active partnerships from 20 introductions · Durham Nativity School, 2024–2026</span></div>
          </Experience>
        </Qualification>

        <Qualification id="writing" title="Strategic communications & editorial writing" context="Duke University · Nicholas Institute · Communications intern">
          <Experience
            challenge="An energy policy forum brought together people with different political commitments. Readers needed to understand the choices facing North Carolina without attending the discussion."
            approach="As a communications intern at Duke’s Nicholas Institute, Christopher organized the article around the energy decisions participants faced and the evidence they considered."
            evidence="Duke published the bylined feature in its 2018 annual report. It gives readers a way to follow the debate through the questions participants asked."
          >
            <Link className="cw-q-link" to="/about#writing">Read writing &amp; publications <span aria-hidden="true">↗</span></Link>
          </Experience>
        </Qualification>

        <Qualification id="analytics" title="Audience analytics & performance" context="NCCU Football · Digital audience analysis">
          <Experience
            challenge="A popular reel can travel well beyond the people who follow an account. The football program needed separate measures for discovery and sustained audience growth."
            approach="Christopher compared follower counts over two seasons and used the split between follower and nonfollower views to assess discovery. Comments helped the creative team spot references that needed context."
            evidence="NCCU Football’s Instagram audience grew by 3,724 followers over two seasons. A separate February report shows the share of views from nonfollowers."
          >
            <figure className="cw-q-comparison">
              <figcaption>Instagram follower growth · NCCU Football</figcaption>
              <div className="cw-q-bar-row"><div><span>Baseline</span><strong>2,776</strong></div><div className="cw-q-track"><span className="cw-q-baseline" style={{width: (2776 / 6500 * 100) + '%'}} /></div></div>
              <div className="cw-q-bar-row"><div><span>After two seasons</span><strong>6,500</strong></div><div className="cw-q-track"><span style={{width: '100%'}} /></div></div>
              <p><strong>+134%</strong> growth, calculated from the starting audience of 2,776.</p>
            </figure>
            <div className="cw-q-discovery"><strong>68%</strong><div><span>Share of February views from nonfollowers</span><div className="cw-q-track" aria-hidden="true"><span style={{width: '68%'}} /></div><small>493K total Reels and post views in the same reported snapshot.</small></div></div>
            <Link className="cw-q-link" to="/service/social-media-campaigns#instagram">Review Instagram analytics <span aria-hidden="true">↗</span></Link>
          </Experience>
        </Qualification>

        <Qualification id="instructional-design" title="Instructional design & team leadership" context="Educational technology · higher education · NCCU">
          <Experience
            challenge="New student contributors had to make camera and editing decisions during live production, often before they had worked in a studio."
            approach="As a TV studio assistant and later in football production, Christopher demonstrated one task at a time. Students practiced the technique, reviewed the footage and then took responsibility for the next assignment."
            evidence="He coordinated assignments for seven to ten student contributors in the studio. The sequence gave beginners a defined role and a way to judge their work before the next shoot."
          >
            <p className="cw-q-note"><Link to="/service/videography">Explore the film portfolio ↗</Link></p>
          </Experience>
        </Qualification>

        <Qualification id="web-management" title="Digital publishing & admissions" context="Durham Nativity School · Admissions communications">
          <Experience
            challenge="A parent researching a school needs a clear path from reading a story to asking a question or starting an application."
            approach="Christopher maintained Durham Nativity’s website and reviewed site traffic, contact forms and applications separately. He used those records to distinguish browsing from a direct request for help."
            evidence="The admissions team could follow up on specific family inquiries. The published parent feature gives families an example of school life to consider before contacting staff."
          >
            <div className="cw-q-inline-links">
              <Link to="/home">Explore the studio <span aria-hidden="true">↗</span></Link>
              <a href="https://www.durhamnativity.org/" target="_blank" rel="noreferrer">Durham Nativity School <span aria-hidden="true">↗</span></a>
            </div>
          </Experience>
        </Qualification>
        <Qualification id="learning-lab" title="Educational technology &amp; AI experiments" context="LaughLab · Independent learning design project">
          <Experience
            challenge="Early feedback on a grammar activity was clear. The explanation itself was hard to follow."
            approach="Christopher designed a shorter sequence for an AI-assisted learning prototype. A worked example comes first, followed by guided practice and an independent attempt. Each step introduces one decision to limit the number of ideas a learner must hold in mind."
            evidence="The lesson plan separates instruction from assessment. The proposed feedback workflow uses the answer to select a short explanation and a practice question."
          >
            <p className="cw-q-note">Sample lesson · “When practice ended” leaves a question open. “The team went home” completes the thought. Which part can stand on its own?</p>
          </Experience>
        </Qualification>
      </div>
      <footer className="cw-q-footer">
        <h2>Discuss a role or partnership</h2>
        <p>Describe the audience, the challenge and the team Christopher would join.</p>
        <a href={'mailto:' + profile.email} className="cw-q-contact">Contact Christopher <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  )
}
