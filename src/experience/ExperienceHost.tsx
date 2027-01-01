import { Component, lazy, Suspense, type ReactNode } from 'react'
import { Map, RotateCcw } from 'lucide-react'
import { stops, type StopId } from '../content/journey-stops'

const Experience = lazy(() => import('./Experience'))

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode; onUnavailable: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onUnavailable() }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export function ExperienceHost({ current, simplified, reducedMotion, onUnavailable, onNavigate }: {
  current: StopId; simplified: boolean; reducedMotion: boolean; onUnavailable: () => void; onNavigate: (id: StopId) => void
}) {
  const fallback = <div className="campus-map" aria-label="Simplified campus map">
    <div className="map-ring" />
    <span className="map-center"><Map size={30} aria-hidden="true" /><span>THE CLARITY<br />CAMPUS</span></span>
    {stops.map((stop, index) => <button key={stop.id} className={`map-place map-place-${index} ${current === stop.id ? 'active' : ''}`} onClick={() => onNavigate(stop.id)} aria-label={`Visit ${stop.short}`} aria-pressed={current === stop.id}><span>{String(index + 1).padStart(2, '0')}</span>{stop.short}</button>)}
    <p className="map-caption">A lighter view. All the same possibilities.</p>
  </div>
  return <div className={`experience ${simplified ? 'simplified' : ''}`}>
    {simplified ? fallback : <SceneBoundary onUnavailable={onUnavailable} fallback={<div className="scene-failure" role="status"><p>The 3D campus couldn’t load. Every stop is still available below.</p>{fallback}</div>}>
      <Suspense fallback={<div className="scene-loading" role="status"><span className="loading-orbit" />Opening the garden…<small>You can explore every stop while it loads.</small></div>}>
        <Experience current={current} reducedMotion={reducedMotion} onUnavailable={onUnavailable} onNavigate={onNavigate} />
      </Suspense>
    </SceneBoundary>}
    {!simplified && <span className="scene-instruction"><RotateCcw size={13} aria-hidden="true" /> Drag to look around · choose a stop to travel</span>}
  </div>
}
