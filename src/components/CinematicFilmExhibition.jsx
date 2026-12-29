import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './CinematicFilmExhibition.css'

const media = '/media/videography-films/'
const projects = [
  { id: 'jadas-new-store', title: 'Jada’s New Store', category: 'Commercial', caption: 'A menswear spot introduces shoppers to Jada’s new location.', duration: '0:56' },
  { id: 'southeast-bulldogs', title: 'Southeast Bulldogs', category: 'Sports', caption: 'A game night recap follows the Bulldogs under the lights for players and families.', duration: '1:48' },
  { id: 'dns-convocation', title: 'Durham Nativity Convocation', category: 'Education & events', caption: 'Students gather for convocation in a short film for families and school supporters.', duration: '1:11' },
  { id: 'cody-smith', title: 'Cody Smith', category: 'Interview', caption: 'An interview introduces viewers to Cody Smith in his own words.', duration: '1:14' },
  { id: 'selected-film', title: 'Football Practice', category: 'Sports', caption: 'A field-level practice cut gives fans a look at preparation between games.', duration: '0:32' },
  { id: 'kobe-dns', title: 'Kobe | Durham Nativity School', category: 'Student storytelling', caption: 'A student profile gives prospective families a glimpse of daily life at Durham Nativity.', duration: '0:30' },
  { id: 'whoop-that-trick', title: 'Whoop That Trick', category: 'Sports', caption: 'A brief sideline sequence brings game day energy to the fan feed.', duration: '0:17' },
  { id: 'dns-durham-rescue', title: 'DNS | Durham Rescue', category: 'Community', caption: 'A look at community service for families and local partners.', duration: '0:17' },
  { id: 'suba-what-i-like', title: 'Suba | What I Like', category: 'Student storytelling', caption: 'Suba shares a personal perspective on school life with prospective families.', duration: '0:49' },
]
const src = (film, ext) => media + film.id + '.' + ext
const motionPreference = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function CinematicFilmExhibition({ booking }) {
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(motionPreference)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const [wantsPlayback, setWantsPlayback] = useState(() => !motionPreference())
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const section = useRef(null), deck = useRef(null), title = useRef(null)
  const cards = useRef([]), posters = useRef([]), previewVideo = useRef(null)
  const fullVideo = useRef(null), dialog = useRef(null), expandButton = useRef(null)
  const activeRef = useRef(0), requested = useRef(null), timer = useRef(null), frame = useRef(null)
  const film = projects[active]
  const [driveActive, setDriveActive] = useState(false)
  const shouldLoad = !driveActive && visible && pageVisible && !expanded

  const scrollToFilm = useCallback((index, immediate = false) => {
    const node = deck.current, card = cards.current[index]
    if (!node || !card) return
    const target = node.scrollTop + card.getBoundingClientRect().top - node.getBoundingClientRect().top
      - (node.clientHeight - card.offsetHeight) / 2
    node.scrollTo({ top: Math.max(0, target), behavior: immediate || reduced ? 'instant' : 'smooth' })
  }, [reduced])

  function choose(index) {
    const next = Math.min(projects.length - 1, Math.max(0, index))
    requested.current = next
    scrollToFilm(next)
    // A choice of the currently centered card does not generate a scroll event.
    if (next === activeRef.current) requested.current = null
  }

  function step(delta) { choose((requested.current ?? activeRef.current) + delta) }

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReduced(query.matches)
      if (query.matches) setWantsPlayback(false)
    }
    query.addEventListener('change', sync)
    const visibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      query.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  useEffect(() => {
    if (!deck.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .12 })
    observer.observe(deck.current)
    return () => observer.disconnect()
  }, [])

  // Native scrolling and CSS snap remain in charge. Settle the active project
  // only after motion stops, so rapid scrolling never opens several video streams.
  useEffect(() => {
    const node = deck.current
    if (!node) return
    const settle = () => {
      const center = node.getBoundingClientRect().top + node.clientHeight / 2
      let next = activeRef.current, nearest = Infinity
      cards.current.forEach((card, i) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const distance = Math.abs(rect.top + rect.height / 2 - center)
        if (distance < nearest) { nearest = distance; next = i }
      })
      requested.current = null
      if (next !== activeRef.current) {
        activeRef.current = next
        setReady(false)
        setFailed(false)
        setPlaying(false)
        setActive(next)
      }
    }
    const paint = () => {
      frame.current = null
      if (reduced) return
      const center = node.getBoundingClientRect().top + node.clientHeight / 2
      cards.current.forEach((card, i) => {
        if (!card || !posters.current[i]) return
        const rect = card.getBoundingClientRect()
        const distance = (rect.top + rect.height / 2 - center) / Math.max(1, rect.height)
        gsap.set(posters.current[i], { y: i === activeRef.current ? 0 : Math.max(-7, Math.min(7, -distance * 5)) })
      })
    }
    const onScroll = () => {
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(settle, 160)
      if (!frame.current && !reduced) frame.current = requestAnimationFrame(paint)
    }
    const resize = new ResizeObserver(() => {
      scrollToFilm(activeRef.current, true)
      if (!frame.current && !reduced) frame.current = requestAnimationFrame(paint)
    })
    resize.observe(node)
    node.addEventListener('scroll', onScroll, { passive: true })
    scrollToFilm(activeRef.current, true)
    if (reduced) gsap.set(posters.current.filter(Boolean), { clearProps: 'transform' })
    return () => {
      resize.disconnect()
      node.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer.current)
      if (frame.current) cancelAnimationFrame(frame.current)
      frame.current = null
    }
  }, [reduced, scrollToFilm])

  useLayoutEffect(() => {
    if (!title.current) return
    if (reduced) { gsap.set(title.current, { clearProps: "opacity,transform" }); return }
    const animation = gsap.fromTo(title.current, { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: .42, ease: 'power2.out', clearProps: 'transform,opacity' })
    return () => animation.kill()
  }, [active, reduced])

  useEffect(() => {
    if (!shouldLoad) { setPlaying(false); setReady(false); return }
    const video = previewVideo.current
    if (!video) return
    video.muted = muted
    if (!wantsPlayback) { video.pause(); return }
    video.play().catch(() => setPlaying(false))
  }, [active, shouldLoad, wantsPlayback, muted])

  function togglePlayback() {
    const video = previewVideo.current
    if (playing) { setWantsPlayback(false); video?.pause() }
    else { setWantsPlayback(true); video?.play().catch(() => setPlaying(false)) }
  }

  function toggleSound() {
    const next = !muted
    if (previewVideo.current) previewVideo.current.muted = next
    setMuted(next)
  }

  function openFilm() {
    previewVideo.current?.pause()
    setExpanded(true)
    dialog.current?.showModal()
  }

  function closeFilm() {
    fullVideo.current?.pause()
    setExpanded(false)
    expandButton.current?.focus({ preventScroll: true })
  }

  async function fullscreen() {
    const video = fullVideo.current
    if (!video) return
    try {
      if (typeof video.requestFullscreen === 'function') await video.requestFullscreen()
      else if (typeof video.webkitEnterFullscreen === 'function') video.webkitEnterFullscreen()
    } catch {
      // Native video controls still expose platform-supported fullscreen.
    }
  }

  function keyboard(event) {
    if (event.target !== deck.current) return
    if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(event.key)) { event.preventDefault(); step(1) }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(event.key)) { event.preventDefault(); step(-1) }
    else if (event.key === 'Home') { event.preventDefault(); choose(0) }
    else if (event.key === 'End') { event.preventDefault(); choose(projects.length - 1) }
  }

  return (
    <section ref={section} className="cw-cinema" id="film-exhibition" aria-labelledby="cw-cinema-title">
      <div className="cw-cinema-header">
        <h1 id="cw-cinema-title">Film &amp; Multimedia Production</h1>
        <a href={booking} target="_blank" rel="noreferrer" className="cw-cinema-book">Book a production <span aria-hidden="true">↗</span></a>
      </div>
      <div className="cw-cinema-stage">
        <div ref={deck} className="cw-cinema-deck" role="region" aria-label="Select a film by scrolling vertically"
          tabIndex={0} onKeyDown={keyboard}>
          {projects.map((project, i) => (
            <article key={project.id} ref={node => { cards.current[i] = node }}
              className={'cw-cinema-film' + (i === active ? ' is-active' : '')}
              aria-label={project.title} aria-current={i === active ? 'true' : undefined}>
              <div className="cw-cinema-image">
                <img ref={node => { posters.current[i] = node }} src={src(project, 'jpg')}
                  alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" width="910" height="512" />
                {i === active && shouldLoad && (
                  <video key={project.id} ref={previewVideo} src={src(project, 'mp4')}
                    poster={src(project, 'jpg')} muted={muted} loop playsInline preload="metadata"
                    aria-label={project.title + ' preview'} className={ready ? 'is-ready' : ''}
                    onCanPlay={() => { setReady(true); setFailed(false) }}
                    onPlaying={() => { setPlaying(true); setReady(true) }}
                    onPause={() => setPlaying(false)}
                    onError={() => { setReady(false); setPlaying(false); setFailed(true) }} />
                )}
                {i !== active && <button type="button" tabIndex={-1} className="cw-cinema-focus-film"
                  aria-label={'Focus ' + project.title} onClick={() => choose(i)}><span>{project.title}</span></button>}
              </div>
            </article>
          ))}
        </div>
        <div className="cw-cinema-mask cw-cinema-mask-top" aria-hidden="true" />
        <div className="cw-cinema-mask cw-cinema-mask-bottom" aria-hidden="true" />
      </div>
      <div className="cw-cinema-dock">
        <div className="cw-cinema-current" aria-live="polite" aria-atomic="true">
          <div ref={title}>
            <p>{film.category} <span aria-hidden="true">·</span> {film.duration}</p>
            <h2>{film.title}</h2>
            <p>{film.caption}</p>
          </div>
        </div>
        <div className="cw-cinema-actions">
          <button type="button" onClick={togglePlayback} disabled={!shouldLoad || failed}
            aria-label={playing ? 'Pause preview' : 'Play preview'} title={playing ? 'Pause preview' : 'Play preview'}>
            {playing ? <span aria-hidden="true">Ⅱ</span> : <span aria-hidden="true">▶</span>}
          </button>
          <button type="button" onClick={toggleSound} aria-label={muted ? 'Unmute preview' : 'Mute preview'}>{muted ? 'Sound off' : 'Sound on'}</button>
          <button type="button" ref={expandButton} className="cw-cinema-watch" onClick={openFilm}>Watch film <span aria-hidden="true">↗</span></button>
        </div>
        <nav className="cw-cinema-navigation" aria-label="Film selection">
          <button type="button" onClick={() => step(-1)} disabled={active === 0} aria-label="Previous film">↑</button>
          <label className="cw-cinema-select">
            <span className="cw-cinema-visually-hidden">Choose film</span>
            <select aria-label="Choose film" value={active} onChange={e => choose(Number(e.target.value))}>
              {projects.map((project, i) => <option key={project.id} value={i}>{String(i + 1).padStart(2, '0')} · {project.title}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => step(1)} disabled={active === projects.length - 1} aria-label="Next film">↓</button>
        </nav>
        <a className="cw-cinema-skip" href="#videography-services">Services & booking ↓</a>
        {failed && <p className="cw-cinema-error" role="status">Preview unavailable. Try Watch film.</p>}
      </div>
      <DriveIn active={driveActive && pageVisible && !expanded} onVisible={setDriveActive} reduced={reduced} />
      <dialog ref={dialog} aria-label={film.title + ' full film'} className="cw-cinema-dialog" onClose={closeFilm}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close() }}>
        <div className="cw-cinema-player">
          <div className="cw-cinema-player-header">
            <h2>{film.title}</h2>
            <div>
              <button type="button" onClick={fullscreen}>Fullscreen</button>
              <button type="button" onClick={() => dialog.current.close()} autoFocus>Close ×</button>
            </div>
          </div>
          {expanded && <video ref={fullVideo} src={src(film, 'mp4')} poster={src(film, 'jpg')}
            controls playsInline autoPlay preload="metadata" aria-label={film.title + ' full film'} />}
        </div>
      </dialog>
    </section>
  )
}

function DriveIn({ active, onVisible, reduced }) {
  const scene = useRef(null)
  const player = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(reduced)
  const [muted, setMuted] = useState(true)
  const [error, setError] = useState(false)
  const film = projects[index]

  useLayoutEffect(() => {
    const node = scene.current
    const scale = () => node.style.setProperty('--scale', node.getBoundingClientRect().width / 646)
    scale()
    const resize = new ResizeObserver(scale)
    resize.observe(node)
    const observer = new IntersectionObserver(([entry]) => onVisible(entry.intersectionRatio >= .35), {threshold: .35})
    observer.observe(node)
    return () => { observer.disconnect(); resize.disconnect() }
  }, [onVisible])

  useEffect(() => { if (reduced) setPaused(true) }, [reduced])
  useEffect(() => {
    const video = player.current
    if (!video) return
    if (!active || paused) video.pause()
    else video.play().catch(e => { if (e.name !== 'AbortError' && video === player.current) setPaused(true) })
  }, [active, paused, index])

  function change(delta) {
    setIndex(i => (i + delta + projects.length) % projects.length)
    setError(false)
    setPaused(false)
  }

  return (
    <section id="drive-in" className="cw-drive" aria-label="Drive-in cinema">
      <div className="cw-drive-scene" ref={scene}>
        <img loading="lazy" src="/drive-in.jpg" alt="Outdoor cinema framed by parked cars" />
        <button type="button" className="cw-drive-screen" onClick={() => setPaused(!paused)}
          aria-label={(paused ? 'Play ' : 'Pause ') + film.title} disabled={error || !active}>
          <video key={film.id} ref={player} muted={muted} playsInline preload="none"
            src={active ? src(film, 'mp4') : undefined} poster={src(film, 'jpg')}
            onEnded={() => change(1)} onError={() => { if (active) setError(true) }} />
          {paused && !error && <span aria-hidden="true">▶</span>}
        </button>
      </div>
      <div className="cw-drive-info">
        <strong>DRIVE-IN CINEMA</strong>
        <div aria-live="polite" aria-atomic="true">
          <h2>{film.title}</h2>
          <p>{film.category} · {film.duration}</p>
          {error && <p>Film unavailable. Choose another film.</p>}
        </div>
        <div className="cw-drive-controls">
          <button type="button" aria-label="Previous drive-in film" onClick={() => change(-1)}>←</button>
          <span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
          <button type="button" aria-label="Next drive-in film" onClick={() => change(1)}>→</button>
          <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute drive-in' : 'Mute drive-in'}>{muted ? 'Sound off' : 'Sound on'}</button>
        </div>
      </div>
    </section>
  )
}
