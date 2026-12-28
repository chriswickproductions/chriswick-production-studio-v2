import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Home from './pages/Home.jsx'
import ServicePage from './pages/ServicePage.jsx'
import About from './pages/About.jsx'
import Qualifications from './pages/Qualifications.jsx'
import Websites from './pages/Websites.jsx'
import Shell from './components/Shell.jsx'

const sections = {
  '/home': ['Executive Portfolio & Creative Studio', 'Meet Christopher Gloetzel and explore production services, selected work and communications case studies in education, athletics and business.'],
  '/about': ['About Christopher Gloetzel', 'Learn how public relations, educational technology and institutional advancement inform Christopher Gloetzel’s creative direction.'],
  '/about#writing': ['Writing & Publications', 'Read Christopher Gloetzel’s Duke energy policy article, Durham Nativity School parent feature and anniversary impact report.'],
  '/qualifications': ['Professional Expertise & Impact', 'Explore NCCU Football and Durham Nativity School case studies in audience analysis, digital communications, partnerships and brand development.'],
  '/service/photography': ['Raleigh & Durham Photography', 'Browse editorial portraits, sports, events and institutional photography by Christopher Gloetzel in North Carolina.'],
  '/service/videography': ['Film & Multimedia Production', 'Watch interviews, event films and sports coverage from ChrisWick Productions, serving Raleigh and Durham.'],
  '/service/graphic-design': ['Graphic Design & Brand Communication', 'Explore game day posters, enrollment campaigns and retail graphics designed for print and social media.'],
  '/service/social-media-campaigns': ['Social Media Strategy', 'Read Instagram campaign results and explore short films for collegiate athletics and nonprofit education.'],
  '/service/web-design': ['Website Design & Development', 'Walk through eight stages of a website build, compare ChrisWick pricing and open a private client review.'],
  '/service/consultation': ['Creative Consultation', 'Plan a campaign with Christopher Gloetzel. Define the audience, message, channels and production schedule.']
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const [heading, description] = sections[pathname + hash] || sections[pathname.replace(/\/$/, '')] ||
      ['Christopher Gloetzel', 'Explore the communications portfolio of Christopher Gloetzel and creative production services in Raleigh and Durham, NC.']
    document.title = heading + ' | ChrisWick Productions'
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[property="og:title"]').content = document.title
    document.querySelector('meta[property="og:description"]').content = description
  }, [pathname, hash])

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<Shell />}>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/qualifications" element={<Qualifications />} />
        <Route path="/service/web-design" element={<Websites />} />
        <Route path="/service/:slug" element={<ServicePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
