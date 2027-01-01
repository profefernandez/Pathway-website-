import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Box, Check, Compass, Leaf, Menu, Sun, VolumeX, X } from 'lucide-react'
import { Navigation } from '../components/Navigation'
import { ExperienceHost } from '../experience/ExperienceHost'
import { stops, stopFromHash, type StopId } from '../content/journey-stops'
import { useMotionPreference } from '../lib/useMotionPreference'
import { StopContent } from '../features/StopContent'

export default function App() {
  const [current, setCurrent] = useState<StopId>(() => stopFromHash(window.location.hash))
  const [visited, setVisited] = useState<Set<StopId>>(() => new Set([stopFromHash(window.location.hash)]))
  const [simplified, setSimplified] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const previousStop = useRef(current)
  const reducedMotion = useMotionPreference()
  const index = stops.findIndex((stop) => stop.id === current)
  const stop = stops[index]
  const navigate = useCallback((id: StopId) => {
    if (window.location.hash !== `#${id}`) window.location.hash = id
    setCurrent(id)
    setVisited((previous) => new Set([...previous, id]))
    if (id === previousStop.current) {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    setMenuOpen(false)
  }, [])
  useEffect(() => {
    const onHashChange = () => {
      const id = stopFromHash(window.location.hash)
      setCurrent(id)
      setVisited((previous) => new Set([...previous, id]))
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [navigate])
  useEffect(() => {
    if (previousStop.current !== current) {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    previousStop.current = current
  }, [current])
  const handleUnavailable = useCallback(() => { setUnavailable(true); setSimplified(true) }, [])
  function focusContent(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const content = document.getElementById('stop-content')
    content?.focus({ preventScroll: true })
    content?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return <div className="site-shell">
    <a className="skip-link" href="#stop-content" onClick={focusContent}>Skip to stop content</a>
    <header className="site-header">
      <a className="brand" href="#welcome" onClick={(e) => { e.preventDefault(); navigate('welcome') }} aria-label="60 Watts of Clarity home">
        <span className="brand-symbol"><Sun size={32} strokeWidth={1.4} aria-hidden="true" /></span>
        <span><strong>60 WATTS</strong><small>OF CLARITY</small></span>
      </a>
      <div className="header-note"><span className="status-dot" /> Human curiosity. AI possibility.</div>
      <a className="button button-dark header-cta" href="#booking" onClick={(e) => { e.preventDefault(); navigate('booking') }}>Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
      <button className="icon-button mobile-menu" aria-label={menuOpen ? 'Close journey menu' : 'Open journey menu'} aria-expanded={menuOpen} aria-controls="journey-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    <div className="site-body">
      <div id="journey-menu" className={`nav-container ${menuOpen ? 'is-open' : ''}`}><Navigation current={current} visited={visited} onNavigate={navigate} /></div>
      <main id="main-content">
        <div className="workspace-top"><span><span className="tiny-sun">✳</span> THE CLARITY CAMPUS <span className="workspace-divider">/</span> <span className="muted">An exploration of what’s possible</span></span>
          <button className="view-toggle" aria-pressed={simplified} onClick={() => { setSimplified(!simplified); setUnavailable(false) }}><Box size={14} aria-hidden="true" />{simplified ? 'Switch to 3D' : 'Simplified view'}</button>
        </div>
        {unavailable && <p className="availability-note" role="status">3D is unavailable on this device. You can explore everything in this lighter view.</p>}
        <section className={`hero hero-${current}`} aria-labelledby="stop-heading">
          <div className="hero-copy">
            <span className="location-pill"><span /> YOU’RE AT STOP {String(index + 1).padStart(2, '0')} <span className="pill-divider">/</span> {String(stops.length).padStart(2, '0')}</span>
            <h1 id="stop-heading" ref={heading} tabIndex={-1}>{stop.title.split('\n').map((line, i) => <span key={line} className={i === 1 ? 'serif-line' : ''}>{line}</span>)}</h1>
            <p>{stop.description}</p>
            <a className="button button-rust" href={current === 'welcome' ? '#cinema' : '#stop-content'} onClick={current === 'welcome' ? (e) => { e.preventDefault(); navigate('cinema') } : focusContent}>{current === 'welcome' ? 'Start the journey' : 'Explore this stop'}{current === 'welcome' ? <ArrowRight size={17} aria-hidden="true" /> : <ArrowDown size={17} aria-hidden="true" />}</a>
            <span className="hero-footnote"><Leaf size={13} aria-hidden="true" /> No right answers. Just new perspectives.</span>
          </div>
          <ExperienceHost current={current} simplified={simplified} reducedMotion={reducedMotion} onUnavailable={handleUnavailable} onNavigate={navigate} />
          <span className="hero-corner"><Compass size={17} aria-hidden="true" /><span>N</span></span>
          <span className="prototype-label">CONCEPT CAMPUS · TEMPORARY 3D ARTWORK</span>
        </section>
        <div className="journey-bar">
          <div className="journey-location"><span className="location-number">{String(index + 1).padStart(2, '0')}</span><span><small>YOU ARE HERE</small><strong>{stop.name}</strong></span></div>
          <div className="journey-dots" aria-hidden="true">{stops.map((s) => <span key={s.id} className={s.id === current ? 'current' : visited.has(s.id) ? 'done' : ''}>{visited.has(s.id) && s.id !== current ? <Check size={9} /> : null}</span>)}</div>
          <div className="travel-controls"><button className="icon-button" disabled={index === 0} onClick={() => navigate(stops[index - 1].id)} aria-label="Previous stop"><ArrowLeft size={17} /></button><button className="next-stop" onClick={() => navigate(stops[(index + 1) % stops.length].id)}>{index === stops.length - 1 ? 'Back to welcome' : 'Next stop'}<ArrowRight size={16} aria-hidden="true" /></button></div>
        </div>
        <section id="stop-content" className="stop-content" tabIndex={-1} aria-label={`${stop.short} details`}><StopContent key={current} current={current} onNavigate={navigate} /></section>
        <footer className="site-footer"><span>© {new Date().getFullYear()} 60 Watts of Clarity</span><span><VolumeX size={13} aria-hidden="true" /> No autoplay. No rush. Just explore.</span><a href="#welcome" onClick={(e) => { e.preventDefault(); navigate('welcome') }}>Back to the garden ↑</a></footer>
      </main>
    </div>
  </div>
}
