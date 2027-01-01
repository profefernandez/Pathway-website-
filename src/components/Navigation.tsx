import { ArrowUpRight, Armchair, Clapperboard, FlaskConical, Gamepad2, Layers3, Leaf, Lightbulb, Route } from 'lucide-react'
import { stops, type StopId } from '../content/journey-stops'

const icons = [Leaf, Clapperboard, FlaskConical, Lightbulb, Gamepad2, Layers3, Armchair]

export function Navigation({ current, visited, onNavigate }: { current: StopId; visited: Set<StopId>; onNavigate: (id: StopId) => void }) {
  return <aside className="journey-nav">
    <div className="nav-intro"><span className="eyebrow">YOUR PATH TO POSSIBILITY</span><p>One campus.<br />A world of bright ideas.</p></div>
    <nav aria-label="Journey stops">
      <ol className="stop-list">{stops.map((stop, index) => {
        const Icon = icons[index]
        return <li key={stop.id}><a href={`#${stop.id}`} aria-current={current === stop.id ? 'step' : undefined} onClick={(event) => { event.preventDefault(); onNavigate(stop.id) }}>
          <span className="stop-icon"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></span>
          <span><small>STOP {String(index + 1).padStart(2, '0')}</small><strong>{stop.short}</strong></span>
          <span className={`stop-dot ${visited.has(stop.id) ? 'visited' : ''}`} aria-label={visited.has(stop.id) ? 'Visited' : 'Not yet visited'} />
        </a></li>
      })}</ol>
    </nav>
    <div className="nav-footer">
      <div className="tour-progress"><Route size={17} aria-hidden="true" /><span>Your own pace. Your own path.</span></div>
      <progress value={visited.size} max={stops.length} aria-label="Stops visited" />
      <span className="muted">{visited.size} of {stops.length} places explored</span>
      <a className="text-link" href="#services" onClick={(e) => { e.preventDefault(); onNavigate('services') }}>Just here for the services? <ArrowUpRight size={15} aria-hidden="true" /></a>
    </div>
  </aside>
}
