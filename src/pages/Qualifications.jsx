import { Link } from 'react-router-dom'
import { profile } from '../data/site.js'
import '../styles/qualifications.css'

const disciplines = [
  ['social-strategy', 'Social media strategy & crisis communication'],
  ['multimedia', 'Multimedia production & brand development'],
  ['community', 'Community engagement'],
  ['writing', 'Strategic writing'],
  ['analytics', 'Audience analytics'],
  ['instructional-design', 'Instructional design'],
  ['web-management', 'Website management'],
]

const evidence = [
  { value: '800K+', label: 'Cumulative content views', detail: 'NCCU Football · three years' },
  { value: '134%', label: 'Instagram follower growth', detail: 'NCCU Football · 2,776 to 6,500' },
  { value: '13', label: 'Strategic partner relationships', detail: 'Historical career figure · active relationships cultivated' },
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
        <div><dt>Professional context</dt><dd>{challenge}</dd></div>
        <div><dt>How I applied the qualification</dt><dd>{approach}</dd></div>
        <div><dt>Evidence of impact</dt><dd>{evidence}</dd></div>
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
            <h1 id="cw-q-title">Qualifications <em>&amp; impact.</em></h1>
            <p className="cw-q-lead">My work bridges public relations, creative production, education and technology. This is how I have applied those disciplines to real professional challenges.</p>
          </div>
          <aside className="cw-q-education" aria-label="Academic qualifications">
            <h2>Academic foundation</h2>
            <div><strong>B.A. Public Relations</strong><span>North Carolina Central University</span></div>
            <div><strong>M.Ed. Educational Technology</strong><span>Focus in instructional design · NCCU, 2022</span></div>
            <Link to="/about" className="cw-q-link">About my background <span aria-hidden="true">↗</span></Link>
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
          <p className="cw-q-note">Historical figures reported in my portfolio and career materials. Views measure content consumption, follower growth measures account audience change, and partner relationships measure external engagement. These are different measures, not interchangeable outcomes.</p>
        </section>

        <nav className="cw-q-index" aria-label="Qualifications on this page">
          <h2>Explore qualifications</h2>
          <ul>{disciplines.map(([id, name]) => <li key={id}><a href={'#' + id}>{name}<span aria-hidden="true">↓</span></a></li>)}</ul>
        </nav>

        <Qualification id="social-strategy" title="Social media strategy & crisis communication" context="NCCU Football · MEAC/SWAC Challenge">
          <Experience
            challenge={<>A photo of NCCU quarterback Walker and linebacker U’Ren at the MEAC/SWAC Challenge referenced the movie <em>Step Brothers</em>. Some fans missed the reference, and opponents used the photo to mock the players and their coach. I wanted to give fans a reason to share what both players could do on the field.</>}
            approach={<>I kept the <em>Step Brothers</em> concept and used the caption to explain the joke. Then I cut a reel pairing highlights from both players’ previous season. Fans who recognized the movie could enjoy the reference, and everyone could see why these two players were representing NCCU.</>}
            evidence="The reel earned 2,022 interactions. Viewers reshared it 315 times, helping put both athletes’ performances in front of their own audiences."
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
          title="Multimedia production & brand development"
          context="Durham Nativity School · Nonprofit education"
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
            challenge="How do you show a prospective parent what it feels like to have a son at Durham Nativity School? I wanted families, donors and community partners to recognize the same school in a social post, on our website and in the stories I shared at community events."
            approach={<>
              I set a standard for what deserved to go out under the school’s name. Before publishing, I asked what someone would learn about our young men. That question guided which photographs I chose, where I cut a video and what context I added in the caption.
              <p>In <em>A Mother’s Reflection</em>, a mother described her son sitting down to do his homework without a reminder. That small change at home gave families a way to picture what developing independence meant. I paired her account with photography and a layout that kept her voice at the center of the story.</p>
              For our 25th anniversary impact report, I applied the same principle at a larger scale. I paired the school’s results with the experiences of students and families so supporters could see what their investment meant over time.
            </>}
            evidence="The parent feature and anniversary report gave the school a consistent way to tell its story, from one family’s experience to 25 years of service. I also used Instagram Insights to see how far our content traveled beyond our existing audience."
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
              <p><strong>49.8%</strong> of 54,525 tracked views came from people who didn’t follow the school. These figures cover the school’s account across multiple posts.</p>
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

        <Qualification id="community" title="Community engagement & brand representation" context="Durham Nativity School · community outreach and advancement">
          <Experience
            challenge="A school’s mission becomes more visible and meaningful when its community relationships connect with what students actually need."
            approach="I represented the school at community events, created communication materials and cultivated relationships with professionals whose experiences could inspire and support our young men. I approached recruitment of speakers and community partners strategically, matching their backgrounds to the interests and developmental needs of students."
            evidence="My historical career materials identify 13 active strategic partner relationships cultivated. The value of these relationships was in connecting the school’s mission to relevant people and opportunities, rather than simply counting event attendance or contacts."
          >
            <div className="cw-q-single-metric"><strong>13</strong><span>Active strategic partner relationships cultivated</span></div>
          </Experience>
        </Qualification>

        <Qualification id="writing" title="Strategic writing" context="Duke University · Durham Nativity School">
          <Experience
            challenge="A message has to make sense to the reader, not just to the person writing it. Public relations and editorial work require a clear objective, an understanding of the audience and thoughtful use of evidence."
            approach="I define what the communication should accomplish, research its subject and adapt the message, voice and structure to the intended reader. I use audience information and available analytics to guide decisions, alongside accuracy and the organization’s mission."
            evidence="My published work includes an environmental policy article for Duke’s Nicholas Institute, a Durham Nativity School anniversary impact report and a human interest feature told through a parent’s perspective. These samples demonstrate my ability to translate complex subjects and lived experiences into audience centered writing."
          >
            <Link className="cw-q-link" to="/about#writing">Read writing &amp; publications <span aria-hidden="true">↗</span></Link>
          </Experience>
        </Qualification>

        <Qualification id="analytics" title="Audience analytics & performance" context="NCCU Football · Durham Nativity School">
          <Experience
            challenge="Attention is not the same as meaningful engagement. To improve a content strategy, I need to understand what resonates, where the audience comes from and what should change."
            approach="I use platform insights to compare content performance, follower and nonfollower activity, and audience growth. I also pay attention to comments and qualitative feedback. Together, these signals help me identify content worth repeating, refine messaging and adjust the strategy."
            evidence="Historical campaign reporting shows NCCU Football increased its Instagram following from 2,776 to 6,500. A separate February account snapshot recorded 493,000 Reels and post views, of which 68% were attributed to nonfollowers. These measure change in audience size, content consumption and discovery, respectively."
          >
            <figure className="cw-q-comparison">
              <figcaption>Instagram follower growth · NCCU Football</figcaption>
              <div className="cw-q-bar-row"><div><span>Baseline</span><strong>2,776</strong></div><div className="cw-q-track"><span className="cw-q-baseline" style={{width: (2776 / 6500 * 100) + '%'}} /></div></div>
              <div className="cw-q-bar-row"><div><span>Later count</span><strong>6,500</strong></div><div className="cw-q-track"><span style={{width: '100%'}} /></div></div>
              <p><strong>+134%</strong> reported follower growth, rounded to the nearest whole percent.</p>
            </figure>
            <div className="cw-q-discovery"><strong>68%</strong><div><span>Share of February views from nonfollowers</span><div className="cw-q-track" aria-hidden="true"><span style={{width: '68%'}} /></div><small>493K total Reels and post views in the same reported snapshot.</small></div></div>
            <Link className="cw-q-link" to="/service/social-media-campaigns#instagram">Review Instagram analytics <span aria-hidden="true">↗</span></Link>
          </Experience>
        </Qualification>

        <Qualification id="instructional-design" title="Instructional design & educational content" context="Educational technology · higher education · NCCU">
          <Experience
            challenge="Students entering a television studio or sports production environment may have no prior experience with photography, videography or the technical decisions involved."
            approach="My graduate preparation in educational technology informs how I approach creative work. I ask how I could teach a process to a willing participant, break it into understandable steps, demonstrate the techniques and support learners as they apply those skills independently. I used this approach when mentoring students in the NCCU television studio and football production environment."
            evidence="Former students who entered with no background in photography or videography went on to operate their own businesses in the creative field. This is an example of skill transfer and continued professional development, not a claim that instruction alone caused their subsequent success."
          >
            <p className="cw-q-note">Focus: learning design, practical demonstration, guided application and independent creative production.</p>
          </Experience>
        </Qualification>

        <Qualification id="web-management" title="Website management & digital experience" context="Durham Nativity School · ChrisWick Productions">
          <Experience
            challenge="A website must support both the identity of an organization and the actions its visitors need to take. For a school, those actions include requesting information and applying for admission."
            approach="I maintained the school’s website, monitored traffic, reviewed contact form submissions and parent applications, and worked to modernize the presentation. Through building my own portfolio, I extended this experience into site structure, user experience, digital publishing and maintaining a cohesive creative identity."
            evidence="These responsibilities connect website management to audience behavior, admissions communication and brand presentation. I distinguish traffic and inquiries from completed applications; without confirmed conversion figures, I do not treat them as equivalent."
          >
            <div className="cw-q-inline-links">
              <Link to="/home">Explore my website <span aria-hidden="true">↗</span></Link>
              <a href="https://www.durhamnativity.org/" target="_blank" rel="noreferrer">Durham Nativity School <span aria-hidden="true">↗</span></a>
            </div>
          </Experience>
        </Qualification>
      </div>
      <footer className="cw-q-footer">
        <h2>Let's discuss how I can contribute.</h2>
        <p>Strategic communications, creative leadership, community engagement and learning design.</p>
        <a href={'mailto:' + profile.email} className="cw-q-contact">Contact Christopher <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  )
}
