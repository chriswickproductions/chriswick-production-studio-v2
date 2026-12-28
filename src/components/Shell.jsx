import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { profile, services } from '../data/site.js'
import TransitionOverlay from './TransitionOverlay.jsx'

const primaryServiceSlugs = ['photography', 'videography', 'graphic-design', 'social-media-campaigns', 'web-design']
const primaryServices = primaryServiceSlugs.map(slug => services.find(service => service.slug === slug))
const primaryServicePaths = new Set(primaryServices.map(service => `/service/${service.slug}`))

const sections = [
  { label: 'Home', detail: 'Start here', path: '/home', keywords: 'main landing' },
  { label: 'Services', detail: 'Browse all services', path: '/home#services', keywords: 'studio production' },
  { label: 'Photography Gallery | Destiny XVI', detail: 'Explore the photography collection', path: '/destiny-xvi/index.html', keywords: 'photography photos portraits gallery images destiny xvi' },
  { label: 'Selected Work', detail: 'View the portfolio', path: '/home#work', keywords: 'portfolio photos videos campaigns projects' },
  { label: 'Writing & Publications', detail: 'Published articles, impact reports and feature stories', path: '/about#writing', keywords: 'writing samples journalism editorial public policy impact reporting storytelling publications' },
  { label: 'Expertise & Impact', detail: 'Career experience, capabilities and measurable results', path: '/qualifications', keywords: 'qualifications expertise advancement leadership automation skills career competencies impact crisis communication public relations instructional design website management analytics strategic writing community engagement' },
  { label: 'About Christopher', detail: 'Background and experience', path: '/about', keywords: 'about profile biography' },
  ...services.map(service => ({
    label: service.title,
    detail: service.subtitle,
    path: `/service/${service.slug}`,
    keywords: `${service.short} ${service.deliverables.join(' ')}`
  }))
]

export default function Shell() {
  const navigate = useNavigate()
  const location = useLocation()
  const [transitioning, setTransitioning] = useState(false)
  const [label, setLabel] = useState('LOADING')
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const menuRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    setMenuOpen(false)
    setSearch('')
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const timeout = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      }), 60)
      return () => window.clearTimeout(timeout)
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!menuOpen) return
    searchRef.current?.focus()
    const dismiss = event => {
      if (event.key === 'Escape') setMenuOpen(false)
      if (event.type === 'pointerdown' && !menuRef.current?.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [menuOpen])

  const transitionTo = (path, nextLabel = 'LOADING') => {
    setMenuOpen(false)
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (transitioning) return
    setLabel(nextLabel)
    setTransitioning(true)
    window.setTimeout(() => {
      navigate(path)
      window.scrollTo({ top: 0, behavior: 'auto' })
      window.setTimeout(() => setTransitioning(false), 180)
    }, 720)
  }

  const goTo = (path) => {
    setMenuOpen(false)
    setSearch('')
    if (path === '/destiny-xvi/index.html') {
      window.location.assign(path)
      return
    }
    if (path.includes('#')) {
      const [pathname, hash] = path.split('#')
      if (location.pathname === pathname) {
        navigate(path)
        document.getElementById(hash)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
      } else {
        navigate(path)
      }
      return
    }
    transitionTo(path, 'LOADING')
  }

  const query = search.trim().toLowerCase()
  const matches = sections.filter(item => query
    ? `${item.label} ${item.detail} ${item.keywords}`.toLowerCase().includes(query)
    : !primaryServicePaths.has(item.path)
  )

  return (
    <div className="app-shell">
      <TransitionOverlay active={transitioning} label={label} />
      <header className="topbar">
        <button className="brand-lockup button-reset" onClick={() => goTo('/home')} aria-label="ChrisWick home">
          <span className="brand-dot">CW</span><span className="brand-name">CHRISWICK</span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {primaryServices.map(service => {
            const path = `/service/${service.slug}`
            return (
              <button
                type="button"
                key={service.slug}
                className="nav-link-button nav-service-link"
                aria-current={location.pathname === path ? 'page' : undefined}
                onClick={() => goTo(path)}
              >
                {service.title}
              </button>
            )
          })}
          <button type="button" className="nav-link-button nav-service-link" aria-current={location.pathname === '/about' && location.hash === '#writing' ? 'location' : undefined} onClick={() => goTo('/about#writing')}>Writing &amp; Publications</button>
          <button type="button" className="nav-link-button nav-service-link" aria-current={location.pathname === '/qualifications' ? 'page' : undefined} onClick={() => goTo('/qualifications')}>Expertise &amp; Impact</button>
          <button type="button" className="nav-link-button nav-secondary-link" onClick={() => goTo('/about')}>About</button>
        </nav>
        <div className="topbar-actions">
          <div className="nav-discovery" ref={menuRef}>
            <button
              type="button"
              className="nav-explore"
              aria-expanded={menuOpen}
              aria-controls="chriswick-explore-menu"
              onClick={() => setMenuOpen(open => !open)}
            >
              <span aria-hidden="true">⌕</span><span>Explore / Search</span><span aria-hidden="true">{menuOpen ? '▴' : '▾'}</span>
            </button>
            {menuOpen && (
              <div className="nav-dropdown" id="chriswick-explore-menu">
                <label className="nav-search-label" htmlFor="chriswick-search">FIND A SERVICE OR PAGE</label>
                <input
                  id="chriswick-search"
                  ref={searchRef}
                  className="nav-search-input"
                  type="search"
                  placeholder="Search services, work, about…"
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
                <div className="nav-menu-results">
                  {matches.length ? matches.map(item => (
                    <button className="nav-result" key={item.path} onClick={() => goTo(item.path)} type="button">
                      <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  )) : <p className="nav-no-results">No matches. Try “video,” “photo,” or “work.”</p>}
                </div>
                <p className="nav-menu-hint">Select a destination or close this menu to keep scrolling.</p>
              </div>
            )}
          </div>
          <a href={profile.booking} target="_blank" rel="noreferrer" className="nav-cta">Book</a>
        </div>
      </header>
      <Outlet context={{ transitionTo }} />
    </div>
  )
}
